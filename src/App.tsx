import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  TrendingUp,
  Sparkles,
  Heart,
  Brain,
  Quote,
  Target,
  ChevronRight,
  Shield,
  Zap,
  Activity,
  Sun,
  Lock,
  User,
  Star,
  MessageCircle,
} from "lucide-react";

type EmocionalKey = 'rejeicao' | 'abandono' | 'humilhacao' | 'traicao' | 'injustica';

interface Theme {
  id: "classic" | "clean" | "minimal";
  name: string;
  primary: string;           // Rose/Gold/Blush
  primaryAlpha20: string;    // Opacity for soft borders
  primaryAlpha30: string;    // Opacity for rings/active cards
  secondary: string;          // Bronze/Taupe/Clay
  secondaryAlpha10: string;  // Light shadow color
  secondaryAlpha15: string;  // Highlight container bg
  text: string;               // Deep chocolate/espresso/dark coffee
  textAlpha60: string;       // Soft description text
  textAlpha40: string;       // Ultra subtle indicators
  bg: string;                 // Very gentle off-white blush or ivory
  bgAlpha80: string;         // Glassmorphism card bg
  highlight: string;          // Star shine or deep gold
  glow: string;               // Glow shadow effect
  rangeTrack: string;
}

const themes: Record<"classic" | "clean" | "minimal", Theme> = {
  classic: {
    id: "classic",
    name: "Classic: Marinho & Rosé",
    primary: "#a27e8e", // Dusty Rose from original uploaded color
    primaryAlpha20: "rgba(162, 126, 142, 0.20)",
    primaryAlpha30: "rgba(162, 126, 142, 0.35)",
    secondary: "#041f3e", // Deep Navy Blue from original uploaded color
    secondaryAlpha10: "rgba(4, 31, 62, 0.10)",
    secondaryAlpha15: "rgba(4, 31, 62, 0.15)",
    text: "#041f3e", // Dark Navy text for maximum readability and prestige
    textAlpha60: "rgba(4, 31, 62, 0.60)",
    textAlpha40: "rgba(4, 31, 62, 0.40)",
    bg: "#fcf9fa", // Soft, soothing light background with a touch of rose
    bgAlpha80: "rgba(252, 249, 250, 0.85)",
    highlight: "#a27e8e",
    glow: "rgba(162, 126, 142, 0.15)",
    rangeTrack: "#fffafa",
  },
  clean: {
    id: "clean",
    name: "Duo: Rosé Dominante",
    primary: "#041f3e", // Deep Navy Blue from original uploaded color
    primaryAlpha20: "rgba(4, 31, 62, 0.20)",
    primaryAlpha30: "rgba(4, 31, 62, 0.35)",
    secondary: "#a27e8e", // Dusty Rose from original uploaded color
    secondaryAlpha10: "rgba(162, 126, 142, 0.10)",
    secondaryAlpha15: "rgba(162, 126, 142, 0.15)",
    text: "#041f3e", // Dark Navy text
    textAlpha60: "rgba(4, 31, 62, 0.60)",
    textAlpha40: "rgba(4, 31, 62, 0.40)",
    bg: "#faf7f8", // Sweet soft blush background
    bgAlpha80: "rgba(250, 247, 248, 0.85)",
    highlight: "#a27e8e",
    glow: "rgba(4, 31, 62, 0.15)",
    rangeTrack: "#ffffff",
  },
  minimal: {
    id: "minimal",
    name: "Equilíbrio: Minimal Fendi",
    primary: "#8f6b7d", // Slightly deeper dusty rose clay
    primaryAlpha20: "rgba(143, 107, 125, 0.20)",
    primaryAlpha30: "rgba(143, 107, 125, 0.35)",
    secondary: "#2a3d52", // Steel navy blue
    secondaryAlpha10: "rgba(42, 61, 82, 0.10)",
    secondaryAlpha15: "rgba(42, 61, 82, 0.15)",
    text: "#041f3e", // Dark navy text
    textAlpha60: "rgba(4, 31, 62, 0.60)",
    textAlpha40: "rgba(4, 31, 62, 0.40)",
    bg: "#f3f5f8", // Cool light gray-blue background
    bgAlpha80: "rgba(243, 245, 248, 0.85)",
    highlight: "#8f6b7d",
    glow: "rgba(4, 31, 62, 0.12)",
    rangeTrack: "#fcfdfd",
  }
};

