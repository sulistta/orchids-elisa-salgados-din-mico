"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ShoppingBag, Truck, Clock, CreditCard, Utensils } from "lucide-react";

export function Hero() {
  return (
    <section className="relative overflow-hidden py-20 lg:py-32">
      {/* Background Image with Overlay */}
        <div className="absolute inset-0 -z-20">
          <img 
            src="https://images.unsplash.com/photo-1601050690597-df0568f70950?q=80&w=2000&auto=format&fit=crop" 
            alt="Salgados background" 
            className="h-full w-full object-cover opacity-20 transition-opacity duration-1000"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-background/40 via-background/80 to-background" />
        </div>

      <div className="container relative z-10 mx-auto px-4">
        <div className="flex flex-col items-center text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="mb-6 rounded-full bg-primary/10 px-4 py-1.5 text-sm font-semibold text-primary"
          >
            Sabor caseiro em cada mordida
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="mb-6 text-4xl font-extrabold tracking-tight sm:text-6xl lg:text-7xl"
          >
            Os Melhores <span className="text-primary">Salgados</span> de Cachoeirinha
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="mb-10 max-w-2xl text-lg text-muted-foreground sm:text-xl"
          >
            Deliciosos salgadinhos de festa feitos com carinho e ingredientes selecionados. 
            Prontinhos para deixar seu evento ainda mais especial.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="flex flex-wrap justify-center gap-4"
          >
            <Button size="lg" className="rounded-full px-8 text-lg font-bold" asChild>
              <a href="#produtos">
                Ver Cardápio
                <ShoppingBag className="ml-2 h-5 w-5" />
              </a>
            </Button>
            <Button size="lg" variant="outline" className="rounded-full px-8 text-lg font-bold border-primary/20 text-primary hover:bg-primary/5" asChild>
              <a href="#entrega">Saiba mais</a>
            </Button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="mt-20 grid w-full max-w-4xl grid-cols-2 gap-4 sm:grid-cols-4"
          >
            <div className="flex flex-col items-center rounded-2xl bg-card p-6 shadow-sm border border-primary/5">
              <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-primary">
                <Clock className="h-6 w-6" />
              </div>
              <h3 className="text-sm font-bold">Entrega Rápida</h3>
              <p className="text-xs text-muted-foreground mt-1">Em até 1 hora</p>
            </div>
              <div className="flex flex-col items-center rounded-2xl bg-card p-6 shadow-sm border border-primary/5">
                <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-primary">
                  <Truck className="h-6 w-6" />
                </div>
                <h3 className="text-sm font-bold">Frete Grátis</h3>
                <p className="text-xs text-muted-foreground mt-1">Até 10km</p>
              </div>
              <div className="flex flex-col items-center rounded-2xl bg-card p-6 shadow-sm border border-primary/5">
                <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-primary">
                  <CreditCard className="h-6 w-6" />
                </div>
                <h3 className="text-sm font-bold">Pagamento</h3>
                <p className="text-xs text-muted-foreground mt-1">PIX, Dinheiro ou Cartão</p>
              </div>
            <div className="flex flex-col items-center rounded-2xl bg-card p-6 shadow-sm border border-primary/5">
              <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-primary">
                <Utensils className="h-6 w-6" />
              </div>
              <h3 className="text-sm font-bold">Qualidade</h3>
              <p className="text-xs text-muted-foreground mt-1">Sempre fresquinhos</p>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Background decoration */}
      <div className="absolute left-1/2 top-1/2 -z-10 h-[800px] w-[800px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/5 blur-3xl" />
      <div className="absolute right-0 top-0 -z-10 h-64 w-64 translate-x-1/2 -translate-y-1/2 rounded-full bg-accent/10 blur-3xl" />
    </section>
  );
}
