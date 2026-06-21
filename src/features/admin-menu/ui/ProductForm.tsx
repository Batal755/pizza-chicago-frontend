"use client";

import { useEffect, useState } from "react";
import type { FormEvent } from "react";
import { Button, Input, Select, Textarea } from "@/shared/ui-kit";
import type { Category } from "@/entities/category";
import type { Product } from "@/entities/product";
import {
  createProduct,
  updateProduct,
  type CreateProductPayload,
} from "../api";

interface ProductFormProps {
  // Список категорий для выбора.
  categories: Category[];
  // Редактируемый товар (если есть) — иначе режим создания.
  product?: Product | null;
  // Колбэк после успешного сохранения (передаёт сохранённый товар).
  onSaved: (product: Product) => void;
  // Отмена редактирования/создания.
  onCancel: () => void;
}

// Форма создания/редактирования товара.
export function ProductForm({
  categories,
  product,
  onSaved,
  onCancel,
}: ProductFormProps) {
  const isEdit = Boolean(product);

  const [name, setName] = useState(product?.name ?? "");
  const [description, setDescription] = useState(product?.description ?? "");
  const [price, setPrice] = useState(
    product?.price != null ? String(product.price) : "",
  );
  const [imageUrl, setImageUrl] = useState(product?.imageUrl ?? "");
  const [categoryId, setCategoryId] = useState(product?.categoryId ?? "");
  const [isAvailable, setIsAvailable] = useState(
    product?.isAvailable ?? true,
  );

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Если категория товара не задана, а список категорий загрузился —
  // оставляем поле пустым (требуем явного выбора).
  useEffect(() => {
    if (product?.categoryId) setCategoryId(product.categoryId);
  }, [product]);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError(null);

    const priceNum = Number(price);
    if (!name.trim()) {
      setError("Укажите название товара");
      return;
    }
    if (!categoryId) {
      setError("Выберите категорию");
      return;
    }
    if (!Number.isFinite(priceNum) || priceNum < 0) {
      setError("Укажите корректную цену");
      return;
    }

    const payload: CreateProductPayload = {
      name: name.trim(),
      description: description.trim(),
      price: priceNum,
      imageUrl: imageUrl.trim(),
      categoryId,
      isAvailable,
    };

    setSubmitting(true);
    try {
      const saved =
        isEdit && product
          ? await updateProduct(product.id, payload)
          : await createProduct(payload);
      onSaved(saved);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Не удалось сохранить товар",
      );
    } finally {
      setSubmitting(false);
    }
  }

  const categoryOptions = categories.map((c) => ({
    value: c.id,
    label: c.name,
  }));

  return (
    <form className="pc-admin-form" onSubmit={handleSubmit}>
      <h2 className="pc-h2">{isEdit ? "Изменить товар" : "Новый товар"}</h2>

      <Input
        label="Название"
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="Например, Чикаго Пепперони"
      />

      <Textarea
        label="Описание"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        rows={3}
        placeholder="Состав, особенности"
      />

      <div className="pc-admin-form__row">
        <Input
          label="Цена, ₽"
          type="number"
          min={0}
          step={1}
          value={price}
          onChange={(e) => setPrice(e.target.value)}
          placeholder="700"
        />
        <Select
          label="Категория"
          options={categoryOptions}
          placeholder="Выберите категорию"
          value={categoryId}
          onChange={(e) => setCategoryId(e.target.value)}
        />
      </div>

      <Input
        label="Ссылка на изображение"
        value={imageUrl}
        onChange={(e) => setImageUrl(e.target.value)}
        placeholder="https://…"
      />

      <label className="pc-admin-check">
        <input
          type="checkbox"
          checked={isAvailable}
          onChange={(e) => setIsAvailable(e.target.checked)}
        />
        <span>Товар доступен для заказа</span>
      </label>

      {error && <p className="pc-form__error">{error}</p>}

      <div className="pc-admin-form__actions">
        <Button type="submit" variant="primary" disabled={submitting}>
          {submitting ? "Сохраняем…" : isEdit ? "Сохранить" : "Создать"}
        </Button>
        <Button
          type="button"
          variant="outline"
          onClick={onCancel}
          disabled={submitting}
        >
          Отмена
        </Button>
      </div>
    </form>
  );
}
