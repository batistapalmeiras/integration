export const GOOGLE_MAPS_API_KEY: string | undefined = import.meta.env.VITE_GOOGLE_MAPS_API_KEY || undefined;

const READY_CALLBACK = 'bpGoogleMapsReady';

let loading: Promise<typeof google.maps> | null = null;

export function loadGoogleMaps(): Promise<typeof google.maps> {
  if (!loading) {
    loading = new Promise((resolve, reject) => {
      window[READY_CALLBACK] = () => resolve(google.maps);
      const script = document.createElement('script');
      script.src = `https://maps.googleapis.com/maps/api/js?key=${GOOGLE_MAPS_API_KEY}&callback=${READY_CALLBACK}&language=pt-BR&region=BR`;
      script.async = true;
      script.onerror = () => {
        loading = null;
        reject(new Error('Google Maps script failed to load'));
      };
      document.head.append(script);
    });
  }
  return loading;
}
