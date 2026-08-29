import { useMemo } from 'react';
import {
  useProducts,
  useSearchProducts,
} from '../features/products/queries/product.queries';
import { useDebouncedValue } from './useDebouncedValue';

export function useLiveProductsSearch(search: string) {
  const { debounced, loading: isDebouncing } = useDebouncedValue(search, 400);
  const normalizedSearch = debounced.trim();

  const {
    data: allProducts = [],
    isLoading: isLoadingAll,
    isError: isAllError,
    error: allError,
    refetch: refetchAll,
    isFetching: isFetchingAll,
  } = useProducts();
  const isSearchMode = useMemo(() => normalizedSearch.length > 0, [normalizedSearch]);

  const {
    data: searchedProducts = [],
    isLoading: isLoadingSearch,
    isFetching: isFetchingSearch,
    isError: isSearchError,
    error: searchError,
    refetch: refetchSearch,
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
    isError: isSearchMode ? isSearchError : isAllError,
    error: isSearchMode ? searchError : allError,
    refetch: isSearchMode ? refetchSearch : refetchAll,
    isFetching: isSearchMode ? isFetchingSearch : isFetchingAll,
  };
}
