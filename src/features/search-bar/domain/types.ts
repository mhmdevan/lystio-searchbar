export type RentType = 'rent' | 'buy' | 'ai';
export type DropdownName = 'location' | 'category' | 'price' | null;
export type PriceMode = 'total' | 'per_sqm';

export type DistrictSource = 'boundary' | 'mapbox';

export interface DistrictSelection {
    id: string; // e.g. "osm:b4:..."
    label: string; // human readable, e.g. "Innere Stadt"
    source: DistrictSource;
}

export interface CategoryItem {
    id: number;
    name: string;
}

export interface PriceRange {
    min: number | null;
    max: number | null;
}

export interface SearchFilters {
    rentType: RentType;
    within: DistrictSelection[];
    category: CategoryItem | null;
    price: PriceRange;
    priceMode: PriceMode; // UI toggle only for now
    locationQuery: string; // typing in location field
}
