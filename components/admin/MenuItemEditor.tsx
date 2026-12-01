"use client";

import { useState } from "react";
import { Plus, Trash2 } from "lucide-react";
import type { MenuCategory, MenuItem } from "@/types/menu";

type Props = {
  item: MenuItem | null;
  categories: MenuCategory[];
  initialCategory: string;
  onSave: (item: MenuItem, categoryId: string) => void;
  onCancel: () => void;
};

const inputClass =
  "mt-2 w-full border border-havana-espresso/15 bg-white px-3 py-3 text-xs outline-none transition focus:border-havana-gold";

export default function MenuItemEditor({
  item,
  categories,
  initialCategory,
  onSave,
  onCancel,
}: Props) {
  const [name, setName] = useState(item?.name ?? "");
  const [description, setDescription] = useState(item?.description ?? "");
  const [price, setPrice] = useState(
    item?.price === undefined ? "" : String(item.price),
  );
  const [categoryId, setCategoryId] = useState(initialCategory);
  const [available, setAvailable] = useState(item?.available !== false);

  const [priceOptions, setPriceOptions] = useState(
    item?.priceOptions?.map((option) => ({ ...option })) ?? [],
  );

  const [options, setOptions] = useState(
    item?.options?.map((option) => ({
      ...option,
      choices: [...option.choices],
      additionalPrice:
        option.additionalPrice === undefined
          ? ""
          : String(option.additionalPrice),
    })) ?? [],
  );

  const [error, setError] = useState("");

  function updatePriceOption(
    index: number,
    field: "label" | "price",
    value: string,
  ) {
    setPriceOptions((current) =>
      current.map((option, i) =>
        i === index
          ? {
              ...option,
              [field]: field === "price" ? Number(value) : value,
            }
          : option,
      ),
    );
  }

 function updateOption(
   index: number,
   field: "label" | "choices" | "additionalPrice",
   value: string,
 ) {
   setOptions((current) =>
     current.map((option, i) => {
       if (i !== index) return option;

       if (field === "choices") {
         return {
           ...option,
           choices: value
             .split(",")
             .map((choice) => choice.trim())
             .filter(Boolean),
         };
       }

       if (field === "additionalPrice") {
         return { ...option, additionalPrice: value };
       }

       return { ...option, label: value };
     }),
   );
 }

  function addPriceOption() {
    setPriceOptions((current) => [...current, { label: "", price: 0 }]);
  }

  function addOptionGroup() {
    setOptions((current) => [
      ...current,
      {
        label: "",
        choices: [],
        additionalPrice: "",
      },
    ]);
  }

  function save() {
    setError("");

    if (!name.trim()) {
      setError("Enter an item name.");
      return;
    }

    if (!categoryId) {
      setError("Select a category.");
      return;
    }

    const parsedPrice = price.trim() ? Number(price) : undefined;

    if (
      parsedPrice !== undefined &&
      (!Number.isFinite(parsedPrice) || parsedPrice < 0)
    ) {
      setError("Enter a valid standard price.");
      return;
    }

    const cleanedPriceOptions = priceOptions.map((option) => ({
      label: option.label.trim(),
      price: Number(option.price),
    }));

    if (
      cleanedPriceOptions.some(
        (option) =>
          !option.label || !Number.isFinite(option.price) || option.price < 0,
      )
    ) {
      setError("Complete all price option labels and prices.");
      return;
    }

    const cleanedOptions = options.map((option) => {
      const surcharge = option.additionalPrice.trim()
        ? Number(option.additionalPrice)
        : undefined;

      return {
        label: option.label.trim(),
        choices: option.choices,
        ...(surcharge !== undefined ? { additionalPrice: surcharge } : {}),
      };
    });

    if (
      cleanedOptions.some(
        (option) =>
          !option.label ||
          option.choices.length === 0 ||
          (option.additionalPrice !== undefined &&
            (!Number.isFinite(option.additionalPrice) ||
              option.additionalPrice < 0)),
      )
    ) {
      setError("Complete each choice group and its options.");
      return;
    }

    if (parsedPrice === undefined && cleanedPriceOptions.length === 0) {
      setError("Add a standard price or at least one price option.");
      return;
    }

    onSave(
      {
        id: item?.id ?? crypto.randomUUID(),
        name: name.trim(),
        description: description.trim() || undefined,
        available,
        ...(parsedPrice !== undefined ? { price: parsedPrice } : {}),
        ...(cleanedPriceOptions.length
          ? { priceOptions: cleanedPriceOptions }
          : {}),
        ...(cleanedOptions.length ? { options: cleanedOptions } : {}),
      },
      categoryId,
    );
  }

  return (
    <div className="space-y-6">
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block text-[9px] font-semibold uppercase tracking-[0.15em] text-havana-muted sm:col-span-2">
          Item name
          <input
            autoFocus
            value={name}
            onChange={(event) => setName(event.target.value)}
            placeholder="e.g. Grilled chicken"
            className={inputClass}
          />
        </label>

        <label className="block text-[9px] font-semibold uppercase tracking-[0.15em] text-havana-muted sm:col-span-2">
          Category
          <select
            value={categoryId}
            onChange={(event) => setCategoryId(event.target.value)}
            className={inputClass}
          >
            {categories.map((category) => (
              <option key={category.id} value={category.id}>
                {category.name}
              </option>
            ))}
          </select>
        </label>

        <label className="block text-[9px] font-semibold uppercase tracking-[0.15em] text-havana-muted sm:col-span-2">
          Description
          <textarea
            rows={3}
            value={description}
            onChange={(event) => setDescription(event.target.value)}
            placeholder="Describe the dish or drink..."
            className={inputClass}
          />
        </label>

        <label className="block text-[9px] font-semibold uppercase tracking-[0.15em] text-havana-muted sm:col-span-2">
          Standard price (KSh)
          <input
            type="number"
            min="0"
            step="1"
            value={price}
            onChange={(event) => setPrice(event.target.value)}
            placeholder="Leave blank if using price options"
            className={inputClass}
          />
        </label>
      </div>

      <div className="border-t border-havana-espresso/10 pt-5">
        <div className="flex items-center justify-between gap-3">
          <div>
            <h4 className="text-xs font-semibold">Price variations</h4>
            <p className="mt-1 text-[10px] text-havana-muted">
              For sizes, servings, glasses, bottles and similar variations.
            </p>
          </div>
          <button
            type="button"
            onClick={addPriceOption}
            className="inline-flex shrink-0 items-center gap-1 border border-havana-espresso/15 px-3 py-2 text-[9px] uppercase tracking-wider hover:border-havana-gold"
          >
            <Plus size={13} /> Add price
          </button>
        </div>

        <div className="mt-4 space-y-3">
          {priceOptions.map((option, index) => (
            <div
              key={index}
              className="grid grid-cols-[1fr_110px_36px] items-end gap-2"
            >
              <label className="text-[9px] text-havana-muted">
                Option label
                <input
                  value={option.label}
                  onChange={(event) =>
                    updatePriceOption(index, "label", event.target.value)
                  }
                  placeholder="e.g. Glass"
                  className={inputClass}
                />
              </label>

              <label className="text-[9px] text-havana-muted">
                Price
                <input
                  type="number"
                  min="0"
                  value={option.price}
                  onChange={(event) =>
                    updatePriceOption(index, "price", event.target.value)
                  }
                  className={inputClass}
                />
              </label>

              <button
                type="button"
                onClick={() =>
                  setPriceOptions((current) =>
                    current.filter((_, i) => i !== index),
                  )
                }
                aria-label="Remove price option"
                className="mb-0.5 flex size-10 items-center justify-center border border-havana-espresso/15 text-havana-muted hover:border-red-300 hover:text-red-700"
              >
                <Trash2 size={14} />
              </button>
            </div>
          ))}
        </div>
      </div>

      <div className="border-t border-havana-espresso/10 pt-5">
        <div className="flex items-center justify-between gap-3">
          <div>
            <h4 className="text-xs font-semibold">Choices and add-ons</h4>
            <p className="mt-1 text-[10px] text-havana-muted">
              Add options such as sauces, toppings or fillings.
            </p>
          </div>
          <button
            type="button"
            onClick={addOptionGroup}
            className="inline-flex shrink-0 items-center gap-1 border border-havana-espresso/15 px-3 py-2 text-[9px] uppercase tracking-wider hover:border-havana-gold"
          >
            <Plus size={13} /> Add group
          </button>
        </div>

        <div className="mt-4 space-y-4">
          {options.map((option, index) => (
            <div
              key={index}
              className="border border-havana-espresso/10 bg-havana-cream/40 p-4"
            >
              <div className="flex items-start justify-between gap-3">
                <label className="flex-1 text-[9px] font-semibold uppercase tracking-wider text-havana-muted">
                  Group label
                  <input
                    value={option.label}
                    onChange={(event) =>
                      updateOption(index, "label", event.target.value)
                    }
                    placeholder="e.g. Choose your sauce"
                    className={inputClass}
                  />
                </label>

                <button
                  type="button"
                  onClick={() =>
                    setOptions((current) =>
                      current.filter((_, i) => i !== index),
                    )
                  }
                  aria-label="Remove choice group"
                  className="mt-5 flex size-9 shrink-0 items-center justify-center border border-havana-espresso/15 text-havana-muted hover:border-red-300 hover:text-red-700"
                >
                  <Trash2 size={14} />
                </button>
              </div>

              <label className="mt-4 block text-[9px] font-semibold uppercase tracking-wider text-havana-muted">
                Choices
                <textarea
                  rows={2}
                  value={option.choices.join(", ")}
                  onChange={(event) =>
                    updateOption(index, "choices", event.target.value)
                  }
                  placeholder="Pepper sauce, Mushroom sauce, Garlic butter"
                  className={inputClass}
                />
                <span className="mt-1 block font-normal normal-case tracking-normal">
                  Separate choices with commas.
                </span>
              </label>

              <label className="mt-4 block max-w-xs text-[9px] font-semibold uppercase tracking-wider text-havana-muted">
                Additional price (KSh)
                <input
                  type="number"
                  min="0"
                  value={option.additionalPrice}
                  onChange={(event) =>
                    updateOption(index, "additionalPrice", event.target.value)
                  }
                  placeholder="Optional"
                  className={inputClass}
                />
              </label>
            </div>
          ))}
        </div>
      </div>

      <div className="flex items-center justify-between border-t border-havana-espresso/10 pt-5">
        <div>
          <p className="text-xs font-semibold">Item availability</p>
          <p className="mt-1 text-[10px] text-havana-muted">
            Unavailable items are hidden from the public menu.
          </p>
        </div>

        <button
          type="button"
          role="switch"
          aria-checked={available}
          onClick={() => setAvailable((value) => !value)}
          className={`relative h-6 w-11 rounded-full transition ${
            available ? "bg-havana-burgundy" : "bg-havana-muted/40"
          }`}
        >
          <span
            className={`absolute top-1 size-4 rounded-full bg-white transition ${
              available ? "left-6" : "left-1"
            }`}
          />
        </button>
      </div>

      {error && (
        <p
          role="alert"
          className="border border-red-200 bg-red-50 px-3 py-3 text-xs text-red-700"
        >
          {error}
        </p>
      )}

      <div className="flex justify-end gap-2 border-t border-havana-espresso/10 pt-5">
        <button
          type="button"
          onClick={onCancel}
          className="border border-havana-espresso/15 px-5 py-3 text-[10px] uppercase tracking-wider"
        >
          Cancel
        </button>
        <button
          type="button"
          onClick={save}
          className="bg-havana-burgundy px-5 py-3 text-[10px] font-semibold uppercase tracking-wider text-white transition hover:bg-havana-espresso"
        >
          Save item
        </button>
      </div>
    </div>
  );
}
