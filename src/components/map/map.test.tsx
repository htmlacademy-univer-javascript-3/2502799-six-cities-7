import {render} from '@testing-library/react';
import {makeFakeOffer} from '../../test-utils/mocks.ts';
import Map from './map.tsx';

describe('Component: Map', () => {
  it('should render markers for offers and highlight active offer marker', () => {
    const firstOffer = makeFakeOffer({id: '1'});
    const secondOffer = makeFakeOffer({id: '2'});

    const {container} = render(
      <Map
        city={firstOffer.city}
        offers={[firstOffer, secondOffer]}
        activeOfferId="2"
      />
    );

    const markers = container.querySelectorAll('.leaflet-marker-icon');
    expect(markers).toHaveLength(2);
    expect(markers[0].getAttribute('src')).toBe('img/pin.svg');
    expect(markers[1].getAttribute('src')).toBe('img/pin-active.svg');
  });
});
