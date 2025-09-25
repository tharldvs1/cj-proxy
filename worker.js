export default {
  async fetch(request) {
    const url = new URL(request.url);
    const page = url.searchParams.get('page') || '1';
    const limit = url.searchParams.get('limit') || '10';
    const apiKey = url.searchParams.get('apiKey');

    if (!apiKey) {
      return new Response(JSON.stringify({ error: 'Missing apiKey' }), {
        status: 400,
        headers: { 'Content-Type': 'application/json' }
      });
    }

    const cjUrl = `https://api.cjdropshipping.com/openapi/v1/product/list?page=${page}&limit=${limit}`;

    try {
      const response = await fetch(cjUrl, {
        method: 'GET',
        headers: {
          'X-API-KEY': apiKey,
          'Content-Type': 'application/json'
        }
      });

      const data = await response.json();
      return new Response(JSON.stringify(data), {
        headers: { 'Content-Type': 'application/json' }
      });
    } catch (error) {
      return new Response(JSON.stringify({ error: error.message }), {
        status: 500,
        headers: { 'Content-Type': 'application/json' }
      });
    }
  }
};
