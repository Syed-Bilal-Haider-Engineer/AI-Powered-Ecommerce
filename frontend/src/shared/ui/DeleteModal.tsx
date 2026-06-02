// features/admin/products/DeleteModal.tsx
"use client";

import { Trash2 } from "lucide-react";
import Button from "@/src/shared/ui/Button";
import Modal from "./Modal";
import React from "react";


interface DeleteModalProps {
  product: any | null;
  isDeleting: boolean;
  onConfirm: () => void;
  onClose: () => void;
  open: boolean;
}

export default function DeleteModal({
  product,
  isDeleting,
  onConfirm,
  onClose,
    open,
}: DeleteModalProps) {

    const [selectedProduct, setSelectedProduct] = React.useState(true);
    React.useEffect(() => { setSelectedProduct(product)}, [product]);

  return (
    <Modal open={!!selectedProduct} onClose={onClose} title="Delete product" size="max-w-md">
      <div className="flex flex-col items-center gap-4 py-2 text-center">
        <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-red-50">
          <Trash2 size={24} className="text-red-500" />
        </div>
        <div>
          <p className="text-sm font-medium text-neutral-900">
            Are you sure you want to delete
          </p>
          <p className="mt-0.5 text-sm font-semibold text-neutral-900">
            "{product?.name}"?
          </p>
          <p className="mt-2 text-sm text-neutral-500">
            This action cannot be undone. The product will be permanently removed.
          </p>
        </div>

        <div className="flex w-full gap-3 pt-2">
          <Button
            variant="outline"
            className="flex-1"
            onClick={onClose}
            disabled={isDeleting}
          >
            Cancel
          </Button>
          <Button
            variant="danger"
            className="flex-1"
            onClick={onConfirm}
            loading={isDeleting}
          >
            Delete product
          </Button>
        </div>
      </div>
    </Modal>
  );
}