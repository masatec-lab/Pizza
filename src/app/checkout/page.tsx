"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { CheckoutForm } from "@/components/checkout/CheckoutForm";
import { useCartStore } from "@/store/useCartStore";
import { ArrowLeft } from "lucide-react";

export default function CheckoutPage() {
  const router = useRouter();
  const items = useCartStore((s) => s.items);

  useEffect(() => {
    if (items.length === 0) {
      router.push("/");
    }
  }, [items.length, router]);

  if (items.length === 0) return null;

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b">
        <div className="container mx-auto px-4 h-[70px] flex items-center">
          <button
            onClick={() => router.back()}
            className="flex items-center gap-2 text-sm hover:text-primary transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Назад
          </button>
          <h1 className="text-xl font-bold mx-auto">Оформление заказа</h1>
        </div>
      </header>
      <main className="container mx-auto px-4 py-8 max-w-lg">
        <CheckoutForm />
      </main>
    </div>
  );
}
