import { Check, Star } from "lucide-react";
import { motion } from "framer-motion";

export function Pricing() {
  return (
    <section className="py-24 px-4 bg-[#4a3b2a] relative overflow-hidden">
      {/* Decorative pattern */}
      <div className="absolute inset-0 opacity-5" style={{ backgroundImage: 'radial-gradient(#C4D300 1px, transparent 1px)', backgroundSize: '30px 30px' }}></div>
      
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold font-display text-[#F4F9E8] mb-4">
            Цена вопроса?
          </h2>
          <p className="text-xl text-[#F4F9E8]/70">
            Меньше, чем кружка эля в таверне!
          </p>
        </div>

        <div className="flex flex-col lg:flex-row items-center justify-center gap-8 max-w-5xl mx-auto">
          {/* Free Tier */}
          <motion.div 
            whileHover={{ y: -10 }}
            className="w-full max-w-md bg-[#F4F9E8]/5 backdrop-blur-sm border border-[#F4F9E8]/10 rounded-3xl p-8 text-[#F4F9E8]"
          >
            <div className="flex items-center gap-2 mb-4">
              <span className="px-3 py-1 bg-[#F4F9E8]/10 rounded-full text-sm font-bold tracking-wide uppercase">Пробный</span>
            </div>
            <div className="mb-6">
              <span className="text-5xl font-black font-display">0 ₽</span>
              <span className="text-[#F4F9E8]/60 ml-2">/ 7 дней</span>
            </div>
            <ul className="space-y-4 mb-8">
              <li className="flex items-center gap-3">
                <Check className="w-5 h-5 text-[#C4D300]" />
                <span>Полный доступ ко всем серверам</span>
              </li>
              <li className="flex items-center gap-3">
                <Check className="w-5 h-5 text-[#C4D300]" />
                <span>Без ограничения скорости</span>
              </li>
              <li className="flex items-center gap-3">
                <Check className="w-5 h-5 text-[#C4D300]" />
                <span>Поддержка 24/7</span>
              </li>
            </ul>
            <a 
              href="https://t.me/VlesslinkShrek_bot"
              target="_blank"
              className="block w-full py-4 rounded-xl bg-[#F4F9E8]/10 hover:bg-[#F4F9E8]/20 text-center font-bold transition-colors"
            >
              Попробовать бесплатно
            </a>
          </motion.div>

          {/* Premium Tier */}
          <motion.div 
            initial={{ scale: 0.95 }}
            whileInView={{ scale: 1 }}
            viewport={{ once: true }}
            whileHover={{ scale: 1.05 }}
            transition={{ type: "spring", stiffness: 300 }}
            className="w-full max-w-md bg-[#C4D300] rounded-3xl p-1 relative shadow-2xl"
          >
            <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-[#C4D300] text-[#4a3b2a] px-4 py-1 rounded-full font-bold shadow-lg flex items-center gap-2 whitespace-nowrap border-2 border-[#4a3b2a]">
              <Star className="w-4 h-4 fill-current" />
              ХИТ ПРОДАЖ
            </div>
            
            <div className="bg-[#4a3b2a] h-full w-full rounded-[20px] p-8 text-[#F4F9E8] relative overflow-hidden">
               {/* Shine effect */}
               <div className="absolute top-[-50%] right-[-50%] w-[100%] h-[100%] bg-white/5 rotate-45 transform translate-y-1/2 blur-2xl pointer-events-none"></div>

              <div className="flex items-center gap-2 mb-4">
                <span className="px-3 py-1 bg-[#C4D300] text-[#4a3b2a] rounded-full text-sm font-bold tracking-wide uppercase">Полная подписка</span>
              </div>
              <div className="mb-6">
                <span className="text-6xl font-black font-display text-[#C4D300]">249 ₽</span>
                <span className="text-[#F4F9E8]/60 ml-2">/ месяц</span>
              </div>
              <p className="text-[#F4F9E8]/70 mb-8 border-b border-[#F4F9E8]/10 pb-6">
                Максимальная скорость. Никаких ограничений. Удобная оплата картой или криптой.
              </p>
              <ul className="space-y-4 mb-8">
                <li className="flex items-center gap-3">
                  <div className="bg-[#C4D300] rounded-full p-1">
                    <Check className="w-3 h-3 text-[#4a3b2a] stroke-[4]" />
                  </div>
                  <span className="font-medium">Все преимущества пробного</span>
                </li>
                <li className="flex items-center gap-3">
                  <div className="bg-[#C4D300] rounded-full p-1">
                    <Check className="w-3 h-3 text-[#4a3b2a] stroke-[4]" />
                  </div>
                  <span className="font-medium">Приоритетная поддержка</span>
                </li>
                <li className="flex items-center gap-3">
                  <div className="bg-[#C4D300] rounded-full p-1">
                    <Check className="w-3 h-3 text-[#4a3b2a] stroke-[4]" />
                  </div>
                  <span className="font-medium">VLESS + Reality протоколы</span>
                </li>
                <li className="flex items-center gap-3">
                  <div className="bg-[#C4D300] rounded-full p-1">
                    <Check className="w-3 h-3 text-[#4a3b2a] stroke-[4]" />
                  </div>
                  <span className="font-medium">До 5 устройств</span>
                </li>
              </ul>
              <a 
                href="https://t.me/VlesslinkShrek_bot"
                target="_blank"
                className="block w-full py-4 rounded-xl bg-[#C4D300] text-[#4a3b2a] hover:bg-[#d9ea18] text-center font-bold text-lg shadow-lg hover:shadow-xl transition-all hover:-translate-y-1"
              >
                Оформить подписку
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
