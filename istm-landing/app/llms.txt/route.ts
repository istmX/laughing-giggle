import { readFile } from "node:fs/promises";
import path from "node:path";

// Serve the root llms.txt at https://skills.istmx.xyz/llms.txt so any
// agent or crawler can fetch the site's skill inventory as plain text.
export const dynamic = "force-static";

export async function GET() {
  const content = await readFile(path.join(process.cwd(), "llms.txt"), "utf8");

  return new Response(content, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600",
      "Access-Control-Allow-Origin": "*",
    },
  });
}
