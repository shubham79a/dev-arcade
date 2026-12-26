const JUDGE0_URL = process.env.JUDGE0_API_URL || "https://ce.judge0.com";
const JUDGE0_KEY = process.env.JUDGE0_API_KEY; // Optional — only needed for RapidAPI
const JUDGE0_HOST = process.env.JUDGE0_API_HOST; // Optional — only needed for RapidAPI
const JUDGE0_TIMEOUT_MS = 15_000;

export type Judge0Result = {
    stdout: string;
    stderr: string;
    compile_output: string;
    status: { id: number; description: string };
    time: string | null;
    memory: number | null;
};

export class Judge0Error extends Error {
    constructor(public status: number, public details: string) {
        super("Code execution service error");
    }
}

const decode = (value?: string | null) =>
    value ? Buffer.from(value, "base64").toString("utf8") : "";

// Runs code synchronously on Judge0 (wait=true) and returns decoded output
export async function runOnJudge0(
    code: string,
    languageId: number,
    stdin = ""
): Promise<Judge0Result> {
    const headers: Record<string, string> = {
        "Content-Type": "application/json",
    };

    if (JUDGE0_KEY && JUDGE0_HOST) {
        headers["X-RapidAPI-Key"] = JUDGE0_KEY;
        headers["X-RapidAPI-Host"] = JUDGE0_HOST;
    }

    let response: Response;
    try {
        response = await fetch(
            `${JUDGE0_URL}/submissions?base64_encoded=true&wait=true`,
            {
                method: "POST",
                headers,
                signal: AbortSignal.timeout(JUDGE0_TIMEOUT_MS),
                body: JSON.stringify({
                    language_id: languageId,
                    source_code: Buffer.from(code, "utf8").toString("base64"),
                    stdin: Buffer.from(stdin, "utf8").toString("base64"),
                }),
            }
        );
    } catch (error) {
        if (error instanceof DOMException && error.name === "TimeoutError") {
            throw new Judge0Error(504, "Judge0 execution timed out");
        }
        throw new Judge0Error(
            502,
            error instanceof Error ? error.message : "Failed to reach Judge0"
        );
    }

    if (!response.ok) {
        throw new Judge0Error(response.status, await response.text());
    }

    const result = await response.json();

    return {
        stdout: decode(result.stdout),
        stderr: decode(result.stderr),
        compile_output: decode(result.compile_output),
        status: result.status,
        time: result.time,
        memory: result.memory,
    };
}

// Judge0 status id 3 = Accepted (ran without error)
export const JUDGE0_ACCEPTED = 3;
