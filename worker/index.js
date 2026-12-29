// Serves wifi.islamicfamily.ca on plain http for the HPE Instant On captive portal.
// (Cloudflare Pages redirects http to https, which hides responses from the access point.)
export default {
  async fetch(request) {
    const url = new URL(request.url);
    if (url.pathname === '/ack') {
      // The access point can only read the response on plain http. Browsers that
      // upgraded to https fall back to http when redirected there.
      if (url.protocol === 'https:') {
        return new Response(null, { status: 302, headers: {
          'Location': 'http://' + url.host + url.pathname + url.search,
          'Cache-Control': 'no-store'
        } });
      }
      return new Response('InstantOn.Acknowledge', {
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
