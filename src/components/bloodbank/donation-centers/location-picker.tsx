import {
  MapContainer,
  TileLayer,
  Marker,
  useMapEvents,
  useMap,
} from 'react-leaflet';
import dynamic from 'next/dynamic';
import 'leaflet/dist/leaflet.css';
import { Icon } from 'leaflet';
import { useEffect } from 'react';

interface LocationPickerProps {
  latitude: number | null;
  longitude: number | null;
  onLocationSelect: (lat: number, lng: number) => void;
}

const MapSearch = dynamic(() => import('./search-control'), { ssr: false });

const LocationPicker = ({
  latitude,
  longitude,
  onLocationSelect,
}: LocationPickerProps) => {
  const position: [number, number] | null =
    latitude !== null && longitude !== null ? [latitude, longitude] : null;

  const MapEvents = () => {
    useMapEvents({
      click(e) {
        const { lat, lng } = e.latlng;
        onLocationSelect(lat, lng);
      },
    });
    return null;
  };

  const MapUpdater = () => {
    const map = useMap();

    useEffect(() => {
      if (latitude !== null && longitude !== null) {
        map.flyTo([latitude, longitude], map.getZoom());
      }
    }, [map]);

    return null;
  };

  return (
    <MapContainer
      center={[9.03, 38.74]}
      zoom={7}
      style={{ height: '400px', width: '100%', zIndex: 0, margin: '0.8rem' }}
    >
      <TileLayer
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        // attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
      />
      {position && (
        <Marker
          position={position}
          icon={
            new Icon({
              iconUrl: '/markerIcon.png',
              iconSize: [25, 31],
              iconAnchor: [12, 41],
            })
          }
        />
      )}
      <MapEvents />
      <MapUpdater />
      <MapSearch onLocationSelect={onLocationSelect} />
    </MapContainer>
  );
};

export default LocationPicker;
