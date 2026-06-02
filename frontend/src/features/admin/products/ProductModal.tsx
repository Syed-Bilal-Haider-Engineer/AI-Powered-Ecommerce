"use client";

import { useEffect, useState, useRef } from "react";
import Modal from "@/src/shared/ui/Modal";
import Button from "@/src/shared/ui/Button";
import Input from "@/src/shared/ui/Input";
import { Product } from "@/src/@types/product";

const ALLOWED_MIME_TYPES = ["image/jpeg", "image/jpg", "image/png"];
const MAX_FILE_SIZE_MB = 5; 

export interface ProductFormDataWithFile {
  name: string;
  description: string;
  price: number;
  stock: number;
  image: File | null;
}

interface ProductModalProps {
  product: Product | null | "new";
  isSaving: boolean;
  onSave: (data: globalThis.FormData) => void; 
  onClose: () => void;
}

const EMPTY: ProductFormDataWithFile = {
  name: "",
  description: "",
  price: 0,
  stock: 0,
  image: null,
};

export default function ProductModal({
  product,
  isSaving,
  onSave,
  onClose,
}: ProductModalProps) {
  const isEdit = product !== "new" && product !== null;
  const [form, setForm] = useState<ProductFormDataWithFile>(EMPTY);
  const [previewUrl, setPreviewUrl] = useState<string>("");
  const [errors, setErrors] = useState<Partial<Record<keyof ProductFormDataWithFile, string>>>({});
  
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isEdit && product) {
      const p = product as Product;
      setForm({
        name: p.name,
        description: p.description,
        price: p.price,
        stock: p.stock,
        image: null, 
      });
      setPreviewUrl(p.image_url || "");
    } else {
      setForm(EMPTY);
      setPreviewUrl("");
      if (fileInputRef.current) fileInputRef.current.value = "";
    }
    setErrors({});
  }, [product, isEdit]);

  useEffect(() => {
    return () => {
      if (previewUrl && previewUrl.startsWith("blob:")) {
        URL.revokeObjectURL(previewUrl);
      }
    };
  }, [previewUrl]);

  const set = (field: keyof ProductFormDataWithFile, value: string | number | File | null) =>
    setForm((f) => ({ ...f, [field]: value }));

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0] || null;
    setErrors((prev) => ({ ...prev, image: undefined }));

    if (!file) {
      set("image", null);
      if (!isEdit) setPreviewUrl("");
      return;
    }

    if (!ALLOWED_MIME_TYPES.includes(file.type)) {
      setErrors((prev) => ({ ...prev, image: "Only JPG, JPEG, and PNG formats are accepted." }));
      if (fileInputRef.current) fileInputRef.current.value = "";
      return;
    }

    if (file.size > MAX_FILE_SIZE_MB * 1024 * 1024) {
      setErrors((prev) => ({ ...prev, image: `Image must be smaller than ${MAX_FILE_SIZE_MB}MB.` }));
      if (fileInputRef.current) fileInputRef.current.value = "";
      return;
    }

    set("image", file);
    const objectUrl = URL.createObjectURL(file);
    setPreviewUrl(objectUrl);
  };

  function validate(): boolean {
    const e: typeof errors = {};
    if (!form.name.trim()) e.name = "Name is required";
    if (!form.description.trim()) e.description = "Description is required";
    if (form.price <= 0) e.price = "Price must be greater than 0";
    if (form.stock < 0) e.stock = "Stock cannot be negative";
    
    if (!isEdit && !form.image) e.image = "Product image file is required";
    
    setErrors(e);
    return Object.keys(e).length === 0;
  }

  function handleSubmit() {
    if (!validate()) return;

    // Encapsulating the mutation envelope into native FormData
    const formData = new FormData();
    formData.append("name", form.name.trim());
    formData.append("description", form.description.trim());
    formData.append("price", form.price.toString());
    formData.append("stock", form.stock.toString());

    if (form.image) {
      formData.append("image", form.image); 
    }

    onSave(formData);
  }

  return (
    <Modal
      open={product !== null}
      onClose={onClose}
      title={isEdit ? "Edit product" : "Add product"}
      size="max-w-xl"
    >
      <div className="space-y-1">
        <Input
          label="Product name"
          placeholder="e.g. Ceramic Pour-Over"
          value={form.name}
          onChange={(e) => set("name", e.target.value)}
          error={errors.name}
        />

        <div>
          <label className="mb-2 block text-sm font-semibold text-neutral-700">
            Description
          </label>
          <textarea
            rows={3}
            placeholder="Short product description…"
            value={form.description}
            onChange={(e) => set("description", e.target.value)}
            className={`
              mb-5 w-full resize-none rounded-xl border border-neutral-200 bg-white px-4 py-3
              text-sm text-neutral-900 outline-none transition-all placeholder:text-neutral-400
              focus:border-neutral-400 focus:ring-2 focus:ring-neutral-100
              ${errors.description ? "border-red-400 focus:border-red-400" : ""}
            `}
          />
          {errors.description && (
            <p className="-mt-4 mb-4 text-xs font-medium text-red-500">{errors.description}</p>
          )}
        </div>

        <div className="grid grid-cols-2 gap-4">
          <Input
            label="Price ($)"
            type="number"
            min={0}
            step={0.01}
            placeholder="0.00"
            value={form.price || ""}
            onChange={(e) => set("price", parseFloat(e.target.value) || 0)}
            error={errors.price}
          />
          <Input
            label="Stock"
            type="number"
            min={0}
            step={1}
            placeholder="0"
            value={form.stock || ""}
            onChange={(e) => set("stock", parseInt(e.target.value) || 0)}
            error={errors.stock}
          />
        </div>

        <div>
          <label className="mb-2 block text-sm font-semibold text-neutral-700">
            Product Image (.jpg, .jpeg, .png)
          </label>
          <input
            type="file"
            ref={fileInputRef}
            accept=".jpg,.jpeg,.png,image/jpeg,image/png"
            onChange={handleFileChange}
            className={`
              mb-5 w-full rounded-xl border border-neutral-200 bg-white px-4 py-2.5
              text-sm text-neutral-900 outline-none transition-all file:mr-4 file:rounded-lg 
              file:border-0 file:bg-neutral-100 file:px-3 file:py-1 file:text-sm 
              file:font-semibold file:text-neutral-700 hover:file:bg-neutral-200
              ${errors.image ? "border-red-400 focus:border-red-400" : ""}
            `}
            required={!isEdit}  
          />
          {errors.image && (
            <p className="-mt-4 mb-4 text-xs font-medium text-red-500">{errors.image}</p>
          )}
        </div>

        {previewUrl && (
          <div className="overflow-hidden rounded-xl border border-neutral-200 mb-4">
            <img
              src={previewUrl}
              alt="Preview"
              className="h-32 w-full object-cover"
              onError={(e) => (e.currentTarget.style.display = "none")}
            />
          </div>
        )}

        <div className="flex gap-3 pt-4">
          <Button variant="outline" className="flex-1" onClick={onClose} disabled={isSaving}>
            Cancel
          </Button>
          <Button className="flex-1" onClick={handleSubmit} loading={isSaving}>
            {isEdit ? "Save changes" : "Add product"}
          </Button>
        </div>
      </div>
    </Modal>
  );
}