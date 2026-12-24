import { analyze } from "@/lib/analyze";
import { explainFailure, failureForLog } from "@/lib/failure";
import { featureRecords } from "@/lib/features";
import { parseRequest } from "@/lib/request";

export const maxDuration = 300;

function bad(message: string, status = 400) {
  return Response.json({ error: message }, { status });
}

export async function POST(req: Request) {
  // Unreadable JSON becomes null, which parseRequest refuses with a message.
  const parsed = parseRequest(await req.json().catch(() => null), featureRecords);
  if ("error" in parsed) return bad(parsed.error);
  const { idea, records, pasted } = parsed;

  try {
    const result = await analyze(idea, records, pasted);
    return Response.json({ ...result, recordCount: records.length });
  } catch (err) {
    console.error("analyze failed", failureForLog(err));
    const { message, status } = explainFailure(err, Boolean(process.env.VERCEL));
    return bad(message, status);
  }
}
