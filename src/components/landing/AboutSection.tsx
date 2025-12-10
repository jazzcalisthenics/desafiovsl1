import { motion } from "framer-motion";

export function AboutSection() {
  return (
    <section className="py-12 md:py-20 lg:py-24 bg-background relative overflow-hidden">
      <div className="absolute top-0 right-0 w-64 md:w-96 h-64 md:h-96 bg-jazz-blue/10 rounded-full blur-3xl hidden md:block" />
      <div className="absolute bottom-0 left-0 w-48 md:w-80 h-48 md:h-80 bg-jazz-sage/20 rounded-full blur-3xl hidden md:block" />

      <div className="container mx-auto px-4 md:px-6 relative">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-10 md:mb-16"
          >
            <span className="text-xs md:text-sm font-semibold text-primary uppercase tracking-wider">
              O Movimento
            </span>
            <h2 className="font-display text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold mt-2 md:mt-3 mb-4 md:mb-6">
              Jazz + Calistenia: Uma Nova Filosofia
            </h2>
            <p className="text-base md:text-lg lg:text-xl text-muted-foreground leading-relaxed max-w-3xl mx-auto">
              <strong className="text-foreground">Jazz</strong> é mais que música — é liberdade, improvisação, escuta ativa. 
              <strong className="text-foreground"> Calistenia</strong> é a arte de mover e fortalecer o corpo usando apenas o próprio peso. 
              Juntar os dois é criar um estilo de vida: movimento consciente, trilha sonora que eleva, 
              e uma rotina que conecta corpo e mente.
            </p>
          </motion.div>

          {/* Philosophy comparison */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="grid md:grid-cols-2 gap-6 md:gap-8 mb-10 md:mb-16"
          >
            <div className="card-jazz p-5 md:p-8">
              <div className="flex items-center gap-3 mb-4">
                <span className="text-3xl md:text-4xl">🎷</span>
                <h3 className="font-display text-xl md:text-2xl font-bold">Jazz</h3>
              </div>
              <ul className="space-y-3 text-sm md:text-base text-muted-foreground">
                <li className="flex items-start gap-2">
                  <span className="text-primary mt-1">→</span>
                  <span>Improviso que nasce de <strong className="text-foreground">domínio técnico</strong></span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary mt-1">→</span>
                  <span>Escuta ativa e <strong className="text-foreground">presença total</strong></span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary mt-1">→</span>
                  <span>Cada performance é <strong className="text-foreground">única e irrepetível</strong></span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary mt-1">→</span>
                  <span>Liberdade dentro da <strong className="text-foreground">estrutura</strong></span>
                </li>
              </ul>
            </div>
            
            <div className="card-jazz p-5 md:p-8">
              <div className="flex items-center gap-3 mb-4">
                <span className="text-3xl md:text-4xl">💪</span>
                <h3 className="font-display text-xl md:text-2xl font-bold">Calistenia</h3>
              </div>
              <ul className="space-y-3 text-sm md:text-base text-muted-foreground">
                <li className="flex items-start gap-2">
                  <span className="text-primary mt-1">→</span>
                  <span>Movimento que nasce de <strong className="text-foreground">progressão paciente</strong></span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary mt-1">→</span>
                  <span>Controle do corpo e <strong className="text-foreground">domínio da gravidade</strong></span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary mt-1">→</span>
                  <span>Cada repetição exige <strong className="text-foreground">intenção e foco</strong></span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary mt-1">→</span>
                  <span>Força sem depender de <strong className="text-foreground">equipamento externo</strong></span>
                </li>
              </ul>
            </div>
          </motion.div>

          {/* The contrast */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="bg-secondary/50 rounded-2xl p-6 md:p-10 mb-10 md:mb-16"
          >
            <h3 className="font-display text-xl md:text-2xl font-bold text-center mb-6 md:mb-8">
              Dois Caminhos. Qual É o Seu?
            </h3>
            <div className="grid md:grid-cols-2 gap-6 md:gap-10">
              <div className="text-center md:text-left">
                <p className="text-xs md:text-sm text-muted-foreground uppercase tracking-wider mb-3">O caminho comum</p>
                <p className="text-sm md:text-base text-muted-foreground leading-relaxed">
                  Horas na frente de tela. Alimentação no automático. 
                  Scroll infinito. Música qualquer de fundo. 
                  Corpo parado, mente acelerada. O dia passa e você 
                  não lembra o que fez.
                </p>
              </div>
              <div className="text-center md:text-left">
                <p className="text-xs md:text-sm text-primary uppercase tracking-wider mb-3 font-semibold">O caminho Jazz Calisthenics</p>
                <p className="text-sm md:text-base text-foreground leading-relaxed">
                  Movimento intencional. Alimentação consciente. 
                  Música que eleva. Leitura que transforma. 
                  Corpo e mente no mesmo ritmo. Cada dia com propósito.
                </p>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
