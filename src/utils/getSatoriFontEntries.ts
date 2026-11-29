import { readFileSync } from "node:fs";
import { join } from "node:path";
import type { FontData } from "astro:assets";
import { experimental_getFontFileURL, fontData } from "astro:assets";
import { getFontPathByWeight } from "./getFontPathByWeight";

type SatoriFontEntry = {
  name: string;
  data: ArrayBuffer;
  weight: 400 | 700;
  style: "normal";
};

const PRIMARY_FAMILY = "Google Sans Code";
const CJK_FAMILY = "Noto Sans SC";

// Local CJK fonts so OG rendering never depends on network access at build
// time (remote font fetches are unreliable on some networks).
const CJK_FONT_FILES: { file: string; weight: 400 | 700 }[] = [
  { file: "NotoSansSC-chinese-simplified-400-normal.woff", weight: 400 },
  { file: "NotoSansSC-chinese-simplified-700-normal.woff", weight: 700 },
];

type FontDataRecord = Record<string, FontData[]>;

function toArrayBuffer(buffer: Buffer): ArrayBuffer {
  return buffer.buffer.slice(
    buffer.byteOffset,
    buffer.byteOffset + buffer.byteLength
  ) as ArrayBuffer;
}

/**
 * Builds the satori font list for OG image rendering: the primary UI font
 * plus the local CJK fallback so Chinese titles/descriptions don't render
 * as missing glyphs. Satori picks the first font containing each glyph, so
 * Latin text keeps using the primary family and Chinese falls through to
 * Noto Sans SC.
 */
export async function getSatoriFontEntries(
  url: URL
): Promise<SatoriFontEntry[]> {
  const allFontData = fontData as unknown as FontDataRecord;
  const primaryFonts: FontData[] = allFontData["--font-google-sans-code"] ?? [];
  const regularFontPath = getFontPathByWeight(primaryFonts, 400);
  const boldFontPath = getFontPathByWeight(primaryFonts, 700);

  if (regularFontPath === undefined || boldFontPath === undefined) {
    throw new Error("Cannot find the font path.");
  }

  const primaryEntries: SatoriFontEntry[] = await Promise.all(
    [regularFontPath, boldFontPath].map(async (path, index) => ({
      name: PRIMARY_FAMILY,
      data: await fetch(experimental_getFontFileURL(path, url)).then(res =>
        res.arrayBuffer()
      ),
      weight: index === 0 ? (400 as const) : (700 as const),
      style: "normal" as const,
    }))
  );

  const cjkEntries: SatoriFontEntry[] = [];
  for (const { file, weight } of CJK_FONT_FILES) {
    try {
      const buffer = readFileSync(
        join(process.cwd(), "src", "assets", "fonts", file)
      );
      cjkEntries.push({
        name: CJK_FAMILY,
        data: toArrayBuffer(buffer),
        weight,
        style: "normal",
      });
    } catch {
      // A missing CJK file only degrades Chinese glyphs in OG images.
    }
  }

  return [...primaryEntries, ...cjkEntries];
}
