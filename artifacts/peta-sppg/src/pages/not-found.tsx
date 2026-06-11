import { Link } from "wouter";
import { MapPin } from "lucide-react";

export default function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center h-full min-h-screen text-center p-6">
      <div className="w-16 h-16 rounded-2xl bg-muted flex items-center justify-center mb-4">
        <MapPin className="w-8 h-8 text-muted-foreground opacity-50" />
      </div>
      <h1 className="text-2xl font-bold text-foreground mb-1" style={{ fontFamily: "Space Grotesk, sans-serif" }}>404</h1>
      <p className="text-muted-foreground text-sm mb-4">Halaman tidak ditemukan</p>
      <Link href="/" className="text-primary text-sm hover:underline font-medium">
        Kembali ke Dashboard
      </Link>
    </div>
  );
}
