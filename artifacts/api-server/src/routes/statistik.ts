import { Router, type IRouter } from "express";
import { sql, eq } from "drizzle-orm";
import { db, sppgTable, kdmpTable, kegiatanTable } from "@workspace/db";
import {
  GetStatistikRingkasanResponse,
  GetStatistikPerWilayahResponse,
  GetKegiatanTerbaruResponse,
} from "@workspace/api-zod";

const router: IRouter = Router();

router.get("/statistik/ringkasan", async (_req, res): Promise<void> => {
  const [sppgStats] = await db
    .select({
      total: sql<number>`count(*)::int`,
      aktif: sql<number>`count(*) filter (where status = 'aktif')::int`,
      totalAnggota: sql<number>`coalesce(sum(jumlah_anggota), 0)::int`,
    })
    .from(sppgTable);

  const [kdmpStats] = await db
    .select({
      total: sql<number>`count(*)::int`,
      aktif: sql<number>`count(*) filter (where status = 'aktif')::int`,
      totalAnggota: sql<number>`coalesce(sum(jumlah_anggota), 0)::int`,
    })
    .from(kdmpTable);

  const nowDate = new Date();
  const bulanIniStr = `${nowDate.getFullYear()}-${String(nowDate.getMonth() + 1).padStart(2, "0")}`;

  const [kegiatanStats] = await db
    .select({
      total: sql<number>`count(*)::int`,
      bulanIni: sql<number>`count(*) filter (where to_char(tanggal, 'YYYY-MM') = ${bulanIniStr})::int`,
      totalPeserta: sql<number>`coalesce(sum(peserta), 0)::int`,
      selesai: sql<number>`count(*) filter (where status = 'selesai')::int`,
      berlangsung: sql<number>`count(*) filter (where status = 'berlangsung')::int`,
      direncanakan: sql<number>`count(*) filter (where status = 'direncanakan')::int`,
    })
    .from(kegiatanTable);

  const ringkasan = {
    totalSppg: sppgStats?.total ?? 0,
    totalKdmp: kdmpStats?.total ?? 0,
    totalKegiatan: kegiatanStats?.total ?? 0,
    sppgAktif: sppgStats?.aktif ?? 0,
    kdmpAktif: kdmpStats?.aktif ?? 0,
    kegiatanBulanIni: kegiatanStats?.bulanIni ?? 0,
    totalAnggotaSppg: sppgStats?.totalAnggota ?? 0,
    totalAnggotaKdmp: kdmpStats?.totalAnggota ?? 0,
    totalPesertaKegiatan: kegiatanStats?.totalPeserta ?? 0,
    kegiatanSelesai: kegiatanStats?.selesai ?? 0,
    kegiatanBerlangsung: kegiatanStats?.berlangsung ?? 0,
    kegiatanDirencanakan: kegiatanStats?.direncanakan ?? 0,
  };

  res.json(GetStatistikRingkasanResponse.parse(ringkasan));
});

router.get("/statistik/per-wilayah", async (_req, res): Promise<void> => {
  const sppgByWilayah = await db
    .select({
      wilayah: sppgTable.wilayah,
      jumlahSppg: sql<number>`count(*)::int`,
      totalAnggotaSppg: sql<number>`coalesce(sum(jumlah_anggota), 0)::int`,
    })
    .from(sppgTable)
    .groupBy(sppgTable.wilayah);

  const kdmpByWilayah = await db
    .select({
      wilayah: kdmpTable.wilayah,
      jumlahKdmp: sql<number>`count(*)::int`,
      totalAnggotaKdmp: sql<number>`coalesce(sum(jumlah_anggota), 0)::int`,
    })
    .from(kdmpTable)
    .groupBy(kdmpTable.wilayah);

  const kegiatanByWilayah = await db
    .select({
      wilayah: kegiatanTable.wilayah,
      jumlahKegiatan: sql<number>`count(*)::int`,
    })
    .from(kegiatanTable)
    .groupBy(kegiatanTable.wilayah);

  const wilayahMap = new Map<string, { wilayah: string; jumlahSppg: number; jumlahKdmp: number; jumlahKegiatan: number; totalAnggota: number }>();

  for (const s of sppgByWilayah) {
    wilayahMap.set(s.wilayah, {
      wilayah: s.wilayah,
      jumlahSppg: s.jumlahSppg,
      jumlahKdmp: 0,
      jumlahKegiatan: 0,
      totalAnggota: s.totalAnggotaSppg,
    });
  }

  for (const k of kdmpByWilayah) {
    const existing = wilayahMap.get(k.wilayah);
    if (existing) {
      existing.jumlahKdmp = k.jumlahKdmp;
      existing.totalAnggota += k.totalAnggotaKdmp;
    } else {
      wilayahMap.set(k.wilayah, {
        wilayah: k.wilayah,
        jumlahSppg: 0,
        jumlahKdmp: k.jumlahKdmp,
        jumlahKegiatan: 0,
        totalAnggota: k.totalAnggotaKdmp,
      });
    }
  }

  for (const kg of kegiatanByWilayah) {
    const existing = wilayahMap.get(kg.wilayah);
    if (existing) {
      existing.jumlahKegiatan = kg.jumlahKegiatan;
    } else {
      wilayahMap.set(kg.wilayah, {
        wilayah: kg.wilayah,
        jumlahSppg: 0,
        jumlahKdmp: 0,
        jumlahKegiatan: kg.jumlahKegiatan,
        totalAnggota: 0,
      });
    }
  }

  const result = Array.from(wilayahMap.values());
  res.json(GetStatistikPerWilayahResponse.parse(result));
});

router.get("/statistik/kegiatan-terbaru", async (_req, res): Promise<void> => {
  const rows = await db
    .select()
    .from(kegiatanTable)
    .orderBy(sql`tanggal desc`)
    .limit(10);
  res.json(GetKegiatanTerbaruResponse.parse(rows));
});

export default router;
