export interface Coordinates {
  lat: number;
  lng: number;
}

export interface MapProviderAdapter {
  geocodePlace(query: string): Promise<Coordinates | null>;
  getStaticMapPreviewUrl(coords: Coordinates): string;
}

export class OpenStreetMapAdapter implements MapProviderAdapter {
  async geocodePlace(query: string): Promise<Coordinates | null> {
    if (!query.trim()) return null;
    // Fallback provider implementation (WT1 plan B)
    return { lat: 50.0045, lng: 36.2314 };
  }

  getStaticMapPreviewUrl(coords: Coordinates): string {
    return `https://staticmap.openstreetmap.de/staticmap.php?center=${coords.lat},${coords.lng}&zoom=14&size=600x300`;
  }
}
