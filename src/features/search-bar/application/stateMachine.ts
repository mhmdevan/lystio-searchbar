import type { DropdownName, RentType, DistrictSelection, CategoryItem } from '../domain/types';
import {
    initialFilters,
    addDistrict,
    removeDistrict,
    setCategory,
    setRentType,
    setLocationQuery,
    setPriceMin,
    setPriceMax,
    togglePriceMode,
} from '../domain/filters';

export interface SearchBarState {
    expanded: boolean;
    openDropdown: DropdownName;
    filters: typeof initialFilters;
    isLoading: boolean;
}

export type SearchBarEvent =
    | { type: 'TOGGLE_EXPANDED' }
    | { type: 'SET_EXPANDED'; value: boolean }
    | { type: 'OPEN_DROPDOWN'; name: Exclude<DropdownName, null> }
    | { type: 'CLOSE_DROPDOWN' }
    | { type: 'SET_RENT_TYPE'; value: RentType }
    | { type: 'SET_LOCATION_QUERY'; value: string }
    | { type: 'ADD_DISTRICT'; value: DistrictSelection }
    | { type: 'REMOVE_DISTRICT'; id: string }
    | { type: 'SET_CATEGORY'; value: CategoryItem | null }
    | { type: 'SET_PRICE_MIN'; value: number | null }
    | { type: 'SET_PRICE_MAX'; value: number | null }
    | { type: 'TOGGLE_PRICE_MODE' }
    | { type: 'SET_LOADING'; value: boolean };

export const initialState: SearchBarState = {
    expanded: false,
    openDropdown: null,
    filters: initialFilters,
    isLoading: false,
};

export function searchBarReducer(state: SearchBarState, event: SearchBarEvent): SearchBarState {
    switch (event.type) {
        case 'TOGGLE_EXPANDED': {
            const next = !state.expanded;
            return { ...state, expanded: next, openDropdown: next ? state.openDropdown : null };
        }
        case 'SET_EXPANDED': {
            return { ...state, expanded: event.value, openDropdown: event.value ? state.openDropdown : null };
        }
        case 'OPEN_DROPDOWN': {
            return { ...state, expanded: true, openDropdown: event.name };
        }
        case 'CLOSE_DROPDOWN': {
            return { ...state, openDropdown: null };
        }
        case 'SET_RENT_TYPE': {
            return { ...state, filters: setRentType(state.filters, event.value) };
        }
        case 'SET_LOCATION_QUERY': {
            return { ...state, filters: setLocationQuery(state.filters, event.value) };
        }
        case 'ADD_DISTRICT': {
            return { ...state, filters: addDistrict(state.filters, event.value) };
        }
        case 'REMOVE_DISTRICT': {
            return { ...state, filters: removeDistrict(state.filters, event.id) };
        }
        case 'SET_CATEGORY': {
            return { ...state, filters: setCategory(state.filters, event.value) };
        }
        case 'SET_PRICE_MIN': {
            return { ...state, filters: setPriceMin(state.filters, event.value) };
        }
        case 'SET_PRICE_MAX': {
            return { ...state, filters: setPriceMax(state.filters, event.value) };
        }
        case 'TOGGLE_PRICE_MODE': {
            return { ...state, filters: togglePriceMode(state.filters) };
        }
        case 'SET_LOADING': {
            return { ...state, isLoading: event.value };
        }
        default:
            return state;
    }
}
