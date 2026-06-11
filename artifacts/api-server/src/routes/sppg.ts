import { Router, type IRouter } from "express";
import { eq } from "drizzle-orm";
import { db, sppgTable } from "@workspace/db";
import {
  CreateSppgBody,
  UpdateSppgBody,
  GetSppgParams,
  UpdateSppgParams,
  DeleteSppgParams,
  GetSppgResponse,
  UpdateSppgResponse,
  ListSppgResponse,
} from "@workspace/api-zod";

const router: IRouter = Router();

router.get("/sppg", async (_req, res): Promise<void> => {
  const rows = await db.select().from(sppgTable).orderBy(sppgTable.createdAt);
  res.json(ListSppgResponse.parse(rows));
});

router.post("/sppg", async (req, res): Promise<void> => {
  const parsed = CreateSppgBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.message });
    return;
  }
  const [row] = await db.insert(sppgTable).values(parsed.data).returning();
  res.status(201).json(GetSppgResponse.parse(row));
});

router.get("/sppg/:id", async (req, res): Promise<void> => {
  const params = GetSppgParams.safeParse(req.params);
  if (!params.success) {
    res.status(400).json({ error: params.error.message });
    return;
  }
  const [row] = await db.select().from(sppgTable).where(eq(sppgTable.id, params.data.id));
  if (!row) {
    res.status(404).json({ error: "SPPG not found" });
    return;
  }
  res.json(GetSppgResponse.parse(row));
});

router.patch("/sppg/:id", async (req, res): Promise<void> => {
  const params = UpdateSppgParams.safeParse(req.params);
  if (!params.success) {
    res.status(400).json({ error: params.error.message });
    return;
  }
  const parsed = UpdateSppgBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.message });
    return;
  }
  const [row] = await db.update(sppgTable).set(parsed.data).where(eq(sppgTable.id, params.data.id)).returning();
  if (!row) {
    res.status(404).json({ error: "SPPG not found" });
    return;
  }
  res.json(UpdateSppgResponse.parse(row));
});

router.delete("/sppg/:id", async (req, res): Promise<void> => {
  const params = DeleteSppgParams.safeParse(req.params);
  if (!params.success) {
    res.status(400).json({ error: params.error.message });
    return;
  }
  const [row] = await db.delete(sppgTable).where(eq(sppgTable.id, params.data.id)).returning();
  if (!row) {
    res.status(404).json({ error: "SPPG not found" });
    return;
  }
  res.sendStatus(204);
});

export default router;
