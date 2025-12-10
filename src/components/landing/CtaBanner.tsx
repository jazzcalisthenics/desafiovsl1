import { motion } from "framer-motion";

interface CtaBannerProps {
  onStartQuiz: () => void;
}

export function CtaBanner({ onStartQuiz }: CtaBannerProps) {
  return (
    <section className="py-12 md:py-16 lg:py-20 bg-secondary/50 relative overflow-hidden">
      <div className="absolute inset-0 opacity-50 hidden md:block">
        <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-64 h-64 bg-jazz-blue/20 rounded-full blur-3xl" />
        <div className="absolute top-1/2 right-1/4 -translate-y-1/2 w-48 h-48 bg-jazz-bronze/20 rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-4 md:px-6 relative">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-2xl mx-auto"
        >
          <div className="flex flex-wrap items-center justify-center gap-2 md:gap-3 mb-4">
            <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-green-500/10 border border-green-500/30 text-xs font-bold text-green-600">
              100% GRATUITO
            </span>
            <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-card border border-border/50 text-xs font-medium text-muted-foreground">
              <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
              Primeira Turma — 27 de Dezembro
            </span>
          </div>
          
          <h2 className="font-display text-2xl sm:text-3xl md:text-4xl font-bold mb-3 md:mb-4">
            Faça Parte do Início
          </h2>
          <p className="text-sm md:text-base lg:text-lg text-muted-foreground mb-4 md:mb-6">
            Esse é o nascimento de algo novo. Um movimento que une corpo, 
            mente e música de um jeito que nunca foi feito antes. 
            E você pode fazer parte desde o começo.
          </p>
          <p className="text-sm md:text-base text-foreground mb-6 md:mb-8">
            Responde o quiz + entra no grupo do WhatsApp. Só isso.
          </p>
          
          <motion.button
            onClick={onStartQuiz}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="btn-jazz text-base md:text-lg w-full sm:w-auto"
          >
            Quero Participar — É Grátis
          </motion.button>
          
          <p className="mt-4 text-xs text-muted-foreground">
            Quiz leva menos de 2 minutos
          </p>
        </motion.div>
      </div>
    </section>
  );
}
