/**
 * Host half of the Liquid Glass theme bundle.
 *
 * Stores the chosen palette variant (ice | warm) in $DSH_HOME/liquid-glass.json
 * and serves it to the client through a tiny same-origin JSON API, so the
 * choice survives restarts and different Web GUI ports. All styling lives in
 * the Client module.
 */
import { mkdirSync, readFileSync, renameSync, writeFileSync } from 'node:fs'
import { homedir } from 'node:os'
import { dirname, join } from 'node:path'

export const name = 'liquid-glass'
export const inject = ['webServer']

function storePath() {
  const home = process.env.DSH_HOME && process.env.DSH_HOME.trim() ? process.env.DSH_HOME.trim() : join(homedir(), '.dsh')
  return join(home, 'liquid-glass.json')
}

function readVariant() {
  try {
    const parsed = JSON.parse(readFileSync(storePath(), 'utf8'))
    return parsed && parsed.variant === 'warm' ? 'warm' : 'ice'
  } catch {
    return 'ice'
  }
}

function writeVariant(variant) {
  const file = storePath()
  mkdirSync(dirname(file), { recursive: true })
  const temp = file + '.tmp'
  writeFileSync(temp, JSON.stringify({ variant }) + '\n', 'utf8')
  renameSync(temp, file)
}

function sendJson(res, status, payload) {
  res.writeHead(status, { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store' })
  res.end(JSON.stringify(payload))
}

export function apply(ctx) {
  ctx.effect(
    () => ctx.webServer.register({
      kind: 'prefix',
      path: '/liquid-glass',
      handler: async (req, res) => {
        try {
          const pathname = String(req.url ?? '').split('?')[0].replace(/\/+$/, '')
          if (pathname.endsWith('/api/variant')) {
            if (req.method === 'GET') {
              sendJson(res, 200, { ok: true, variant: readVariant() })
              return
            }
            if (req.method === 'POST') {
              const chunks = []
              for await (const chunk of req) chunks.push(chunk)
              let body = {}
              try { body = JSON.parse(Buffer.concat(chunks).toString('utf8') || '{}') } catch {}
              if (body.variant !== 'ice' && body.variant !== 'warm') {
                sendJson(res, 400, { ok: false, error: 'variant must be "ice" or "warm"' })
                return
              }
              writeVariant(body.variant)
              sendJson(res, 200, { ok: true, variant: body.variant })
              return
            }
          }
          sendJson(res, 404, { ok: false, error: 'unknown liquid-glass endpoint' })
        } catch (error) {
          sendJson(res, 500, { ok: false, error: String(error && error.message ? error.message : error) })
        }
      },
    }),
    'liquid-glass: palette variant API',
  )
}
