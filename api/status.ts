import { withLimit } from './_lib/respond.js'

export function GET(request: Request): Promise<Response> {
  return withLimit(request, (store, keys, now) => store.read(keys, now))
}
