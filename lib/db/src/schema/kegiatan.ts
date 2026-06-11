import { pgTable, serial, text, integer, real, timestamp, date } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod/v4";

export const kegiatanTable = pgTable("kegiatan", {
  id: serial("id").primaryKey(),
  nama: text("nama").notNull(),
  jenis: text("jenis").notNull(),
  wilayah: text("wilayah").notNull(),
  lokasi: text("lokasi").notNull(),
  latitude: real("latitude").notNull(),
  longitude: real("longitude").notNull(),
  tanggal: date("tanggal", { mode: "string" }).notNull(),
  status: text("status").notNull().default("direncanakan"),
  peserta: integer("peserta").notNull().default(0),
  deskripsi: text("deskripsi"),
  penyelenggara: text("penyelenggara"),
  sppgId: integer("sppg_id"),
  kdmpId: integer("kdmp_id"),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
});

export const insertKegiatanSchema = createInsertSchema(kegiatanTable).omit({ id: true, createdAt: true });
export type InsertKegiatan = z.infer<typeof insertKegiatanSchema>;
export type Kegiatan = typeof kegiatanTable.$inferSelect;
