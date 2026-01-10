"use client";

import { useEffect, useState } from "react";
import { getProducts, type Product } from "@/lib/data";
import { ProductCard } from "./ProductCard";
import { motion } from "framer-motion";
import { Loader2 } from "lucide-react";

export function ProductList() {
  const [products, setProducts] = useState<Product[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    async function loadProducts() {
      try {
        const data = await getProducts();
        setProducts(data);
      } catch (error) {
        console.error("Failed to load products:", error);
      } finally {
        setIsLoading(false);
      }
    }
    loadProducts();
  }, []);

  const fritos = products.filter(p => p.category === "Fritos");
  const assados = products.filter(p => p.category === "Assados");

  if (isLoading) {
    return (
      <div className="flex h-64 w-full items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <section id="produtos" className="py-20">
      <div className="container mx-auto px-4">
        <div className="mb-12 text-center">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl mb-4">Nosso Cardápio</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Escolha seus salgados favoritos. Todos feitos com carinho e ingredientes de primeira.
          </p>
        </div>

        <div className="space-y-16">
          {fritos.length > 0 && (
            <div>
              <h3 className="text-2xl font-bold mb-8 flex items-center gap-2">
                <span className="h-8 w-1 bg-primary rounded-full"></span>
                Salgados Fritos
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {fritos.map((product, index) => (
                  <motion.div
                    key={product.id}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                  >
                    <ProductCard product={product} />
                  </motion.div>
                ))}
              </div>
            </div>
          )}

          {assados.length > 0 && (
            <div>
              <h3 className="text-2xl font-bold mb-8 flex items-center gap-2">
                <span className="h-8 w-1 bg-primary rounded-full"></span>
                Salgados Assados
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {assados.map((product, index) => (
                  <motion.div
                    key={product.id}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                  >
                    <ProductCard product={product} />
                  </motion.div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
