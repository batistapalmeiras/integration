declare namespace google.maps {
  interface LatLngLiteral {
    lat: number;
    lng: number;
  }

  interface LatLng {
    lat(): number;
    lng(): number;
  }

  interface MapOptions {
    center: LatLngLiteral;
    zoom: number;
    minZoom?: number;
    disableDefaultUI?: boolean;
    zoomControl?: boolean;
    fullscreenControl?: boolean;
    clickableIcons?: boolean;
    gestureHandling?: 'greedy' | 'cooperative';
  }

  class Map {
    constructor(element: HTMLElement, options: MapOptions);
    setOptions(options: Partial<MapOptions>): void;
    setCenter(position: LatLngLiteral | LatLng): void;
    panTo(position: LatLngLiteral): void;
    getZoom(): number | undefined;
    setZoom(zoom: number): void;
  }

  class Size {
    constructor(width: number, height: number);
  }

  class Point {
    constructor(x: number, y: number);
  }

  interface Icon {
    url: string;
    scaledSize: Size;
    anchor: Point;
  }

  interface MarkerOptions {
    map: Map | null;
    position: LatLngLiteral | LatLng;
    icon?: Icon;
    title: string;
    zIndex?: number;
  }

  class Marker {
    constructor(options: MarkerOptions);
    setMap(map: Map | null): void;
    addListener(event: 'click', handler: () => void): void;
  }
}

interface Window {
  bpGoogleMapsReady?: () => void;
}
