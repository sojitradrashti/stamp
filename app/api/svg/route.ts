export async function GET(req: Request) {

  const { searchParams } = new URL(req.url);
  const url = searchParams.get("url");

  if (!url) {
    return new Response("Missing URL", { status: 400 });
  }

  const res = await fetch(url);

  const svg = await res.text();

  return new Response(svg, {
    headers: {
      "Content-Type": "image/svg+xml",
      "Access-Control-Allow-Origin": "*"
    }
  });
}