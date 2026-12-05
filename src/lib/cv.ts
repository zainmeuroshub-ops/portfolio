import "server-only";
import { stat } from "node:fs/promises";
import path from "node:path";
import { profile } from "./data";
import { formatBytes } from "./utils";

/** Size of the real CV in /public, or null if the file isn't there yet. */
export async function getCvSize(): Promise<string | null> {
  try {
    const s = await stat(path.join(process.cwd(), "public", profile.cv.href));
    return s.isFile() ? formatBytes(s.size) : null;
  } catch {
    return null;
  }
}
