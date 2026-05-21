import { useEffect, useRef } from 'react';
import mapboxgl from 'mapbox-gl';

mapboxgl.accessToken = '<YOUR_MAPBOX_ACCESS_TOKEN>';

export default function MapView({ companies }: { companies: any[] }) {
  const mapRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!mapRef.current) return;
    const map = new mapboxgl.Map({
      container: mapRef.current,
      style: 'mapbox://styles/mapbox/dark-v11',
      center: [0, 20],
      zoom: 2,
    });
    companies.forEach((c) => {
      new mapboxgl.Marker({ color: 'aqua' })
        .setLngLat([c.longitude, c.latitude])
        .setPopup(new mapboxgl.Popup().setHTML(`<b>${c.name}</b><br>${c.type}`))
        .addTo(map);
    });
    return () => map.remove();
  }, [companies]);

  return <div ref={mapRef} style={{ width: '100%', height: '100%' }} />;
}
