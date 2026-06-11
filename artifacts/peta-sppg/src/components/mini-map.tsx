import { useEffect, useRef } from "react";
import L from "leaflet";

interface MiniMapProps {
  latitude: number;
  longitude: number;
  nama: string;
  color?: string;
  height?: string;
}

export default function MiniMap({ latitude, longitude, nama, color = "#3b82f6", height = "220px" }: MiniMapProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<L.Map | null>(null);

  useEffect(() => {
    if (!containerRef.current || mapRef.current) return;

    const map = L.map(containerRef.current, {
      center: [latitude, longitude],
      zoom: 13,
      zoomControl: false,
      dragging: false,
      scrollWheelZoom: false,
    });

    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
      attribution: "",
      maxZoom: 18,
    }).addTo(map);

    const icon = L.divIcon({
      html: `<div style="width:14px;height:14px;border-radius:50%;background:${color};border:3px solid white;box-shadow:0 2px 6px rgba(0,0,0,0.4);"></div>`,
      className: "",
      iconSize: [14, 14],
      iconAnchor: [7, 7],
    });

    L.marker([latitude, longitude], { icon }).addTo(map).bindPopup(nama).openPopup();

    mapRef.current = map;

    return () => {
      map.remove();
      mapRef.current = null;
    };
  }, [latitude, longitude, nama, color]);

  return <div ref={containerRef} style={{ height }} className="w-full rounded-xl overflow-hidden" />;
}
