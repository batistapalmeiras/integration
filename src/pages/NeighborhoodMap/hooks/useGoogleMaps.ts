// React
import { useEffect, useState } from 'react';
// Local
import { GOOGLE_MAPS_API_KEY, loadGoogleMaps } from '../../../lib/googleMaps';

type GoogleMapsState =
  | { status: 'loading' }
  | { status: 'missing-key' }
  | { status: 'error' }
  | { status: 'ready'; maps: typeof google.maps };

export function useGoogleMaps(): GoogleMapsState {
  const [state, setState] = useState<GoogleMapsState>({ status: GOOGLE_MAPS_API_KEY ? 'loading' : 'missing-key' });

  useEffect(() => {
    if (!GOOGLE_MAPS_API_KEY) return;
    loadGoogleMaps()
      .then((maps) => setState({ status: 'ready', maps }))
      .catch(() => setState({ status: 'error' }));
  }, []);

  return state;
}
