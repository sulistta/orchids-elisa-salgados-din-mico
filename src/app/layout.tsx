import type { Metadata } from "next";
import "./globals.css";
import VisualEditsMessenger from "../visual-edits/VisualEditsMessenger";
import ErrorReporter from "@/components/ErrorReporter";
import Script from "next/script";
import { CartProvider } from "@/hooks/use-cart";
import { SiteHeader } from "@/components/SiteHeader";
import { Footer } from "@/components/Footer";
import { CartDrawer } from "@/components/CartDrawer";

export const metadata: Metadata = {
  title: "Elisa Salgados - Os Melhores de Cachoeirinha",
  description: "Deliciosos salgadinhos de festa feitos com carinho em Cachoeirinha/RS. Peça já pelo WhatsApp!",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
      <html lang="pt-BR" className="scroll-smooth">
        <body className="antialiased font-sans relative">
          {/* Global Background Image */}
          <div className="fixed inset-0 -z-50 pointer-events-none opacity-[0.03]">
            <img 
              src="https://images.unsplash.com/photo-1601050690597-df0568f70950?q=80&w=2000&auto=format&fit=crop" 
              alt="" 
              className="h-full w-full object-cover"
            />
          </div>
          <Script
          id="orchids-browser-logs"
          src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/scripts/orchids-browser-logs.js"
          strategy="afterInteractive"
          data-orchids-project-id="bb38c0d7-f9b4-481d-b579-6ef2b021c808"
        />
        <ErrorReporter />
        <Script
          src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/scripts//route-messenger.js"
          strategy="afterInteractive"
          data-target-origin="*"
          data-message-type="ROUTE_CHANGE"
          data-include-search-params="true"
          data-only-in-iframe="true"
          data-debug="true"
          data-custom-data='{"appName": "Elisa Salgados", "version": "1.0.0"}'
        />
        <CartProvider>
            <div className="flex flex-col min-h-screen">
              <SiteHeader />
              <main className="flex-1">
                {children}
              </main>
              <Footer />
              <CartDrawer />
            </div>
        </CartProvider>
        <VisualEditsMessenger />
      </body>
    </html>
  );
}
