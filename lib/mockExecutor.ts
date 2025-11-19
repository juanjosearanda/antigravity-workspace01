import { Challenge } from "./challenges";

export interface ExecutionResult {
    success: boolean;
    output: string;
    error?: string;
}

export const executeCode = async (code: string, challenge: Challenge): Promise<ExecutionResult> => {
    // Simulate network delay
    await new Promise((resolve) => setTimeout(resolve, 1000));

    // Basic validation: Check if code contains expected keywords from solution or logic
    // This is a very naive mock. In a real app, we'd send this to a Python backend.

    const missingKeywords = challenge.expectedOutputKeywords.filter(keyword => {
        // Check if the keyword (or a simple variation) is likely to be produced or in the code
        // For this mock, we'll check if the code *contains* the logic that would produce it, 
        // or if we can infer it. 
        // Actually, let's just check if the code *looks* like it has the right commands.

        // Mapping keywords to code snippets
        if (keyword === "H") return !code.includes(".h(");
        if (keyword === "CX") return !code.includes(".cx(");
        if (keyword === "M") return !code.includes(".measure");
        return false;
    });

    if (missingKeywords.length > 0) {
        return {
            success: false,
            output: `Execution failed. Missing required operations: ${missingKeywords.join(", ")}.\n\nTraceback (most recent call last):\n  File "main.py", line 10, in <module>\n    assert_circuit_properties()\nAssertionError: Circuit missing required gates.`,
            error: "Circuit validation failed."
        };
    }

    // If it passes basic checks, return a success message with a mock drawing
    let mockOutput = "";
    if (challenge.id === "hello-world") {
        mockOutput = `
     ┌───┐
q_0: ┤ H ├
     └───┘
`;
    } else if (challenge.id === "bell-state") {
        mockOutput = `
      ┌───┐      ░ ┌─┐   
q_0: ─┤ H ├──■───░─┤M├───
      └───┘┌─┴─┐ ░ └╥┘┌─┐
q_1: ──────┤ X ├─░──╫─┤M├
           └───┘ ░  ║ └╥┘
meas: 2/════════════╩══╩═
                    0  1 
    `;
    } else {
        mockOutput = "Circuit drawing not available for this mock.";
    }

    return {
        success: true,
        output: `Job Status: COMPLETED\n\nCircuit Diagram: \n${mockOutput} \n\nOptimization Level: 1\nShots: 1024`
    };
};
