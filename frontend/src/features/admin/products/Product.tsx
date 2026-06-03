"use client";

import { useState } from "react";
import Image from "next/image";
import { LayoutGrid, List, Plus } from "lucide-react";
import { TableVirtuoso, VirtuosoGrid } from "react-virtuoso"; // Import both Virtuoso engines

import SearchBar from "@/src/shared/ui/SearchBar";
import Button from "@/src/shared/ui/Button";
import ProductModal from "./ProductModal";
import RowActions from "@/src/shared/ui/RowActions";
import StockBadge from "@/src/shared/ui/StockBadge";
import DeleteModal from "@/src/shared/ui/DeleteModal";
import { Product } from "@/src/@types/product";
import { useProductMutations } from "../queries/product.queries";
import { useLiveProductsSearch } from "@/src/hooks/useLiveSearch";
import Loading from "@/src/shared/ui/Loading";
import { showSuccess } from "@/src/shared/ui/toast";

type ProductModalState = Product | "new" | null;
type DeleteModalState = Product | null;

export default function AdminProductsPage() {
  const { add, edit, remove } = useProductMutations();
  const [view, setView] = useState<"table" | "grid">("table");
  const [productModal, setProductModal] = useState<ProductModalState>(null);
  const [deleteModal, setDeleteModal] = useState<DeleteModalState>(null);
  const [search, setSearch] = useState("");

  const {
    data: products = [],
    isLoading,
    isDebouncing,
  } = useLiveProductsSearch(search);

  async function handleSave(formData: globalThis.FormData) {
    if (productModal === "new") {
      await add.mutateAsync(formData, {
        onSuccess: () => {
          showSuccess("Product added successfully!");
          setProductModal(null)
        }
      });
      return;
    }

    if (productModal) {
      await edit.mutateAsync(
        { id: productModal.id, data: formData },
        { onSuccess: () => {
          showSuccess("Product updated successfully!");
          setProductModal(null)
        } },
      );
    }
  }

  async function handleDelete() {
    if (!deleteModal) return;
    await remove.mutateAsync(deleteModal.id, {
      onSuccess: () => {
        showSuccess("Product deleted successfully!");
        setDeleteModal(null);
      },
    });
  }

  const isSaving = add.isPending || edit.isPending;

  if (isLoading) return <Loading />;

  const viewToggle = (
    <div className="flex overflow-hidden rounded-xl border border-neutral-200">
      {(["table", "grid"] as const).map((mode) => (
        <button
          key={mode}
          onClick={() => setView(mode)}
          className={`flex h-10 w-10 items-center justify-center transition ${
            view === mode
              ? "bg-neutral-900 text-white"
              : "bg-white text-neutral-500 hover:bg-neutral-100"
          }`}
          aria-label={`${mode} view`}
        >
          {mode === "table" ? <List size={15} /> : <LayoutGrid size={15} />}
        </button>
      ))}
    </div>
  );

  return (
    <>
      <div className="mx-auto max-w-7xl space-y-6 p-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-xl font-semibold text-neutral-900">Products</h1>
            <p className="text-sm text-neutral-500">
              {products.length} total products
            </p>
          </div>
          <Button onClick={() => setProductModal("new")}>
            <Plus size={15} /> Add product
          </Button>
        </div>

       {products?.length > 0 && (
         <SearchBar
          value={search}
          onChange={setSearch}
          placeholder="Search products…"
          isDebouncing={isDebouncing}
          actions={viewToggle}
        />
       ) }

        {products?.length > 0 ? (
          <>
            {/* 1. VIRTUALIZED TABLE VIEW */}
            {view === "table" && (
              <div className="overflow-hidden rounded-2xl border border-neutral-200 bg-white shadow-sm">
                <TableVirtuoso
                  useWindowScroll
                  data={products}
                  components={{
                    Table: (props) => (
                      <table {...props} className="w-full border-collapse" />
                    ),
                    TableHead: (props) => (
                      <thead
                        {...props}
                        className="border-b border-neutral-200 bg-neutral-50 sticky top-0 z-10"
                      />
                    ),
                  }}
                  fixedHeaderContent={() => (
                    <tr>
                      {["Product", "Price", "Stock", "Description", ""].map(
                        (h, i) => (
                          <th
                            key={i}
                            className="px-5 py-4 text-left text-xs font-semibold uppercase tracking-wide text-neutral-500 bg-neutral-50"
                          >
                            {h}
                          </th>
                        ),
                      )}
                    </tr>
                  )}
                  itemContent={(_, p: Product) => (
                    <>
                      <td className="px-5 py-4">
                        <div className="flex items-center gap-3">
                          <div className="relative h-10 w-10 shrink-0 overflow-hidden rounded-lg bg-neutral-100">
                            {p.image_url ? (
                              <Image
                                src={p.image_url}
                                alt={p.name}
                                fill
                                className="object-cover"
                              />
                            ) : (
                              <div className="flex h-full w-full items-center justify-center bg-neutral-200 text-xs text-neutral-400">
                                No Img
                              </div>
                            )}
                          </div>
                          <div>
                            <p className="text-sm font-medium text-neutral-900">
                              {p.name}
                            </p>
                            <p className="text-xs text-neutral-400">{p.id}</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-5 py-4 text-sm font-semibold text-neutral-900">
                        ${Number(p.price ?? 0).toFixed(2)}
                      </td>
                      <td className="px-5 py-4">
                        <StockBadge stock={p.stock} />
                      </td>
                      <td className="max-w-xs px-5 py-4 text-sm text-neutral-500">
                        {p.description?.slice(0, 60)}…
                      </td>
                      <td className="px-5 py-4">
                        <RowActions
                          onEdit={() => setProductModal(p)}
                          onDelete={() => setDeleteModal(p)}
                        />
                      </td>
                    </>
                  )}
                />
              </div>
            )}

            {/* 2. VIRTUALIZED GRID VIEW */}
            {view === "grid" && (
              <VirtuosoGrid
                useWindowScroll
                data={products}
                listClassName="grid gap-5 sm:grid-cols-2 xl:grid-cols-3 w-full"
                itemContent={(_, p: Product) => (
                  <div className="group relative overflow-hidden rounded-2xl border border-neutral-200 bg-white p-4 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md h-full flex flex-col justify-between">
                    <div>
                      <div className="relative h-40 w-full overflow-hidden rounded-xl bg-neutral-100">
                        {p.image_url && (
                          <Image
                            src={p.image_url}
                            alt={p.name}
                            fill
                            className="object-cover"
                          />
                        )}
                      </div>
                      <div className="mt-4">
                        <h3 className="text-sm font-semibold text-neutral-900">
                          {p.name}
                        </h3>
                        <p className="mt-1 text-xs text-neutral-500">
                          {p.description?.slice(0, 80)}…
                        </p>
                      </div>
                    </div>
                    <div className="mt-4 flex items-center justify-between border-t border-neutral-100 pt-3">
                      <span className="text-sm font-semibold text-neutral-900">
                        ${Number(p.price ?? 0).toFixed(2)}
                      </span>
                      <div className="flex items-center">
                        <StockBadge stock={p.stock} />
                        <RowActions
                          onEdit={() => setProductModal(p)}
                          onDelete={() => setDeleteModal(p)}
                        />
                      </div>
                    </div>
                  </div>
                )}
              />
            )}
          </>
        ) : (
          <div className="flex flex-col items-center justify-center gap-3 py-20 text-center">
            <p className="text-sm text-neutral-500">No products found</p>
            {search && (
              <button
                onClick={() => setSearch("")}
                className="text-sm text-neutral-900 underline underline-offset-2"
              >
                Clear search
              </button>
            )}
          </div>
        )}
      </div>

      {/* Modals Layout Overlays */}
      <ProductModal
        product={productModal}
        isSaving={isSaving}
        onSave={(data) => handleSave(data)}
        onClose={() => setProductModal(null)}
      />
      <DeleteModal
        open={!!deleteModal}
        product={deleteModal}
        isDeleting={remove.isPending}
        onConfirm={handleDelete}
        onClose={() => setDeleteModal(null)}
      />
    </>
  );
}
