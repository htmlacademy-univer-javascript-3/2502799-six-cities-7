import {renderHook} from '@testing-library/react';
import {Map} from 'leaflet';
import {MutableRefObject} from 'react';
import {City} from '../types/offer.ts';
import useMap from './use-map.ts';

describe('Hook: useMap', () => {
  const mockCity: City = {
    name: 'Amsterdam',
    location: {
      latitude: 52.37454,
      longitude: 4.897976,
      zoom: 12,
    },
  };

  it('should return null when mapRef.current is null', () => {
    const mapRef: MutableRefObject<HTMLElement | null> = {current: null};
    const {result} = renderHook(() => useMap(mapRef, mockCity));

    expect(result.current).toBeNull();
  });

  it('should return Map instance centered on city when mapRef.current is set', () => {
    const mapContainer = document.createElement('div');
    document.body.appendChild(mapContainer);
    const mapRef: MutableRefObject<HTMLElement | null> = {current: mapContainer};

    const {result} = renderHook(() => useMap(mapRef, mockCity));

    expect(result.current).toBeInstanceOf(Map);
    expect(result.current?.getZoom()).toBe(mockCity.location.zoom);
    expect(result.current?.getCenter().lat).toBeCloseTo(mockCity.location.latitude);
    expect(result.current?.getCenter().lng).toBeCloseTo(mockCity.location.longitude);

    result.current?.remove();
    document.body.removeChild(mapContainer);
  });
});
