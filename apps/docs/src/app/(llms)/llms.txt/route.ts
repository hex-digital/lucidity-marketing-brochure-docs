import { docsLlmsTxt } from '@/lib/llms-txt';

export const revalidate = false;

export function GET() {
  return new Response(docsLlmsTxt(), {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
}
