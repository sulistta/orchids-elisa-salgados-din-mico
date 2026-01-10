"use client";

import { Utensils, Facebook, Instagram, Phone, MapPin, Clock } from "lucide-react";
import { Separator } from "@/components/ui/separator";

export function Footer() {
  return (
    <footer id="contato" className="bg-muted/50 border-t pt-16 pb-8">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          <div className="flex flex-col gap-4">
            <div className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary text-primary-foreground">
                <Utensils size={18} />
              </div>
              <h3 className="text-xl font-bold text-primary">Elisa Salgados</h3>
            </div>
              <p className="text-sm text-muted-foreground">
                Os melhores salgadinhos de festa de Cachoeirinha e região. 
                Sabor caseiro e ingredientes selecionados para seu evento.
              </p>
            </div>

            <div>
              <h4 className="font-bold mb-6 uppercase text-xs tracking-widest text-muted-foreground">Contato</h4>
              <ul className="space-y-4">
                <li className="flex items-start gap-3 text-sm">
                  <Phone size={18} className="text-primary shrink-0" />
                  <span>(51) 994834120</span>
                </li>
                <li className="flex items-start gap-3 text-sm">
                  <MapPin size={18} className="text-primary shrink-0" />
                  <span>Rua Edgar Bins 672<br />Cachoeirinha - RS</span>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="font-bold mb-6 uppercase text-xs tracking-widest text-muted-foreground">Horário</h4>
              <ul className="space-y-4">
                <li className="flex items-start gap-3 text-sm">
                  <Clock size={18} className="text-primary shrink-0" />
                  <div>
                    <p className="font-semibold">Segunda a Sábado</p>
                    <p className="text-muted-foreground">12:00 - 22:00</p>
                  </div>
                </li>
                <li className="flex items-start gap-3 text-sm">
                  <Clock size={18} className="text-primary shrink-0" />
                  <div>
                    <p className="font-semibold">Domingo</p>
                    <p className="text-muted-foreground">12:00 - 18:00</p>
                  </div>
                </li>
              </ul>
            </div>

            <div id="entrega">
              <h4 className="font-bold mb-6 uppercase text-xs tracking-widest text-muted-foreground">Entrega</h4>
              <div className="bg-card border rounded-2xl p-4 text-xs space-y-3">
                <p className="flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-primary" />
                  Frete Grátis até 10km
                </p>
                <p className="flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-primary" />
                  Entrega em Cachoeirinha e região
                </p>
                <p className="flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-primary" />
                  Pagamento: PIX, Dinheiro ou Cartão
                </p>
              </div>
            </div>
        </div>

        <Separator className="mb-8" />
        
        <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-muted-foreground">
          <p>© 2024 Elisa Salgados. Todos os direitos reservados.</p>
          <p>Feito com ❤️ para Cachoeirinha/RS</p>
        </div>
      </div>
    </footer>
  );
}
