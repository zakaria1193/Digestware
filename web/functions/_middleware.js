// Cloudflare Pages edge middleware for hostname-based routing on zakariafadli.com
// Handles gcc.zakariafadli.com and binutils.zakariafadli.com.
//
// public/_routes.json limits this function to `/` and `/robots.txt` (every
// other path is served statically, to keep Pages Functions calls low), so the
// cross-project branches below only fire for those paths.

const HOSTS = { gcc: 'gcc.zakariafadli.com', binutils: 'binutils.zakariafadli.com' };

function projectOf(host) {
  if (host.startsWith('binutils.')) return 'binutils';
  if (host.startsWith('gcc.')) return 'gcc';
  return null;
}

export async function onRequest(context) {
  try {
    const url = new URL(context.request.url);
    const project = projectOf(url.hostname);
    if (project) {
      // Permanent, so search engines index /<project>/ and not the bare root.
      if (url.pathname === '/' || url.pathname === '') {
        return Response.redirect(`${url.origin}/${project}/`, 301);
      }
      // robots.txt lists only this host's own sitemap.
      if (url.pathname === '/robots.txt') {
        const res = await context.next();
        const body = (await res.text())
          .split('\n')
          .filter(line => !/^sitemap:/i.test(line) || line.includes(`https://${HOSTS[project]}/`))
          .join('\n');
        const headers = new Headers(res.headers);
        headers.delete('content-length');
        return new Response(body, { status: res.status, headers });
      }
      const other = project === 'gcc' ? 'binutils' : 'gcc';
      if (url.pathname.startsWith(`/${other}`)) {
        return Response.redirect(`https://${HOSTS[other]}${url.pathname}${url.search}`, 301);
      }
    }
  } catch (err) {
    // Fail open if URL parsing fails
  }

  return context.next();
}
