"use client";

import { useEffect, useState } from 'react';
import { MapContainer, TileLayer, Marker, useMapEvents, useMap } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';
import axios from 'axios';
import { Search } from 'lucide-react';

// Fix for default marker icons to use pink aesthetic
const PinkIcon = L.divIcon({
  className: 'custom-pink-marker',
  html: `<div style="background-color:#DAADB0; width:24px; height:24px; border-radius:50%; border:3px solid white; box-shadow: 0 3px 6px rgba(0,0,0,0.3); transform: translate(-50%, -100%); position: absolute; left: 50%; top: 50%;">
           <div style="width: 0; height: 0; border-left: 8px solid transparent; border-right: 8px solid transparent; border-top: 12px solid #DAADB0; position: absolute; bottom: -10px; left: 1px;"></div>
         </div>`,
  iconSize: [24, 36],
  iconAnchor: [12, 36],
});
L.Marker.prototype.options.icon = PinkIcon;

interface MapPickerProps {
  position: { lat: number; lng: number } | null;
  onPositionChange: (pos: { lat: number; lng: number }) => void;
  readOnly?: boolean;
}

function LocationMarker({ position, onPositionChange, readOnly }: MapPickerProps) {
  useMapEvents({
    click(e) {
      if (!readOnly) {
        onPositionChange(e.latlng);
      }
    },
  });

  return position === null ? null : (
    <Marker position={position} />
  );
}

function MapController({ position }: { position: { lat: number; lng: number } | null }) {
  const map = useMap();
  useEffect(() => {
    if (position) {
      map.flyTo(position, 14);
    }
  }, [position, map]);
  return null;
}

export default function MapPicker({ position, onPositionChange, readOnly = false }: MapPickerProps) {
  // Center on Doha by default
  const defaultCenter = { lat: 25.2854, lng: 51.5310 };
  const [searchQuery, setSearchQuery] = useState('');
  const [isSearching, setIsSearching] = useState(false);
  const [suggestions, setSuggestions] = useState<any[]>([]);

  useEffect(() => {
    const delayDebounceFn = setTimeout(() => {
      if (searchQuery.trim().length > 2) {
        performSearch(searchQuery);
      } else {
        setSuggestions([]);
      }
    }, 500);

    return () => clearTimeout(delayDebounceFn);
  }, [searchQuery]);

  const performSearch = async (query: string) => {
    setIsSearching(true);
    try {
      const res = await axios.get<any>(`https://nominatim.openstreetmap.org/search`, {
        params: {
          format: 'json',
          q: query + ', Qatar',
          limit: 5
        },
        headers: {
          'Accept-Language': 'en'
        }
      });
      setSuggestions(res.data || []);
    } catch (err) {
      console.error("Search error", err);
    } finally {
      setIsSearching(false);
    }
  };

  const handleSelectSuggestion = (sug: any) => {
    const newPos = { lat: parseFloat(sug.lat), lng: parseFloat(sug.lon) };
    onPositionChange(newPos);
    setSearchQuery(sug.display_name);
    setSuggestions([]);
  };

  return (
    <div className="w-full space-y-2">
      {!readOnly && (
        <div className="relative z-10">
          <div className="flex gap-2">
            <input 
              type="text" 
              placeholder="Search for an area (e.g. West Bay)..." 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="flex-1 bg-white border border-[#F4E9E7] p-2 rounded-md text-sm outline-none focus:border-[#DAADB0]"
            />
            <div className="bg-[#DAADB0] text-white px-4 rounded-md font-bold text-sm flex items-center justify-center pointer-events-none">
              {isSearching ? "..." : <Search size={16} />}
            </div>
          </div>
          {suggestions.length > 0 && (
            <ul className="absolute top-full left-0 right-0 mt-1 bg-white border border-[#F4E9E7] rounded-md shadow-lg max-h-48 overflow-y-auto z-50">
              {suggestions.map((sug, idx) => (
                <li 
                  key={idx} 
                  onClick={() => handleSelectSuggestion(sug)}
                  className="p-2 hover:bg-[#F4E9E7]/30 cursor-pointer text-xs text-stone-600 border-b border-stone-50 last:border-0 truncate"
                >
                  {sug.display_name}
                </li>
              ))}
            </ul>
          )}
        </div>
      )}
      <div className="w-full h-64 rounded-xl overflow-hidden border-2 border-dashed border-[#DAADB0] z-0">
        <MapContainer 
          center={position || defaultCenter} 
          zoom={11} 
          scrollWheelZoom={true} 
          style={{ height: '100%', width: '100%', zIndex: 0 }}
        >
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OSM</a>'
            url="https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png"
          />
          <LocationMarker position={position} onPositionChange={onPositionChange} readOnly={readOnly} />
          <MapController position={position} />
        </MapContainer>
      </div>
    </div>
  );
}
