"use client";

// Force fresh build to clear HMR cache
import { Phone, MapPin, ShoppingBasket } from "lucide-react";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";

// Force HMR reload by adding this comment
export function SiteHeader() {
  return (
    <motion.header 
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className="sticky top-0 z-50 w-full border-b bg-background/80 backdrop-blur-md"
    >
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        <div className="flex items-center gap-2">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary text-primary-foreground">
              <ShoppingBasket size={24} />
            </div>
          <div className="flex flex-col">
            <h1 className="text-xl font-bold leading-none tracking-tight text-primary">Elisa Salgados</h1>
            <div className="flex items-center gap-1 text-[10px] text-muted-foreground uppercase tracking-widest font-semibold">
              <MapPin size={10} />
              <span>Cachoeirinha - RS</span>
            </div>
          </div>
        </div>

        <div className="hidden items-center gap-6 md:flex">
          <nav className="flex items-center gap-4 text-sm font-medium">
            <a href="#produtos" className="hover:text-primary transition-colors">Produtos</a>
            <a href="#entrega" className="hover:text-primary transition-colors">Entrega</a>
            <a href="#contato" className="hover:text-primary transition-colors">Contato</a>
          </nav>
        </div>

          <div className="flex items-center gap-2">
            <Button asChild variant="default" className="bg-[#25D366] hover:bg-[#128C7E] text-white border-none rounded-full gap-2 hidden sm:flex">
              <a href="https://wa.me/5551994834120" target="_blank" rel="noopener noreferrer">
                <Phone size={18} />
                <span className="font-bold">Peça agora</span>
              </a>
            </Button>
            <Button variant="outline" size="icon" className="sm:hidden rounded-full border-primary/20 text-primary">
              <Phone size={18} />
            </Button>
          </div>
      </div>
    </motion.header>
  );
}
