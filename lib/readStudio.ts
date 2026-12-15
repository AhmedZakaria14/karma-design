import { connection } from "next/server";
import { cache } from "react";
import { defaults, siteContent } from "@/data/defaults";
import { base, apikey, endpoint } from "./studio";
export const readStudio = cache(async () => {
  await connection();
  try {
    const res = await fetch(base + endpoint, {
      headers: { apikey },
      cache: "no-store",
      signal: AbortSignal.timeout(4500),
    });
    if (!res.ok) throw Error(String(res.status));
    const [row] = await res.json();
    return {
      body: siteContent(row.body),
      revision: Number(row.revision),
    };
  } catch {
    console.warn("Studio content unavailable, using bundled version");
    return { body: defaults, revision: -1 };
  }
});
