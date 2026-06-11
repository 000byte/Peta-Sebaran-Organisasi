import { useRoute } from "wouter";
import { useGetSppg, getGetSppgQueryKey, useListKegiatan } from "@workspace/api-client-react";
import { Link } from "wouter";
import MiniMap from "@/components/mini-map";
import { ArrowLeft, Building2, MapPin, Users, Calendar, Phone, User, CalendarDays } from "lucide-react";
import { cn } from "@/lib/utils";

const STATUS_STYLES: Record<string, string> = {
  aktif: "bg-emerald-100 text-emerald-700",
  tidak_aktif: "bg-red-100 text-red-700",
  persiapan: "bg-amber-100 text-amber-700",
};

export default function SppgDetail() {
  const [, params] = useRoute("/sppg/:id");
  const id = Number(params?.id);
  const { data: sppg, isLoading } = useGetSppg(id, { query: { enabled: !!id, queryKey: getGetSppgQueryKey(id) } });
  const { data: kegiatanList = [] } = useListKegiatan();

  const relatedKegiatan = kegiatanList.filter((k) => k.sppgId === id);

  if (isLoading) {
    return (
      <div className="p-6">
        <div className="animate-pulse space-y-4">
          <div className="h-8 bg-muted rounded-xl w-48" />
          <div className="grid grid-cols-2 gap-4">
            <div className="h-48 bg-muted rounded-2xl" />
            <div className="h-48 bg-muted rounded-2xl" />
          </div>
        </div>
      </div>
    );
  }

  if (!sppg) {
    return (
      <div className="p-6 text-center">
        <Building2 className="w-10 h-10 mx-auto text-muted-foreground mb-3 opacity-30" />
        <p className="text-muted-foreground">SPPG tidak ditemukan</p>
        <Link href="/sppg" className="text-primary text-sm hover:underline mt-2 inline-block">Kembali ke daftar</Link>
      </div>
    );
  }

  return (
    <div className="p-6 space-y-5 min-h-full">
      {/* Back + Header */}
      <div>
        <Link href="/sppg" data-testid="link-back-sppg" className="flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors mb-3 w-fit">
          <ArrowLeft className="w-4 h-4" />
          Kembali ke daftar SPPG
        </Link>
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-blue-100 dark:bg-blue-900/40 flex items-center justify-center shrink-0">
              <Building2 className="w-5 h-5 text-blue-600 dark:text-blue-400" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-foreground" style={{ fontFamily: "Space Grotesk, sans-serif" }}>{sppg.nama}</h1>
              <p className="text-sm text-muted-foreground">{sppg.wilayah} · {sppg.kecamatan}</p>
            </div>
          </div>
          <span className={cn("shrink-0 text-xs font-semibold px-3 py-1 rounded-full", STATUS_STYLES[sppg.status] ?? "bg-muted text-muted-foreground")}>
            {sppg.status.replace("_", " ")}
          </span>
        </div>
      </div>

      {/* Info + Map */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Info Cards */}
        <div className="space-y-3">
          <div className="bg-card border border-card-border rounded-2xl p-4 shadow-sm">
            <h3 className="text-sm font-semibold text-foreground mb-3">Informasi Lokasi</h3>
            <div className="space-y-2.5 text-sm">
              <div className="flex items-center gap-2.5 text-muted-foreground">
                <MapPin className="w-4 h-4 shrink-0 text-blue-500" />
                <span>{sppg.kelurahan}, {sppg.kecamatan}</span>
              </div>
              <div className="flex items-center gap-2.5 text-muted-foreground">
                <MapPin className="w-4 h-4 shrink-0 text-blue-500" />
                <span className="font-mono text-xs">{sppg.latitude.toFixed(6)}, {sppg.longitude.toFixed(6)}</span>
              </div>
            </div>
          </div>

          <div className="bg-card border border-card-border rounded-2xl p-4 shadow-sm">
            <h3 className="text-sm font-semibold text-foreground mb-3">Detail Organisasi</h3>
            <div className="grid grid-cols-2 gap-3">
              <div className="bg-muted/50 rounded-xl p-3">
                <p className="text-xs text-muted-foreground mb-1 flex items-center gap-1.5"><Users className="w-3 h-3" />Anggota</p>
                <p data-testid="detail-jumlah-anggota" className="text-xl font-bold text-foreground">{sppg.jumlahAnggota}</p>
              </div>
              <div className="bg-muted/50 rounded-xl p-3">
                <p className="text-xs text-muted-foreground mb-1 flex items-center gap-1.5"><Calendar className="w-3 h-3" />Berdiri</p>
                <p className="text-sm font-semibold text-foreground">{sppg.tanggalBerdiri}</p>
              </div>
            </div>
            {sppg.ketua && (
              <div className="mt-3 flex items-center gap-2.5 text-sm text-muted-foreground">
                <User className="w-4 h-4 shrink-0 text-muted-foreground" />
                <span>Ketua: <span className="text-foreground font-medium">{sppg.ketua}</span></span>
              </div>
            )}
            {sppg.kontak && (
              <div className="mt-2 flex items-center gap-2.5 text-sm text-muted-foreground">
                <Phone className="w-4 h-4 shrink-0 text-muted-foreground" />
                <span>{sppg.kontak}</span>
              </div>
            )}
          </div>

          {sppg.deskripsi && (
            <div className="bg-card border border-card-border rounded-2xl p-4 shadow-sm">
              <h3 className="text-sm font-semibold text-foreground mb-2">Deskripsi</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{sppg.deskripsi}</p>
            </div>
          )}
        </div>

        {/* Map */}
        <div className="bg-card border border-card-border rounded-2xl overflow-hidden shadow-sm">
          <div className="px-4 py-3 border-b border-card-border">
            <p className="text-sm font-semibold text-foreground flex items-center gap-2"><MapPin className="w-4 h-4 text-blue-500" />Lokasi di Peta</p>
          </div>
          <div className="p-3">
            <MiniMap latitude={sppg.latitude} longitude={sppg.longitude} nama={sppg.nama} color="#3b82f6" height="280px" />
          </div>
        </div>
      </div>

      {/* Kegiatan Terkait */}
      {relatedKegiatan.length > 0 && (
        <div className="bg-card border border-card-border rounded-2xl p-4 shadow-sm">
          <div className="flex items-center gap-2 mb-3">
            <CalendarDays className="w-4 h-4 text-primary" />
            <h3 className="text-sm font-semibold text-foreground">Kegiatan Terkait</h3>
            <span className="text-xs text-muted-foreground">({relatedKegiatan.length})</span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {relatedKegiatan.map((k) => (
              <Link key={k.id} href={`/kegiatan/${k.id}`} data-testid={`related-kegiatan-${k.id}`} className="block p-3 rounded-xl border border-border hover:border-primary/40 hover:bg-accent/40 transition-all duration-150 group">
                <p className="text-sm font-semibold text-foreground group-hover:text-primary transition-colors">{k.nama}</p>
                <p className="text-xs text-muted-foreground mt-1">{k.tanggal} · {k.peserta} peserta</p>
                <p className="text-xs text-muted-foreground capitalize">{k.jenis.replace("_", " ")} · <span className={cn("font-medium", k.status === "selesai" ? "text-emerald-600" : k.status === "berlangsung" ? "text-blue-600" : "text-violet-600")}>{k.status}</span></p>
              </Link>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
