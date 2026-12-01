// Victor Autocore - email open tracking pixel.
// Serves a real 1x1 transparent GIF and logs the open to the Google Sheet bridge.
var LOG_URL = 'https://script.google.com/macros/s/AKfycbyP0B-YB1HEjz3XDrpMQ93n4Slss7RYW9Mv_SnIbXncX8_3yALkmA0hb9T5cZEsDzDBtw/exec';
var GIF = Buffer.from('R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7', 'base64');

export default async function handler(req, res) {
  var id = (req.query && req.query.id) || 'unknown';
  var ua = req.headers['user-agent'] || '';
  try {
    var u = LOG_URL + '?id=' + encodeURIComponent(id) + '&ua=' + encodeURIComponent(ua) + '&src=site';
    await fetch(u, { redirect: 'follow' });
  } catch (e) { /* logging must never block the image */ }
  res.setHeader('Content-Type', 'image/gif');
  res.setHeader('Cache-Control', 'no-store, no-cache, must-revalidate, private');
  res.setHeader('Pragma', 'no-cache');
  res.setHeader('Expires', '0');
  res.status(200).send(GIF);
}
