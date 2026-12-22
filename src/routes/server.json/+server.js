import metadata from "../../../server.json";

export function GET() {
  return Response.json(metadata, { headers: { "Cache-Control": "public, max-age=3600" } });
}
