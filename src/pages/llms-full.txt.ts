import type { APIRoute } from "astro";
import { llmsTxt } from "../lib/llms";

/** /llms.txt with each action's full text and each help answer, for assistants that read a whole site in one file. */
export const GET: APIRoute = async () => new Response(await llmsTxt(true), { headers: { "Content-Type": "text/plain; charset=utf-8" } });
