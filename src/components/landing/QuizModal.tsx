import { useState, useMemo, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ArrowLeft, ArrowRight, Loader2 } from "lucide-react";
import { saveLeadWithQuizResponse } from "@/lib/supabase";

interface Lead {
  nome: string;
  email: string;
  whatsapp: string;
  momento: string;
  bloqueio: string;
  energia: string;
  tempoDisponivel: string;
  alimentacao: string;
  qualDieta: string;
  restricaoAlimentar: string;
  outraRestricao: string;
  rotinaTreino: string;
  calistenia: string;
  calisteniaObjetivo: string;
  jazz: string;
  motivacao: string;
  compromisso: string;
  vip: string;
  lgpd: boolean;
}

interface QuizModalProps {
  isOpen: boolean;
  onClose: () => void;
  checkoutUrl: string;
}

type InterludeType = {
  title: string;
  message: string;
  emoji?: string;
};

const getInterlude = (step: number, lead: Lead): InterludeType | null => {
  if (step === 1 && lead.momento) {
    const interludes: Record<string, InterludeType> = {
      perdido: {
        title: "Isso é mais comum do que você imagina",
        message: "A maioria das pessoas vive assim — e nem percebe. O fato de você reconhecer já é um passo. Os 7 dias vão te dar direção.",
        emoji: "🧭"
      },
      estagnado: {
        title: "Estagnação é sinal de que algo precisa mudar",
        message: "Quando a gente trava, geralmente é porque o corpo e a mente perderam sincronia. Esse desafio existe pra reconectar os dois.",
        emoji: "🔄"
      },
      ansioso: {
        title: "Ansiedade não é fraqueza — é sinal",
        message: "Seu sistema nervoso tá pedindo pra desacelerar. Aqui você vai aprender a ouvir isso e fazer algo prático com esse sinal.",
        emoji: "🌊"
      },
      cansado: {
        title: "Cansaço crônico não é normal",
        message: "E não se resolve com café. Vamos trabalhar sono, energia e recuperação de verdade. Dia 6 é dedicado só a isso.",
        emoji: "🔋"
      },
      buscando: {
        title: "Buscar algo maior é o primeiro sinal de mudança",
        message: "Você já sabe que precisa de mais do que rotina. Aqui a gente constrói isso — com corpo, mente e presença.",
        emoji: "✨"
      }
    };
    return interludes[lead.momento] || null;
  }
  
  if (step === 2 && lead.bloqueio) {
    const interludes: Record<string, InterludeType> = {
      iniciar: {
        title: "Começar é o mais difícil",
        message: "Mas também é o único passo que realmente importa. Tudo aqui foi desenhado pra te dar estrutura desde o primeiro dia.",
        emoji: "🚀"
      },
      manter: {
        title: "Consistência é um músculo",
        message: "E a maioria das pessoas tenta exercitar ele sozinha. Aqui você vai ter o grupo, os horários e o compromisso externo.",
        emoji: "🎯"
      },
      tempo: {
        title: "Tempo é a desculpa mais comum",
        message: "Mas 20 minutos por dia, bem direcionados, fazem mais do que 2 horas perdidas. Aqui é eficiência com intenção.",
        emoji: "⏱️"
      },
      disciplina: {
        title: "Disciplina não é dom — é sistema",
        message: "Quem parece disciplinado criou estrutura. E estrutura é exatamente o que você vai construir nos próximos 7 dias.",
        emoji: "🏗️"
      },
      mente: {
        title: "A mente sabota antes do corpo cansar",
        message: "Por isso a gente trabalha os dois juntos. Meditação, movimento, silêncio — tudo integrado pra acalmar o ruído interno.",
        emoji: "🧠"
      }
    };
    return interludes[lead.bloqueio] || null;
  }

  if (step === 9 && lead.calistenia) {
    const interludes: Record<string, InterludeType> = {
      nunca: {
        title: "Bem-vindo ao mundo da calistenia!",
        message: "É a arte de usar seu próprio corpo como ferramenta. Sem equipamento, só você e a gravidade. Você vai se surpreender.",
        emoji: "🌱"
      },
      conheco: {
        title: "Ótimo, você já sabe o que te espera",
        message: "Agora é hora de colocar em prática com estrutura, música e comunidade. Vai ser diferente de tudo que você já viu.",
        emoji: "💪"
      },
      treino: {
        title: "Você já está no caminho",
        message: "Agora vamos adicionar a trilha sonora, a filosofia e o ritual. Jazz Calisthenics é mais que treino — é estilo de vida.",
        emoji: "🔥"
      },
      avancado: {
        title: "Você já domina o básico",
        message: "Aqui você vai refinar a prática, adicionar presença e descobrir como o jazz pode potencializar seu movimento.",
        emoji: "⚡"
      }
    };
    return interludes[lead.calistenia] || null;
  }

  if (step === 11 && lead.jazz) {
    const interludes: Record<string, InterludeType> = {
      nao: {
        title: "Prepare-se pra descobrir algo especial",
        message: "Jazz não é só música — é improvisação, liberdade, presença. Cada dia do desafio tem um álbum que vai abrir seus ouvidos.",
        emoji: "🎷"
      },
      pouco: {
        title: "Você vai se aprofundar",
        message: "Cada dia traz um álbum curado especialmente. Miles Davis, Coltrane, Bill Evans... A trilha sonora da sua transformação.",
        emoji: "🎵"
      },
      muito: {
        title: "Você já sabe o poder do jazz",
        message: "Agora imagina treinar com essa trilha sonora. Movimento e música se encontram num lugar só. Vai ser especial.",
        emoji: "🎹"
      }
    };
    return interludes[lead.jazz] || null;
  }

  if (step === 13 && lead.compromisso) {
    const interludes: Record<string, InterludeType> = {
      sim: {
        title: "Você tá pronto!",
        message: "Com esse comprometimento, os 7 dias vão te transformar. E pra aproveitar ao máximo, tem uma opção especial esperando você...",
        emoji: "🔥"
      },
      quase: {
        title: "Organização é tudo",
        message: "Separar esse tempo vai fazer diferença. E pra te ajudar ainda mais, existe uma opção que garante que você não perca nada...",
        emoji: "📅"
      },
      dificil: {
        title: "Admiro sua honestidade",
        message: "O mais importante é começar. E pra quem tem agenda apertada, existe uma opção que te dá acesso às gravações...",
        emoji: "💪"
      }
    };
    return interludes[lead.compromisso] || null;
  }

  return null;
};

