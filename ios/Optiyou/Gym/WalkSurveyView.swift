import SwiftUI
import ARKit

private struct WalkCameraView: UIViewRepresentable {
    let view: ARSCNView
    func makeUIView(context: Context) -> ARSCNView { view }
    func updateUIView(_ uiView: ARSCNView, context: Context) {}
}

struct WalkSurveyView: View {
    @State private var scanner = WalkCapture()
    @Environment(\.dismiss) private var dismiss
    @Environment(\.scenePhase) private var activity
    @State private var saving = false
    @State private var discard = false
    let save: @MainActor (String, @escaping @MainActor (Bool) -> Void) -> Void

    var body: some View {
        NavigationStack {
            Group {
                switch scanner.phase {
                case .setup, .starting: setup
                case .capturing: camera
                case .finishing: ProgressView("Finishing your walkthrough…")
                case .review: review
                }
            }
            .navigationTitle("Map a gym zone")
            .navigationBarTitleDisplayMode(.inline)
            .toolbar {
                ToolbarItem(placement: .cancellationAction) {
                    if scanner.phase == .setup {
                        Button("Cancel") { dismiss() }
                    } else if scanner.phase == .review {
                        Button("Discard", role: .destructive) { discard = true }.disabled(saving)
                    }
                }
            }
        }
        .interactiveDismissDisabled()
        .confirmationDialog("Discard the scan and its temporary video?", isPresented: $discard) {
            Button("Discard scan", role: .destructive) { dismiss() }
        }
        .onChange(of: activity) { _, phase in
            if phase != .active && scanner.phase == .capturing { scanner.stop("Scan stopped when Optiyou left the foreground.") }
        }
        .onDisappear { scanner.cleanUp() }
    }

    private var setup: some View {
        @Bindable var options = scanner
        return Form {
            Section("Cloverdale Recreation Centre") {
                Picker("Level", selection: $options.level) {
                    Text("Level 1").tag(1)
                    Text("Level 2").tag(2)
                }.pickerStyle(.segmented)
                TextField("Zone name, e.g. window racks", text: $options.zone)
                Toggle("Record silent video", isOn: $options.clipEnabled)
            }
            Section("Before you start") {
                Text("Scan one empty zone at a time for up to three minutes. Keep people and reflections out of frame. Never film in changing rooms or washrooms.")
                Text("Walk slowly in portrait. Stop at each machine and centre its exercise name, brand and model plate for two seconds. Use Mark for missing labels.")
                Text(scanner.lidar ? "LiDAR can estimate label positions. Mirrors, glass and narrow rails can give inaccurate readings." : "No LiDAR detected. The path and surfaces can be mapped. Machine locations will need manual placement.")
                Text("Processing stays on this device. Export the silent video before closing if you need a copy. Check all suggestions before use.")
                Toggle("I have permission and the zone is empty", isOn: $options.approved)
            }
            if let error = scanner.problem { Text(error).foregroundStyle(.red) }
            Button("Start walkthrough") { Task { await scanner.begin() } }
                .disabled(!scanner.approved || scanner.zone.trimmingCharacters(in: .whitespacesAndNewlines).isEmpty || scanner.phase != .setup)
        }
    }

    private var camera: some View {
        VStack(spacing: 12) {
            WalkCameraView(view: scanner.view)
                .overlay { Image(systemName: "scope").font(.largeTitle).foregroundStyle(.white).shadow(radius: 3) }
                .overlay(alignment: .top) {
                    Text("\(scanner.elapsed)s · \(scanner.reads) label frames · \(scanner.marks) marks")
                        .font(.caption.bold()).monospacedDigit().padding(10)
                        .background(.thinMaterial, in: Capsule()).padding()
                }
            Text(scanner.status).font(.subheadline).multilineTextAlignment(.center)
            if let error = scanner.problem { Text(error).font(.caption).foregroundStyle(.red) }
            HStack {
                Button("Mark machine", systemImage: "mappin") { scanner.mark() }.buttonStyle(.bordered)
                Button("Stop", systemImage: "stop.fill") { scanner.stop() }.buttonStyle(.borderedProminent).tint(.red)
            }.controlSize(.large).padding(.bottom)
        }
    }

    private var review: some View {
        Form {
            Section(scanner.zone) {
                Text("Level \(scanner.level) · \(scanner.elapsed) seconds")
                Text("\(scanner.reads) frames with text · \(scanner.marks) manual entries")
                Text("Several frames may describe the same machine. Review the equipment list and the estimated positions after saving.")
                if let error = scanner.problem { Text(error).foregroundStyle(.red) }
            }
            if let url = scanner.clip {
                Section("Temporary video") {
                    ShareLink(item: url) { Label("Export silent video", systemImage: "square.and.arrow.up") }
                    Text("Save a copy to Files now if needed. Closing this screen removes the temporary clip.").font(.footnote)
                }
            }
            Button("Save draft and review map") {
                do {
                    let json = try scanner.data()
                    saving = true
                    save(json) { success in
                        saving = false
                        if success { dismiss() }
                        else { scanner.problem = "Unable to save locally. Check storage and try again." }
                    }
                } catch { scanner.problem = "Unable to encode scan. Export the video before discarding." }
            }.disabled(saving || scanner.reading)
        }
    }
}
