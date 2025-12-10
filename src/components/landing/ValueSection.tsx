import { motion } from "framer-motion";

export function ValueSection() {
  const ebooks = [
    { day: 1, title: "Despertar", desc: "Filosofia do primeiro passo" },
    { day: 2, title: "Fundação", desc: "Mobilidade e respiração" },
    { day: 3, title: "Regulação", desc: "Sistema nervoso e silêncio" },
    { day: 4, title: "Energia", desc: "Alimentação consciente" },
    { day: 5, title: "Força", desc: "Treino com intenção" },
    { day: 6, title: "Recuperação", desc: "Sono e regeneração" },
    { day: 7, title: "Integração", desc: "Fechando o ciclo" },
  ];

  const totalValue = 36 * 7;

  return (
    <section className="py-12 md:py-20 lg:py-24 bg-card relative overflow-hidden">
      <div className="absolute top-0 left-0 w-64 md:w-96 h-64 md:h-96 bg-green-500/5 rounded-full blur-3xl hidden md:block" />
      
      <div className="container mx-auto px-4 md:px-6 relative">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-10 md:mb-16"
        >
          <span className="text-xs md:text-sm font-semibold text-primary uppercase tracking-wider">
            O Que Está Incluso
          </span>
          <h2 className="font-display text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold mt-2 md:mt-3 mb-4 md:mb-6">
            Materiais do Desafio
          </h2>
          <p className="text-base md:text-lg text-muted-foreground max-w-2xl mx-auto">
            Ao entrar no grupo, você recebe materiais que valem mais de <span className="text-foreground font-semibold">R${totalValue}</span>.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8 md:gap-12 max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h3 className="font-display text-xl md:text-2xl font-bold mb-6 flex items-center gap-3">
              <span className="text-3xl">📖</span>
              7 Ebooks Guia Diário
            </h3>
            <div className="space-y-3">
              {ebooks.map((ebook, index) => (
                <motion.div
                  key={ebook.day}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: index * 0.05 }}
                  className="flex items-center gap-4 p-3 md:p-4 bg-background rounded-xl border border-border"
                >
                  <div className="flex-shrink-0 w-10 h-10 md:w-12 md:h-12 rounded-lg bg-secondary flex items-center justify-center font-display font-bold text-primary">
                    {ebook.day}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-semibold text-foreground text-sm md:text-base">{ebook.title}</p>
                    <p className="text-xs md:text-sm text-muted-foreground">{ebook.desc}</p>
                  </div>
                  <div className="flex-shrink-0 text-right">
                    <p className="text-xs text-muted-foreground line-through">R$36</p>
                    <p className="text-sm font-bold text-green-600">GRÁTIS</p>
                  </div>
                </motion.div>
              ))}
            </div>
            <div className="mt-4 p-4 bg-green-500/10 rounded-xl border border-green-500/20">
              <div className="flex items-center justify-between">
                <span className="text-sm md:text-base text-foreground font-medium">Valor total dos ebooks:</span>
                <div className="text-right">
                  <span className="text-muted-foreground line-through text-sm mr-2">R${totalValue}</span>
                  <span className="text-lg md:text-xl font-bold text-green-600">R$0</span>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-6"
          >
            <h3 className="font-display text-xl md:text-2xl font-bold mb-6 flex items-center gap-3">
              <span className="text-3xl">🎁</span>
              Mais Inclusos
            </h3>

            {[
              {
                icon: "🎷",
                title: "Playlist de Jazz Curada",
                desc: "7 álbuns selecionados — um pra cada dia do desafio",
              },
              {
                icon: "📺",
                title: "21 Lives Ao Vivo",
                desc: "Manhã, tarde e noite — 7 dias de imersão real",
              },
              {
                icon: "🧘",
                title: "Meditações Guiadas",
                desc: "Respiração e presença pra acalmar o sistema nervoso",
              },
              {
                icon: "👥",
                title: "Comunidade no WhatsApp",
                desc: "Gente real passando pelo mesmo processo junto",
              },
              {
                icon: "🔥",
                title: "Acesso Direto ao Felipe",
                desc: "Tire dúvidas e participe das discussões ao vivo",
              },
            ].map((item, index) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.08 }}
                className="flex items-start gap-4 p-4 bg-background rounded-xl border border-border"
              >
                <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-secondary flex items-center justify-center text-2xl">
                  {item.icon}
                </div>
                <div>
                  <p className="font-semibold text-foreground">{item.title}</p>
                  <p className="text-sm text-muted-foreground">{item.desc}</p>
                </div>
              </motion.div>
            ))}

            <div className="p-5 bg-primary/10 rounded-xl border border-primary/20 text-center">
              <p className="text-lg md:text-xl font-display font-bold text-foreground mb-2">
                Tudo isso por R$0
              </p>
              <p className="text-sm text-muted-foreground">
                Só precisa responder o quiz e entrar no grupo
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
