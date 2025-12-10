import { motion } from "framer-motion";

export function Footer() {
  return (
    <footer className="bg-background border-t border-border">
      <div className="container mx-auto px-4 py-8 md:py-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <h3 className="font-display text-xl md:text-2xl font-bold mb-2">Jazz Calisthenics</h3>
          <p className="text-muted-foreground text-sm mb-4">
            Liberdade através da disciplina. Flow através da presença.
          </p>
          <p className="text-xs text-muted-foreground">
            © {new Date().getFullYear()} Jazz Calisthenics. Todos os direitos reservados.
          </p>
        </motion.div>
      </div>
    </footer>
  );
}
