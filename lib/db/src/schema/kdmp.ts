import { pgTable, serial, text, integer, real, timestamp, date } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod/v4";

export const kdmpTable = pgTable("kdmp", {
  id: serial("id").primaryKey(),
  nama: text("nama").notNull(),
  wilayah: text("wilayah").notNull(),
  kecamatan: text("kecamatan").notNull(),
  kelurahan: text("kelurahan").notNull(),
  latitude: real("latitude").notNull(),
  longitude: real("longitude").notNull(),
  status: text("status").notNull().default("aktif"),
  jumlahAnggota: integer("jumlah_anggota").notNull().default(0),
  tanggalBerdiri: date("tanggal_berdiri", { mode: "string" }).notNull(),
  deskripsi: text("deskripsi"),
  kontak: text("kontak"),
  ketua: text("ketua"),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
});

export const insertKdmpSchema = createInsertSchema(kdmpTable).omit({ id: true, createdAt: true });
export type InsertKdmp = z.infer<typeof insertKdmpSchema>;
export type Kdmp = typeof kdmpTable.$inferSelect;
