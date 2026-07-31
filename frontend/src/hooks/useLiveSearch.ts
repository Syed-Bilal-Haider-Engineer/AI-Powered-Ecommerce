import { useMemo } from 'react';
import {
  useProducts,
  useSearchProducts,
} from '../features/products/queries/product.queries';
import { useDebouncedValue } from './useDebouncedValue';

export function useLiveProductsSearch(search: string) {
  const { debounced, loading: isDebouncing } = useDebouncedValue(search, 400);
  const normalizedSearch = debounced.trim();

  const { data: allProducts = [], isLoading: isLoadingAll } = useProducts();
  const isSearchMode = useMemo(() => normalizedSearch.length > 0, [normalizedSearch]);

  const {
    data: searchedProducts = [],
    isLoading: isLoadingSearch,
    isFetching: isFetchingSearch,
  } = useSearchProducts(normalizedSearch, isSearchMode);

  const displayedProducts = useMemo(() => {
    return isSearchMode ? searchedProducts : allProducts;
  }, [isSearchMode, searchedProducts, allProducts]);

  return {
    data: displayedProducts,
    isLoading: isSearchMode ? isLoadingSearch : isLoadingAll,
    isSearching: isSearchMode && (isDebouncing || isFetchingSearch),
    isSearchMode,
    isDebouncing,
  };
}
