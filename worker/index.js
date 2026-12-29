// Serves wifi.islamicfamily.ca on plain http for the HPE Instant On captive portal.
// (Cloudflare Pages redirects http to https, which hides responses from the access point.)
export default {
  async fetch(request) {
    const url = new URL(request.url);
    if (url.pathname === '/ack') {
      return new Response('Aruba.InstantOn.Acknowledge', {
        headers: {
          'Content-Type': 'text/plain; charset=utf-8',
          'Cache-Control': 'no-store, no-transform',
          'Refresh': '1; url=https://islamicfamily.ca/'
        }
      });
    }
    const target = 'https://wifi-brf.pages.dev' + url.pathname + url.search;
    return fetch(new Request(target, request));
  }
};
