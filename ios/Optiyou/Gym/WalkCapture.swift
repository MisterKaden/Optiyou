import ARKit
import AVFoundation
import Vision
import SwiftUI

// One local, gravity-aligned coordinate system per pass. The camera looks down -Z.
struct WalkSurvey: Codable {
    struct Read: Codable {
        let point: [Float]?
        let seconds: Double
        let lines: [String]
        let manual: Bool
    }
    var id = UUID().uuidString
    var zone: String
    var level: Int
    var path: [[Float]] = []
    var planes: [[[Float]]] = []
    var observations: [Read] = []
}

private enum WalkGeometry {
    static func planes(_ frame: ARFrame) -> [[[Float]]] {
        frame.anchors.compactMap { anchor -> [[Float]]? in
            guard let plane = anchor as? ARPlaneAnchor, plane.alignment == .vertical else { return nil }
            let vertices = plane.geometry.boundaryVertices.map { vertex -> SIMD2<Float> in
                let v = plane.transform * SIMD4<Float>(vertex, 1)
                return SIMD2(v.x, v.z)
            }
            guard let first = vertices.first,
                  let a = vertices.max(by: { distance($0, first) < distance($1, first) }),
                  let b = vertices.max(by: { distance($0, a) < distance($1, a) }),
                  distance(a, b) > 0.7 else { return nil }
            return [[a.x, a.y], [b.x, b.y]]
        }
    }

    // Median around the centre crosshair. Skip uncertain depth instead of pinning the camera position.
    static func point(_ frame: ARFrame) -> [Float]? {
        guard let depth = frame.sceneDepth else { return nil }
        let map = depth.depthMap
        guard CVPixelBufferGetPixelFormatType(map) == kCVPixelFormatType_DepthFloat32,
              CVPixelBufferLockBaseAddress(map, .readOnly) == kCVReturnSuccess else { return nil }
        defer { CVPixelBufferUnlockBaseAddress(map, .readOnly) }
        guard let base = CVPixelBufferGetBaseAddress(map) else { return nil }
        let w = CVPixelBufferGetWidth(map), h = CVPixelBufferGetHeight(map)
        guard w >= 5, h >= 5 else { return nil }
        let confidence = depth.confidenceMap
        if let confidence, CVPixelBufferLockBaseAddress(confidence, .readOnly) != kCVReturnSuccess { return nil }
        defer { if let confidence { CVPixelBufferUnlockBaseAddress(confidence, .readOnly) } }
        var values = [Float]()
        for y in (h/2 - 2)...(h/2 + 2) {
            let row = base.advanced(by: y * CVPixelBufferGetBytesPerRow(map)).assumingMemoryBound(to: Float.self)
            for x in (w/2 - 2)...(w/2 + 2) {
                if let confidence, let pointer = CVPixelBufferGetBaseAddress(confidence) {
                    let cx = x * CVPixelBufferGetWidth(confidence) / w
                    let cy = y * CVPixelBufferGetHeight(confidence) / h
                    if pointer.load(fromByteOffset: cy * CVPixelBufferGetBytesPerRow(confidence) + cx, as: UInt8.self) == 0 { continue }
                }
                if row[x].isFinite && (0.3...3.5).contains(row[x]) { values.append(row[x]) }
            }
        }
        guard values.count >= 12 else { return nil }
        values.sort()
        guard values[3 * values.count / 4] - values[values.count / 4] < 0.18 else { return nil }
        let world = frame.camera.transform * SIMD4<Float>(0, 0, -values[values.count / 2], 1)
        return [world.x, world.z]
    }
}

// Vision gets one read-only pixel buffer while ARKit continues. No ARFrame leaves the sampling loop.
private final class PlateFrame: @unchecked Sendable {
    let image: CVPixelBuffer
    init(_ image: CVPixelBuffer) { self.image = image }
    func read() -> [String] {
        let request = VNRecognizeTextRequest()
        request.recognitionLevel = .accurate
        request.recognitionLanguages = ["en-US"]
        request.usesLanguageCorrection = false
        request.regionOfInterest = CGRect(x: 0.16, y: 0.35, width: 0.68, height: 0.30)
        let handler = VNImageRequestHandler(cvPixelBuffer: image, orientation: .right, options: [:])
        do { try handler.perform([request]) } catch { return [] }
        return (request.results ?? []).prefix(14).compactMap { result in
            guard let top = result.topCandidates(1).first, top.confidence >= 0.55 else { return nil }
            return String(top.string.prefix(72))
        }
    }
}

