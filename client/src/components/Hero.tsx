import { motion } from "framer-motion";
import { Bot, ShieldCheck } from "lucide-react";

export function Hero() {
  return (
    <section className="relative overflow-hidden pt-32 pb-20 md:pt-48 md:pb-32 px-4">
      {/* Background blobs */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden -z-10 pointer-events-none">
        <div className="absolute top-[-10%] right-[-5%] w-[500px] h-[500px] bg-[#C4D300]/20 rounded-full blur-3xl" />
        <div className="absolute bottom-[10%] left-[-10%] w-[400px] h-[400px] bg-[#8C9D00]/20 rounded-full blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto flex flex-col items-center text-center">
        
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, type: "spring" }}
          className="mb-8 relative"
        >
          <div className="absolute -top-12 -left-12 rotate-[-15deg]">
            <span className="bg-[#4a3b2a] text-[#C4D300] px-4 py-2 rounded-xl text-lg font-bold font-display shadow-lg transform hover:scale-110 transition-transform cursor-default">
              ОГР-ОМНАЯ СКОРОСТЬ!
            </span>
          </div>
          
          <h1 className="text-6xl md:text-8xl lg:text-9xl font-black font-display text-[#C4D300] text-shadow-lg leading-none tracking-tighter drop-shadow-sm stroke-black">
            <span className="text-[#4a3b2a]">ШРЭК</span> ВПН
          </h1>
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.5 }}
          className="max-w-2xl text-xl md:text-2xl font-medium text-[#4a3b2a]/90 mb-12 leading-relaxed"
        >
          Такой же <span className="text-[#65a30d] font-bold">зелёный</span>, <span className="text-[#65a30d] font-bold">упрямый</span> и <span className="text-[#65a30d] font-bold">непробиваемый</span>, как я. Вас не возьмёт даже дракон! 🔥
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.5 }}
          className="flex flex-col sm:flex-row gap-4 items-center"
        >
          <a
            href="https://t.me/VlesslinkShrek_bot"
            target="_blank"
            rel="noopener noreferrer"
            className="group relative px-8 py-5 rounded-2xl bg-[#C4D300] text-[#4a3b2a] font-bold text-2xl shadow-[0_10px_0_rgb(74,59,42)] hover:shadow-[0_5px_0_rgb(74,59,42)] hover:translate-y-[5px] active:shadow-none active:translate-y-[10px] transition-all duration-150 flex items-center gap-3 overflow-hidden border-2 border-[#4a3b2a]"
          >
            <span className="relative z-10 flex items-center gap-2">
              <Bot className="w-8 h-8" />
              ЗАПУСТИТЬ БОТА
            </span>
            <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
          </a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
          className="mt-12 flex items-center gap-2 text-sm font-semibold text-[#4a3b2a]/60"
        >
          <ShieldCheck className="w-5 h-5 text-[#65a30d]" />
          <span>Безопасное соединение • VLESS протокол</span>
        </motion.div>
      </div>
    </section>
  );
}
