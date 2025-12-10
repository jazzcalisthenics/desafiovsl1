import { motion } from "framer-motion";
import felipePhoto from "@/assets/jazz_calisthenics_1765140502945.jpg";

export function CreatorSection() {
  return (
    <section className="py-12 md:py-20 lg:py-24 bg-background relative overflow-hidden">
      <div className="absolute bottom-0 right-0 w-64 md:w-96 h-64 md:h-96 bg-jazz-blue/10 rounded-full blur-3xl hidden md:block" />
      
      <div className="container mx-auto px-4 md:px-6 relative">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-10 md:mb-12"
          >
            <span className="text-xs md:text-sm font-semibold text-primary uppercase tracking-wider">
              Quem Criou Isso
            </span>
            <h2 className="font-display text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold mt-2 md:mt-3">
              Felipe Salvego
            </h2>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="grid md:grid-cols-2 gap-8 items-center"
          >
            <div className="order-2 md:order-1">
              <div className="space-y-4 text-sm md:text-base text-muted-foreground leading-relaxed">
                <p>
                  <span className="text-foreground font-medium">Músico, produtor, baixista e multi-instrumentista.</span> Estudou no conservatório e sempre teve o jazz como trilha sonora da vida.
                </p>
                <p>
                  A ideia do Jazz Calisthenics nasceu de uma observação simples: por que ir pra academia ouvir música genérica quando você pode ir pro parque, ouvir jazz e treinar com o próprio corpo?
                </p>
                <p>
                  Percebendo os perigos do sedentarismo e a importância de investir na própria saúde, Felipe criou esse movimento pra <span className="text-foreground font-medium">iniciar pessoas na calistenia e no jazz ao mesmo tempo</span>.
                </p>
                <p>
                  A proposta é simples: enquanto você aprende a dominar seu corpo com exercícios funcionais, você também descobre a história dos grandes músicos, os álbuns que marcaram época e a filosofia por trás do improviso.
                </p>
              </div>

              <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.3 }}
                className="mt-6 p-4 bg-card rounded-xl border border-border"
              >
                <p className="text-sm md:text-base text-foreground italic">
                  "Jazz é liberdade dentro da estrutura. Calistenia é dominar o próprio corpo. Juntos, criam um estilo de vida — não só um treino."
                </p>
                <p className="text-xs text-muted-foreground mt-2">— Felipe Salvego</p>
              </motion.div>
            </div>

            <div className="order-1 md:order-2 flex justify-center">
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="relative"
              >
                <div className="w-56 h-64 md:w-72 md:h-80 rounded-2xl overflow-hidden shadow-elevated">
                  <img
                    src={felipePhoto}
                    alt="Felipe Salvego - Criador do Jazz Calisthenics"
                    className="w-full h-full object-cover object-top"
                  />
                </div>
                <div className="absolute -bottom-3 -right-3 w-16 h-16 md:w-20 md:h-20 rounded-xl bg-card border border-border flex items-center justify-center shadow-card">
                  <span className="text-2xl md:text-3xl">🎷</span>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
