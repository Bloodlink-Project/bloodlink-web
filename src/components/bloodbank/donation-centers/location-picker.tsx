'use client';

import { useMapEvents, useMap, Tooltip,
} from "react-leaflet";
import dynamic from "next/dynamic";
import "leaflet/dist/leaflet.css";
import { Icon } from "leaflet";
import { useEffect, useState } from "react";
import { Loader } from '@mantine/core';

const MapContainer = dynamic(
  () => import('react-leaflet').then((mod) => mod.MapContainer),
  {
    ssr: false,
    loading: () => <Loader />,
  }
);
const TileLayer = dynamic(
  () => import('react-leaflet').then((mod) => mod.TileLayer),
  {
    ssr: false,
    loading: () => <Loader />,
  }
);
const Marker = dynamic(
  () => import('react-leaflet').then((mod) => mod.Marker),
  { ssr: false, loading: () => <Loader /> }
);

interface LocationPickerProps {
  latitude?: number | null;
  longitude?: number | null;
  points?: Array<{ latitude: number; longitude: number; description: string }>;
  view?: boolean;
  onLocationSelect?: (lat: number, lng: number) => void;
}

const MapSearch = dynamic(() => import("./search-control"), { ssr: false });

const LocationPicker = ({
  latitude,
  longitude,
  points,
  view = true,
  onLocationSelect,
}: LocationPickerProps) => {
  const position: [number, number] | null =
    latitude != null && longitude != null ? [latitude, longitude] : null;

  const [mounted, setMounted] = useState(false);
  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return <></>;
  }

  // const [mounted, setMounted] = useState(false);
  // useEffect(() => {
  //   setMounted(true);
  // }, []);

  // if (!mounted) {
  //   return <></>;
  // }

  const MapEvents = () => {
    useMapEvents({
      click(e) {
        const { lat, lng } = e.latlng;
        onLocationSelect?.(lat, lng);
      },
    });
    return null;
  };

  const MapUpdater = () => {
    const map = useMap();

    useEffect(() => {
      if (latitude !== null && longitude !== null) {
        if (latitude !== undefined && longitude !== undefined) {
          map.flyTo([latitude, longitude], map.getZoom());
        }
      }
    }, [map, latitude, longitude]);

    return null;
  };

  return (
    <MapContainer
      center={[9.03, 38.74]}
      zoom={7}
      style={{ height: "400px", width: "100%", zIndex: 0, margin: "0.8rem" }}
    >
      <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
      {points
        ? points.map((point, index) => (
            <Marker
              key={index}
              position={[point.latitude, point.longitude]}
              icon={
                new Icon({
                  iconUrl: "/markerIcon.png",
                  iconSize: [25, 31],
                  iconAnchor: [12, 41],
                })
              }
            >
              <Tooltip>{point.description}</Tooltip>
            </Marker>
          ))
        : position && (
            <Marker
              position={position}
              icon={
                new Icon({
                  iconUrl: "/markerIcon.png",
                  iconSize: [25, 31],
                  iconAnchor: [12, 41],
                })
              }
            />
          )}
      {!points && <MapEvents />}
      <MapUpdater />
      {!points && view && <MapSearch onLocationSelect={onLocationSelect} />}
    </MapContainer>
  );
};

export default LocationPicker;
