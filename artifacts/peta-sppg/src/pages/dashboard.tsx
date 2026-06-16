import { useListSppg, useListKdmp, useListKegiatan, useGetStatistikRingkasan, useGetStatistikPerWilayah, useGetKegiatanTerbaru } from "@workspace/api-client-react";
import InteractiveMap from "@/components/interactive-map";
import { Building2, Users, CalendarDays, ArrowRight, Activity, MapPin, CheckCircle2, Clock, AlertCircle } from "lucide-react";
import { Link } from "wouter";
import { cn } from "@/lib/utils";

function StatusBadge({ status }: { status: string }) {
  const styles: Record<string, string> = {
    aktif: "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-400",
    tidak_aktif: "bg-red-100 text-red-700 dark:bg-red-900/40 dark:text-red-400",
    persiapan: "bg-amber-100 text-amber-700 dark:bg-amber-900/40 dark:text-amber-400",
    selesai: "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-400",
    berlangsung: "bg-blue-100 text-blue-700 dark:bg-blue-900/40 dark:text-blue-400",
    direncanakan: "bg-violet-100 text-violet-700 dark:bg-violet-900/40 dark:text-violet-400",
    dibatalkan: "bg-red-100 text-red-700 dark:bg-red-900/40 dark:text-red-400",
  };
  return (
    <span className={cn("inline-flex px-2 py-0.5 rounded-full text-xs font-semibold capitalize", styles[status] ?? "bg-muted text-muted-foreground")}>
      {status.replace("_", " ")}
    </span>
  );
}