export function QuizModal({ isOpen, onClose, checkoutUrl }: QuizModalProps) {
  const [step, setStep] = useState(0);
  const [showInterlude, setShowInterlude] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [lead, setLead] = useState<Lead>({
    nome: "",
    email: "",
    whatsapp: "",
    momento: "",
    bloqueio: "",
    energia: "",
    tempoDisponivel: "",
    alimentacao: "",
    qualDieta: "",
    restricaoAlimentar: "",
    outraRestricao: "",
    rotinaTreino: "",
    calistenia: "",
    calisteniaObjetivo: "",
    jazz: "",
    motivacao: "",
    compromisso: "",
    vip: "",
    lgpd: false,
  });

  useEffect(() => {
    if (!isOpen) {
      setStep(0);
      setShowInterlude(false);
    }
  }, [isOpen]);

  const update = (field: keyof Lead, value: string | boolean) => {
    setLead((s) => ({ ...s, [field]: value }));
  };

  const totalSteps = 15;
  const progress = useMemo(() => Math.round(((step + 1) / totalSteps) * 100), [step]);

  const interlude = getInterlude(step, lead);

  const canProceed = useMemo(() => {
    switch (step) {
      case 0:
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        const phoneRegex = /^\d{10,11}$/;
        const cleanPhone = lead.whatsapp.replace(/\D/g, '');
        return (
          lead.nome.trim().length >= 2 &&
          emailRegex.test(lead.email) &&
          phoneRegex.test(cleanPhone) &&
          lead.lgpd
        );
      case 1:
        return !!lead.momento;
      case 2:
        return !!lead.bloqueio;
      case 3:
        return !!lead.energia;
      case 4:
        return !!lead.tempoDisponivel;
      case 5:
        return !!lead.alimentacao;
      case 6:
        return !!lead.qualDieta;
      case 7:
        if (lead.restricaoAlimentar === "outra") {
          return lead.outraRestricao.trim().length > 0;
        }
        return !!lead.restricaoAlimentar;
      case 8:
        return !!lead.rotinaTreino;
      case 9:
        return !!lead.calistenia;
      case 10:
        return !!lead.calisteniaObjetivo;
      case 11:
        return !!lead.jazz;
      case 12:
        return !!lead.motivacao;
      case 13:
        return !!lead.compromisso;
      case 14:
        return !!lead.vip;
      default:
        return true;
    }
  }, [step, lead]);

  const next = () => {
    if (interlude && !showInterlude) {
      setShowInterlude(true);
    } else {
      setShowInterlude(false);
      let nextStep = step + 1;
      if (step === 5 && lead.alimentacao !== "dieta") {
        nextStep = 7;
      }
      setStep(Math.min(nextStep, totalSteps - 1));
    }
  };

  const prev = () => {
    if (showInterlude) {
      setShowInterlude(false);
    } else {
      let prevStep = step - 1;
      if (step === 7 && lead.alimentacao !== "dieta") {
        prevStep = 5;
      }
      setStep(Math.max(prevStep, 0));
    }
  };

  const selectAndNext = (field: keyof Lead, value: string) => {
    update(field, value);
    setTimeout(() => {
      const updatedLead = { ...lead, [field]: value };
      const newInterlude = getInterlude(step, updatedLead);
      if (newInterlude) {
        setShowInterlude(true);
      } else {
        let nextStep = step + 1;
        if (step === 5 && value !== "dieta") {
          nextStep = 7;
        }
        setStep(Math.min(nextStep, totalSteps - 1));
      }
    }, 150);
  };

  const continueFromInterlude = () => {
    setShowInterlude(false);
    let nextStep = step + 1;
    if (step === 5 && lead.alimentacao !== "dieta") {
      nextStep = 7;
    }
    setStep(Math.min(nextStep, totalSteps - 1));
  };

  const submit = async () => {
    if (!lead.nome || !lead.email || !lead.whatsapp || !lead.lgpd) {
      alert("Preencha Nome, Email, WhatsApp e aceite os Termos antes de continuar.");
      return;
    }
    setSubmitting(true);

    let saveSuccess = false;

    try {
      const result = await saveLeadWithQuizResponse(
        {
          nome: lead.nome,
          email: lead.email,
          whatsapp: lead.whatsapp,
          lgpd: lead.lgpd,
        },
        {
          momento: lead.momento,
          bloqueio: lead.bloqueio,
          energia: lead.energia,
          tempo_disponivel: lead.tempoDisponivel,
          alimentacao: lead.alimentacao,
          qual_dieta: lead.qualDieta,
          restricao_alimentar: lead.restricaoAlimentar,
          outra_restricao: lead.outraRestricao,
          rotina_treino: lead.rotinaTreino,
          calistenia: lead.calistenia,
          calistenia_objetivo: lead.calisteniaObjetivo,
          jazz: lead.jazz,
          motivacao: lead.motivacao,
          compromisso: lead.compromisso,
          vip: lead.vip,
        }
      );

      if (result.lead && result.quizResponse) {
        saveSuccess = true;
      } else {
        console.error("Erro ao salvar dados na Supabase - lead ou quiz response não foram salvos");
      }
    } catch (e) {
      console.error("Erro ao salvar dados:", e);
    }

    localStorage.setItem("jc_lead", JSON.stringify({ ...lead, at: new Date().toISOString(), saved: saveSuccess }));

    if (!saveSuccess) {
      const shouldContinue = window.confirm(
        "Ocorreu um problema ao salvar seus dados. Deseja continuar mesmo assim? " +
        "(Seus dados foram salvos localmente e tentaremos novamente depois)"
      );
      if (!shouldContinue) {
        setSubmitting(false);
        return;
      }
    }

    setSubmitting(false);
    onClose();
    if (lead.vip === "sim") {
      window.open(checkoutUrl, "_blank");
    } else {
      window.open("https://chat.whatsapp.com/JCheKuob9thF0sbu6PIz2w?mode=hqrt2", "_blank");
    }
  };

  const OptionButton = ({ onClick, children, selected }: { onClick: () => void; children: React.ReactNode; selected?: boolean }) => (
    <motion.button
      onClick={onClick}
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      className={`p-3 md:p-4 rounded-xl border text-left transition-all duration-200 text-sm md:text-base ${
        selected 
          ? "border-primary bg-primary/10 text-foreground" 
          : "border-border bg-card hover:border-primary/50"
      }`}
    >
      {children}
    </motion.button>
  );

  const InterludeScreen = ({ interlude }: { interlude: InterludeType }) => (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      className="flex flex-col items-center justify-center text-center py-8"
    >
      {interlude.emoji && (
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.2, type: "spring" }}
          className="text-5xl md:text-6xl mb-6"
        >
          {interlude.emoji}
        </motion.div>
      )}
      <motion.h3
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="font-display text-xl md:text-2xl font-bold mb-4 text-foreground"
      >
        {interlude.title}
      </motion.h3>
      <motion.p
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="text-sm md:text-base text-muted-foreground leading-relaxed max-w-md"
      >
        {interlude.message}
      </motion.p>
      <motion.button
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.6 }}
        onClick={continueFromInterlude}
        className="mt-8 px-6 py-3 rounded-xl bg-foreground text-background font-semibold hover:opacity-90 transition-opacity"
      >
        Continuar
      </motion.button>
    </motion.div>
  );

  const steps = [
    {
      title: "Vamos nos conhecer",
      content: (
        <div className="space-y-3 md:space-y-4">
          <input
            value={lead.nome}
            onChange={(e) => update("nome", e.target.value)}
            placeholder="Seu nome"
            className="input-jazz text-sm md:text-base"
          />
          <input
            value={lead.email}
            onChange={(e) => update("email", e.target.value)}
            placeholder="Seu melhor email"
            type="email"
            className="input-jazz text-sm md:text-base"
          />
          <input
            value={lead.whatsapp}
            onChange={(e) => update("whatsapp", e.target.value)}
            placeholder="WhatsApp (com DDD)"
            className="input-jazz text-sm md:text-base"
          />
          <label className="flex items-start gap-3 text-xs md:text-sm text-muted-foreground cursor-pointer">
            <input
              type="checkbox"
              checked={lead.lgpd}
              onChange={(e) => update("lgpd", e.target.checked)}
              className="mt-0.5 md:mt-1 w-4 h-4 rounded border-border"
            />
            <span>
              Concordo com os{" "}
              <a 
                href="https://jazzcalisthenics.com/termos" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="underline text-primary"
              >
                Termos de Uso e Política de Privacidade
              </a>.
            </span>
          </label>
        </div>
      ),
    },
    {
      title: "Como você se sente agora?",
      content: (
        <div className="grid gap-2 md:gap-3">
          {[
            { value: "perdido", label: "Perdido — sem saber pra onde ir" },
            { value: "estagnado", label: "Estagnado — travado no mesmo lugar" },
            { value: "ansioso", label: "Ansioso — mente que não para" },
            { value: "cansado", label: "Cansado — sem energia pra nada" },
            { value: "buscando", label: "Buscando — querendo algo maior" },
          ].map((opt) => (
            <OptionButton
              key={opt.value}
              onClick={() => selectAndNext("momento", opt.value)}
              selected={lead.momento === opt.value}
            >
              {opt.label}
            </OptionButton>
          ))}
        </div>
      ),
    },
    {
      title: "O que mais te bloqueia?",
      content: (
        <div className="grid gap-2 md:gap-3">
          {[
            { value: "iniciar", label: "Dificuldade em começar" },
            { value: "manter", label: "Não consigo manter consistência" },
            { value: "tempo", label: "Falta de tempo" },
            { value: "disciplina", label: "Falta de disciplina" },
            { value: "mente", label: "A mente me sabota" },
          ].map((opt) => (
            <OptionButton
              key={opt.value}
              onClick={() => selectAndNext("bloqueio", opt.value)}
              selected={lead.bloqueio === opt.value}
            >
              {opt.label}
            </OptionButton>
          ))}
        </div>
      ),
    },
    {
      title: "Como está sua energia hoje?",
      content: (
        <div className="grid grid-cols-2 gap-2 md:gap-3">
          {[
            { value: "baixa", label: "Muito baixa" },
            { value: "oscilando", label: "Oscilando" },
            { value: "ok", label: "Razoável" },
            { value: "boa", label: "Boa" },
          ].map((opt) => (
            <OptionButton
              key={opt.value}
              onClick={() => selectAndNext("energia", opt.value)}
              selected={lead.energia === opt.value}
            >
              {opt.label}
            </OptionButton>
          ))}
        </div>
      ),
    },
    {
      title: "Quanto tempo você pode dedicar por dia?",
      content: (
        <div className="grid gap-2 md:gap-3">
          {[
            { value: "15min", label: "15-30 minutos" },
            { value: "30min", label: "30-60 minutos" },
            { value: "1h", label: "1-2 horas" },
            { value: "2h", label: "Mais de 2 horas" },
          ].map((opt) => (
            <OptionButton
              key={opt.value}
              onClick={() => selectAndNext("tempoDisponivel", opt.value)}
              selected={lead.tempoDisponivel === opt.value}
            >
              {opt.label}
            </OptionButton>
          ))}
        </div>
      ),
    },
    {
      title: "Como você lida com alimentação?",
      content: (
        <div className="grid gap-2 md:gap-3">
          {[
            { value: "automatico", label: "Como no automático, sem pensar muito" },
            { value: "tentando", label: "Tentando melhorar, mas sem consistência" },
            { value: "consciente", label: "Já me alimento de forma consciente" },
            { value: "dieta", label: "Sigo uma dieta específica" },
          ].map((opt) => (
            <OptionButton
              key={opt.value}
              onClick={() => {
                if (opt.value !== "dieta") {
                  update("qualDieta", "");
                }
                selectAndNext("alimentacao", opt.value);
              }}
              selected={lead.alimentacao === opt.value}
            >
              {opt.label}
            </OptionButton>
          ))}
        </div>
      ),
    },
    {
      title: "Qual dieta você segue?",
      content: (
        <div className="space-y-4">
          <p className="text-sm text-muted-foreground">
            Conta pra gente qual abordagem alimentar você pratica.
          </p>
          <div className="grid gap-2 md:gap-3">
            {[
              { value: "lowcarb", label: "Low Carb / Cetogênica" },
              { value: "jejum", label: "Jejum Intermitente" },
              { value: "flexivel", label: "Dieta Flexível / IIFYM" },
              { value: "mediterranea", label: "Dieta Mediterrânea" },
              { value: "outra", label: "Outra dieta" },
            ].map((opt) => (
              <OptionButton
                key={opt.value}
                onClick={() => selectAndNext("qualDieta", opt.value)}
                selected={lead.qualDieta === opt.value}
              >
                {opt.label}
              </OptionButton>
            ))}
          </div>
        </div>
      ),
    },
    {
      title: "Tem alguma restrição alimentar?",
      content: (
        <div className="space-y-4">
          <div className="grid gap-2 md:gap-3">
            {[
              { value: "nenhuma", label: "Nenhuma" },
              { value: "vegetariano", label: "Vegetariano" },
              { value: "vegano", label: "Vegano" },
              { value: "lactose", label: "Intolerância à lactose" },
              { value: "gluten", label: "Intolerância ao glúten" },
              { value: "outra", label: "Outra restrição" },
            ].map((opt) => (
              <OptionButton
                key={opt.value}
                onClick={() => {
                  update("restricaoAlimentar", opt.value);
                  if (opt.value !== "outra") {
                    update("outraRestricao", "");
                    setTimeout(() => {
                      setStep((s) => Math.min(s + 1, totalSteps - 1));
                    }, 150);
                  }
                }}
                selected={lead.restricaoAlimentar === opt.value}
              >
                {opt.label}
              </OptionButton>
            ))}
          </div>
          {lead.restricaoAlimentar === "outra" && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              className="space-y-2"
            >
              <input
                value={lead.outraRestricao}
                onChange={(e) => update("outraRestricao", e.target.value)}
                placeholder="Qual restrição?"
                className="input-jazz text-sm md:text-base"
                autoFocus
              />
            </motion.div>
          )}
        </div>
      ),
    },
    {
      title: "Qual sua rotina de treino atual?",
      content: (
        <div className="grid gap-2 md:gap-3">
          {[
            { value: "sedentario", label: "Sou sedentário — não treino" },
            { value: "parou", label: "Já treinei, mas parei" },
            { value: "academia", label: "Treino na academia" },
            { value: "casa", label: "Treino em casa / ao ar livre" },
            { value: "esporte", label: "Pratico um esporte" },
          ].map((opt) => (
            <OptionButton
              key={opt.value}
              onClick={() => selectAndNext("rotinaTreino", opt.value)}
              selected={lead.rotinaTreino === opt.value}
            >
              {opt.label}
            </OptionButton>
          ))}
        </div>
      ),
    },
    {
      title: "Qual sua experiência com calistenia?",
      content: (
        <div className="grid gap-2 md:gap-3">
          {[
            { value: "nunca", label: "Nunca ouvi falar" },
            { value: "conheco", label: "Conheço, mas nunca pratiquei" },
            { value: "treino", label: "Já treino calistenia" },
            { value: "avancado", label: "Treino há bastante tempo" },
          ].map((opt) => (
            <OptionButton
              key={opt.value}
              onClick={() => selectAndNext("calistenia", opt.value)}
              selected={lead.calistenia === opt.value}
            >
              {opt.label}
            </OptionButton>
          ))}
        </div>
      ),
    },
    {
      title: "Que movimento da calistenia quer destravar?",
      content: (
        <div className="grid gap-2 md:gap-3">
          {[
            { value: "naoConheco", label: "Não conheço os movimentos ainda" },
            { value: "forcaMobilidade", label: "Quero força e mobilidade geral" },
            { value: "muscleUp", label: "Muscle Up" },
            { value: "frontLever", label: "Front Lever" },
            { value: "backLever", label: "Back Lever" },
            { value: "handstand", label: "Handstand (parada de mão)" },
            { value: "flag", label: "Human Flag" },
            { value: "todos", label: "Todos! Quero dominar tudo" },
          ].map((opt) => (
            <OptionButton
              key={opt.value}
              onClick={() => selectAndNext("calisteniaObjetivo", opt.value)}
              selected={lead.calisteniaObjetivo === opt.value}
            >
              {opt.label}
            </OptionButton>
          ))}
        </div>
      ),
    },
    {
      title: "Qual sua relação com jazz?",
      content: (
        <div className="grid gap-2 md:gap-3">
          {[
            { value: "nao", label: "Não conheço, quero descobrir" },
            { value: "pouco", label: "Ouço às vezes, quero me aprofundar" },
            { value: "muito", label: "Amo jazz, já faz parte da minha vida" },
          ].map((opt) => (
            <OptionButton
              key={opt.value}
              onClick={() => selectAndNext("jazz", opt.value)}
              selected={lead.jazz === opt.value}
            >
              {opt.label}
            </OptionButton>
          ))}
        </div>
      ),
    },
    {
      title: "O que te trouxe até aqui?",
      content: (
        <div className="grid gap-2 md:gap-3">
          {[
            { value: "shape", label: "Quero melhorar meu corpo / shape" },
            { value: "saude", label: "Busco mais saúde e energia" },
            { value: "disciplina", label: "Quero criar disciplina e rotina" },
            { value: "mente", label: "Quero dominar minha própria mente" },
            { value: "tudo", label: "Um pouco de tudo isso" },
          ].map((opt) => (
            <OptionButton
              key={opt.value}
              onClick={() => selectAndNext("motivacao", opt.value)}
              selected={lead.motivacao === opt.value}
            >
              {opt.label}
            </OptionButton>
          ))}
        </div>
      ),
    },
    {
      title: "Você consegue se comprometer por 7 dias?",
      content: (
        <div className="space-y-4">
          <p className="text-sm text-muted-foreground">
            Participar das lives e seguir as práticas diárias junto com a primeira turma do Jazz Calisthenics.
          </p>
          <div className="grid gap-2 md:gap-3">
            {[
              { value: "sim", label: "Sim — estou pronto pra isso" },
              { value: "quase", label: "Quase — preciso ajustar algumas coisas" },
              { value: "dificil", label: "Vai ser difícil, mas quero tentar" },
            ].map((opt) => (
              <OptionButton
                key={opt.value}
                onClick={() => selectAndNext("compromisso", opt.value)}
                selected={lead.compromisso === opt.value}
              >
                {opt.label}
              </OptionButton>
            ))}
          </div>
        </div>
      ),
    },
    {
      title: "Uma última coisa...",
      content: (
        <div className="space-y-4">
          <div className="p-4 bg-green-500/10 rounded-xl border border-green-500/20 mb-4">
            <p className="text-xs md:text-sm text-green-600 font-semibold mb-2">O que você já recebe de graça:</p>
            <ul className="text-xs text-muted-foreground space-y-1">
              <li>21 lives ao vivo (manhã, tarde e noite)</li>
              <li>7 ebooks guia diário (valor: R$252)</li>
              <li>Playlist de jazz curada</li>
              <li>Comunidade no WhatsApp</li>
            </ul>
          </div>
          
          <div className="p-4 bg-jazz-bronze/10 rounded-xl border border-jazz-bronze/30">
            <div className="flex items-center justify-between mb-2">
              <p className="text-sm md:text-base text-foreground font-bold">
                Grupo VIP
              </p>
              <div className="text-right">
                <span className="text-xs text-muted-foreground line-through mr-1">R$90</span>
                <span className="text-base font-bold text-jazz-bronze">R$45</span>
              </div>
            </div>
            <p className="text-xs text-muted-foreground mb-3">
              Pra quem quer ir além e se comprometer de verdade:
            </p>
            <ul className="text-xs md:text-sm text-foreground space-y-1.5">
              <li className="flex items-start gap-2">
                <span className="text-jazz-bronze">+</span>
                <span>Gravações de todas as 21 lives</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-jazz-bronze">+</span>
                <span>Acesso antecipado aos materiais</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-jazz-bronze">+</span>
                <span>Bônus exclusivos do VIP</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-jazz-bronze">+</span>
                <span>Participa do sorteio da camiseta</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-jazz-bronze">+</span>
                <span>Desconto em futuros produtos</span>
              </li>
            </ul>
            <p className="text-[10px] text-muted-foreground mt-3 italic">
              Primeira turma: R$45 — no próximo desafio será R$90
            </p>
          </div>
          
          <div className="grid gap-2 md:gap-3">
            <OptionButton
              onClick={() => update("vip", "sim")}
              selected={lead.vip === "sim"}
            >
              <span className="font-semibold text-jazz-bronze">Quero o VIP — R$45</span>
              <span className="block text-xs text-muted-foreground mt-1">Investir em mim e no movimento</span>
            </OptionButton>
            <OptionButton
              onClick={() => update("vip", "nao")}
              selected={lead.vip === "nao"}
            >
              <span className="font-medium">Grupo gratuito está ótimo pra mim</span>
              <span className="block text-xs text-muted-foreground mt-1">Lives ao vivo + ebooks + comunidade</span>
            </OptionButton>
          </div>
        </div>
      ),
    },
  ];

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-foreground/80 backdrop-blur-sm"
        onClick={(e) => e.target === e.currentTarget && onClose()}
      >
        <motion.div
          initial={{ y: "100%", opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: "100%", opacity: 0 }}
          transition={{ type: "spring", damping: 25, stiffness: 300 }}
          className="w-full sm:max-w-lg bg-card rounded-t-3xl sm:rounded-3xl shadow-elevated overflow-hidden max-h-[90vh] flex flex-col"
        >
          <div className="p-4 md:p-6 border-b border-border flex-shrink-0">
            <div className="flex items-center justify-between mb-3 md:mb-4">
              <div>
                <span className="text-xs md:text-sm text-primary font-medium">
                  {showInterlude ? "Um momento..." : `Passo ${step + 1} de ${steps.length}`}
                </span>
                <h3 className="font-display text-lg md:text-xl font-bold">
                  {showInterlude ? "" : steps[step].title}
                </h3>
              </div>
              <button
                onClick={onClose}
                className="p-2 rounded-xl hover:bg-secondary transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="flex items-center gap-3">
              <div className="flex-1 h-1.5 md:h-2 bg-secondary rounded-full overflow-hidden">
                <motion.div
                  className="h-full bg-gradient-bronze"
                  initial={{ width: 0 }}
                  animate={{ width: `${progress}%` }}
                  transition={{ duration: 0.3 }}
                />
              </div>
              <span className="text-xs md:text-sm font-medium text-muted-foreground">{progress}%</span>
            </div>
          </div>

          <div className="p-4 md:p-6 flex-1 overflow-y-auto">
            <AnimatePresence mode="wait">
              {showInterlude && interlude ? (
                <InterludeScreen key="interlude" interlude={interlude} />
              ) : (
                <motion.div
                  key={step}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.2 }}
                  className="min-h-[200px] md:min-h-[280px]"
                >
                  {steps[step].content}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {!showInterlude && (
            <div className="p-4 md:p-6 border-t border-border flex items-center gap-3 flex-shrink-0">
              {step > 0 && (
                <button
                  onClick={prev}
                  className="flex items-center gap-1 md:gap-2 px-3 md:px-4 py-2 rounded-xl border border-border hover:bg-secondary transition-colors text-sm md:text-base"
                >
                  <ArrowLeft className="w-4 h-4" />
                  <span className="hidden sm:inline">Voltar</span>
                </button>
              )}
              <div className="flex-1" />
              {step < steps.length - 1 ? (
                <button
                  onClick={next}
                  disabled={!canProceed}
                  className="flex items-center gap-2 px-4 md:px-6 py-2 md:py-3 rounded-xl bg-foreground text-background font-semibold hover:opacity-90 transition-opacity disabled:opacity-50 disabled:cursor-not-allowed text-sm md:text-base"
                >
                  Próximo
                  <ArrowRight className="w-4 h-4" />
                </button>
              ) : (
                <button
                  onClick={submit}
                  disabled={submitting || !lead.vip}
                  className="flex items-center gap-2 px-4 md:px-6 py-2 md:py-3 rounded-xl bg-gradient-bronze text-primary-foreground font-semibold hover:opacity-90 transition-opacity disabled:opacity-50 text-sm md:text-base"
                >
                  {submitting ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      Processando...
                    </>
                  ) : (
                    "Finalizar"
                  )}
                </button>
              )}
            </div>
          )}
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
