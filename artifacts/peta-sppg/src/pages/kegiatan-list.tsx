import { useState } from "react";
import { useListKegiatan } from "@workspace/api-client-react";
import { Link } from "wouter";
import { CalendarDays, Search, MapPin, Users, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

const STATUS_STYLES: Record<string, string> = {
  selesai: "bg-emerald-100 text-emerald-700",
  berlangsung: "bg-blue-100 text-blue-700",
  direncanakan: "bg-violet-100 text-violet-700",
  dibatalkan: "bg-red-100 text-red-700",
};

const JENIS_STYLES: Record<string, string> = {
  pelatihan: "bg-blue-50 text-blue-700 border border-blue-200",
  rapat: "bg-gray-50 text-gray-700 border border-gray-200",
  bakti_sosial: "bg-pink-50 text-pink-700 border border-pink-200",
  penyuluhan: "bg-teal-50 text-teal-700 border border-teal-200",
  lomba: "bg-amber-50 text-amber-700 border border-amber-200",
  lainnya: "bg-gray-50 text-gray-600 border border-gray-200",
};

export default function KegiatanList() {
  const { data: list = [], isLoading } = useListKegiatan();
  const [search, setSearch] = useState("");
  const [filterStatus, setFilterStatus] = useState("semua");
  const [filterJenis, setFilterJenis] = useState("semua");
  const [filterWilayah, setFilterWilayah] = useState("semua");

  const wilayahOptions = ["semua", ...Array.from(new Set(list.map((k) => k.wilayah))).sort()];

  const filtered = list.filter((k) => {
    const matchSearch = k.nama.toLowerCase().includes(search.toLowerCase()) || k.wilayah.toLowerCase().includes(search.toLowerCase());
    const matchStatus = filterStatus === "semua" || k.status === filterStatus;
    const matchJenis = filterJenis === "semua" || k.jenis === filterJenis;
    const matchWilayah = filterWilayah === "semua" || k.wilayah === filterWilayah;
    return matchSearch && matchStatus && matchJenis && matchWilayah;
  });

  return (
    <div className="p-6 space-y-5 min-h-full">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground" style={{ fontFamily: "Space Grotesk, sans-serif" }}>Kegiatan</h1>
          <p className="text-muted-foreground text-sm mt-0.5">Kegiatan dan program organisasi</p>
        </div>
        <div className="bg-orange-100 dark:bg-orange-900/40 rounded-xl px-3 py-1.5">
          <span className="text-orange-700 dark:text-orange-400 font-semibold text-sm">{list.length} total</span>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-3">
        <div className="relative flex-1 min-w-48">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <input
            data-testid="input-search-kegiatan"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Cari nama atau wilayah..."
            className="w-full pl-9 pr-4 py-2 text-sm bg-card border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/40 text-foreground placeholder:text-muted-foreground"
          />
        </div>
        <select
          data-testid="select-filter-status-kegiatan"
          value={filterStatus}
          onChange={(e) => setFilterStatus(e.target.value)}
          className="px-3 py-2 text-sm bg-card border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/40 text-foreground"
        >
          <option value="semua">Semua Status</option>
          <option value="selesai">Selesai</option>
          <option value="berlangsung">Berlangsung</option>
          <option value="direncanakan">Direncanakan</option>
          <option value="dibatalkan">Dibatalkan</option>
        </select>
        <select
          data-testid="select-filter-jenis"
          value={filterJenis}
          onChange={(e) => setFilterJenis(e.target.value)}
          className="px-3 py-2 text-sm bg-card border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/40 text-foreground"
        >
          <option value="semua">Semua Jenis</option>
          <option value="pelatihan">Pelatihan</option>
          <option value="rapat">Rapat</option>
          <option value="bakti_sosial">Bakti Sosial</option>
          <option value="penyuluhan">Penyuluhan</option>
          <option value="lomba">Lomba</option>
          <option value="lainnya">Lainnya</option>
        </select>
        <select
          data-testid="select-filter-wilayah-kegiatan"
          value={filterWilayah}
          onChange={(e) => setFilterWilayah(e.target.value)}
          className="px-3 py-2 text-sm bg-card border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/40 text-foreground"
        >
          {wilayahOptions.map((w) => (
            <option key={w} value={w}>{w === "semua" ? "Semua Wilayah" : w}</option>
          ))}
        </select>
      </div>

      {isLoading && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className="bg-card border border-card-border rounded-2xl p-4 h-36 animate-pulse" />
          ))}
        </div>
      )}

      {!isLoading && filtered.length === 0 && (
        <div className="text-center py-16 text-muted-foreground">
          <CalendarDays className="w-10 h-10 mx-auto mb-3 opacity-30" />
          <p className="font-medium">Tidak ada data kegiatan</p>
        </div>
      )}

      {!isLoading && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
          {filtered.map((k) => (
            <Link key={k.id} href={`/kegiatan/${k.id}`} data-testid={`card-kegiatan-${k.id}`} className="block bg-card border border-card-border rounded-2xl p-4 hover:border-orange-400/60 hover:shadow-md transition-all duration-150 group">
              <div className="flex items-start justify-between mb-2 gap-2">
                <p className="font-semibold text-sm text-foreground group-hover:text-orange-600 transition-colors leading-tight flex-1">{k.nama}</p>
                <span className={cn("shrink-0 text-xs font-semibold px-2 py-0.5 rounded-full", STATUS_STYLES[k.status] ?? "bg-muted text-muted-foreground")}>
                  {k.status}
                </span>
              </div>
              <div className="flex items-center gap-1.5 mb-2">
                <span className={cn("text-xs px-2 py-0.5 rounded-full font-medium capitalize", JENIS_STYLES[k.jenis] ?? "bg-muted text-muted-foreground")}>
                  {k.jenis.replace("_", " ")}
                </span>
              </div>
              <div className="space-y-1.5 text-xs text-muted-foreground">
                <div className="flex items-center gap-1.5">
                  <MapPin className="w-3 h-3 shrink-0" />
                  <span className="truncate">{k.wilayah} · {k.lokasi}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="flex items-center gap-1.5"><CalendarDays className="w-3 h-3" />{k.tanggal}</span>
                  <span className="flex items-center gap-1.5"><Users className="w-3 h-3" />{k.peserta} peserta</span>
                </div>
              </div>
              <div className="mt-3 flex items-center justify-end">
                <span className="text-xs text-primary font-medium flex items-center gap-0.5 group-hover:gap-1.5 transition-all">Lihat detail <ChevronRight className="w-3 h-3" /></span>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