export default function Dashboard() {
  const { data: sppgList = [] } = useListSppg();
  const { data: kdmpList = [] } = useListKdmp();
  const { data: kegiatanList = [] } = useListKegiatan();
  const { data: stats } = useGetStatistikRingkasan();
  const { data: perWilayah = [] } = useGetStatistikPerWilayah();
  const { data: terbaru = [] } = useGetKegiatanTerbaru();

  const allMarkers = [
    ...sppgList.map((s) => ({ id: s.id, nama: s.nama, wilayah: s.wilayah, latitude: s.latitude, longitude: s.longitude, status: s.status, type: "sppg" as const })),
    ...kdmpList.map((k) => ({ id: k.id, nama: k.nama, wilayah: k.wilayah, latitude: k.latitude, longitude: k.longitude, status: k.status, type: "kdmp" as const })),
    ...kegiatanList.map((k) => ({ id: k.id, nama: k.nama, wilayah: k.wilayah, latitude: k.latitude, longitude: k.longitude, status: k.status, type: "kegiatan" as const })),
  ];

  return (
    <div className="p-6 space-y-6 min-h-full">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-foreground" style={{ fontFamily: "Space Grotesk, sans-serif" }}>Dashboard Pemetaan</h1>
        <p className="text-muted-foreground text-sm mt-0.5">Peta sebaran SPPG, KDMP, dan kegiatan organisasi</p>
      </div>

      {/* Bento Stats Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Total SPPG */}
        <div data-testid="stat-total-sppg" className="bg-card border border-card-border rounded-2xl p-5 flex flex-col gap-3 shadow-sm hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between">
            <div className="w-9 h-9 rounded-xl bg-blue-100 dark:bg-blue-900/40 flex items-center justify-center">
              <Building2 className="w-4.5 h-4.5 text-blue-600 dark:text-blue-400" />
            </div>
            <span className="text-xs font-medium text-muted-foreground">{stats?.sppgAktif ?? 0} aktif</span>
          </div>
          <div>
            <p className="text-3xl font-bold text-foreground tabular-nums">{stats?.totalSppg ?? 0}</p>
            <p className="text-sm text-muted-foreground">Total SPPG</p>
          </div>
        </div>

        {/* Total KDMP */}
        <div data-testid="stat-total-kdmp" className="bg-card border border-card-border rounded-2xl p-5 flex flex-col gap-3 shadow-sm hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between">
            <div className="w-9 h-9 rounded-xl bg-emerald-100 dark:bg-emerald-900/40 flex items-center justify-center">
              <Users className="w-4.5 h-4.5 text-emerald-600 dark:text-emerald-400" />
            </div>
            <span className="text-xs font-medium text-muted-foreground">{stats?.kdmpAktif ?? 0} aktif</span>
          </div>
          <div>
            <p className="text-3xl font-bold text-foreground tabular-nums">{stats?.totalKdmp ?? 0}</p>
            <p className="text-sm text-muted-foreground">Total KDMP</p>
          </div>
        </div>

        {/* Total Kegiatan */}
        <div data-testid="stat-total-kegiatan" className="bg-card border border-card-border rounded-2xl p-5 flex flex-col gap-3 shadow-sm hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between">
            <div className="w-9 h-9 rounded-xl bg-orange-100 dark:bg-orange-900/40 flex items-center justify-center">
              <CalendarDays className="w-4.5 h-4.5 text-orange-600 dark:text-orange-400" />
            </div>
            <span className="text-xs font-medium text-muted-foreground">{stats?.kegiatanBulanIni ?? 0} bulan ini</span>
          </div>
          <div>
            <p className="text-3xl font-bold text-foreground tabular-nums">{stats?.totalKegiatan ?? 0}</p>
            <p className="text-sm text-muted-foreground">Total Kegiatan</p>
          </div>
        </div>

        {/* Kegiatan Lainnya */}
        <Link href="/kegiatan" data-testid="stat-kegiatan-lainnya" className="bg-card border border-card-border rounded-2xl p-5 flex flex-col gap-3 shadow-sm hover:shadow-md hover:border-primary/40 transition-all group">
          <div className="flex items-center justify-between">
            <div className="w-9 h-9 rounded-xl bg-violet-100 dark:bg-violet-900/40 flex items-center justify-center">
              <ArrowRight className="w-4.5 h-4.5 text-violet-600 dark:text-violet-400" />
            </div>
            <span className="text-xs font-medium text-muted-foreground">{stats?.kegiatanDirencanakan ?? 0} direncanakan</span>
          </div>
          <div className="flex items-end justify-between">
            <div>
              <p className="text-3xl font-bold text-foreground tabular-nums">{stats?.totalKegiatan ?? 0}</p>
              <p className="text-sm text-muted-foreground">Kegiatan Lainnya</p>
            </div>
            <ArrowRight className="w-4 h-4 text-muted-foreground group-hover:text-primary group-hover:translate-x-0.5 transition-all mb-1" />
          </div>
        </Link>
      </div>

      {/* Map + Side stats */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Map */}
        <div className="lg:col-span-2 bg-card border border-card-border rounded-2xl overflow-hidden shadow-sm" style={{ height: 480 }}>
          <div className="px-4 py-3 border-b border-card-border flex items-center justify-between">
            <div className="flex items-center gap-2">
              <MapPin className="w-4 h-4 text-primary" />
              <h2 className="font-semibold text-sm text-foreground">Peta Sebaran</h2>
            </div>
            <div className="flex items-center gap-3 text-xs text-muted-foreground">
              <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-blue-500 inline-block"></span>SPPG</span>
              <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-emerald-500 inline-block"></span>KDMP</span>
              <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-orange-500 inline-block"></span>Kegiatan</span>
            </div>
          </div>
          <div style={{ height: 432 }}>
            <InteractiveMap markers={allMarkers} showLayers />
          </div>
        </div>

        {/* Status breakdown + kegiatan status */}
        <div className="flex flex-col gap-4">
          {/* Status Kegiatan */}
          <div className="bg-card border border-card-border rounded-2xl p-4 shadow-sm">
            <div className="flex items-center gap-2 mb-3">
              <Activity className="w-4 h-4 text-primary" />
              <h3 className="font-semibold text-sm text-foreground">Status Kegiatan</h3>
            </div>
            <div className="space-y-2.5">
              <div className="flex items-center justify-between">
                <span className="flex items-center gap-2 text-sm text-muted-foreground"><CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />Selesai</span>
                <span data-testid="stat-kegiatan-selesai" className="font-semibold text-foreground">{stats?.kegiatanSelesai ?? 0}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="flex items-center gap-2 text-sm text-muted-foreground"><Clock className="w-3.5 h-3.5 text-blue-500" />Berlangsung</span>
                <span data-testid="stat-kegiatan-berlangsung" className="font-semibold text-foreground">{stats?.kegiatanBerlangsung ?? 0}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="flex items-center gap-2 text-sm text-muted-foreground"><AlertCircle className="w-3.5 h-3.5 text-violet-500" />Direncanakan</span>
                <span data-testid="stat-kegiatan-direncanakan" className="font-semibold text-foreground">{stats?.kegiatanDirencanakan ?? 0}</span>
              </div>
            </div>
          </div>

          {/* Per Wilayah */}
          <div className="bg-card border border-card-border rounded-2xl p-4 flex-1 shadow-sm overflow-hidden">
            <div className="flex items-center gap-2 mb-3">
              <MapPin className="w-4 h-4 text-primary" />
              <h3 className="font-semibold text-sm text-foreground">Per Wilayah</h3>
            </div>
            <div className="space-y-2 overflow-y-auto max-h-64">
              {perWilayah.length === 0 && (
                <p className="text-xs text-muted-foreground text-center py-4">Belum ada data wilayah</p>
              )}
              {perWilayah.map((w) => (
                <div key={w.wilayah} data-testid={`wilayah-${w.wilayah}`} className="flex items-center justify-between py-1.5 border-b border-border last:border-0">
                  <span className="text-sm font-medium text-foreground truncate max-w-[120px]">{w.wilayah}</span>
                  <div className="flex items-center gap-2 text-xs text-muted-foreground shrink-0">
                    <span className="text-blue-500 font-semibold">{w.jumlahSppg}S</span>
                    <span className="text-emerald-500 font-semibold">{w.jumlahKdmp}K</span>
                    <span className="text-orange-500 font-semibold">{w.jumlahKegiatan}A</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Kegiatan Terbaru */}
      <div className="bg-card border border-card-border rounded-2xl p-4 shadow-sm">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <CalendarDays className="w-4 h-4 text-primary" />
            <h3 className="font-semibold text-sm text-foreground">Kegiatan Terbaru</h3>
          </div>
          <Link href="/kegiatan" className="text-xs text-primary hover:underline font-medium">
            Lihat semua
          </Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
          {terbaru.slice(0, 6).map((k) => (
            <Link key={k.id} href={`/kegiatan/${k.id}`} data-testid={`kegiatan-card-${k.id}`} className="block p-3 rounded-xl border border-border hover:border-primary/40 hover:bg-accent/40 transition-all duration-150 group">
              <div className="flex items-start justify-between gap-2 mb-1.5">
                <p className="text-sm font-semibold text-foreground group-hover:text-primary transition-colors line-clamp-1">{k.nama}</p>
                <StatusBadge status={k.status} />
              </div>
              <p className="text-xs text-muted-foreground">{k.wilayah} · {k.tanggal}</p>
              <p className="text-xs text-muted-foreground mt-0.5 capitalize">{k.jenis.replace("_", " ")} · {k.peserta} peserta</p>
            </Link>
          ))}
          {terbaru.length === 0 && (
            <div className="col-span-3 text-center py-8 text-muted-foreground text-sm">Belum ada kegiatan</div>
          )}
        </div>
      </div>
    </div>
  );
}
