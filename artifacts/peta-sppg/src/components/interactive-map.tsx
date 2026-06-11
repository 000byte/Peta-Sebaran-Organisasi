import { useEffect, useRef, useState } from "react";
import L from "leaflet";

interface MapMarker {
  id: number;
  nama: string;
  wilayah: string;
  latitude: number;
  longitude: number;
  status: string;
  type: "sppg" | "kdmp" | "kegiatan";
}

interface InteractiveMapProps {
  markers?: MapMarker[];
  center?: [number, number];
  zoom?: number;
  height?: string;
  onMarkerClick?: (marker: MapMarker) => void;
  showLayers?: boolean;
}

const COLORS = {
  sppg: "#3b82f6",
  kdmp: "#22c55e",
  kegiatan: "#f97316",
};

function createColoredIcon(color: string, size: number = 12) {
  return L.divIcon({
    html: `<div style="width:${size}px;height:${size}px;border-radius:50%;background:${color};border:2px solid white;box-shadow:0 1px 4px rgba(0,0,0,0.4);"></div>`,
    className: "",
    iconSize: [size, size],
    iconAnchor: [size / 2, size / 2],
    popupAnchor: [0, -size / 2 - 2],
  });
}

export default function InteractiveMap({
  markers = [],
  center = [-2.5, 118],
  zoom = 5,
  height = "100%",
  onMarkerClick,
  showLayers = true,
}: InteractiveMapProps) {
  const mapContainerRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<L.Map | null>(null);
  const markersRef = useRef<L.Marker[]>([]);
  const [visibleLayers, setVisibleLayers] = useState({ sppg: true, kdmp: true, kegiatan: true });

  useEffect(() => {
    if (!mapContainerRef.current || mapRef.current) return;

    const map = L.map(mapContainerRef.current, {
      center,
      zoom,
      zoomControl: true,
      scrollWheelZoom: true,
    });

    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
      maxZoom: 18,
    }).addTo(map);

    mapRef.current = map;

    return () => {
      map.remove();
      mapRef.current = null;
    };
  }, []);

  useEffect(() => {
    const map = mapRef.current;
    if (!map) return;

    markersRef.current.forEach((m) => m.remove());
    markersRef.current = [];

    markers.forEach((marker) => {
      if (!visibleLayers[marker.type]) return;

      const icon = createColoredIcon(COLORS[marker.type]);
      const m = L.marker([marker.latitude, marker.longitude], { icon })
        .addTo(map)
        .bindPopup(`
          <div style="font-family:Inter,sans-serif;min-width:160px">
            <div style="font-weight:600;font-size:13px;margin-bottom:4px;">${marker.nama}</div>
            <div style="font-size:12px;color:#6b7280;margin-bottom:2px;">${marker.wilayah}</div>
            <div style="display:inline-block;padding:2px 7px;border-radius:9999px;font-size:11px;font-weight:500;background:${
              marker.status === "aktif" || marker.status === "selesai"
                ? "#dcfce7"
                : marker.status === "berlangsung" || marker.status === "direncanakan"
                ? "#dbeafe"
                : "#fee2e2"
            };color:${
              marker.status === "aktif" || marker.status === "selesai"
                ? "#166534"
                : marker.status === "berlangsung" || marker.status === "direncanakan"
                ? "#1e40af"
                : "#991b1b"
            };">${marker.status.replace("_", " ")}</div>
          </div>
        `);

      if (onMarkerClick) {
        m.on("click", () => onMarkerClick(marker));
      }

      markersRef.current.push(m);
    });
  }, [markers, visibleLayers, onMarkerClick]);

  return (
    <div className="relative w-full" style={{ height }}>
      <div ref={mapContainerRef} className="w-full h-full rounded-xl overflow-hidden" />

      {showLayers && (
        <div className="absolute bottom-4 left-4 bg-white/95 backdrop-blur-sm border border-border rounded-xl p-3 shadow-lg z-[1000] flex flex-col gap-2">
          <p className="text-xs font-semibold text-foreground uppercase tracking-wider mb-1">Layer</p>
          {(["sppg", "kdmp", "kegiatan"] as const).map((type) => (
            <label key={type} className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={visibleLayers[type]}
                onChange={(e) => setVisibleLayers((v) => ({ ...v, [type]: e.target.checked }))}
                className="rounded"
                data-testid={`layer-toggle-${type}`}
              />
              <div className="w-3 h-3 rounded-full border-2 border-white" style={{ background: COLORS[type], boxShadow: "0 1px 3px rgba(0,0,0,0.3)" }} />
              <span className="text-xs font-medium text-foreground uppercase">{type}</span>
            </label>
          ))}
        </div>
      )}
    </div>
  );
}
