export interface Challenge {
    id: string;
    title: string;
    description: string;
    starterCode: string;
    solutionCode: string;
    hints: string[];
    expectedOutputKeywords: string[];
}

export const challenges: Challenge[] = [
    {
        id: "hello-world",
        title: "Hello Quantum World",
        description: "Welcome to Quantum Computing! Your first task is to create a simple quantum circuit. \n\n1. Import `QuantumCircuit` from `qiskit`.\n2. Create a quantum circuit with 1 qubit.\n3. Apply a Hadamard gate (H-gate) to the qubit.\n4. Draw the circuit.",
        starterCode: `# Import necessary libraries
from qiskit import QuantumCircuit

# Create a Quantum Circuit with 1 qubit
qc = QuantumCircuit(1)

# Apply H-gate to the first qubit (qubit 0)
# Your code here

# Draw the circuit
print(qc.draw())
`,
        solutionCode: `from qiskit import QuantumCircuit
qc = QuantumCircuit(1)
qc.h(0)
print(qc.draw())`,
        hints: [
            "Use `qc.h(0)` to apply a Hadamard gate.",
            "Ensure you are applying it to the correct qubit index (0)."
        ],
        expectedOutputKeywords: ["q0", "H"]
    },
    {
        id: "bell-state",
        title: "Creating a Bell State",
        description: "A Bell state is a specific quantum state of two qubits that represents the simplest example of quantum entanglement.\n\n1. Create a circuit with 2 qubits.\n2. Apply an H-gate to qubit 0.\n3. Apply a CNOT gate (cx) with control qubit 0 and target qubit 1.\n4. Measure both qubits.",
        starterCode: `from qiskit import QuantumCircuit

# Create a Quantum Circuit with 2 qubits
qc = QuantumCircuit(2)

# Apply H-gate to qubit 0
qc.h(0)

# Apply CNOT gate (control=0, target=1)
# Your code here

# Measure all qubits
qc.measure_all()

print(qc.draw())`,
        solutionCode: `from qiskit import QuantumCircuit
qc = QuantumCircuit(2)
qc.h(0)
qc.cx(0, 1)
qc.measure_all()
print(qc.draw())`,
        hints: [
            "Use `qc.cx(0, 1)` for the CNOT gate.",
            "Make sure to measure using `qc.measure_all()` at the end."
        ],
        expectedOutputKeywords: ["CX", "H", "M"]
    }
];
