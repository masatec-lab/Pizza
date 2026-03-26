"use client";

import { useState } from "react";
import Image from "next/image";
import { Product } from "@/types/database";
import { useCartStore } from "@/store/useCartStore";
import { ShoppingCart, Check } from "lucide-react";

interface ProductCardProps {
  product: Product;
  onSelect: (product: Product) => void;
  priority?: boolean;
}

export function ProductCard({ product, onSelect, priority }: ProductCardProps) {
  const addItem = useCartStore((s) => s.addItem);
  const [added, setAdded] = useState(false);

  const handleAddToCart = (e: React.MouseEvent) => {
    e.stopPropagation();
    addItem(product);
    setAdded(true);
    setTimeout(() => setAdded(false), 1200);
  };

  return (
    <div
      className="bg-card rounded-xl border shadow-sm overflow-hidden cursor-pointer group transition-transform duration-200 hover:scale-[1.02]"
      onClick={() => onSelect(product)}
    >
      <div className="aspect-square relative overflow-hidden">
        <Image
          src={product.image}
          alt={product.name}
          fill
          className="object-cover group-hover:scale-105 transition-transform duration-300"
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
          priority={priority}
        />
      </div>
      <div className="p-4 space-y-2">
        <h3 className="font-semibold text-lg">{product.name}</h3>
        <p className="text-sm text-muted-foreground line-clamp-2">
          {product.description}
        </p>
        <div className="flex items-center justify-between pt-2">
          <span className="text-lg font-bold">{product.price} ₽</span>
          <button
            onClick={handleAddToCart}
            className={`
              relative inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-medium
              transition-all duration-200 select-none
              ${added
                ? "bg-green-500 text-white scale-95"
                : "bg-primary text-primary-foreground hover:bg-primary/80 hover:shadow-md active:scale-95"
              }
            `}
          >
            {added ? (
              <>
                <Check className="w-4 h-4 animate-[pop_0.3s_ease-out]" />
                Добавлено
              </>
            ) : (
              <>
                <ShoppingCart className="w-4 h-4" />
                В корзину
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
