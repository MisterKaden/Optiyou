import SwiftUI
import WebKit
import UniformTypeIdentifiers

struct GymSetRequest: Decodable, Identifiable {
    let id: String
    let ex: String
    let name: String
    let index: Int
    let sets: Int
    let number: Int
    let target: Int
    let unit: String
    let previous: String
    let perHand: Bool
}

struct FloorSurveyDocument: FileDocument {
    static var readableContentTypes: [UTType] { [.commaSeparatedText, .json] }
    let data: Data
    init(text: String) { data = Data(text.utf8) }
    init(configuration: ReadConfiguration) throws {
        guard let bytes = configuration.file.regularFileContents else {
            throw CocoaError(.fileReadCorruptFile)
        }
        data = bytes
    }
    func fileWrapper(configuration: WriteConfiguration) throws -> FileWrapper {
        FileWrapper(regularFileWithContents: data)
    }
}

struct GymHome: View {
    @State private var bridge = GymBridge()

    var body: some View {
        @Bindable var state = bridge
        GymPlanner(bridge: bridge)
            .sheet(item: $state.entry) { entry in
                GymSetSheet(entry: entry) { load, reps, unit in
                    bridge.record(entry, load: load, reps: reps, unit: unit)
                }
            }
            .fullScreenCover(isPresented: $state.scanning) {
                WalkSurveyView { json, completion in
                    bridge.receiveSurvey(json, completion: completion)
                }
            }
            .fileExporter(isPresented: $state.exporting, document: bridge.survey,
                          contentType: bridge.exportType, defaultFilename: bridge.exportType == .json ? "Optiyou-walk" : "Cloverdale-survey") { result in
                if case .failure(let error) = result { bridge.errorText = error.localizedDescription }
            }
            .alert("Optiyou", isPresented: Binding(
                get: { bridge.errorText != nil },
                set: { if !$0 { bridge.errorText = nil } }
            )) { Button("OK") { bridge.errorText = nil } } message: {
                Text(bridge.errorText ?? "")
            }
    }
}

@MainActor @Observable
final class GymBridge {
    var entry: GymSetRequest?
    var survey: FloorSurveyDocument?
    var exportType = UTType.commaSeparatedText
    var exporting = false
    var scanning = false
    func receiveSurvey(_ json: String, completion: @escaping @MainActor (Bool) -> Void) {
        guard let web else { completion(false); return }
        web.callAsyncJavaScript("return receiveWalk(JSON.parse(source))", arguments: ["source": json],
            in: nil, in: .page) { result in
                if case .success(let saved) = result { completion(saved as? Bool == true) }
                else { completion(false) }
            }
    }

    var errorText: String?
    @ObservationIgnored weak var web: WKWebView?

    func record(_ entry: GymSetRequest, load: Double, reps: Int, unit: String) {
        guard let web else {
            errorText = "The workout is unavailable. Reopen the app to resume."
            return
        }
        let key: [String: Any] = ["id": entry.id, "ex": entry.ex, "index": entry.index, "number": entry.number]
        web.callAsyncJavaScript("return commitSet(key, load, reps, unit)",
            arguments: ["key": key, "load": load, "reps": reps, "unit": unit],
            in: nil, in: .page) { [weak self] result in
                if case .success(let saved) = result, saved as? Bool == true {
                    UINotificationFeedbackGenerator().notificationOccurred(.success)
                } else {
                    self?.errorText = "Check the station and logged sets before trying again."
                }
            }
    }
}

// Only the bundled planner may request native UI. Reference links open outside the app.
private struct GymPlanner: UIViewRepresentable {
    let bridge: GymBridge
    func makeCoordinator() -> Coordinator { Coordinator(bridge) }

    func makeUIView(context: Context) -> WKWebView {
        let config = WKWebViewConfiguration()
        config.userContentController.add(context.coordinator, name: "gym")
        let view = WKWebView(frame: .zero, configuration: config)
        view.navigationDelegate = context.coordinator
        view.scrollView.contentInsetAdjustmentBehavior = .never
        view.scrollView.keyboardDismissMode = .interactive
        bridge.web = view
        if let url = Bundle.main.url(forResource: "index", withExtension: "html") {
            view.loadFileURL(url, allowingReadAccessTo: url.deletingLastPathComponent())
        } else {
            view.loadHTMLString("<h2>Workout resources are missing. Rebuild the app bundle.</h2>", baseURL: nil)
        }
        return view
    }

    func updateUIView(_ view: WKWebView, context: Context) {}

    static func dismantleUIView(_ view: WKWebView, coordinator: Coordinator) {
        view.configuration.userContentController.removeScriptMessageHandler(forName: "gym")
        view.navigationDelegate = nil
    }

    @MainActor
    final class Coordinator: NSObject, WKScriptMessageHandler, WKNavigationDelegate {
        let bridge: GymBridge
        init(_ bridge: GymBridge) { self.bridge = bridge }

        func userContentController(_ controller: WKUserContentController, didReceive message: WKScriptMessage) {
            guard message.frameInfo.isMainFrame, message.webView === bridge.web,
                  let url = message.webView?.url, url.isFileURL, url.lastPathComponent == "index.html",
                  let payload = message.body as? [String: Any],
                  let kind = payload["kind"] as? String else { return }
            switch kind {
            case "walk":
                bridge.scanning = true
            case "log":
                do {
                    let data = try JSONSerialization.data(withJSONObject: payload)
                    bridge.entry = try JSONDecoder().decode(GymSetRequest.self, from: data)
                } catch { bridge.errorText = "Unable to read this set." }
            case "walkExport":
                if let json = payload["json"] as? String {
                    bridge.exportType = .json
                    bridge.survey = FloorSurveyDocument(text: json)
                    bridge.exporting = true
                }
            case "survey":
                bridge.exportType = .commaSeparatedText
                if let csv = payload["csv"] as? String {
                    bridge.survey = FloorSurveyDocument(text: csv)
                    bridge.exporting = true
                }
            default: break
            }
        }

        func webView(_ webView: WKWebView, decidePolicyFor action: WKNavigationAction) async -> WKNavigationActionPolicy {
            guard let url = action.request.url else { return .cancel }
            if url.isFileURL && url.lastPathComponent == "index.html" { return .allow }
            if url.absoluteString == "about:blank" { return .allow }
            let hosts = ["www.surrey.ca", "www.acefitness.org", "www.mayoclinic.org"]
            if action.navigationType == .linkActivated, url.scheme == "https", hosts.contains(url.host ?? "") {
                await UIApplication.shared.open(url)
            }
            return .cancel
        }

        func webViewWebContentProcessDidTerminate(_ webView: WKWebView) {
            bridge.entry = nil
            webView.reload()
        }
    }
}

#Preview { GymHome() }
