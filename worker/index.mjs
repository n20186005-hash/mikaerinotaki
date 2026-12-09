const canonicalHost = 'mikaerinotaki.com';

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if ((url.hostname === canonicalHost || url.hostname === `www.${canonicalHost}`) &&
        (url.protocol !== 'https:' || url.hostname !== canonicalHost)) {
      url.protocol = 'https:';
      url.host = canonicalHost;
      return Response.redirect(url.toString(), 301);
    }
    return env.ASSETS.fetch(request);
  },
};
