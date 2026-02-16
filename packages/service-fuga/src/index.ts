import { Hono } from 'hono'
import { hoge } from '@jo-mine/sample-micro-services-hoge'

const app = new Hono().get('/', (c) => {
  return c.text('Hello Hono!')
}).get('/ping', (c) => {
  return c.json({ "message": "pong", "hoge": hoge() })
})

export type App = typeof app
export default app
