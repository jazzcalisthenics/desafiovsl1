import { motion } from "framer-motion";
import jazzPoster1 from "@/assets/jazz-poster-1.jpg";

interface HeroProps {
  onStartQuiz: () => void;
  onScrollToContent: () => void;
}

export function Hero({ onStartQuiz, onScrollToContent }: HeroProps) {
  return (
    <header className="relative min-h-screen flex items-center overflow-hidden">
      {/* Background pattern */}
      <div className="absolute inset-0 bg-gradient-hero" />
      <div 
        className="absolute inset-0 opacity-[0.03] hidden md:block"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23000000' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }}
      />

      <div className="container relative mx-auto px-4 md:px-6 py-8 md:py-16 lg:py-24">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-16 items-center">
          {/* Image - First on mobile */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="order-1 lg:order-2 relative"
          >
            <div className="relative max-w-xs mx-auto md:max-w-md lg:max-w-lg">
              {/* Decorative elements - hidden on mobile */}
              <div className="absolute -top-4 -right-4 w-48 md:w-72 h-48 md:h-72 bg-jazz-blue/20 rounded-full blur-3xl hidden md:block" />
              <div className="absolute -bottom-8 -left-8 w-40 md:w-64 h-40 md:h-64 bg-jazz-bronze/10 rounded-full blur-3xl hidden md:block" />
              
              {/* Main image */}
              <div className="relative rounded-2xl md:rounded-3xl overflow-hidden shadow-elevated">
                <img
                  src={jazzPoster1}
                  alt="Jazz Calisthenics - Desafio de 7 Dias"
                  className="w-full h-auto object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-foreground/20 to-transparent" />
              </div>

              {/* Floating badge - hidden on small mobile */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.8, duration: 0.5 }}
                className="absolute -bottom-4 -left-2 md:-bottom-6 md:-left-6 glass-strong p-3 md:p-4 rounded-xl md:rounded-2xl shadow-card hidden sm:block"
              >
                <div className="flex items-center gap-2 md:gap-3">
                  <div className="w-10 h-10 md:w-12 md:h-12 rounded-lg md:rounded-xl bg-gradient-bronze flex items-center justify-center">
                    <span className="text-xl md:text-2xl">🎷</span>
                  </div>
                  <div>
                    <p className="font-semibold text-foreground text-sm md:text-base">Flow State</p>
                    <p className="text-xs md:text-sm text-muted-foreground">Corpo + Mente + Música</p>
                  </div>
                </div>
              </motion.div>
            </div>
          </motion.div>

          {/* Text content */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="order-2 lg:order-1 text-center lg:text-left"
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2, duration: 0.6 }}
              className="flex flex-wrap items-center gap-2 md:gap-3 mb-4 md:mb-6 justify-center lg:justify-start"
            >
              <span className="inline-flex items-center gap-2 px-3 md:px-4 py-1.5 md:py-2 rounded-full bg-green-500/10 border border-green-500/30 text-xs md:text-sm font-bold text-green-600">
                100% GRATUITO
              </span>
              <span className="inline-flex items-center gap-2 px-3 md:px-4 py-1.5 md:py-2 rounded-full bg-card border border-border/50 text-xs md:text-sm font-medium text-muted-foreground">
                <span className="w-2 h-2 rounded-full bg-jazz-bronze animate-pulse-soft" />
                Começa 27 de Dezembro
              </span>
            </motion.div>

            <h1 className="font-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight leading-[1.1] mb-4 md:mb-6 text-foreground">
              <span className="block">Jazz</span>
              <span className="block text-primary">Calisthenics</span>
            </h1>

            <p className="text-base md:text-lg lg:text-xl text-foreground leading-relaxed max-w-xl mx-auto lg:mx-0 mb-4">
              Um convite pra se mover com intenção, presença e música que eleva.
            </p>
            
            <p className="text-sm md:text-base lg:text-lg text-muted-foreground leading-relaxed max-w-xl mx-auto lg:mx-0 mb-6 md:mb-8">
              Jazz Calisthenics é um movimento que une o melhor de dois mundos: 
              a arte do movimento com o próprio corpo e a trilha sonora que desperta. 
              7 dias de imersão ao vivo pra sair do piloto automático e criar uma nova relação 
              com seu corpo, sua mente e seus hábitos.
            </p>

            {/* VSL Video - substitua VIDEO_ID_AQUI pelo ID do seu vídeo do YouTube */}
            <div className="w-full max-w-xl mx-auto lg:mx-0 mb-6 md:mb-8">
              <div className="relative aspect-video rounded-xl md:rounded-2xl overflow-hidden shadow-card bg-card border border-border/50">
                <iframe
                  className="absolute inset-0 w-full h-full"
                  src="https://www.youtube-nocookie.com/embed/VIDEO_ID_AQUI"
                  title="Jazz Calisthenics - Apresentação"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  loading="lazy"
                />
              </div>
              <p className="text-xs text-muted-foreground text-center mt-2">
                Assista e entenda como funciona o desafio
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 md:gap-4 justify-center lg:justify-start">
              <motion.button
                onClick={onStartQuiz}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="btn-jazz text-base md:text-lg"
              >
                Quero Participar — É Grátis
              </motion.button>
              <motion.button
                onClick={onScrollToContent}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="btn-jazz-outline text-sm md:text-base"
              >
                Entender Melhor
              </motion.button>
            </div>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5, duration: 0.6 }}
              className="mt-4 text-xs md:text-sm text-muted-foreground text-center lg:text-left"
            >
              Basta responder o quiz e entrar no grupo do WhatsApp
            </motion.p>

            {/* Philosophy highlight */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6, duration: 0.6 }}
              className="mt-8 md:mt-12 p-4 md:p-5 rounded-xl bg-card/50 border border-border/50 max-w-lg mx-auto lg:mx-0"
            >
              <p className="text-sm md:text-base text-foreground italic leading-relaxed">
                "Calistenia é a arte de dominar o próprio corpo. Jazz é a trilha sonora 
                da liberdade. Juntos, criam um caminho de presença, movimento e transformação."
              </p>
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator - hidden on mobile */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 0.6 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 hidden lg:block"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          className="w-6 h-10 rounded-full border-2 border-muted-foreground/30 flex justify-center pt-2"
        >
          <div className="w-1.5 h-3 rounded-full bg-muted-foreground/50" />
        </motion.div>
      </motion.div>
    </header>
  );
}
