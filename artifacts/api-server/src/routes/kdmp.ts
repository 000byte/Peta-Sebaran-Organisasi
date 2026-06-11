import { Router, type IRouter } from "express";
import { eq } from "drizzle-orm";
import { db, kdmpTable } from "@workspace/db";
import {
  CreateKdmpBody,
  UpdateKdmpBody,
  GetKdmpParams,
  UpdateKdmpParams,
  DeleteKdmpParams,
  GetKdmpResponse,
  UpdateKdmpResponse,
  ListKdmpResponse,
} from "@workspace/api-zod";

const router: IRouter = Router();

router.get("/kdmp", async (_req, res): Promise<void> => {
  const rows = await db.select().from(kdmpTable).orderBy(kdmpTable.createdAt);
  res.json(ListKdmpResponse.parse(rows));
});

router.post("/kdmp", async (req, res): Promise<void> => {
  const parsed = CreateKdmpBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.message });
    return;
  }
  const [row] = await db.insert(kdmpTable).values(parsed.data).returning();
  res.status(201).json(GetKdmpResponse.parse(row));
});

router.get("/kdmp/:id", async (req, res): Promise<void> => {
  const params = GetKdmpParams.safeParse(req.params);
  if (!params.success) {
    res.status(400).json({ error: params.error.message });
    return;
  }
  const [row] = await db.select().from(kdmpTable).where(eq(kdmpTable.id, params.data.id));
  if (!row) {
    res.status(404).json({ error: "KDMP not found" });
    return;
  }
  res.json(GetKdmpResponse.parse(row));
});

router.patch("/kdmp/:id", async (req, res): Promise<void> => {
  const params = UpdateKdmpParams.safeParse(req.params);
  if (!params.success) {
    res.status(400).json({ error: params.error.message });
    return;
  }
  const parsed = UpdateKdmpBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.message });
    return;
  }
  const [row] = await db.update(kdmpTable).set(parsed.data).where(eq(kdmpTable.id, params.data.id)).returning();
  if (!row) {
    res.status(404).json({ error: "KDMP not found" });
    return;
  }
  res.json(UpdateKdmpResponse.parse(row));
});

router.delete("/kdmp/:id", async (req, res): Promise<void> => {
  const params = DeleteKdmpParams.safeParse(req.params);
  if (!params.success) {
    res.status(400).json({ error: params.error.message });
    return;
  }
  const [row] = await db.delete(kdmpTable).where(eq(kdmpTable.id, params.data.id)).returning();
  if (!row) {
    res.status(404).json({ error: "KDMP not found" });
    return;
  }
  res.sendStatus(204);
});

export default router;
