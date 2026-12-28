import {useEffect, useState, MutableRefObject, useRef} from 'react';
import {Map, TileLayer} from 'leaflet';
import {City} from '../types/offer.ts';

const TileLayerConfig = {
  Url: 'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png',
  Attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
} as const;

function useMap(mapRef: MutableRefObject<HTMLElement | null>, city: City): Map | null {
  const [map, setMap] = useState<Map | null>(null);
  const isRenderedRef = useRef<boolean>(false);

  useEffect(() => {
    let isMounted = true;

    if (mapRef.current !== null && !isRenderedRef.current) {
      const instance = new Map(mapRef.current, {
        center: {
          lat: city.location.latitude,
          lng: city.location.longitude,
        },
        zoom: city.location.zoom,
      });

      const layer = new TileLayer(TileLayerConfig.Url, {
        attribution: TileLayerConfig.Attribution,
      });

      instance.addLayer(layer);

      if (isMounted) {
        setMap(instance);
      }
      isRenderedRef.current = true;
    }

    return () => {
      isMounted = false;
    };
  }, [mapRef, city]);

  return map;
}

export default useMap;
