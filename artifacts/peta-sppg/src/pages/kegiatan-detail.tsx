import { useRoute } from "wouter";
import { useGetKegiatan, getGetKegiatanQueryKey } from "@workspace/api-client-react";
import { Link } from "wouter";
import MiniMap from "@/components/mini-map";
import { ArrowLeft, CalendarDays, MapPin, Users, User, Building2 } from "lucide-react";
import { cn } from "@/lib/utils";

const STATUS_STYLES: Record<string, string> = {
  selesai: "bg-emerald-100 text-emerald-700",
  berlangsung: "bg-blue-100 text-blue-700",
  direncanakan: "bg-violet-100 text-violet-700",
  dibatalkan: "bg-red-100 text-red-700",
};

const JENIS_STYLES: Record<string, string> = {
  pelatihan: "bg-blue-100 text-blue-700",
  rapat: "bg-gray-100 text-gray-700",
  bakti_sosial: "bg-pink-100 text-pink-700",
  penyuluhan: "bg-teal-100 text-teal-700",
  lomba: "bg-amber-100 text-amber-700",
  lainnya: "bg-gray-100 text-gray-600",
};

export default function KegiatanDetail() {
  const [, params] = useRoute("/kegiatan/:id");
  const id = Number(params?.id);
  const { data: kegiatan, isLoading } = useGetKegiatan(id, { query: { enabled: !!id, queryKey: getGetKegiatanQueryKey(id) } });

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

  if (!kegiatan) {
    return (
      <div className="p-6 text-center">
        <CalendarDays className="w-10 h-10 mx-auto text-muted-foreground mb-3 opacity-30" />
        <p className="text-muted-foreground">Kegiatan tidak ditemukan</p>
        <Link href="/kegiatan" className="text-primary text-sm hover:underline mt-2 inline-block">Kembali ke daftar</Link>
      </div>
    );
  }

  return (
    <div className="p-6 space-y-5 min-h-full">
      <div>
        <Link href="/kegiatan" data-testid="link-back-kegiatan" className="flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors mb-3 w-fit">
          <ArrowLeft className="w-4 h-4" />
          Kembali ke daftar kegiatan
        </Link>
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-orange-100 dark:bg-orange-900/40 flex items-center justify-center shrink-0">
              <CalendarDays className="w-5 h-5 text-orange-600 dark:text-orange-400" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-foreground" style={{ fontFamily: "Space Grotesk, sans-serif" }}>{kegiatan.nama}</h1>
              <p className="text-sm text-muted-foreground">{kegiatan.wilayah} · {kegiatan.tanggal}</p>
            </div>
          </div>
          <div className="flex flex-col items-end gap-1.5">
            <span className={cn("shrink-0 text-xs font-semibold px-3 py-1 rounded-full", STATUS_STYLES[kegiatan.status] ?? "bg-muted text-muted-foreground")}>
              {kegiatan.status}
            </span>
            <span className={cn("shrink-0 text-xs font-medium px-3 py-1 rounded-full capitalize", JENIS_STYLES[kegiatan.jenis] ?? "bg-muted text-muted-foreground")}>
              {kegiatan.jenis.replace("_", " ")}
            </span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div className="space-y-3">
          {/* Key stats */}
          <div className="grid grid-cols-2 gap-3">
            <div className="bg-card border border-card-border rounded-2xl p-4 shadow-sm">
              <p className="text-xs text-muted-foreground mb-1 flex items-center gap-1.5"><Users className="w-3 h-3" />Peserta</p>
              <p data-testid="detail-peserta" className="text-2xl font-bold text-foreground">{kegiatan.peserta}</p>
              <p className="text-xs text-muted-foreground">orang</p>
            </div>
            <div className="bg-card border border-card-border rounded-2xl p-4 shadow-sm">
              <p className="text-xs text-muted-foreground mb-1 flex items-center gap-1.5"><CalendarDays className="w-3 h-3" />Tanggal</p>
              <p className="text-sm font-bold text-foreground">{kegiatan.tanggal}</p>
            </div>
          </div>

          {/* Location */}
          <div className="bg-card border border-card-border rounded-2xl p-4 shadow-sm">
            <h3 className="text-sm font-semibold text-foreground mb-3">Lokasi Kegiatan</h3>
            <div className="space-y-2 text-sm">
              <div className="flex items-center gap-2.5 text-muted-foreground">
                <MapPin className="w-4 h-4 shrink-0 text-orange-500" />
                <span>{kegiatan.lokasi}</span>
              </div>
              <div className="flex items-center gap-2.5 text-muted-foreground">
                <MapPin className="w-4 h-4 shrink-0 text-orange-500" />
                <span>{kegiatan.wilayah}</span>
              </div>
              <div className="flex items-center gap-2.5 text-muted-foreground">
                <MapPin className="w-4 h-4 shrink-0 text-muted-foreground" />
                <span className="font-mono text-xs">{kegiatan.latitude.toFixed(6)}, {kegiatan.longitude.toFixed(6)}</span>
              </div>
            </div>
          </div>

          {/* Penyelenggara */}
          <div className="bg-card border border-card-border rounded-2xl p-4 shadow-sm">
            <h3 className="text-sm font-semibold text-foreground mb-3">Penyelenggara</h3>
            {kegiatan.penyelenggara && (
              <div className="flex items-center gap-2.5 text-sm text-muted-foreground mb-2">
                <User className="w-4 h-4 shrink-0" />
                <span>{kegiatan.penyelenggara}</span>
              </div>
            )}
            {kegiatan.sppgId && (
              <div className="flex items-center gap-2.5 text-sm text-muted-foreground mb-2">
                <Building2 className="w-4 h-4 shrink-0 text-blue-500" />
                <Link href={`/sppg/${kegiatan.sppgId}`} data-testid="link-sppg-from-kegiatan" className="text-blue-600 hover:underline font-medium">Lihat SPPG terkait</Link>
              </div>
            )}
            {kegiatan.kdmpId && (
              <div className="flex items-center gap-2.5 text-sm text-muted-foreground">
                <Users className="w-4 h-4 shrink-0 text-emerald-500" />
                <Link href={`/kdmp/${kegiatan.kdmpId}`} data-testid="link-kdmp-from-kegiatan" className="text-emerald-600 hover:underline font-medium">Lihat KDMP terkait</Link>
              </div>
            )}
            {!kegiatan.penyelenggara && !kegiatan.sppgId && !kegiatan.kdmpId && (
              <p className="text-sm text-muted-foreground">-</p>
            )}
          </div>

          {kegiatan.deskripsi && (
            <div className="bg-card border border-card-border rounded-2xl p-4 shadow-sm">
              <h3 className="text-sm font-semibold text-foreground mb-2">Deskripsi</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{kegiatan.deskripsi}</p>
            </div>
          )}
        </div>

        {/* Map */}
        <div className="bg-card border border-card-border rounded-2xl overflow-hidden shadow-sm">
          <div className="px-4 py-3 border-b border-card-border">
            <p className="text-sm font-semibold text-foreground flex items-center gap-2"><MapPin className="w-4 h-4 text-orange-500" />Lokasi di Peta</p>
          </div>
          <div className="p-3">
            <MiniMap latitude={kegiatan.latitude} longitude={kegiatan.longitude} nama={kegiatan.nama} color="#f97316" height="350px" />
          </div>
        </div>
      </div>
    </div>
  );
}