@MainActor
private final class WalkMovie {
    let url: URL
    private let writer: AVAssetWriter
    private let input: AVAssetWriterInput
    private let pixels: AVAssetWriterInputPixelBufferAdaptor
    init(url: URL, frame: ARFrame) throws {
        self.url = url
        let writer = try AVAssetWriter(outputURL: url, fileType: .mov)
        let settings: [String: Any] = [
            AVVideoCodecKey: AVVideoCodecType.h264,
            AVVideoWidthKey: CVPixelBufferGetWidth(frame.capturedImage),
            AVVideoHeightKey: CVPixelBufferGetHeight(frame.capturedImage),
            AVVideoCompressionPropertiesKey: [AVVideoAverageBitRateKey: 4_000_000]
        ]
        let input = AVAssetWriterInput(mediaType: .video, outputSettings: settings)
        input.expectsMediaDataInRealTime = true
        input.transform = CGAffineTransform(rotationAngle: .pi / 2)
        let adaptor = AVAssetWriterInputPixelBufferAdaptor(assetWriterInput: input, sourcePixelBufferAttributes: nil)
        guard writer.canAdd(input) else { throw CocoaError(.fileWriteUnknown) }
        writer.add(input)
        guard writer.startWriting() else { throw CocoaError(.fileWriteUnknown) }
        writer.startSession(atSourceTime: .zero)
        self.writer = writer
        self.input = input
        self.pixels = adaptor
    }

    func append(_ frame: ARFrame, seconds: Double) -> Bool {
        guard writer.status == .writing else { return false }
        guard input.isReadyForMoreMediaData else { return true }
        return pixels.append(frame.capturedImage, withPresentationTime: CMTime(seconds: seconds, preferredTimescale: 600))
    }

    func finish(_ completion: @escaping @MainActor (Bool) -> Void) {
        input.markAsFinished()
        writer.finishWriting { [self] in
            Task { @MainActor in completion(self.writer.status == .completed) }
        }
    }

    func cancel() {
        if writer.status == .writing { writer.cancelWriting() }
        try? FileManager.default.removeItem(at: url)
    }
}

@MainActor @Observable
final class WalkCapture {
    enum Phase { case setup, starting, capturing, finishing, review }
    var phase = Phase.setup
    var level = 1
    var zone = ""
    var approved = false
    var clipEnabled = false
    var status = ""
    var clip: URL?
    var elapsed = 0
    var marks = 0
    var reads = 0
    var problem: String?
    var reading = false
    let lidar = ARWorldTrackingConfiguration.supportsFrameSemantics(.sceneDepth)
    @ObservationIgnored let view = ARSCNView(frame: .zero)
    @ObservationIgnored private var survey = WalkSurvey(zone: "", level: 1)
    @ObservationIgnored private var sampling: Task<Void, Never>?
    @ObservationIgnored private var movie: WalkMovie?
    @ObservationIgnored private var startTime: Double?
    @ObservationIgnored private var lastRead = -1.0
    @ObservationIgnored private var lastFrame = -1.0
    @ObservationIgnored private var previousPlaneSample = -1.0
    @ObservationIgnored private var failure = false

