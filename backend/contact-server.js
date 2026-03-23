/**
 * @file contact-server.js
 * @description Minimal Node.js HTTP backend to receive contact form submissions from the website.
 * Run with: `node backend/contact-server.js`
 */

const http = require('http')
const { URL } = require('url')

/**
 * @description HTTP port for the contact server.
 */
const PORT = process.env.PORT || 3001

/**
 * @description Sends a JSON response with proper headers and CORS.
 * @param {import('http').ServerResponse} res
 * @param {number} statusCode
 * @param {unknown} payload
 */
const sendJson = (res, statusCode, payload) =&gt; {
  const body = JSON.stringify(payload)
  res.writeHead(statusCode, {
    'Content-Type': 'application/json; charset=utf-8',
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Methods': 'POST, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type',
  })
  res.end(body)
}

/**
 * @description Basic HTTP server handling /api/contact POST requests.
 */
const server = http.createServer((req, res) =&gt; {
  if (!req.url) {
    sendJson(res, 400, { ok: false, error: 'Invalid request' })
    return
  }

  const url = new URL(req.url, `http://localhost:${PORT}`)
  const { pathname } = url

  // CORS preflight
  if (req.method === 'OPTIONS') {
    res.writeHead(204, {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'POST, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type',
    })
    res.end()
    return
  }

  if (req.method === 'POST' &amp;&amp; pathname === '/api/contact') {
    let rawBody = ''

    req.on('data', (chunk) =&gt; {
      rawBody += chunk
      // Simple protection against very large bodies.
      if (rawBody.length &gt; 1e6) {
        req.socket.destroy()
      }
    })

    req.on('end', () =&gt; {
      try {
        /** @type {any} */
        const data = JSON.parse(rawBody || '{}')

        // Very light validation, you can extend this.
        const { name, phone, email, service, company, message, language } = data

        // Log to console; in production, replace with database, email, or CRM integration.
        // eslint-disable-next-line no-console
        console.log('New contact enquiry:', {
          name,
          phone,
          email,
          service,
          company,
          message,
          language,
          receivedAt: new Date().toISOString(),
        })

        sendJson(res, 200, { ok: true })
      } catch (error) {
        // eslint-disable-next-line no-console
        console.error('Failed to parse contact payload:', error)
        sendJson(res, 400, { ok: false, error: 'Invalid JSON payload' })
      }
    })

    return
  }

  sendJson(res, 404, { ok: false, error: 'Not found' })
})

server.listen(PORT, () =&gt; {
  // eslint-disable-next-line no-console
  console.log(`Contact server listening on http://localhost:${PORT}`)
})