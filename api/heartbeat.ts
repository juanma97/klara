import { isBeatKind } from './_lib/limit.js'
import { json, withLimit } from './_lib/respond.js'

export async function POST(request: Request): Promise<Response> {
  const body: unknown = await request.json().catch(() => null)
  const type = (body as { type?: unknown } | null)?.type
  if (!isBeatKind(type)) return json({ error: 'type debe ser start, play o exit.' }, 400)
  return withLimit(request, (store, keys, now) => store.beat(keys, type, now))
}