    func begin() async {
        guard approved, phase == .setup, !zone.trimmingCharacters(in: .whitespacesAndNewlines).isEmpty else { return }
        guard ARWorldTrackingConfiguration.isSupported else {
            problem = "Walkthroughs require an ARKit-capable iPhone."
            return
        }
        phase = .starting
        guard await AVCaptureDevice.requestAccess(for: .video) else {
            problem = "Allow camera access in Settings to scan."
            phase = .setup
            return
        }
        guard phase == .starting, UIApplication.shared.applicationState == .active else { phase = .setup; return }
        survey = WalkSurvey(zone: String(zone.prefix(60)), level: level)
        let config = ARWorldTrackingConfiguration()
        config.planeDetection = [.vertical, .horizontal]
        if lidar { config.frameSemantics.insert(.sceneDepth) }
        view.session.run(config, options: [.resetTracking, .removeExistingAnchors])
        phase = .capturing
        status = "Move slowly to start tracking"
        sampling = Task { [weak self] in
            var missed = 0
            while !Task.isCancelled {
                if let frame = self?.view.session.currentFrame, frame.timestamp != self?.lastFrame {
                    missed = 0
                    self?.sample(frame)
                } else { missed += 1 }
                if missed > 100 { self?.stop("Camera interrupted. Review the partial scan."); return }
                try? await Task.sleep(for: .milliseconds(80))
            }
        }
    }

    private func sample(_ frame: ARFrame) {
        guard phase == .capturing else { return }
        lastFrame = frame.timestamp
        if startTime == nil { startTime = frame.timestamp }
        let time = frame.timestamp - (startTime ?? frame.timestamp)
        elapsed = Int(time)
        if time >= 180 { stop("Three-minute zone complete. Start a new pass for the next area."); return }
        if clipEnabled && !failure {
            if movie == nil {
                let url = FileManager.default.temporaryDirectory.appendingPathComponent("Optiyou-" + survey.id + ".mov")
                movie = try? WalkMovie(url: url, frame: frame)
            }
            if movie?.append(frame, seconds: time) != true {
                movie?.cancel()
                movie = nil
                failure = true
                problem = "Movie unavailable. The scan is still running."
            }
        }
        guard case .normal = frame.camera.trackingState else { status = "Tracking limited · pause and hold steady"; return }
        let p = frame.camera.transform.columns.3
        if let last = survey.path.last, hypotf(p.x-last[0], p.z-last[1]) < 0.12 {
            // No path vertex needed while standing in front of the same machine.
        } else { survey.path.append([p.x,p.z]) }
        if time - previousPlaneSample >= 0.9 {
            survey.planes = WalkGeometry.planes(frame)
            previousPlaneSample = time
        }
        guard time - lastRead > 0.75, !reading else { return }
        lastRead = time
        let point = WalkGeometry.point(frame)
        let plate = PlateFrame(frame.capturedImage)
        reading = true
        Task { [weak self] in
            let lines = await Task.detached(priority: .userInitiated) { plate.read() }.value
            guard let self else { return }
            self.reading = false
            guard self.phase == .capturing || self.phase == .finishing else { return }
            if !lines.isEmpty {
                self.survey.observations.append(.init(point: point, seconds: time, lines: lines, manual: false))
                self.reads += 1
                self.status = point == nil ? "Text read · position unknown" : "Text read · location estimated"
            } else { self.status = "Centre a machine label and hold steady" }
        }
    }

    func mark() {
        guard phase == .capturing, let frame = view.session.currentFrame,
              case .normal = frame.camera.trackingState else { status = "Wait for normal tracking"; return }
        let point = WalkGeometry.point(frame)
        survey.observations.append(.init(point: point, seconds: frame.timestamp - (startTime ?? frame.timestamp), lines: [], manual: true))
        marks += 1
        status = point == nil ? "Manual entry · position unknown" : "Manual pin added"
    }

    func stop(_ message: String? = nil) {
        if phase == .starting { phase = .setup; return }
        guard phase == .capturing else { return }
        phase = .finishing
        sampling?.cancel()
        view.session.pause()
        if let message { problem = message }
        guard let movie else { phase = .review; return }
        movie.finish { [weak self] ok in
            guard let self else { return }
            if ok { self.clip = movie.url }
            else {
                self.problem = "The video could not be saved. Your scan is available."
                movie.cancel()
            }
            self.movie = nil
            self.phase = .review
        }
    }

    func data() throws -> String {
        String(decoding: try JSONEncoder().encode(survey), as: UTF8.self)
    }

    func cleanUp() {
        sampling?.cancel()
        view.session.pause()
        if let clip { try? FileManager.default.removeItem(at: clip) }
        if phase == .capturing { movie?.cancel() }
    }
}
