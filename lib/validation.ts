import type { NextRequest } from "next/server";

/**
 * Parses a positive safe integer from route inputs or query parameters.
 * Returns null for missing, NaN, non-integer, or non-positive values.
 */
export function parsePositiveInt(value: unknown): number | null {
    if (typeof value === "number") {
        return Number.isSafeInteger(value) && value > 0 ? value : null;
    }
    if (typeof value === "string") {
        const trimmed = value.trim();
        if (!/^\d+$/.test(trimmed)) return null;
        const parsed = Number(trimmed);
        return Number.isSafeInteger(parsed) && parsed > 0 ? parsed : null;
    }
    return null;
}

/**
 * Safely parses a JSON request body without throwing on malformed payloads.
 */
export async function parseJsonBody<T = Record<string, unknown>>(
    req: NextRequest
): Promise<T | null> {
    try {
        const parsed = await req.json();
        if (parsed && typeof parsed === "object") {
            return parsed as T;
        }
        return null;
    } catch {
        return null;
    }
}
