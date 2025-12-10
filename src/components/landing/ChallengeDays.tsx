import { motion } from "framer-motion";
import jazzPoster2 from "@/assets/jazz-poster-2.jpg";

const days = [
  { day: 1, title: "Despertar", desc: "Sair do automático. Primeiro contato real com seu corpo e sua mente." },
  { day: 2, title: "Fundação", desc: "Construir a base. Mobilidade, respiração, os alicerces do movimento." },
  { day: 3, title: "Regulação", desc: "Acalmar o sistema nervoso. Silenciar o ruído, ouvir o que importa." },
  { day: 4, title: "Energia", desc: "O que entra determina o que sai. Alimentação como combustível, não recompensa." },
  { day: 5, title: "Força", desc: "Treino com intenção. Domar a gravidade. Menos volume, mais presença." },
  { day: 6, title: "Recuperação", desc: "O dia que você descansa de verdade. Sono, regeneração, silêncio ativo." },
  { day: 7, title: "Integração", desc: "Fechar o ciclo e abrir outro. Levar isso pra vida, não só pro desafio." },
];

interface ChallengeDaysProps {
  onStartQuiz: () => void;
}

export function ChallengeDays({ onStartQuiz }: ChallengeDaysProps) {
  return (
    <section className="py-12 md:py-20 lg:py-24 bg-card">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-16 items-start">
          <div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <span className="text-xs md:text-sm font-semibold text-primary uppercase tracking-wider">
                A Jornada
              </span>
              <h2 className="font-display text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold mt-2 md:mt-3 mb-4 md:mb-6">
                7 Dias. 7 Camadas.
              </h2>
              <p className="text-sm md:text-base lg:text-lg text-muted-foreground leading-relaxed mb-6 md:mb-8">
                Cada dia tem um foco. Corpo, mente, hábito. Você não assiste — você vive. 
                E no fim, você não é o mesmo que começou.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="bg-secondary/50 rounded-xl p-4 md:p-6 mb-6 md:mb-8"
            >
              <h3 className="font-display text-base md:text-lg font-bold mb-3 md:mb-4">Todo dia, ao vivo com você:</h3>
              <ul className="space-y-2 text-sm md:text-base">
                <li className="flex items-start gap-2">
                  <span className="text-jazz-bronze mt-0.5">🌅</span>
                  <span><strong>Manhã</strong> — Ritual de despertar + treino de calistenia</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-jazz-bronze mt-0.5">☀️</span>
                  <span><strong>Tarde</strong> — Conteúdo do dia + prática guiada</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-jazz-bronze mt-0.5">🌙</span>
                  <span><strong>Noite</strong> — Ritual de fechamento + reflexão</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-jazz-bronze mt-0.5">📖</span>
                  <span><strong>Ebook Guia</strong> — Filosofia, recomendação de leitura e álbum de jazz do dia</span>
                </li>
              </ul>
            </motion.div>

            <div className="space-y-2 md:space-y-3">
              {days.map((item, index) => (
                <motion.div
                  key={item.day}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: index * 0.05 }}
                  className="card-day group p-3 md:p-4"
                >
                  <div className="flex items-start gap-3 md:gap-4">
                    <div className="flex-shrink-0 w-10 h-10 md:w-12 md:h-12 rounded-lg md:rounded-xl bg-secondary flex items-center justify-center font-display font-bold text-sm md:text-lg text-primary group-hover:bg-gradient-bronze group-hover:text-primary-foreground transition-all duration-300">
                      {item.day}
                    </div>
                    <div className="min-w-0">
                      <h3 className="font-semibold text-foreground text-sm md:text-base">
                        {item.title}
                      </h3>
                      <p className="text-xs md:text-sm text-muted-foreground">{item.desc}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>

            <motion.button
              onClick={onStartQuiz}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.4 }}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="btn-jazz-bronze mt-6 md:mt-10 w-full sm:w-auto"
            >
              Quero Participar — É Grátis
            </motion.button>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative hidden lg:block lg:sticky lg:top-24"
          >
            <div className="relative rounded-3xl overflow-hidden shadow-elevated">
              <img
                src={jazzPoster2}
                alt="Jazz Calisthenics Art"
                className="w-full h-auto"
              />
            </div>
            
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4, duration: 0.5 }}
              className="absolute -bottom-8 right-8 glass-strong p-5 rounded-2xl shadow-card"
            >
              <div className="flex items-center gap-3 mb-3">
                <span className="w-3 h-3 rounded-full bg-red-500 animate-pulse" />
                <span className="text-sm font-semibold text-foreground">100% Ao Vivo</span>
              </div>
              <div className="grid grid-cols-2 gap-6">
                <div className="text-center">
                  <p className="font-display text-3xl font-bold text-foreground">7</p>
                  <p className="text-xs text-muted-foreground">Dias</p>
                </div>
                <div className="text-center">
                  <p className="font-display text-3xl font-bold text-foreground">21</p>
                  <p className="text-xs text-muted-foreground">Lives</p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
