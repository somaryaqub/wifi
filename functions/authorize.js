// Diagnostic only. This does NOT authorize Wi-Fi access.
export async function onRequest() {
  return new Response("Portal authorization endpoint is online.", {
    status: 200,
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "no-store"
    }
  });
}
