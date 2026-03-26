"use client";

import { useState } from "react";
import { HeroSlider } from "@/components/home/HeroSlider";
import { CategoryTabs } from "@/components/home/CategoryTabs";
import { ProductCard } from "@/components/products/ProductCard";
import { ProductModal } from "@/components/products/ProductModal";
import { categories, products } from "@/lib/mockData";
import { Product } from "@/types/database";
import { motion } from "framer-motion";

export default function Home() {
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  return (
    <>
      <HeroSlider />
      <CategoryTabs />

      <main className="container mx-auto px-4 py-8">
        {categories.map((category) => {
          const categoryProducts = products.filter(
            (p) => p.category === category.slug
          );

          return (
            <section
              key={category.id}
              id={category.slug}
              className="mb-12 scroll-mt-[140px]"
            >
              <h2 className="text-2xl font-bold mb-6">{category.name}</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {categoryProducts.map((product, index) => (
                  <motion.div
                    key={product.id}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                  >
                    <ProductCard
                      product={product}
                      onSelect={setSelectedProduct}
                      priority={category.slug === "pizza" && index < 4}
                    />
                  </motion.div>
                ))}
              </div>
            </section>
          );
        })}
      </main>

      <ProductModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
      />
    </>
  );
}
