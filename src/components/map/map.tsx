import {memo, useEffect, useRef} from 'react';
import {Icon, Marker, layerGroup} from 'leaflet';
import 'leaflet/dist/leaflet.css';
import useMap from '../../hooks/use-map.ts';
import {City, Offers} from '../../types/offer.ts';

type MapProps = {
  city: City;
  offers: Offers;
  activeOfferId?: string | null;
};

const MarkerIconUrl = {
  Default: 'img/pin.svg',
  Current: 'img/pin-active.svg',
} as const;

const MarkerIconSize = {
  Width: 27,
  Height: 39,
  AnchorX: 13.5,
  AnchorY: 39,
} as const;

const defaultCustomIcon = new Icon({
  iconUrl: MarkerIconUrl.Default,
  iconSize: [MarkerIconSize.Width, MarkerIconSize.Height],
  iconAnchor: [MarkerIconSize.AnchorX, MarkerIconSize.AnchorY],
});

const currentCustomIcon = new Icon({
  iconUrl: MarkerIconUrl.Current,
  iconSize: [MarkerIconSize.Width, MarkerIconSize.Height],
  iconAnchor: [MarkerIconSize.AnchorX, MarkerIconSize.AnchorY],
});

function MapComponent({city, offers, activeOfferId}: MapProps): JSX.Element {
  const mapRef = useRef(null);
  const map = useMap(mapRef, city);

  useEffect(() => {
    if (map) {
      map.setView(
        [city.location.latitude, city.location.longitude],
        city.location.zoom
      );
    }
  }, [map, city]);

  useEffect(() => {
    if (map) {
      const markerLayer = layerGroup().addTo(map);

      offers.forEach((offer) => {
        const marker = new Marker({
          lat: offer.location.latitude,
          lng: offer.location.longitude,
        });

        marker
          .setIcon(
            activeOfferId !== undefined && offer.id === activeOfferId
              ? currentCustomIcon
              : defaultCustomIcon
          )
          .addTo(markerLayer);
      });

      return () => {
        map.removeLayer(markerLayer);
      };
    }
  }, [map, offers, activeOfferId]);

  return <div style={{height: '100%'}} ref={mapRef}></div>;
}

const Map = memo(MapComponent);

export default Map;
