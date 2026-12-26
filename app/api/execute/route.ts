import { LANGUAGES } from "@/config/languages";
import { Judge0Error, runOnJudge0 } from "@/lib/judge0";
import { parseJsonBody, parsePositiveInt } from "@/lib/validation";
import { currentUser } from "@clerk/nextjs/server";
import { NextRequest, NextResponse } from "next/server";

const MAX_CODE_LENGTH = 100_000;
const MAX_STDIN_LENGTH = 50_000;
const ALLOWED_LANGUAGE_IDS = new Set(
    Object.values(LANGUAGES).map((lang) => lang.judge0Id)
);

export async function POST(req: NextRequest) {
    const [user, body] = await Promise.all([
        currentUser(),
        parseJsonBody<{ code?: unknown; languageId?: unknown; stdin?: unknown }>(req),
    ]);

    const email = user?.primaryEmailAddress?.emailAddress;
    if (!email) {
        return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const code = typeof body?.code === "string" ? body.code : "";
    const languageId = parsePositiveInt(body?.languageId);
    const stdin = typeof body?.stdin === "string" ? body.stdin : "";

    if (!code.trim() || !languageId) {
        return NextResponse.json(
            { error: "Missing required fields: code, languageId" },
            { status: 400 }
        );
    }

    if (!ALLOWED_LANGUAGE_IDS.has(languageId)) {
        return NextResponse.json(
            { error: "Unsupported languageId" },
            { status: 400 }
        );
    }

    if (code.length > MAX_CODE_LENGTH || stdin.length > MAX_STDIN_LENGTH) {
        return NextResponse.json(
            { error: "Code or input exceeds maximum allowed size" },
            { status: 413 }
        );
    }

    try {
        const result = await runOnJudge0(code, languageId, stdin);
        return NextResponse.json(result);
    } catch (error) {
        if (error instanceof Judge0Error) {
            console.error("Judge0 API error:", error.status, error.details);
            return NextResponse.json(
                { error: error.message, details: error.details },
                { status: error.status }
            );
        }
        console.error("Judge0 execution error:", error);
        return NextResponse.json(
            { error: "Failed to execute code. Please try again." },
            { status: 500 }
        );
    }
}
