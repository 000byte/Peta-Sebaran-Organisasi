import { Router, type IRouter } from "express";
import { eq } from "drizzle-orm";
import { db, kegiatanTable } from "@workspace/db";
import {
  CreateKegiatanBody,
  UpdateKegiatanBody,
  GetKegiatanParams,
  UpdateKegiatanParams,
  DeleteKegiatanParams,
  GetKegiatanResponse,
  UpdateKegiatanResponse,
  ListKegiatanResponse,
} from "@workspace/api-zod";

const router: IRouter = Router();

router.get("/kegiatan", async (_req, res): Promise<void> => {
  const rows = await db.select().from(kegiatanTable).orderBy(kegiatanTable.tanggal);
  res.json(ListKegiatanResponse.parse(rows));
});

router.post("/kegiatan", async (req, res): Promise<void> => {
  const parsed = CreateKegiatanBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.message });
    return;
  }
  const [row] = await db.insert(kegiatanTable).values(parsed.data).returning();
  res.status(201).json(GetKegiatanResponse.parse(row));
});

router.get("/kegiatan/:id", async (req, res): Promise<void> => {
  const params = GetKegiatanParams.safeParse(req.params);
  if (!params.success) {
    res.status(400).json({ error: params.error.message });
    return;
  }
  const [row] = await db.select().from(kegiatanTable).where(eq(kegiatanTable.id, params.data.id));
  if (!row) {
    res.status(404).json({ error: "Kegiatan not found" });
    return;
  }
  res.json(GetKegiatanResponse.parse(row));
});

router.patch("/kegiatan/:id", async (req, res): Promise<void> => {
  const params = UpdateKegiatanParams.safeParse(req.params);
  if (!params.success) {
    res.status(400).json({ error: params.error.message });
    return;
  }
  const parsed = UpdateKegiatanBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.message });
    return;
  }
  const [row] = await db.update(kegiatanTable).set(parsed.data).where(eq(kegiatanTable.id, params.data.id)).returning();
  if (!row) {
    res.status(404).json({ error: "Kegiatan not found" });
    return;
  }
  res.json(UpdateKegiatanResponse.parse(row));
});

router.delete("/kegiatan/:id", async (req, res): Promise<void> => {
  const params = DeleteKegiatanParams.safeParse(req.params);
  if (!params.success) {
    res.status(400).json({ error: params.error.message });
    return;
  }
  const [row] = await db.delete(kegiatanTable).where(eq(kegiatanTable.id, params.data.id)).returning();
  if (!row) {
    res.status(404).json({ error: "Kegiatan not found" });
    return;
  }
  res.sendStatus(204);
});

export default router;
