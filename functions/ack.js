// Plain-text acknowledgement for HPE Instant On (Guest Portal Acknowledgment).
// The body must be exactly this string. no-transform stops Cloudflare compressing it.
export function onRequest({ request }) {
  const q = new URL(request.url).searchParams.get('lang');
  const lang = ['en', 'ar', 'so', 'prs'].includes(q) ? q : 'en';
  return new Response('InstantOn.Acknowledge', {
    status: 200,
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'no-store, no-transform',
      // Show the friendly page a few seconds after the access point has seen the response.
      'Refresh': '3; url=/connected/?lang=' + lang
    }
  });
}
