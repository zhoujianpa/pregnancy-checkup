import { suzhouMaternal } from './data/suzhou-maternal';
import { hospitals } from './data/hospitals';

export default {
  async fetch(request: Request): Promise<Response> {
    const url = new URL(request.url);
    const path = url.pathname;

    const headers = {
      'Content-Type': 'application/json',
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'GET, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type',
    };

    if (request.method === 'OPTIONS') {
      return new Response(null, { status: 204, headers });
    }

    try {
      // GET /api/hospitals
      if (path === '/api/hospitals') {
        return new Response(JSON.stringify(hospitals), { headers });
      }

      // GET /api/hospitals/:id
      const hospitalMatch = path.match(/^\/api\/hospitals\/(.+)$/);
      if (hospitalMatch) {
        const id = hospitalMatch[1];
        if (id === 'suzhou-maternal') {
          return new Response(JSON.stringify(suzhouMaternal), { headers });
        }
        return new Response(JSON.stringify({ error: 'Hospital not found' }), {
          status: 404,
          headers,
        });
      }

      // GET /api/scrape — trigger manual scrape
      if (path === '/api/scrape') {
        const result = await runScraper();
        return new Response(JSON.stringify(result), { headers });
      }

      return new Response(JSON.stringify({ error: 'Not found' }), {
        status: 404,
        headers,
      });
    } catch (error) {
      return new Response(
        JSON.stringify({ error: 'Internal server error', message: String(error) }),
        { status: 500, headers },
      );
    }
  },
};

async function runScraper() {
  const results = [];

  // Scrape Suzhou Maternal Hospital
  try {
    const response = await fetch('http://smh.cc/home2020/page/scientific/detail.html?category=', {
      headers: {
        'User-Agent': 'Mozilla/5.0 (compatible; PregnancyCheckupBot/1.0)',
      },
    });

    if (!response.ok) {
      results.push({
        hospital: 'suzhou-maternal',
        status: 'error',
        message: `HTTP ${response.status}`,
        timestamp: new Date().toISOString(),
      });
    } else {
      const html = await response.text();
      results.push({
        hospital: 'suzhou-maternal',
        status: 'success',
        contentLength: html.length,
        timestamp: new Date().toISOString(),
        note: 'Page fetched. Manual review needed for content extraction.',
      });
    }
  } catch (error) {
    results.push({
      hospital: 'suzhou-maternal',
      status: 'error',
      message: String(error),
      timestamp: new Date().toISOString(),
    });
  }

  return results;
}