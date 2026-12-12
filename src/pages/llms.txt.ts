import type { APIRoute } from "astro";
import { llmsTxt } from "../lib/llms";

/** A plain-text map of the site for AI assistants (llmstxt.org): what OpenDoo is, every action and every help question. */
export const GET: APIRoute = async () => new Response(await llmsTxt(false), { headers: { "Content-Type": "text/plain; charset=utf-8" } });
