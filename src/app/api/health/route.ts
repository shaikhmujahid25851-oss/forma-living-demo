export function GET() {
  return Response.json({
    ok: true,
    mode: "demo",
    database: "not-configured"
  });
}
