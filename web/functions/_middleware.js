// Cloudflare Pages edge middleware for hostname-based routing on zakariafadli.com
// Handles gcc.zakariafadli.com and binutils.zakariafadli.com

export async function onRequest(context) {
  try {
    const url = new URL(context.request.url);
    const host = url.hostname;

    if (host.startsWith('binutils.')) {
      if (url.pathname === '/' || url.pathname === '') {
        return Response.redirect(`${url.origin}/binutils/`, 302);
      }
      if (url.pathname.startsWith('/gcc')) {
        return Response.redirect(`https://gcc.zakariafadli.com${url.pathname}${url.search}`, 301);
      }
    } else if (host.startsWith('gcc.')) {
      if (url.pathname === '/' || url.pathname === '') {
        return Response.redirect(`${url.origin}/gcc/`, 302);
      }
      if (url.pathname.startsWith('/binutils')) {
        return Response.redirect(`https://binutils.zakariafadli.com${url.pathname}${url.search}`, 301);
      }
    }
  } catch (err) {
    // Fail open if URL parsing fails
  }

  return context.next();
}
