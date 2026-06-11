import { useRoute } from "wouter";
import { useGetKdmp, getGetKdmpQueryKey, useListKegiatan } from "@workspace/api-client-react";
import { Link } from "wouter";
import MiniMap from "@/components/mini-map";
import { ArrowLeft, Users, MapPin, Calendar, Phone, User, CalendarDays } from "lucide-react";
import { cn } from "@/lib/utils";

const STATUS_STYLES: Record<string, string> = {
  aktif: "bg-emerald-100 text-emerald-700",
  tidak_aktif: "bg-red-100 text-red-700",
  persiapan: "bg-amber-100 text-amber-700",
};

export default function KdmpDetail() {
  const [, params] = useRoute("/kdmp/:id");
  const id = Number(params?.id);
  const { data: kdmp, isLoading } = useGetKdmp(id, { query: { enabled: !!id, queryKey: getGetKdmpQueryKey(id) } });
  const { data: kegiatanList = [] } = useListKegiatan();

  const relatedKegiatan = kegiatanList.filter((k) => k.kdmpId === id);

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

  if (!kdmp) {
    return (
      <div className="p-6 text-center">
        <Users className="w-10 h-10 mx-auto text-muted-foreground mb-3 opacity-30" />
        <p className="text-muted-foreground">KDMP tidak ditemukan</p>
        <Link href="/kdmp" className="text-primary text-sm hover:underline mt-2 inline-block">Kembali ke daftar</Link>
      </div>
    );
  }

  return (
    <div className="p-6 space-y-5 min-h-full">
      <div>
        <Link href="/kdmp" data-testid="link-back-kdmp" className="flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors mb-3 w-fit">
          <ArrowLeft className="w-4 h-4" />
          Kembali ke daftar KDMP
        </Link>
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-100 dark:bg-emerald-900/40 flex items-center justify-center shrink-0">
              <Users className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-foreground" style={{ fontFamily: "Space Grotesk, sans-serif" }}>{kdmp.nama}</h1>
              <p className="text-sm text-muted-foreground">{kdmp.wilayah} · {kdmp.kecamatan}</p>
            </div>
          </div>
          <span className={cn("shrink-0 text-xs font-semibold px-3 py-1 rounded-full", STATUS_STYLES[kdmp.status] ?? "bg-muted text-muted-foreground")}>
            {kdmp.status.replace("_", " ")}
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div className="space-y-3">
          <div className="bg-card border border-card-border rounded-2xl p-4 shadow-sm">
            <h3 className="text-sm font-semibold text-foreground mb-3">Informasi Lokasi</h3>
            <div className="space-y-2.5 text-sm">
              <div className="flex items-center gap-2.5 text-muted-foreground">
                <MapPin className="w-4 h-4 shrink-0 text-emerald-500" />
                <span>{kdmp.kelurahan}, {kdmp.kecamatan}</span>
              </div>
              <div className="flex items-center gap-2.5 text-muted-foreground">
                <MapPin className="w-4 h-4 shrink-0 text-emerald-500" />
                <span className="font-mono text-xs">{kdmp.latitude.toFixed(6)}, {kdmp.longitude.toFixed(6)}</span>
              </div>
            </div>
          </div>

          <div className="bg-card border border-card-border rounded-2xl p-4 shadow-sm">
            <h3 className="text-sm font-semibold text-foreground mb-3">Detail Organisasi</h3>
            <div className="grid grid-cols-2 gap-3">
              <div className="bg-muted/50 rounded-xl p-3">
                <p className="text-xs text-muted-foreground mb-1 flex items-center gap-1.5"><Users className="w-3 h-3" />Anggota</p>
                <p data-testid="detail-jumlah-anggota-kdmp" className="text-xl font-bold text-foreground">{kdmp.jumlahAnggota}</p>
              </div>
              <div className="bg-muted/50 rounded-xl p-3">
                <p className="text-xs text-muted-foreground mb-1 flex items-center gap-1.5"><Calendar className="w-3 h-3" />Berdiri</p>
                <p className="text-sm font-semibold text-foreground">{kdmp.tanggalBerdiri}</p>
              </div>
            </div>
            {kdmp.ketua && (
              <div className="mt-3 flex items-center gap-2.5 text-sm text-muted-foreground">
                <User className="w-4 h-4 shrink-0" />
                <span>Ketua: <span className="text-foreground font-medium">{kdmp.ketua}</span></span>
              </div>
            )}
            {kdmp.kontak && (
              <div className="mt-2 flex items-center gap-2.5 text-sm text-muted-foreground">
                <Phone className="w-4 h-4 shrink-0" />
                <span>{kdmp.kontak}</span>
              </div>
            )}
          </div>

          {kdmp.deskripsi && (
            <div className="bg-card border border-card-border rounded-2xl p-4 shadow-sm">
              <h3 className="text-sm font-semibold text-foreground mb-2">Deskripsi</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{kdmp.deskripsi}</p>
            </div>
          )}
        </div>

        <div className="bg-card border border-card-border rounded-2xl overflow-hidden shadow-sm">
          <div className="px-4 py-3 border-b border-card-border">
            <p className="text-sm font-semibold text-foreground flex items-center gap-2"><MapPin className="w-4 h-4 text-emerald-500" />Lokasi di Peta</p>
          </div>
          <div className="p-3">
            <MiniMap latitude={kdmp.latitude} longitude={kdmp.longitude} nama={kdmp.nama} color="#22c55e" height="280px" />
          </div>
        </div>
      </div>

      {relatedKegiatan.length > 0 && (
        <div className="bg-card border border-card-border rounded-2xl p-4 shadow-sm">
          <div className="flex items-center gap-2 mb-3">
            <CalendarDays className="w-4 h-4 text-primary" />
            <h3 className="text-sm font-semibold text-foreground">Kegiatan Terkait</h3>
            <span className="text-xs text-muted-foreground">({relatedKegiatan.length})</span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {relatedKegiatan.map((k) => (
              <Link key={k.id} href={`/kegiatan/${k.id}`} data-testid={`related-kegiatan-kdmp-${k.id}`} className="block p-3 rounded-xl border border-border hover:border-primary/40 hover:bg-accent/40 transition-all duration-150 group">
                <p className="text-sm font-semibold text-foreground group-hover:text-primary transition-colors">{k.nama}</p>
                <p className="text-xs text-muted-foreground mt-1">{k.tanggal} · {k.peserta} peserta</p>
                <p className="text-xs text-muted-foreground capitalize">{k.jenis.replace("_", " ")}</p>
              </Link>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
