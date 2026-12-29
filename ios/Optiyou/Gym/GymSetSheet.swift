import SwiftUI

struct GymSetSheet: View {
    let entry: GymSetRequest
    let save: (Double, Int, String) -> Void
    @Environment(\.dismiss) private var dismiss
    @State private var weight = ""
    @State private var reps: Int
    @State private var unit: String
    @FocusState private var editing: Bool

    init(entry: GymSetRequest, save: @escaping (Double, Int, String) -> Void) {
        self.entry = entry
        self.save = save
        _weight = State(initialValue: entry.unloaded ? "0" : "")
        _reps = State(initialValue: entry.target)
        _unit = State(initialValue: entry.unit)
    }

    private var load: Double? {
        guard let value = Double(weight.replacingOccurrences(of: ",", with: ".")),
              value.isFinite, (0...3000).contains(value) else { return nil }
        return value
    }

    var body: some View {
        NavigationStack {
            Form {
                Section {
                    Text(entry.name).font(.title.weight(.semibold))
                    Label("Station \(entry.id) · Set \(entry.number) of \(entry.sets)", systemImage: "dumbbell")
                    Text("Last set here · \(entry.previous)").foregroundStyle(.secondary)
                }
                Section {
                    Picker("Units", selection: $unit) {
                        Text("lb").tag("lb")
                        Text("kg").tag("kg")
                    }.pickerStyle(.segmented)
                    TextField(entry.unloaded ? "Added weight" : entry.perHand ? "Weight per hand" : "Total weight", text: $weight)
                        .keyboardType(.decimalPad).focused($editing)
                        .font(.title2.monospacedDigit())
                    Stepper(value: $reps, in: 1...999) {
                        Text(entry.perSide ? "\(reps) reps per side" : "\(reps) reps")
                    }
                } footer: {
                    Text("Check the load on this station before logging.")
                }
            }
            .navigationTitle("Log set")
            .navigationBarTitleDisplayMode(.inline)
            .toolbar {
                ToolbarItem(placement: .cancellationAction) { Button("Cancel") { dismiss() } }
                ToolbarItem(placement: .confirmationAction) {
                    Button("Save set") {
                        if let load { save(load, reps, unit); dismiss() }
                    }.disabled(load == nil)
                }
            }
            .onAppear { editing = true }
        }
    }
}

#Preview {
    GymSetSheet(entry: .init(id: "D1", ex: "dbs", name: "Dumbbell squat", index: 0, sets: 3,
                            number: 1, target: 8, unit: "lb", previous: "25 lb × 8", perHand: true, perSide: false, unloaded: false)) { _, _, _ in }
}
