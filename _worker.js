// Cloudflare Pages: отдаёт сайт и работает как прокси к расписанию edu.misis.ru по адресу /api/schedule
export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname === '/api/schedule') {
      if (request.method !== 'POST') return new Response('POST only', { status: 405 });
      let body;
      try { body = await request.json(); } catch { return new Response('bad json', { status: 400 }); }
      if (!String(body.method || '').startsWith('ScheduleService.')) return new Response('forbidden', { status: 403 });
      const r = await fetch('https://edu.misis.ru/schedule', {
        method: 'POST',
        headers: { 'content-type': 'text/plain;charset=UTF-8' },
        body: JSON.stringify(body),
      });
      return new Response(await r.text(), { status: r.status, headers: { 'content-type': 'application/json' } });
    }
    return env.ASSETS.fetch(request);
  },
};
