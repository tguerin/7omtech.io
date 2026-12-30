/**
 * Sends French browsers to the French page of the studio and of each game, unless the visitor chose English with the
 * switch (cookie nf_lang). Not a rule with `Language=fr` in netlify.toml: Netlify caches the answer of such a rule
 * without the language, and serves it to everyone.
 * The legal pages are left out: the stores link to each language, and the link must open that one.
 */
export default (request, context) => {
  const chosen = context.cookies.get("nf_lang");
  const french = chosen ? chosen === "fr" : /^\s*fr\b/i.test(request.headers.get("accept-language") ?? "");
  if (!french) return;
  const url = new URL(request.url);
  url.pathname = `/fr${url.pathname.replace(/\/?$/, "/")}`;
  return new Response(null, { status: 302, headers: { location: url.href, "cache-control": "private, no-store", vary: "Accept-Language, Cookie" } });
};

export const config = { path: ["/studio", "/studio/", "/games/:game", "/games/:game/"] };
