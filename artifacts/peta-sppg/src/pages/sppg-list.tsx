import { useState } from "react";
import { useListSppg } from "@workspace/api-client-react";
import { Link } from "wouter";
import { Building2, Search, MapPin, Users, Calendar, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

const STATUS_STYLES: Record<string, string> = {
  aktif: "bg-emerald-100 text-emerald-700",
  tidak_aktif: "bg-red-100 text-red-700",
  persiapan: "bg-amber-100 text-amber-700",
};

export default function SppgList() {
  const { data: list = [], isLoading } = useListSppg();
  const [search, setSearch] = useState("");
  const [filterStatus, setFilterStatus] = useState("semua");
  const [filterWilayah, setFilterWilayah] = useState("semua");

  const wilayahOptions = ["semua", ...Array.from(new Set(list.map((s) => s.wilayah))).sort()];

  const filtered = list.filter((s) => {
    const matchSearch = s.nama.toLowerCase().includes(search.toLowerCase()) || s.wilayah.toLowerCase().includes(search.toLowerCase());
    const matchStatus = filterStatus === "semua" || s.status === filterStatus;
    const matchWilayah = filterWilayah === "semua" || s.wilayah === filterWilayah;
    return matchSearch && matchStatus && matchWilayah;
  });

  const grouped = filtered.reduce<Record<string, typeof filtered>>((acc, s) => {
    if (!acc[s.wilayah]) acc[s.wilayah] = [];
    acc[s.wilayah].push(s);
    return acc;
  }, {});

  return (
    <div className="p-6 space-y-5 min-h-full">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground" style={{ fontFamily: "Space Grotesk, sans-serif" }}>SPPG</h1>
          <p className="text-muted-foreground text-sm mt-0.5">Satuan Pendidikan Pemangku Generasi</p>
        </div>
        <div className="bg-blue-100 dark:bg-blue-900/40 rounded-xl px-3 py-1.5">
          <span className="text-blue-700 dark:text-blue-400 font-semibold text-sm">{list.length} total</span>
        </div>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap items-center gap-3">
        <div className="relative flex-1 min-w-48">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <input
            data-testid="input-search-sppg"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Cari nama atau wilayah..."
            className="w-full pl-9 pr-4 py-2 text-sm bg-card border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/40 text-foreground placeholder:text-muted-foreground"
          />
        </div>
        <select
          data-testid="select-filter-status"
          value={filterStatus}
          onChange={(e) => setFilterStatus(e.target.value)}
          className="px-3 py-2 text-sm bg-card border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/40 text-foreground"
        >
          <option value="semua">Semua Status</option>
          <option value="aktif">Aktif</option>
          <option value="tidak_aktif">Tidak Aktif</option>
          <option value="persiapan">Persiapan</option>
        </select>
        <select
          data-testid="select-filter-wilayah"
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
            <div key={i} className="bg-card border border-card-border rounded-2xl p-4 h-32 animate-pulse" />
          ))}
        </div>
      )}

      {!isLoading && filtered.length === 0 && (
        <div className="text-center py-16 text-muted-foreground">
          <Building2 className="w-10 h-10 mx-auto mb-3 opacity-30" />
          <p className="font-medium">Tidak ada data SPPG</p>
        </div>
      )}

      {/* Grouped by wilayah */}
      {!isLoading && Object.entries(grouped).map(([wilayah, items]) => (
        <div key={wilayah}>
          <div className="flex items-center gap-2 mb-3">
            <MapPin className="w-4 h-4 text-muted-foreground" />
            <h2 className="text-sm font-semibold text-foreground">{wilayah}</h2>
            <span className="text-xs text-muted-foreground">({items.length})</span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
            {items.map((s) => (
              <Link key={s.id} href={`/sppg/${s.id}`} data-testid={`card-sppg-${s.id}`} className="block bg-card border border-card-border rounded-2xl p-4 hover:border-blue-400/60 hover:shadow-md transition-all duration-150 group">
                <div className="flex items-start justify-between mb-2">
                  <p className="font-semibold text-sm text-foreground group-hover:text-blue-600 transition-colors leading-tight flex-1 pr-2">{s.nama}</p>
                  <span className={cn("shrink-0 text-xs font-semibold px-2 py-0.5 rounded-full", STATUS_STYLES[s.status] ?? "bg-muted text-muted-foreground")}>
                    {s.status.replace("_", " ")}
                  </span>
                </div>
                <div className="space-y-1.5 text-xs text-muted-foreground">
                  <div className="flex items-center gap-1.5">
                    <MapPin className="w-3 h-3 shrink-0" />
                    <span className="truncate">{s.kecamatan}, {s.kelurahan}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="flex items-center gap-1.5"><Users className="w-3 h-3" />{s.jumlahAnggota} anggota</span>
                    <span className="flex items-center gap-1.5"><Calendar className="w-3 h-3" />{s.tanggalBerdiri}</span>
                  </div>
                </div>
                <div className="mt-3 flex items-center justify-end">
                  <span className="text-xs text-primary font-medium flex items-center gap-0.5 group-hover:gap-1.5 transition-all">Lihat detail <ChevronRight className="w-3 h-3" /></span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
