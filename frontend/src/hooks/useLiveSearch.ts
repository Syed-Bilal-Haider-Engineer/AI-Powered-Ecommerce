import { useMemo } from "react";
import {
  useProducts,
  useSearchProducts,
} from "../features/products/queries/product.queries";

import { useDebouncedValue } from "./useDebouncedValue";

export function useLiveProductsSearch(search: string) {
  const { debounced, loading: isDebouncing } = useDebouncedValue(search, 2000);

  const { data: allProducts = [], isLoading: isLoadingAll } = useProducts();
  const isSearchMode = useMemo(() => debounced.trim().length > 0, [debounced]);

  const { data: searchedProducts = [], isLoading: isLoadingSearch } =
    useSearchProducts(debounced, isSearchMode);
    
  const displayedProducts = useMemo(() => {
    return isSearchMode ? searchedProducts : allProducts;
  }, [isSearchMode, searchedProducts, allProducts]);

  return {
    data: displayedProducts,
    isLoading: isSearchMode ? isLoadingSearch : isLoadingAll,

    isDebouncing,
  };
}
