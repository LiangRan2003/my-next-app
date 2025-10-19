export async function GET() {
  return new Response(JSON.stringify({ msg: "hello from vercel api" }), {
    headers: { "content-type": "application/json" },
  });
}
