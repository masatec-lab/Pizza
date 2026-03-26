"use client";

import { ShoppingCart } from "lucide-react";
import { useCartStore } from "@/store/useCartStore";
import { useEffect, useState } from "react";

export function Header() {
  const toggleCart = useCartStore((s) => s.toggleCart);
  const items = useCartStore((s) => s.items);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const count = items.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <header className="sticky top-0 z-50 bg-white shadow-sm border-b">
      <div className="container mx-auto px-4 h-[70px] flex items-center justify-between">
        <a href="/" className="flex items-center gap-2">
          <span className="text-2xl">🍕</span>
          <span className="text-xl font-bold text-foreground">Pizza App</span>
        </a>

        <button
          onClick={toggleCart}
          className="relative p-2 hover:bg-accent rounded-lg transition-colors active:scale-95"
          aria-label="Корзина"
        >
          <ShoppingCart className="w-6 h-6" />
          {mounted && count > 0 && (
            <span className="absolute -top-1 -right-1 h-5 min-w-5 flex items-center justify-center px-1 rounded-full bg-red-500 text-white text-xs font-bold animate-[pop_0.3s_ease-out]" key={count}>
              {count}
            </span>
          )}
        </button>
      </div>
    </header>
  );
}
