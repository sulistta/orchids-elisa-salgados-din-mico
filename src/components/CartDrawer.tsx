"use client";

import { useCart } from "@/hooks/use-cart";
import { 
  Sheet, 
  SheetContent, 
  SheetHeader, 
  SheetTitle, 
  SheetTrigger, 
  SheetFooter 
} from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { ShoppingCart, Trash2, Plus, Minus, Send } from "lucide-react";
import Image from "next/image";
import { Separator } from "@/components/ui/separator";

export function CartDrawer() {
  const { items, totalItems, totalPrice, removeFromCart, updateQuantity, clearCart } = useCart();

  const handleCheckout = () => {
    const orderId = Math.random().toString(36).substring(2, 9).toUpperCase();
    let message = `Olá Elisa Salgados! Gostaria de fazer um pedido.\n\n`;
    message += `*Pedido:* #${orderId}\n\n`;
    message += `*Itens:*\n`;
    
    items.forEach(item => {
      message += `- ${item.name} x${item.quantity}: R$ ${(item.price * item.quantity).toFixed(2).replace(".", ",")}\n`;
    });
    
    message += `\n*Total: R$ ${totalPrice.toFixed(2).replace(".", ",")}*\n\n`;
    message += `*Dados para entrega:*\n`;
    message += `- Nome:\n`;
    message += `- Endereço:\n`;
    message += `- Forma de pagamento: ( ) PIX ( ) Dinheiro\n\n`;
    message += `_Enviado via site Elisa Salgados_`;

    const encodedMessage = encodeURIComponent(message);
    window.open(`https://wa.me/5551994834120?text=${encodedMessage}`, "_blank");
  };

  return (
    <Sheet>
      <SheetTrigger asChild>
        <Button 
          size="icon" 
          className="fixed bottom-6 right-6 h-16 w-16 rounded-full shadow-2xl z-40 transition-transform hover:scale-110"
        >
          <div className="relative">
            <ShoppingCart className="h-7 w-7" />
            {totalItems > 0 && (
              <span className="absolute -top-3 -right-3 flex h-6 w-6 items-center justify-center rounded-full bg-accent text-[10px] font-bold text-accent-foreground shadow-sm">
                {totalItems}
              </span>
            )}
          </div>
        </Button>
      </SheetTrigger>
      <SheetContent className="flex w-full flex-col sm:max-w-md">
        <SheetHeader className="px-1">
          <SheetTitle className="text-2xl flex items-center gap-2">
            Seu Pedido
            <span className="text-sm font-normal text-muted-foreground">({totalItems} itens)</span>
          </SheetTitle>
        </SheetHeader>

        <Separator className="my-4" />

        <div className="flex-1 overflow-y-auto px-1 space-y-4">
          {items.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-center p-8">
              <div className="bg-muted rounded-full p-6 mb-4">
                <ShoppingCart className="h-12 w-12 text-muted-foreground" />
              </div>
              <h3 className="font-bold text-lg">Seu carrinho está vazio</h3>
              <p className="text-muted-foreground mt-2 text-sm">
                Adicione alguns dos nossos salgados deliciosos para começar seu pedido!
              </p>
            </div>
          ) : (
            items.map((item) => (
              <div key={item.id} className="flex gap-4 group">
                <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-lg border">
                  <Image
                    src={item.image}
                    alt={item.name}
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="flex flex-1 flex-col justify-between py-1">
                  <div className="flex justify-between items-start">
                    <div>
                      <h4 className="font-bold text-sm">{item.name}</h4>
                      <p className="text-xs text-muted-foreground">
                        R$ {item.price.toFixed(2).replace(".", ",")} un.
                      </p>
                    </div>
                    <Button 
                      variant="ghost" 
                      size="icon" 
                      className="h-8 w-8 text-muted-foreground hover:text-destructive"
                      onClick={() => removeFromCart(item.id)}
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                  <div className="flex items-center justify-between mt-2">
                    <div className="flex items-center gap-2 border rounded-full px-2 py-1 bg-muted/50">
                      <button 
                        className="p-1 hover:text-primary transition-colors"
                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                      >
                        <Minus className="h-3 w-3" />
                      </button>
                      <span className="text-xs font-bold w-4 text-center">{item.quantity}</span>
                      <button 
                        className="p-1 hover:text-primary transition-colors"
                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                      >
                        <Plus className="h-3 w-3" />
                      </button>
                    </div>
                    <span className="text-sm font-bold text-primary">
                      R$ {(item.price * item.quantity).toFixed(2).replace(".", ",")}
                    </span>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {items.length > 0 && (
          <SheetFooter className="flex-col gap-4 mt-auto pt-6 border-t px-1">
            <div className="flex justify-between items-center w-full">
              <span className="text-muted-foreground font-medium uppercase text-xs tracking-wider">Subtotal</span>
              <span className="text-2xl font-extrabold text-primary">
                R$ {totalPrice.toFixed(2).replace(".", ",")}
              </span>
            </div>
            
            <div className="grid grid-cols-2 gap-3 w-full">
              <Button variant="outline" className="rounded-full" onClick={clearCart}>
                Limpar
              </Button>
              <Button className="rounded-full bg-[#25D366] hover:bg-[#128C7E] text-white gap-2 font-bold" onClick={handleCheckout}>
                WhatsApp
                <Send className="h-4 w-4" />
              </Button>
            </div>
            
            <p className="text-[10px] text-center text-muted-foreground">
              Pedido mínimo de R$ 30,00 para frete grátis (raio 10km).
            </p>
          </SheetFooter>
        )}
      </SheetContent>
    </Sheet>
  );
}
