"use client";

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Product } from "@/types/database";
import { useCartStore } from "@/store/useCartStore";
import { useState } from "react";
import { Minus, Plus, ShoppingCart, Check } from "lucide-react";
import Image from "next/image";

interface ProductModalProps {
  product: Product | null;
  onClose: () => void;
}

export function ProductModal({ product, onClose }: ProductModalProps) {
  const addItem = useCartStore((s) => s.addItem);
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);

  if (!product) return null;

  const handleAdd = () => {
    for (let i = 0; i < quantity; i++) {
      addItem(product);
    }
    setAdded(true);
    setTimeout(() => {
      setAdded(false);
      setQuantity(1);
      onClose();
    }, 800);
  };

  return (
    <Dialog
      open={!!product}
      onOpenChange={() => {
        setQuantity(1);
        setAdded(false);
        onClose();
      }}
    >
      <DialogContent className="sm:max-w-lg">
        <DialogHeader>
          <DialogTitle>{product.name}</DialogTitle>
        </DialogHeader>

        <div className="space-y-4">
          <div className="aspect-square relative rounded-lg overflow-hidden">
            <Image
              src={product.image}
              alt={product.name}
              fill
              className="object-cover"
              sizes="(max-width: 640px) 100vw, 500px"
            />
          </div>

          <p className="text-muted-foreground">{product.description}</p>

          <div className="flex items-center justify-between">
            <span className="text-2xl font-bold">{product.price} ₽</span>

            <div className="flex items-center gap-3">
              <button
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                className="w-8 h-8 rounded-full border flex items-center justify-center hover:bg-accent active:scale-90 transition-all"
              >
                <Minus className="w-4 h-4" />
              </button>
              <span className="text-lg font-medium w-8 text-center">
                {quantity}
              </span>
              <button
                onClick={() => setQuantity(quantity + 1)}
                className="w-8 h-8 rounded-full border flex items-center justify-center hover:bg-accent active:scale-90 transition-all"
              >
                <Plus className="w-4 h-4" />
              </button>
            </div>
          </div>

          <button
            onClick={handleAdd}
            disabled={added}
            className={`
              w-full inline-flex items-center justify-center gap-2 h-11 px-4 rounded-lg text-sm font-medium
              transition-all duration-200 select-none
              ${added
                ? "bg-green-500 text-white scale-[0.98]"
                : "bg-primary text-primary-foreground hover:bg-primary/80 hover:shadow-md active:scale-95"
              }
            `}
          >
            {added ? (
              <>
                <Check className="w-5 h-5 animate-[pop_0.3s_ease-out]" />
                Добавлено в корзину!
              </>
            ) : (
              <>
                <ShoppingCart className="w-5 h-5" />
                Добавить за {product.price * quantity} ₽
              </>
            )}
          </button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
