import { motion } from "framer-motion";
import { Smartphone, RefreshCcw, Zap, Lock } from "lucide-react";

const features = [
  {
    title: "Настраивается под ваш телефон",
    description: "Автоматическая настройка для iOS и Android. Просто нажми кнопку.",
    icon: Smartphone,
    color: "bg-blue-100 text-blue-600",
  },
  {
    title: "Разные ссылки каждый раз",
    description: "Уникальные VLESS ключи для максимальной анонимности и скорости.",
    icon: RefreshCcw,
    color: "bg-green-100 text-green-600",
  },
  {
    title: "Молниеносная скорость",
    description: "Летает быстрее, чем Дракон за Ослом. Никаких лагов.",
    icon: Zap,
    color: "bg-yellow-100 text-yellow-600",
  },
  {
    title: "Бронебойная защита",
    description: "Шифрование, которое не пробьет ни одна армия лорда Фаркуада.",
    icon: Lock,
    color: "bg-purple-100 text-purple-600",
  },
];

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
    },
  },
};

const item = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { type: "spring", bounce: 0.4 } },
};

export function Features() {
  return (
    <section className="py-24 bg-white relative">
       {/* Swamp texture overlay could go here */}
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold font-display text-[#4a3b2a] mb-4">
            Почему именно <span className="text-[#65a30d]">ШРЭК</span>?
          </h2>
          <p className="text-xl text-[#4a3b2a]/70 max-w-2xl mx-auto">
            Потому что мы заботимся о твоем интернете, как Шрэк о своем болоте.
          </p>
        </div>

        <motion.div 
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
        >
          {features.map((feature, idx) => (
            <motion.div
              key={idx}
              variants={item}
              className="group relative p-8 rounded-3xl bg-[#F4F9E8] border-2 border-transparent hover:border-[#C4D300] hover:shadow-xl transition-all duration-300"
            >
              <div className={`w-14 h-14 ${feature.color} rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                <feature.icon className="w-7 h-7" />
              </div>
              <h3 className="text-xl font-bold text-[#4a3b2a] mb-3 font-display">
                {feature.title}
              </h3>
              <p className="text-[#4a3b2a]/70 leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