export default function App() {
  // Theme selection state with localStorage persistence
  const [selectedThemeId, setSelectedThemeId] = useState<"classic" | "clean" | "minimal">("classic");

  const changeTheme = (themeId: "classic" | "clean" | "minimal") => {
    setSelectedThemeId(themeId);
    try {
      localStorage.setItem("miss_daiane_theme", themeId);
    } catch {
      // fail silently
    }
  };

  const theme = themes[selectedThemeId];

  const [emocional, setEmocional] = useState<Record<EmocionalKey, number>>({
    rejeicao: 7,
    abandono: 5,
    humilhacao: 4,
    traicao: 6,
    injustica: 5,
  });

  const [respostas, setRespostas] = useState<Record<string, string>>({});
  const [usuario, setUsuario] = useState("");
  const [dataFicha, setDataFicha] = useState(() => {
    const today = new Date();
    const dd = String(today.getDate()).padStart(2, "0");
    const mm = String(today.getMonth() + 1).padStart(2, "0");
    const yyyy = today.getFullYear();
    return `${dd}/${mm}/${yyyy}`;
  });

  const handleRespostaChange = (question: string, value: string) => {
    setRespostas(prev => ({ ...prev, [question]: value }));
  };

  const degraus = [
    { name: "Sobrevivendo", icon: Sparkles },
    { name: "Despertando", icon: Sun },
    { name: "Enfrentando", icon: Shield },
    { name: "Curando", icon: Heart },
    { name: "Evoluindo", icon: TrendingUp },
    { name: "Transformação", icon: Star },
  ];

  const emotionalValues = Object.values(emocional) as number[];
  const mediaDor = emotionalValues.reduce((a, b) => a + b, 0) / (emotionalValues.length || 1);
  
  // Inverting the logic: high pain (10) means base level (0), low pain (0) means top level (5)
  // mediaDor: 10 -> 0, 0 -> 5
  const nivel = useMemo(() => {
    const progresso = 10 - mediaDor; // 0 to 10
    const val = Math.floor(progresso / (10 / (degraus.length - 1)));
    return Math.max(0, Math.min(val, degraus.length - 1));
  }, [mediaDor, degraus.length]);

  const particles = useMemo(() => Array.from({ length: 22 }), []);

  const whatsappMessage = useMemo(() => {
    let msg = `Olá, Miss Daiane! 😊\n`;
    msg += `Acabei de preencher minha Avaliação Terapêutica Emocional:\n\n`;
    if (usuario) msg += `👤 *Paciente:* ${usuario}\n`;
    msg += `📅 *Data:* ${dataFicha}\n`;
    msg += `🌱 *Estágio Atual de Evolução:* ${degraus[nivel].name}\n\n`;
    
    msg += `📊 *Intensidade das Dores:*\n`;
    msg += `• Dor da Rejeição: ${Math.round(emocional.rejeicao)}/10\n`;
    msg += `• Dor do Abandono: ${Math.round(emocional.abandono)}/10\n`;
    msg += `• Dor da Humilhação: ${Math.round(emocional.humilhacao)}/10\n`;
    msg += `• Dor da Traição: ${Math.round(emocional.traicao)}/10\n`;
    msg += `• Dor da Injustiça: ${Math.round(emocional.injustica)}/10\n\n`;

    if (respostas["sentimento-hoje"]) {
      msg += `💭 *Como me sinto hoje:* "${respostas["sentimento-hoje"]}"\n\n`;
    }
    if (respostas["representacao-terapia"]) {
      msg += `✨ *O que a terapia representa:* "${respostas["representacao-terapia"]}"\n\n`;
    }
    
    msg += `Quero continuar me cuidando e evoluindo com suas sessões! 💜`;
    return msg;
  }, [usuario, dataFicha, emocional, nivel, respostas, degraus]);

  return (
    <div 
      className="min-h-screen font-sans selection:bg-[#d7b0c1]/30 overflow-x-hidden transition-all duration-1000 ease-in-out"
      style={{ backgroundColor: theme.bg, color: theme.text }}
    >
      {/* BACKGROUND ELEMENTS */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <motion.div 
          animate={{ scale: [1, 1.05, 1], rotate: [0, 5, 0] }}
          transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-[-10%] right-[-10%] w-[55%] h-[55%] rounded-full opacity-60 transition-all duration-1000" 
          style={{ 
            background: `radial-gradient(circle, ${theme.primary}25 0%, transparent 70%)`,
            filter: "blur(120px)"
          }}
        />
        <motion.div 
          animate={{ scale: [1, 1.08, 1], rotate: [0, -5, 0] }}
          transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
          className="absolute bottom-[-10%] left-[-10%] w-[45%] h-[45%] rounded-full opacity-50 transition-all duration-1000" 
          style={{ 
            background: `radial-gradient(circle, ${theme.secondary}20 0%, transparent 70%)`,
            filter: "blur(100px)"
          }}
        />
        
        {/* PARTICLES */}
        {particles.map((_, i) => (
          <motion.div
            key={i}
            initial={{ 
              x: Math.random() * 100 + "%", 
              y: Math.random() * 100 + "%",
              opacity: Math.random() * 0.35 + 0.15,
              scale: Math.random() * 0.5 + 0.5
            }}
            animate={{ 
              y: [null, (Math.random() - 0.5) * 180 + "px"],
              opacity: [null, Math.random() * 0.3 + 0.2, 0.1]
            }}
            transition={{ 
              duration: Math.random() * 16 + 11, 
              repeat: Infinity,
              ease: "linear"
            }}
            className="absolute w-1.5 h-1.5 rounded-full transition-colors duration-1000"
            style={{ backgroundColor: theme.primary }}
          />
        ))}
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-6 py-12">

        {/* HEADER */}
        <header className="text-left mb-16 max-w-4xl">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="space-y-4"
          >
            <h1 
              className="text-4xl md:text-5xl font-black tracking-tight"
              style={{ color: theme.text }}
            >
              Avaliação Terapêutica Emocional
            </h1>
            <p 
              className="text-xl font-medium italic transition-colors duration-1000"
              style={{ color: theme.secondary }}
            >
              “Pequenos passos também constroem grandes evoluções.” — Terapeuta Gisélia Gomes
            </p>
            <p 
              className="text-base leading-relaxed opacity-85 transition-colors duration-1000 font-medium mt-4"
              style={{ color: theme.text }}
            >
              Este espaço foi criado para acompanhar a sua evolução no processo terapêutico. Aqui, você pode expressar pensamentos, reconhecer avanços e acolher desafios, valorizando cada etapa do seu desenvolvimento pessoal e emocional.
            </p>
          </motion.div>
        </header>

        {/* QUESTIONNAIRE SECTION */}
        <motion.section 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-24 space-y-12"
        >
          {/* USER INFO */}
          <div 
            className="grid md:grid-cols-2 gap-6 p-10 bg-white/60 backdrop-blur-xl rounded-[40px] border shadow-xl transition-all duration-1000"
            style={{ borderColor: theme.primaryAlpha20 }}
          >
            <div className="space-y-2">
              <label 
                className="block text-xs font-black uppercase tracking-widest pl-1 transition-colors duration-1000"
                style={{ color: theme.secondary }}
              >
                Nome Completo
              </label>
              <input
                type="text"
                value={usuario}
                onChange={(e) => setUsuario(e.target.value)}
                placeholder="Seu nome"
                className="w-full p-4 rounded-2xl border bg-white/85 focus:outline-none transition-all text-[#4a3f35] font-medium"
                style={{ borderColor: theme.primaryAlpha30 }}
                onFocus={(e) => {
                  e.target.style.borderColor = theme.primary;
                  e.target.style.boxShadow = `0 0 0 3px ${theme.primaryAlpha30}`;
                }}
                onBlur={(e) => {
                  e.target.style.borderColor = theme.primaryAlpha20;
                  e.target.style.boxShadow = "none";
                }}
              />
            </div>
            <div className="space-y-2">
              <label 
                className="block text-xs font-black uppercase tracking-widest pl-1 transition-colors duration-1000"
                style={{ color: theme.secondary }}
              >
                Data do Atendimento
              </label>
              <input
                type="text"
                value={dataFicha}
                onChange={(e) => setDataFicha(e.target.value)}
                placeholder="00/00/0000"
                className="w-full p-4 rounded-2xl border bg-white/85 focus:outline-none transition-all text-[#4a3f35] font-medium"
                style={{ borderColor: theme.primaryAlpha30 }}
                onFocus={(e) => {
                  e.target.style.borderColor = theme.primary;
                  e.target.style.boxShadow = `0 0 0 3px ${theme.primaryAlpha30}`;
                }}
                onBlur={(e) => {
                  e.target.style.borderColor = theme.primaryAlpha20;
                  e.target.style.boxShadow = "none";
                }}
              />
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-8 items-start">
            
            {/* Category: Evolução */}
            <div className="bg-white/70 backdrop-blur-xl rounded-[40px] p-10 border shadow-xl transition-all duration-1000" style={{ borderColor: theme.primaryAlpha20 }}>
              <div className="flex items-center gap-3 mb-8">
                <div 
                  className="w-12 h-12 rounded-2xl flex items-center justify-center transition-all duration-1000"
                  style={{ backgroundColor: theme.primaryAlpha20, color: theme.highlight }}
                >
                  <Sparkles size={24} />
                </div>
                <h2 className="text-2xl font-black tracking-tight" style={{ color: theme.text }}>Sobre sua Evolução</h2>
              </div>
              <div className="space-y-8">
                {[
                  "O que mudou em você desde o início da terapia?",
                  "Qual foi sua maior evolução emocional?",
                  "O que você aprendeu sobre si mesmo(a)?",
                  "Qual dor você sente que começou a diminuir?",
                  "Hoje você se sente mais leve emocionalmente?",
                  "O que ainda precisa ser trabalhado?",
                  "Você sente mais esperança no futuro?",
                  "Qual sonho deseja realizar?",
                  "Que frase define sua evolução até aqui?"
                ].map((q, i) => (
                  <div key={i} className="group flex flex-col gap-2">
                    <label className="text-sm font-bold opacity-75 group-hover:opacity-100 transition-opacity pl-1" style={{ color: theme.text }}>
                      {q}
                    </label>
                    <textarea
                      value={respostas[q] || ""}
                      onChange={(e) => handleRespostaChange(q, e.target.value)}
                      placeholder="Sua reflexão..."
                      className="w-full border rounded-2xl p-4 focus:outline-none transition-all min-h-[105px] resize-none shadow-sm"
                      style={{ 
                        backgroundColor: theme.bgAlpha80,
                        borderColor: theme.primaryAlpha20,
                        color: theme.text
                      }}
                      onFocus={(e) => {
                        e.target.style.borderColor = theme.primary;
                        e.target.style.backgroundColor = "#fff";
                        e.target.style.boxShadow = `0 0 0 3px ${theme.primaryAlpha30}`;
                      }}
                      onBlur={(e) => {
                        e.target.style.borderColor = theme.primaryAlpha20;
                        e.target.style.backgroundColor = theme.bgAlpha80;
                        e.target.style.boxShadow = "none";
                      }}
                    />
                  </div>
                ))}
              </div>
            </div>

            {/* Category: Autopercepção & Futuro */}
            <div className="space-y-8">
              
              {/* Autopercepção */}
              <div className="bg-white/70 backdrop-blur-xl rounded-[40px] p-10 border shadow-xl transition-all duration-1000" style={{ borderColor: theme.primaryAlpha20 }}>
                <div className="flex items-center gap-3 mb-8">
                  <div 
                    className="w-12 h-12 rounded-2xl flex items-center justify-center transition-all duration-1000"
                    style={{ backgroundColor: theme.secondaryAlpha15, color: theme.secondary }}
                  >
                    <User size={24} />
                  </div>
                  <h2 className="text-2xl font-black tracking-tight" style={{ color: theme.text }}>Autopercepção</h2>
                </div>
                <div className="space-y-8">
                  {[
                    "Quem é você além das dores?",
                    "O que sua criança interior mais precisava ouvir?",
                    "Qual sentimento mais te acompanha atualmente?",
                    "Você sente orgulho da sua caminhada?",
                    "Quando você se sente em paz?",
                    "O que ainda machuca profundamente?"
                  ].map((q, i) => (
                    <div key={i} className="group flex flex-col gap-2">
                      <label className="text-sm font-bold opacity-75 group-hover:opacity-100 transition-opacity pl-1" style={{ color: theme.text }}>
                        {q}
                      </label>
                      <textarea
                        value={respostas[q] || ""}
                        onChange={(e) => handleRespostaChange(q, e.target.value)}
                        placeholder="Escreva aqui..."
                        className="w-full border rounded-2xl p-4 focus:outline-none transition-all min-h-[105px] resize-none shadow-sm"
                        style={{ 
                          backgroundColor: theme.bgAlpha80,
                          borderColor: theme.primaryAlpha20,
                          color: theme.text
                        }}
                        onFocus={(e) => {
                          e.target.style.borderColor = theme.primary;
                          e.target.style.backgroundColor = "#fff";
                          e.target.style.boxShadow = `0 0 0 3px ${theme.primaryAlpha30}`;
                        }}
                        onBlur={(e) => {
                          e.target.style.borderColor = theme.primaryAlpha20;
                          e.target.style.backgroundColor = theme.bgAlpha80;
                          e.target.style.boxShadow = "none";
                        }}
                      />
                    </div>
                  ))}
                </div>
              </div>

              {/* Futuro Card (styled selectively in rich dark brand color) */}
              <div 
                className="text-white rounded-[40px] p-10 shadow-2xl relative overflow-hidden group transition-all duration-1000"
                style={{ backgroundColor: theme.secondary }}
              >
                <motion.div 
                  animate={{ scale: [1, 1.15, 1], opacity: [0.15, 0.25, 0.15] }}
                  transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
                  className="absolute -bottom-20 -right-20 w-64 h-64 rounded-full blur-[60px]" 
                  style={{ backgroundColor: theme.primary }}
                />
                
                <div className="flex items-center gap-3 mb-8 relative z-10">
                  <div className="w-12 h-12 rounded-2xl bg-white/10 flex items-center justify-center">
                    <Zap size={24} />
                  </div>
                  <h2 className="text-2xl font-black tracking-tight text-white/95">Futuro</h2>
                </div>
                <div className="space-y-8 relative z-10">
                  {[
                    "Como deseja se sentir emocionalmente?",
                    "O que deseja construir para sua vida?",
                    "Qual é seu maior sonho hoje?",
                    "O que deseja deixar para trás?",
                    "O que deseja florescer dentro de você?"
                  ].map((q, i) => (
                    <div key={i} className="group flex flex-col gap-2">
                      <label className="text-sm font-bold text-white/70 group-hover:text-white transition-opacity pl-1">
                        {q}
                      </label>
                      <textarea
                        value={respostas[q] || ""}
                        onChange={(e) => handleRespostaChange(q, e.target.value)}
                        placeholder="Meu futuro..."
                        className="w-full bg-white/10 border border-white/10 rounded-2xl p-4 text-white placeholder:text-white/30 focus:outline-none transition-all min-h-[105px] resize-none overflow-hidden"
                        onFocus={(e) => {
                          e.target.style.borderColor = "rgba(255, 255, 255, 0.45)";
                          e.target.style.backgroundColor = "rgba(255, 255, 255, 0.16)";
                          e.target.style.boxShadow = `0 0 0 3px rgba(255, 255, 255, 0.12)`;
                        }}
                        onBlur={(e) => {
                          e.target.style.borderColor = "rgba(255, 255, 255, 0.1)";
                          e.target.style.backgroundColor = "rgba(255, 255, 255, 0.1)";
                          e.target.style.boxShadow = "none";
                        }}
                      />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Category: Final Terapêutico */}
          <div 
            className="rounded-[40px] p-12 border shadow-2xl transition-all duration-1000"
            style={{ 
              backgroundColor: "rgba(255, 255, 255, 0.9)", 
              borderColor: theme.primaryAlpha30 
            }}
          >
            <div className="flex flex-col lg:flex-row lg:items-start gap-12">
              <div 
                className="w-24 h-24 rounded-full flex items-center justify-center shadow-inner shrink-0 scale-110 transition-all duration-1000"
                style={{ 
                  background: `linear-gradient(135deg, ${theme.primary}, ${theme.bg})`, 
                  color: theme.highlight 
                }}
              >
                <Star size={40} />
              </div>
              <div className="flex-1">
                <h2 className="text-3xl font-black mb-12 tracking-tight" style={{ color: theme.text }}>Conclusão Terapêutica</h2>
                <div className="grid md:grid-cols-2 gap-12">
                  <div className="space-y-10">
                    <div className="flex flex-col gap-3">
                      <p className="text-xs uppercase font-black tracking-widest pl-1" style={{ color: theme.secondary }}>
                        Em uma palavra, como você se sente hoje?
                      </p>
                      <textarea
                        value={respostas["sentimento-hoje"] || ""}
                        onChange={(e) => handleRespostaChange("sentimento-hoje", e.target.value)}
                        placeholder="Uma palavra..."
                        className="w-full border rounded-2xl p-6 font-black italic focus:outline-none transition-all min-h-[120px] resize-none text-xl shadow-inner"
                        style={{ 
                          backgroundColor: theme.bgAlpha80,
                          borderColor: theme.primaryAlpha20,
                          color: theme.text
                        }}
                        onFocus={(e) => {
                          e.target.style.borderColor = theme.primary;
                          e.target.style.boxShadow = `0 0 0 3px ${theme.primaryAlpha30}`;
                        }}
                        onBlur={(e) => {
                          e.target.style.borderColor = theme.primaryAlpha20;
                          e.target.style.boxShadow = "none";
                        }}
                      />
                    </div>
                  </div>
                  <div className="space-y-8">
                    <div className="flex flex-col gap-3">
                      <p className="text-xs uppercase font-black tracking-widest pl-1" style={{ color: theme.secondary }}>
                        O que essa terapia representa para você?
                      </p>
                      <textarea
                        value={respostas["representacao-terapia"] || ""}
                        onChange={(e) => handleRespostaChange("representacao-terapia", e.target.value)}
                        placeholder="Seu depoimento..."
                        className="w-full border rounded-2xl p-6 focus:outline-none transition-all min-h-[140px] resize-none shadow-inner"
                        style={{ 
                          backgroundColor: theme.bgAlpha80,
                          borderColor: theme.primaryAlpha20,
                          color: theme.text
                        }}
                        onFocus={(e) => {
                          e.target.style.borderColor = theme.primary;
                          e.target.style.boxShadow = `0 0 0 3px ${theme.primaryAlpha30}`;
                        }}
                        onBlur={(e) => {
                          e.target.style.borderColor = theme.primaryAlpha20;
                          e.target.style.boxShadow = "none";
                        }}
                      />
                    </div>
                    <div className="flex flex-col gap-3">
                      <p className="text-xs uppercase font-black tracking-widest pl-1" style={{ color: theme.secondary }}>
                        Deixe uma mensagem para si mesmo(a) no futuro
                      </p>
                      <textarea
                        value={respostas["mensagem-futuro"] || ""}
                        onChange={(e) => handleRespostaChange("mensagem-futuro", e.target.value)}
                        placeholder="Sua carta..."
                        className="w-full border rounded-2xl p-6 focus:outline-none transition-all min-h-[140px] resize-none shadow-inner"
                        style={{ 
                          backgroundColor: theme.bgAlpha80,
                          borderColor: theme.primaryAlpha20,
                          color: theme.text
                        }}
                        onFocus={(e) => {
                          e.target.style.borderColor = theme.primary;
                          e.target.style.boxShadow = `0 0 0 3px ${theme.primaryAlpha30}`;
                        }}
                        onBlur={(e) => {
                          e.target.style.borderColor = theme.primaryAlpha20;
                          e.target.style.boxShadow = "none";
                        }}
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.section>

        <div className="grid lg:grid-cols-12 gap-12 items-start mt-20">
          
          {/* LEFT: CONTROLS */}
          <div className="lg:col-span-5 space-y-8">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-white/80 backdrop-blur-xl rounded-[40px] shadow-2xl p-8 border transition-all duration-1000"
              style={{ borderColor: theme.primaryAlpha20 }}
            >
              <div className="flex items-center gap-3 mb-8">
                <div 
                  className="w-10 h-10 rounded-2xl flex items-center justify-center text-white transition-colors duration-1000"
                  style={{ backgroundColor: theme.secondary }}
                >
                  <Brain size={20} />
                </div>
                <h2 className="text-xl font-bold" style={{ color: theme.text }}>Intensidade das Dores</h2>
              </div>

              <div className="space-y-8">
                {(Object.keys(emocional) as EmocionalKey[]).map((emocao) => (
                  <div key={emocao} className="space-y-4">
                    <div className="flex justify-between items-center">
                      <span className="text-[10px] font-black uppercase tracking-widest opacity-80" style={{ color: theme.secondary }}>
                        {emocao === 'rejeicao' ? 'DOR DA REJEIÇÃO' : 
                         emocao === 'abandono' ? 'DOR DO ABANDONO' :
                         emocao === 'humilhacao' ? 'DOR DA HUMILHAÇÃO' : 
                         emocao === 'traicao' ? 'DOR DA TRAIÇÃO' : 
                         'DOR DA INJUSTIÇA'}
                      </span>
                      <span 
                        className="text-xs font-bold px-3 py-1 rounded-full shadow-inner transition-colors duration-1000"
                        style={{ backgroundColor: theme.bg, color: theme.secondary }}
                      >
                        {Math.round(emocional[emocao])} / 10
                      </span>
                    </div>
                    <div className="relative group">
                      <input
                        type="range"
                        min="0"
                        max="10"
                        step="0.1"
                        value={emocional[emocao]}
                        onChange={(e) =>
                          setEmocional({
                            ...emocional,
                            [emocao]: Number(e.target.value),
                          })
                        }
                        className="w-full h-1.5 rounded-full appearance-none cursor-pointer transition-all shadow-inner"
                        style={{ 
                          accentColor: theme.secondary,
                          backgroundColor: theme.primaryAlpha20
                        }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* QUOTE CARD */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-white rounded-[40px] p-8 shadow-2xl relative overflow-hidden group transition-all duration-1000"
              style={{ backgroundColor: theme.secondary }}
            >
              <Quote className="absolute top-4 right-4 text-white/10 w-20 h-20 rotate-12 group-hover:rotate-0 transition-transform duration-500" />
              <p className="text-xl font-medium leading-relaxed italic relative z-10 mb-6">
                "Permitir-se sentir, acolher as nossas feridas e compreender o próprio tempo é o caminho mais bonito para florescer em nossa essência."
              </p>
              <div className="flex items-center gap-2 text-white/60 text-xs font-bold uppercase tracking-[0.2em] relative z-10">
                <div className="w-8 h-[1px] bg-white/20" />
                Reflexão Terapêutica
              </div>
            </motion.div>
          </div>

          {/* RIGHT: Staircase of Evolution */}
          <div className="lg:col-span-7 h-[850px] relative mt-10 lg:mt-0">
            {/* Luminous Glow Background */}
            <div 
              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[110%] h-[80%] rounded-full blur-[100px] rotate-[-20deg] transition-all duration-1000" 
              style={{ background: `radial-gradient(circle, ${theme.primary}15 0%, transparent 70%)` }}
            />
            
            <div className="relative h-full w-full flex flex-col-reverse items-center justify-between py-10 perspective-[1200px]">
              
              {/* CONNECTING LINE */}
              <svg className="absolute inset-0 w-full h-full pointer-events-none overflow-visible">
                <motion.path
                  id="evolution-path"
                  d="M 300 750 L 250 620 L 320 500 L 280 380 L 350 260 L 310 140"
                  fill="none"
                  stroke="url(#gradient-line)"
                  strokeWidth="2.5"
                  strokeDasharray="8 8"
                  initial={{ pathLength: 0 }}
                  animate={{ 
                    pathLength: 1,
                    strokeDashoffset: [-16, 0]
                  }}
                  transition={{ 
                    pathLength: { duration: 3, ease: "easeInOut" },
                    strokeDashoffset: { duration: 1.2, repeat: Infinity, ease: "linear" }
                  }}
                />
                <defs>
                  <linearGradient id="gradient-line" x1="0" y1="1" x2="0" y2="0">
                    <stop offset="0%" stopColor={theme.primary} />
                    <stop offset="100%" stopColor={theme.secondary} />
                  </linearGradient>
                </defs>
              </svg>

              {degraus.map((degrau, index) => {
                const ativo = index <= nivel;
                const atual = index === nivel;
                const xOffset = index % 2 === 0 ? -45 : 45;
                
                return (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -50, rotateX: 45, y: 0 }}
                    whileInView={{ 
                      opacity: 1, 
                      x: xOffset, 
                      rotateX: [35, 37, 35], 
                      z: index * 10,
                      y: [0, -6, 0]
                    }}
                    viewport={{ once: true }}
                    transition={{
                      opacity: { duration: 0.8, delay: index * 0.1 },
                      x: { duration: 0.8, delay: index * 0.1, type: "spring", stiffness: 80 },
                      z: { duration: 0.8, delay: index * 0.1 },
                      y: {
                        duration: 3 + index * 0.5,
                        repeat: Infinity,
                        ease: "easeInOut"
                      },
                      rotateX: {
                        duration: 4 + index * 0.6,
                        repeat: Infinity,
                        ease: "easeInOut"
                      }
                    }}
                    className={`
                      group relative
                      w-[280px] md:w-[380px]
                      h-24
                      flex items-center justify-between
                      px-10
                      rounded-[30px]
                      transition-all duration-700
                      ${ativo 
                        ? "bg-white border-b-8 shadow-xl" 
                        : "bg-white/40 backdrop-blur-md opacity-35 border-b-2 border-white/20"
                      }
                      before:absolute before:inset-0 before:rounded-[30px] before:bg-gradient-to-tr before:from-white/0 before:to-white/30
                    `}
                    style={ativo ? {
                      borderBottomColor: theme.secondary + '15',
                      boxShadow: `0 20px 45px ${theme.glow}`
                    } : {}}
                  >
                    {/* Glow effect for completed steps */}
                    {ativo && (
                      <div 
                        className="absolute inset-[--glow-offset] rounded-[36px] blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-700" 
                        style={{ 
                          "--glow-offset": "-6px" as any,
                          background: `gradient(linear, left top, right top, from(${theme.primary}30), to(${theme.secondary}15))`
                        } as any}
                      />
                    )}

                    <div className="flex items-center gap-5 relative z-10">
                      <div 
                        className={`w-14 h-14 rounded-2xl flex items-center justify-center transition-all duration-700 group-hover:scale-110 ${ativo ? 'shadow-inner' : ''}`}
                        style={ativo ? {
                          backgroundColor: theme.bg,
                          color: theme.secondary
                        } : {
                          color: theme.text + '33'
                        }}
                      >
                        <degrau.icon size={28} />
                      </div>
                      <div>
                        <h3 
                          className="font-black text-2xl tracking-tighter transition-colors duration-1000"
                          style={{ color: ativo ? theme.text : `${theme.text}4d` }}
                        >
                          {degrau.name}
                        </h3>
                        {index === 0 && (
                          <span className="text-[9px] uppercase font-black tracking-[0.2em]" style={{ color: theme.primary }}>
                            Raiz
                          </span>
                        )}
                        {index === degraus.length - 1 && (
                          <span className="text-[9px] uppercase font-black tracking-[0.2em]" style={{ color: theme.secondary }}>
                            Plenitude
                          </span>
                        )}
                      </div>
                    </div>

                    {ativo ? (
                      <div 
                        className="w-10 h-10 rounded-full flex items-center justify-center relative z-10 transition-all group-hover:scale-110 shadow-sm"
                        style={{ backgroundColor: theme.bg }}
                      >
                        <ChevronRight className="w-5 h-5 transition-colors" style={{ color: theme.secondary }} />
                      </div>
                    ) : (
                      <div className="w-10 h-10 rounded-full bg-transparent flex items-center justify-center relative z-10 opacity-20">
                        <Lock size={18} style={{ color: theme.text }} />
                      </div>
                    )}

                    {/* CURRENT CHARACTER */}
                    {atual && (
                      <motion.div
                        layoutId="active-character"
                        initial={{ y: 20, opacity: 0 }}
                        animate={{ 
                          y: [-110, -125, -110],
                          opacity: 1,
                          scale: [1, 1.05, 1]
                        }}
                        transition={{ 
                          y: { duration: 2.5, repeat: Infinity, ease: "easeInOut" },
                          scale: { duration: 4, repeat: Infinity, ease: "easeInOut" }
                        }}
                        className="absolute left-1/2 -translate-x-1/2 z-50 pointer-events-none"
                      >
                        <div className="relative group/character">
                           <div 
                             className="absolute inset-0 rounded-full blur-3xl animate-pulse" 
                             style={{ backgroundColor: theme.primary, opacity: 0.4 }}
                           />
                           <div 
                             className="w-16 h-16 bg-white rounded-3xl shadow-2xl border flex items-center justify-center transition-colors duration-1000"
                             style={{ borderColor: theme.primaryAlpha30, color: theme.secondary }}
                           >
                             <Activity size={32} />
                           </div>
                           <motion.div
                             animate={{ scale: [1, 1.3, 1], opacity: [0, 1, 0] }}
                             transition={{ duration: 2, repeat: Infinity }}
                             className="absolute -top-4 -right-4 text-xs"
                             style={{ color: theme.primary }}
                           >
                              <Sparkles size={20} />
                           </motion.div>
                        </div>
                      </motion.div>
                    )}
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>

        {/* RESULTS SECTION */}
        <motion.section
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-24 bg-white/80 backdrop-blur-2xl rounded-[60px] shadow-2xl p-12 lg:p-16 border relative overflow-hidden"
          style={{ borderColor: theme.primaryAlpha20 }}
        >
          <div 
            className="absolute top-0 right-0 w-80 h-80 rounded-full -translate-y-1/2 translate-x-1/2 pointer-events-none transition-colors duration-1000" 
            style={{ backgroundColor: theme.primary + '0a' }}
          />
          
          <div className="relative z-10">
            <div className="grid md:grid-cols-2 gap-8 text-lg" style={{ color: theme.text + 'cc' }}>
              <div className="flex gap-4">
                <div className="mt-1" style={{ color: theme.primary }}><Target size={24} /></div>
                <p className="font-medium leading-relaxed">
                  Vivenciando o estágio de <strong className="font-black" style={{ color: theme.secondary }}>{degraus[nivel].name}</strong>. Sua jornada transmutou considerável parte das dores em sabedoria.
                </p>
              </div>
              <div className="flex gap-4">
                <div className="mt-1" style={{ color: theme.primary }}><Heart size={24} /></div>
                <p className="font-medium leading-relaxed">
                  O autoperdão e o acolhimento das feridas são seus maiores aliados agora. Continue cultivando sua paz.
                </p>
              </div>
            </div>

            {/* Divider */}
            <div className="h-[1px] my-8" style={{ backgroundColor: theme.secondary + '24' }} />

            {/* MESSAGE TO CONTINUE THERAPIES */}
            <div 
              className="flex flex-col sm:flex-row items-center gap-6 p-6 rounded-[32px] border transition-all duration-1000"
              style={{ 
                background: `linear-gradient(to right, ${theme.primary}12, ${theme.secondary}0d)`,
                borderColor: theme.primaryAlpha20
              }}
            >
              <div 
                className="w-14 h-14 rounded-2xl flex items-center justify-center shrink-0 shadow-sm transition-colors duration-1000"
                style={{ backgroundColor: theme.secondary + '22', color: theme.secondary }}
              >
                <Sparkles size={28} className="animate-pulse" style={{ color: theme.highlight }} />
              </div>
              <div className="flex-1 text-center sm:text-left space-y-1">
                <h4 className="font-bold text-lg" style={{ color: theme.text }}>
                  O compromisso com o seu florescer
                </h4>
                <p className="text-base leading-relaxed font-medium opacity-80" style={{ color: theme.text }}>
                  A jornada do autoconhecimento e da cura é um caminhar contínuo. Continuar com o acompanhamento terapêutico é honrar o seu processo, oferecendo um espaço seguro para que cada descoberta se transforme em força e paz interior.
                </p>
              </div>
            </div>

            {/* WhatsApp CTA Action Button */}
            <div className="mt-10 flex flex-col items-center justify-center gap-4">
              <motion.a
                id="whatsapp-button"
                whileHover={{ scale: 1.03, y: -2 }}
                whileTap={{ scale: 0.98 }}
                href={`https://wa.me/556492099436?text=${encodeURIComponent(whatsappMessage)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto px-10 py-5 rounded-full text-white font-black text-sm uppercase tracking-[0.2em] shadow-xl flex items-center justify-center gap-3 transition-all cursor-pointer relative overflow-hidden group"
                style={{ 
                  backgroundColor: theme.secondary,
                  boxShadow: `0 15px 35px ${theme.secondary}40`
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.backgroundColor = theme.secondary + 'dd';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.backgroundColor = theme.secondary;
                }}
              >
                <MessageCircle size={20} className="text-white relative z-10 animate-bounce" />
                <span className="relative z-10 text-white">Enviar Resultados no WhatsApp</span>
              </motion.a>
            </div>
          </div>
        </motion.section>

        <div className="h-10" />
      </div>
    </div>
  );
}
