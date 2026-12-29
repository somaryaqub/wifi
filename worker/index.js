// Serves wifi.islamicfamily.ca on plain http for the HPE Instant On captive portal.
// (Cloudflare Pages redirects http to https, which hides responses from the access point.)
export default {
  async fetch(request) {
    const url = new URL(request.url);
    // The access point looks for the string in the portal page itself, as it loads.
    // It must be uncompressed (no-transform) and on plain http.
    if (url.pathname === '/') {
      const page = await fetch('https://wifi-brf.pages.dev/' + url.search);
      const html = (await page.text()).replace(/<body[^>]*>/, m => m + '<div hidden>Aruba.InstantOn.Acknowledge</div>')
        .replace(/^<!doctype html>/i, m => m + '<!-- Aruba.InstantOn.Acknowledge -->');
      return new Response(html, { headers: {
        'Content-Type': 'text/html; charset=utf-8',
        'Cache-Control': 'no-store, no-transform'
      } });
    }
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
