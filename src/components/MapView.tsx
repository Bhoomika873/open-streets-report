import { useEffect, useRef } from "react";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import type { CivicIssue } from "@/data/issues";

// Fix leaflet default marker icons
delete (L.Icon.Default.prototype as any)._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon-2x.png",
  iconUrl: "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon.png",
  shadowUrl: "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-shadow.png",
});

const statusColors: Record<string, string> = {
  pending: "#f59e0b",
  "in-progress": "#3b82f6",
  resolved: "#10b981",
};

interface MapViewProps {
  issues: CivicIssue[];
  center?: [number, number];
  zoom?: number;
  className?: string;
  height?: string;
  onLocationSelect?: (lat: number, lng: number) => void;
  selectable?: boolean;
}

const MapView = ({
  issues,
  center = [28.6139, 77.209],
  zoom = 13,
  className = "",
  height = "400px",
  onLocationSelect,
  selectable = false,
}: MapViewProps) => {
  const mapRef = useRef<HTMLDivElement>(null);
  const mapInstance = useRef<L.Map | null>(null);
  const markerRef = useRef<L.Marker | null>(null);

  useEffect(() => {
    if (!mapRef.current || mapInstance.current) return;

    const map = L.map(mapRef.current).setView(center, zoom);
    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
    }).addTo(map);

    mapInstance.current = map;

    if (selectable) {
      map.on("click", (e: L.LeafletMouseEvent) => {
        const { lat, lng } = e.latlng;
        if (markerRef.current) {
          markerRef.current.setLatLng([lat, lng]);
        } else {
          markerRef.current = L.marker([lat, lng]).addTo(map);
        }
        onLocationSelect?.(lat, lng);
      });
    }

    return () => {
      map.remove();
      mapInstance.current = null;
    };
  }, []);

  useEffect(() => {
    if (!mapInstance.current) return;
    const map = mapInstance.current;

    // Clear existing markers (except the selectable one)
    map.eachLayer((layer) => {
      if (layer instanceof L.CircleMarker) map.removeLayer(layer);
    });

    issues.forEach((issue) => {
      const color = statusColors[issue.status] || "#6b7280";
      L.circleMarker([issue.location.lat, issue.location.lng], {
        radius: 8,
        fillColor: color,
        color: color,
        weight: 2,
        opacity: 0.9,
        fillOpacity: 0.6,
      })
        .addTo(map)
        .bindPopup(
          `<div style="font-family:Inter,sans-serif">
            <strong>${issue.title}</strong><br/>
            <span style="color:${color};font-size:12px;font-weight:600">${issue.status.toUpperCase()}</span><br/>
            <span style="font-size:12px;color:#6b7280">${issue.category}</span>
          </div>`
        );
    });
  }, [issues]);

  return (
    <div
      ref={mapRef}
      className={`rounded-xl overflow-hidden shadow-civic ${className}`}
      style={{ height, width: "100%" }}
    />
  );
};

export default MapView;
