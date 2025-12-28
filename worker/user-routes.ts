import { Hono } from "hono";
import type { Env } from './core-utils';
import { UserEntity } from "./entities";
import { ok, bad, isStr } from './core-utils';
export function userRoutes(app: Hono<{ Bindings: Env }>) {
  app.get('/api/test', (c) => c.json({ success: true, data: { name: 'Math Clash API' }}));
  // USERS / AUTH SIMULATION
  app.get('/api/users', async (c) => {
    await UserEntity.ensureSeed(c.env);
    const page = await UserEntity.list(c.env);
    return ok(c, page);
  });
  app.post('/api/users', async (c) => {
    const { name } = (await c.req.json()) as { name?: string };
    if (!name?.trim()) return bad(c, 'name required');
    // For demo, we just create or return a user
    const id = crypto.randomUUID();
    const newUser = await UserEntity.create(c.env, { id, name: name.trim() });
    return ok(c, newUser);
  });
  app.post('/api/auth/login', async (c) => {
    const { name } = (await c.req.json()) as { name?: string };
    if (!name) return bad(c, 'name required');
    // In a real app, we'd check passwords. Here we just find/create user.
    const users = await UserEntity.list(c.env);
    const user = users.items.find(u => u.name.toLowerCase() === name.toLowerCase());
    if (user) return ok(c, user);
    return bad(c, 'User not found');
  });
  app.delete('/api/users/:id', async (c) => ok(c, { id: c.req.param('id'), deleted: await UserEntity.delete(c.env, c.req.param('id')) }));
}