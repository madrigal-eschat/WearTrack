import { Hono } from 'hono'
import { notificationStore } from '../notifications/store.js'
import { getPublicKey } from '../notifications/sender.js'
import { ValidationError } from '../middleware/errors.js'

export const router = new Hono()

router.get('/vapid-public-key', (c) => {
  return c.json({ publicKey: getPublicKey() })
})

type PushSubscriptionBody = {
  endpoint?: unknown
  keys?: { p256dh?: unknown; auth?: unknown }
} | null

router.post('/subscribe', async (c) => {
  const body = await c.req.json<PushSubscriptionBody>()
  if (
    typeof body?.endpoint !== 'string' ||
    typeof body.keys?.p256dh !== 'string' ||
    typeof body.keys?.auth !== 'string'
  ) {
    throw new ValidationError('Invalid push subscription')
  }
  notificationStore.upsertSubscription(JSON.stringify(body))
  return c.json({ ok: true })
})

router.delete('/subscribe', async (c) => {
  const body = await c.req.json<PushSubscriptionBody>().catch(() => null)
  if (typeof body?.endpoint !== 'string') {
    throw new ValidationError('Missing push subscription endpoint')
  }
  notificationStore.deleteSubscription(body.endpoint)
  return c.json({ ok: true })
})
