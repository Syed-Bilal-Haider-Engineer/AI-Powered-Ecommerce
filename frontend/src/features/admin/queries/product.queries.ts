import { useMutation, useQueryClient } from "@tanstack/react-query";
import { productService } from "../../../services/product.service";

export function useProductMutations() {
  const qc = useQueryClient();
  const invalidate = () => qc.invalidateQueries({ queryKey: ["products"] });

  const add = useMutation({
    // Receives native FormData for multipart/form-data upload
    mutationFn: (data: globalThis.FormData) => productService.create(data),
    onSuccess: invalidate,
  });

  const edit = useMutation({
    // Updated: Changed 'data' type from ProductFormData to globalThis.FormData
    mutationFn: ({ id, data }: { id: string; data: globalThis.FormData }) =>
      productService.update(id, data),
    onSuccess: invalidate,
  });

  const remove = useMutation({
    mutationFn: (id: string) => productService.remove(id),
    onSuccess: invalidate,
  });

  return { add, edit, remove };
}