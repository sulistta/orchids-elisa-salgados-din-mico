"use client";

import Image from "next/image";
import { Plus, ShoppingCart } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Product } from "@/lib/data";
import { useCart } from "@/hooks/use-cart";
import { motion } from "framer-motion";

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const { addToCart } = useCart();

  return (
    <motion.div
      whileHover={{ y: -5 }}
      transition={{ duration: 0.2 }}
    >
      <Card className="overflow-hidden border-primary/5 bg-card shadow-sm hover:shadow-md transition-shadow">
        <div className="relative aspect-square overflow-hidden">
          <Image
            src={product.image}
            alt={product.name}
            fill
            className="object-cover transition-transform duration-500 hover:scale-110"
          />
          <div className="absolute top-2 right-2">
            <span className="bg-primary px-2 py-1 rounded-full text-[10px] font-bold text-primary-foreground uppercase tracking-wider">
              {product.category}
            </span>
          </div>
        </div>
        <CardContent className="p-4">
          <h3 className="text-lg font-bold leading-tight mb-1">{product.name}</h3>
          <p className="text-sm text-muted-foreground line-clamp-2 min-h-[40px]">
            {product.description}
          </p>
        </CardContent>
        <CardFooter className="p-4 pt-0 flex items-center justify-between">
          <div className="flex flex-col">
            <span className="text-xs text-muted-foreground uppercase font-semibold">Preço</span>
            <span className="text-xl font-bold text-primary">
              R$ {product.price.toFixed(2).replace(".", ",")}
            </span>
          </div>
          <Button 
            size="icon" 
            className="rounded-full h-10 w-10" 
            onClick={() => addToCart(product)}
          >
            <Plus className="h-5 w-5" />
          </Button>
        </CardFooter>
      </Card>
    </motion.div>
  );
}
