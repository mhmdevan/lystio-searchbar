'use client';

import { useCallback, useMemo, useReducer } from 'react';
import { initialState, searchBarReducer } from './stateMachine';
import type { CategoryItem, DistrictSelection, RentType } from '../domain/types';

export function useSearchBarController() {
    const [state, dispatch] = useReducer(searchBarReducer, initialState);

    const actions = useMemo(() => {
        return {
            toggleExpanded: () => dispatch({ type: 'TOGGLE_EXPANDED' }),
            setExpanded: (v: boolean) => dispatch({ type: 'SET_EXPANDED', value: v }),

            openDropdown: (name: 'location' | 'category' | 'price') =>
                dispatch({ type: 'OPEN_DROPDOWN', name }),
            closeDropdown: () => dispatch({ type: 'CLOSE_DROPDOWN' }),

            setRentType: (v: RentType) => dispatch({ type: 'SET_RENT_TYPE', value: v }),

            setLocationQuery: (v: string) => dispatch({ type: 'SET_LOCATION_QUERY', value: v }),
            addDistrict: (d: DistrictSelection) => dispatch({ type: 'ADD_DISTRICT', value: d }),
            removeDistrict: (id: string) => dispatch({ type: 'REMOVE_DISTRICT', id }),

            setCategory: (c: CategoryItem | null) => dispatch({ type: 'SET_CATEGORY', value: c }),

            setPriceMin: (v: number | null) => dispatch({ type: 'SET_PRICE_MIN', value: v }),
            setPriceMax: (v: number | null) => dispatch({ type: 'SET_PRICE_MAX', value: v }),
            togglePriceMode: () => dispatch({ type: 'TOGGLE_PRICE_MODE' }),

            setLoading: (v: boolean) => dispatch({ type: 'SET_LOADING', value: v }),
        };
    }, []);

    const selectors = useMemo(() => {
        return {
            isDropdownOpen: (name: 'location' | 'category' | 'price') => state.openDropdown === name,
        };
    }, [state.openDropdown]);

    // Optional convenience: stable callbacks
    const onOutsideClose = useCallback(() => {
        if (state.openDropdown) actions.closeDropdown();
    }, [actions, state.openDropdown]);

    return { state, actions, selectors, onOutsideClose };
}
