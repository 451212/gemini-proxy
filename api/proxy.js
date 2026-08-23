export const config = {
  runtime: 'edge',
  regions: ['hnd1'] // 日本东京极速节点
};

export default async function handler(req) {
  const url = new URL(req.url);
  url.host = 'generativelanguage.googleapis.com';

  return fetch(url.toString(), {
    method: req.method,
    headers: req.headers,
    body: req.body
  });
}
