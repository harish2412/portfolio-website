import { existsSync } from "node:fs";
import { join } from "node:path";

export const resumeHref = "/resume.pdf";

// Checked at build time, so dropping public/resume.pdf in and rebuilding turns on the resume links.
export const hasResume = existsSync(join(process.cwd(), "public", "resume.pdf"));
