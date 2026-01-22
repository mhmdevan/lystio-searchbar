import type { SearchFilters, DistrictSelection, CategoryItem, RentType } from './types';

export const initialFilters: SearchFilters = {
    rentType: 'rent',
    within: [],
    category: null,
    price: { min: null, max: null },
    priceMode: 'total',
    locationQuery: '',
};

export function addDistrict(filters: SearchFilters, district: DistrictSelection): SearchFilters {
    if (filters.within.some((d) => d.id === district.id)) return filters;
    return { ...filters, within: [...filters.within, district], locationQuery: '' };
}

export function removeDistrict(filters: SearchFilters, id: string): SearchFilters {
    return { ...filters, within: filters.within.filter((d) => d.id !== id) };
}

export function setCategory(filters: SearchFilters, category: CategoryItem | null): SearchFilters {
    return { ...filters, category };
}

export function setRentType(filters: SearchFilters, rentType: RentType): SearchFilters {
    return { ...filters, rentType };
}

export function setLocationQuery(filters: SearchFilters, text: string): SearchFilters {
    return { ...filters, locationQuery: text };
}

export function setPriceMin(filters: SearchFilters, min: number | null): SearchFilters {
    const max = filters.price.max;
    if (min !== null && max !== null && min > max) {
        return { ...filters, price: { min, max: min } };
    }
    return { ...filters, price: { ...filters.price, min } };
}

export function setPriceMax(filters: SearchFilters, max: number | null): SearchFilters {
    const min = filters.price.min;
    if (min !== null && max !== null && max < min) {
        return { ...filters, price: { min: max, max } };
    }
    return { ...filters, price: { ...filters.price, max } };
}

export function togglePriceMode(filters: SearchFilters): SearchFilters {
    return { ...filters, priceMode: filters.priceMode === 'total' ? 'per_sqm' : 'total' };
}

/**
 * Collapsed header summary (base version).
 * Later you’ll align this to Figma exactly.
 */
export function getCollapsedSummary(filters: SearchFilters) {
    const parts: string[] = [];

    if (filters.within.length > 0) parts.push(filters.within.map((d) => d.label).join(', '));
    else parts.push('Location');

    if (filters.category) parts.push(filters.category.name);
    else parts.push('Category');

    const { min, max } = filters.price;
    if (min !== null || max !== null) {
        const a = min !== null ? `€${min}` : '€—';
        const b = max !== null ? `€${max}` : '€—';
        parts.push(`${a} – ${b}`);
    } else {
        parts.push('Price');
    }

    return parts.join(' • ');
}

/**
 * Payload builder for count API (for later).
 * For now it’s here to keep domain consistent.
 */
export function buildCountPayload(filters: SearchFilters) {
    return {
        withinId: filters.within.map((d) => d.id),
        type: filters.category ? [filters.category.id] : [],
        rentType: [filters.rentType], 
        rent: [filters.price.min ?? undefined, filters.price.max ?? undefined].filter(
            (x) => typeof x === 'number',
        ),
    };
}
