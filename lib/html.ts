/**
 * Strips legacy outer <body> tags and inline body background/font overrides
 * stored in seeded lesson HTML so content integrates cleanly into dark UI prose.
 */
export function sanitizeLessonHtml(rawHtml?: string | null): string {
    if (!rawHtml) return "";

    return rawHtml
        .replace(/<\/?body[^>]*>/gi, "")
        .replace(/\sstyle=(["'])[^"']*\1/gi, "")
        .trim();
}
