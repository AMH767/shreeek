import { Hero } from "@/components/Hero";
import { Features } from "@/components/Features";
import { Pricing } from "@/components/Pricing";
import { Bot, Send } from "lucide-react";

export default function Home() {
  return (
    <div className="min-h-screen bg-[#F4F9E8] font-body">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-[#F4F9E8]/80 backdrop-blur-md border-b border-[#4a3b2a]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 bg-[#C4D300] rounded-lg flex items-center justify-center border-2 border-[#4a3b2a] shadow-[2px_2px_0_#4a3b2a]">
                <span className="font-display font-bold text-xl text-[#4a3b2a]">Ш</span>
              </div>
              <span className="text-xl font-bold font-display text-[#4a3b2a] tracking-tight">
                ШРЭК ВПН
              </span>
            </div>
            
            <div className="hidden md:flex items-center gap-8">
              <a href="#features" className="text-[#4a3b2a] hover:text-[#65a30d] font-medium transition-colors">Преимущества</a>
              <a href="#pricing" className="text-[#4a3b2a] hover:text-[#65a30d] font-medium transition-colors">Цены</a>
              <a 
                href="https://t.me/VlesslinkShrek_bot" 
                target="_blank" 
                className="bg-[#4a3b2a] text-[#C4D300] px-5 py-2 rounded-lg font-bold hover:bg-[#3a2e22] transition-colors flex items-center gap-2"
              >
                <Bot className="w-4 h-4" />
                В БОТА
              </a>
            </div>
          </div>
        </div>
      </nav>

      <main>
        <Hero />
        <div id="features">
          <Features />
        </div>
        <div id="pricing">
          <Pricing />
        </div>
      </main>

      <footer className="bg-[#2d2419] text-[#F4F9E8] py-12 px-4">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="text-center md:text-left">
             <h3 className="text-2xl font-bold font-display text-[#C4D300] mb-2">ШРЭК ВПН</h3>
             <p className="text-[#F4F9E8]/50 text-sm max-w-xs">
               Ваша приватность в интернете — наше болото. Посторонним вход воспрещен!
             </p>
          </div>
          
          <div className="flex flex-col items-center md:items-end gap-4">
            <a 
              href="https://t.me/VlesslinkShrek_bot" 
              target="_blank"
              className="group flex items-center gap-2 text-[#C4D300] hover:text-white transition-colors"
            >
              <div className="w-10 h-10 rounded-full bg-[#C4D300]/20 flex items-center justify-center group-hover:bg-[#C4D300] group-hover:text-[#2d2419] transition-all">
                <Send className="w-5 h-5" />
              </div>
              <span className="font-bold">@VlesslinkShrek_bot</span>
            </a>
            <p className="text-[#F4F9E8]/30 text-xs">
              © {new Date().getFullYear()} Shrek VPN. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
