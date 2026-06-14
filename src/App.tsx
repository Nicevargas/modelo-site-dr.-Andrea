import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Shield, 
  Target, 
  Menu, 
  X, 
  TrendingUp, 
  Clock, 
  Lock, 
  CheckCircle,
  Gem,
  Award,
  ArrowRight,
  Activity,
  DollarSign,
  ChevronRight,
  Sparkles,
  BookmarkCheck
} from 'lucide-react';

// Custom subcomponents
import SimuladorPatrimonial from './components/SimuladorPatrimonial';
import Testimonials from './components/Testimonials';
import FaqAccordion from './components/FaqAccordion';
import ContactForm from './components/ContactForm';
import BlogSection from './components/BlogSection';

export default function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Scroll detection for glassy navbar transition
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 40) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    setMobileMenuOpen(false);
    let targetId = id;
    if (id === 'simulador') targetId = 'simulador-patrimonial';
    else if (id === 'contato') targetId = 'agendar-consultoria';
    else if (id === 'blog') targetId = 'blog-section';

    const element = document.getElementById(targetId);
    if (element) {
      const headerOffset = 100;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <div className="font-sans min-h-screen bg-[#0f0f0f] text-[#e5e2e1] overflow-x-hidden selection:bg-primary selection:text-on-primary">
      
      {/* Floating Transparent/Glass Header */}
      <header 
        className={`fixed top-0 w-full z-40 transition-all duration-300 ${
          scrolled 
            ? 'bg-[#131313]/90 backdrop-blur-xl border-b border-white/5 shadow-2xl py-4' 
            : 'bg-transparent py-6'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 md:px-12 flex justify-between items-center">
          <div className="flex items-center gap-3">
            <span 
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} 
              className="font-display text-lg md:text-2xl font-semibold tracking-tighter text-white cursor-pointer hover:opacity-80 transition-opacity"
            >
              Dra. Andrea Daux
            </span>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            {(['servicos', 'sobre', 'simulador', 'blog', 'contato'] as const).map((item) => (
              <button
                key={item}
                onClick={() => scrollToSection(item)}
                className="font-display text-xs tracking-widest uppercase text-[#ccc3d3] hover:text-primary transition-colors cursor-pointer text-left focus:outline-none"
              >
                {item === 'servicos' ? 'Serviços' : 
                 item === 'sobre' ? 'Sobre' : 
                 item === 'simulador' ? 'Simulador' : 
                 item === 'blog' ? 'Artigos & Novidades' : 'Contato'}
              </button>
            ))}
          </nav>

          {/* Call to Action Trigger */}
          <div className="hidden md:flex items-center gap-4">
            <button 
              onClick={() => scrollToSection('agendar-consultoria')}
              className="bg-primary text-on-primary px-6 py-2.5 rounded-full font-display text-xs font-bold uppercase tracking-widest hover:scale-105 active:scale-95 transition-all cursor-pointer shadow-lg shadow-primary/10"
            >
              Agendar Consultoria
            </button>
          </div>

          {/* Mobile Menu Toggle Button */}
          <button 
            onClick={() => setMobileMenuOpen(true)}
            className="md:hidden text-white hover:text-primary p-2 focus:outline-none cursor-pointer"
          >
            <Menu className="w-6 h-6" />
          </button>
        </div>
      </header>

      {/* Mobile Menu Slider Frame */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/95 z-50 flex flex-col justify-center items-center gap-8"
          >
            <button 
              onClick={() => setMobileMenuOpen(false)}
              className="absolute top-6 right-6 text-white hover:text-primary p-2 focus:outline-none cursor-pointer"
            >
              <X className="w-8 h-8" />
            </button>
            
            <span className="text-xs uppercase tracking-widest text-[#d7baff] font-mono mb-4">Acesso Exclusivo</span>
            
            {(['servicos', 'sobre', 'simulador', 'blog', 'contato'] as const).map((item) => (
              <button
                key={item}
                onClick={() => scrollToSection(item)}
                className="text-2xl font-display font-medium tracking-widest uppercase text-white hover:text-primary transition-colors cursor-pointer focus:outline-none"
              >
                {item === 'servicos' ? 'Serviços' : 
                 item === 'sobre' ? 'Sobre' : 
                 item === 'simulador' ? 'Simulador' : 
                 item === 'blog' ? 'Artigos' : 'Contato'}
              </button>
            ))}

            <button 
              onClick={() => scrollToSection('agendar-consultoria')}
              className="bg-primary text-on-primary px-8 py-3 rounded-full font-display text-xs font-bold uppercase tracking-widest shadow-lg mt-4 cursor-pointer"
            >
              Solicitar Onboarding
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      <main className="pt-24 md:pt-32">
        
        {/* Hero Section */}
        <section className="relative min-h-[85vh] flex items-center px-6 md:px-12 max-w-7xl mx-auto py-12">
          {/* Subtle cosmic aura background */}
          <div className="absolute top-1/4 -left-20 w-80 h-80 bg-primary/10 blur-[120px] rounded-full pointer-events-none"></div>
          <div className="absolute bottom-12 -right-20 w-96 h-96 bg-tertiary/10 blur-[130px] rounded-full pointer-events-none"></div>

          <div className="grid md:grid-cols-12 gap-12 items-center w-full relative z-10">
            <div className="md:col-span-7 space-y-6">

              
              <h1 className="font-display text-4xl md:text-6xl font-semibold tracking-tight leading-[1.1] text-white">
                Gestão Estratégica para o seu Patrimônio com a <span className="text-gradient font-display font-bold">Máxima Discrição</span>
              </h1>
              
              <p className="text-sm md:text-lg text-on-surface-variant max-w-xl leading-relaxed">
                Arquitetura de soluções personalizada para quem exige governança rigorosa, isenção técnica e crescimento estável de capital em moedas fortes.
              </p>

              <div className="pt-4 flex flex-col sm:flex-row gap-4">
                <button 
                  onClick={() => scrollToSection('simulador-patrimonial')}
                  className="bg-primary text-on-primary h-14 px-8 rounded-xl font-semibold tracking-wider uppercase text-xs hover:brightness-110 active:scale-95 transition-all flex items-center justify-center gap-2 cursor-pointer shadow-lg shadow-primary/25"
                >
                  Simular Alocações
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button 
                  onClick={() => scrollToSection('agendar-consultoria')}
                  className="bg-white/5 hover:bg-white/10 text-white border border-white/10 h-14 px-8 rounded-xl font-semibold tracking-wider uppercase text-xs transition-all flex items-center justify-center gap-2 cursor-pointer"
                >
                  Consultar Agendamento
                </button>
              </div>
            </div>

            {/* Direct Image - Hero Portrait */}
            <div className="md:col-span-5 relative">
              <div className="aspect-[4/5] rounded-3xl overflow-hidden shadow-2xl relative group border border-white/10 p-1.5 bg-zinc-900/60">
                <img 
                  alt="Dra. Andrea Daux em traje profissional elegante" 
                  className="w-full h-full object-cover object-top rounded-2xl grayscale-[0.25] group-hover:scale-[1.03] transition-transform duration-700" 
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuCcLz_MSVCnuDZmmPr6YegczzHBc5IV61vWSXGPEfJel_45biizvNDOlNaUODUTj9qKNZwYij54uV4JqGrQbIUIWbyjPdUBi6apzbexMey_mo96OS4AKGBKmfw6kPeks_uff75YdB0mwmVKI5yswjpq9a_dXc13oCpy-ECwMVvQWuR86u-iAzVUZSGjGi-ojUtfsKaZ5xauYdyfJxcfACVU7OnHmdCB9fhdHRTu0sbMkme-IxqtkLpnX1n0IIFAu13A00dVhfN3pNo"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/10 to-transparent p-6 flex flex-col justify-end">
                  <span className="text-[10px] text-primary font-mono uppercase tracking-widest mb-1">
                    Assessora Estratégica
                  </span>
                  <span className="text-white font-semibold font-display text-lg">
                    Dra. Andrea Daux
                  </span>
                </div>
              </div>
              
              {/* Floating micro metrics */}
              <div className="absolute -bottom-4 -left-4 bg-zinc-900/90 border border-white/10 p-4 rounded-2xl shadow-2xl flex items-center gap-3 backdrop-blur-md">
                <div className="w-8 h-8 rounded-full bg-emerald-500/10 flex items-center justify-center">
                  <BookmarkCheck className="w-4 h-4 text-emerald-400" />
                </div>
                <div>
                  <span className="text-[9px] uppercase tracking-wider text-on-surface-variant/60 block font-mono">Status da Assessoria</span>
                  <span className="text-xs font-bold text-white">Disponibilidade Ativa</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Confidence Trust Indicator Bar */}
        <section className="py-12 bg-surface-container-lowest/50 border-y border-white/5 px-6 md:px-12">
          <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12 text-center">
            <div className="flex flex-col items-center gap-2">
              <div className="w-12 h-12 bg-primary/5 rounded-full flex items-center justify-center border border-primary/20 mb-2">
                <Lock className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-white">Discrição Absoluta</h3>
              <p className="text-xs text-on-surface-variant/70 max-w-xs">Acordos rígidos com criptografia integrada para segurança civil e fiscal.</p>
            </div>
            <div className="flex flex-col items-center gap-2">
              <div className="w-12 h-12 bg-tertiary/5 rounded-full flex items-center justify-center border border-tertiary/20 mb-2">
                <Target className="w-6 h-6 text-tertiary" />
              </div>
              <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-white">Estratégia Sob Medida</h3>
              <p className="text-xs text-on-surface-variant/70 max-w-xs">Sem pacotes massificados; alocações desenhadas sob as metas de cada família herdeira.</p>
            </div>
            <div className="flex flex-col items-center gap-2">
              <div className="w-12 h-12 bg-primary/5 rounded-full flex items-center justify-center border border-primary/20 mb-2">
                <Activity className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-white">Clareza Decisória</h3>
              <p className="text-xs text-on-surface-variant/70 max-w-xs">Informações consolidadas sem burocracias ou jargões comerciais bancários.</p>
            </div>
          </div>
        </section>

        {/* Authority & Profile Story */}
        <section id="sobre" className="py-24 px-6 md:px-12 max-w-7xl mx-auto">
          <div className="grid md:grid-cols-12 gap-16 items-center">
            {/* Direct Portrait Image */}
            <div className="md:col-span-5 relative">
              <div className="aspect-[3/4] rounded-2xl overflow-hidden border border-white/5 p-1 px-1 bg-zinc-900/60 shadow-xl">
                <img 
                  alt="Retrato focado da Dra. Andrea Daux" 
                  className="w-full h-full object-cover object-top rounded-xl grayscale group-hover:grayscale-0 transition-all duration-500" 
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuDdbE2zHQnct1Ad8-t4omo2q3Pal1qqT7CKdsj6HtTjJ5VLR06VQC5Epyo04MHHdDh1w9m9I1du2KnMKSPY0j-NYzgANYCwJ5ZtD83wHo26HVjZrQy_a6zrRGZZcSitkGV4MGNRm2vWpMtFxAyvvCJWQf7aU5ecB4yXvLrW6sCDHAMvypQlbGT3ji8epjawInOC89wIRerehQGv0iSwsrqsP6RlxmSOtZSkl2lktfnKRyiwPAV47RUysDxrHLNQP_z98pCoyMZ-0vY"
                  referrerPolicy="no-referrer"
                />
              </div>
              {/* Subtle credential glow badge */}
              <div className="absolute top-4 right-4 bg-tertiary/10 border border-tertiary/30 px-3.5 py-1 rounded-full text-[10px] font-semibold text-tertiary uppercase tracking-widest backdrop-blur-md">
                Certificada CVM
              </div>
            </div>

            <div className="md:col-span-7 space-y-6">
              <span className="text-xs uppercase tracking-widest text-[#d7baff] font-bold font-mono">
                ARQUITETA FINANCEIRA &amp; ADVISOR
              </span>
              <h2 className="text-3xl md:text-5xl font-display font-semibold text-white tracking-tight leading-tight">
                Sua aliada na preservação e no crescimento do seu <span className="text-gradient font-display font-medium">legado familiar</span>
              </h2>
              <p className="text-sm md:text-base text-on-surface-variant leading-relaxed">
                Com mais de vinte anos de atuação tática no mercado financeiro corporativo e internacional, a Dra. Andrea Daux estruturou as finanças de dezenas de herdeiros, fundadores de marcas e executivos C-level que exigem sofisticação absoluta.
              </p>
              <p className="text-sm text-on-surface-variant/80">
                Nosso propósito é desatar gargalos tributários severos no Brasil e estruturar fundos fechados eficientes, garantindo que o patrimônio seja transmitido à próxima geração de forma transparente e livre de disputas demoradas.
              </p>

              <div className="grid grid-cols-2 gap-8 pt-4 border-t border-white/5">
                <div>
                  <div className="text-3xl font-bold text-primary font-mono">R$ 500M+</div>
                  <div className="text-xs uppercase tracking-wider text-on-surface-variant/60 font-medium mt-1">Patrimônio sob análise</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-tertiary font-mono">20+ Anos</div>
                  <div className="text-xs uppercase tracking-wider text-on-surface-variant/60 font-medium mt-1">De expertise técnica</div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Dynamic Interactive Simulator Section */}
        <section className="py-16 px-6 md:px-12 max-w-7xl mx-auto">
          <SimuladorPatrimonial />
        </section>

        {/* Real Pain-Points Section "O Custo do Silêncio" */}
        <section className="py-24 bg-surface-container-lowest/40 border-y border-white/5 px-6 md:px-12">
          <div className="max-w-4xl mx-auto text-center space-y-6">
            <span className="text-xs uppercase tracking-widest text-primary font-bold">Diagnóstico Preventivo</span>
            <h2 className="text-3xl md:text-4xl font-display font-medium text-white leading-tight">
              O Custo do Silêncio Financeiro
            </h2>
            <p className="text-sm md:text-base text-on-surface-variant max-w-2xl mx-auto">
              O capital parado ou exposto inadequadamente é um risco invisível que deteriora patrimônios silenciosamente. Em tempos voláteis, a negligência em holdings familiares gera perdas irreparáveis.
            </p>

            <div className="grid md:grid-cols-3 gap-6 pt-8 text-left">
              <div className="glass-card p-6 rounded-2xl border-l-2 border-l-red-400">
                <span className="text-xs font-bold text-red-300 font-mono tracking-widest block uppercase mb-2">01. Erosão Crônica</span>
                <h4 className="font-semibold text-white text-sm mb-1.5">Falta de Hedge Internacional</h4>
                <p className="text-xs text-on-surface-variant">Deixar todo o capital no Brasil expõe suas próximas gerações à oscilação macroeconômica e desvalorização cambial cambial passiva.</p>
              </div>

              <div className="glass-card p-6 rounded-2xl border-l-2 border-l-primary/60">
                <span className="text-xs font-bold text-primary-container font-mono tracking-widest block uppercase mb-2">02. Sobrecarga Fiscal</span>
                <h4 className="font-semibold text-white text-sm mb-1.5">Ineficiência CPF</h4>
                <p className="text-xs text-on-surface-variant">Ganhos tributados sob a alíquota máxima de pessoa física de forma recorrente sem diferimento estratégico adequado.</p>
              </div>

              <div className="glass-card p-6 rounded-2xl border-l-2 border-l-tertiary/60">
                <span className="text-xs font-bold text-tertiary font-mono tracking-widest block uppercase mb-2">03. Atrito Sucessório</span>
                <h4 className="font-semibold text-white text-sm mb-1.5">Vácuo Geral de Holding</h4>
                <p className="text-xs text-on-surface-variant">Inventários burocráticos e demorados que paralisam empresas familiares e reduzem a liquidez de herdeiras de imediato.</p>
              </div>
            </div>
          </div>
        </section>

        {/* Solutions & Custom Services layout */}
        <section id="servicos" className="py-24 px-6 md:px-12 max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 mb-16">
            <div className="max-w-2xl">
              <span className="text-xs font-bold uppercase tracking-widest text-[#d7baff] font-mono block mb-2">
                RELAÇÃO DE SOLUÇÕES DISPONÍVEIS
              </span>
              <h2 className="text-3xl md:text-5xl font-display font-medium text-white tracking-tight">
                Arquitetura de Ativos <span className="text-gradient italic font-light font-display">Customizados</span>
              </h2>
            </div>
            <p className="text-xs text-on-surface-variant max-w-xs">
              Modelagem refinada de estratégias para garantir proteção civil e eficiência sucessória de herdeiros em múltiplos territórios.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {/* Card 1 */}
            <div className="group bg-surface-container/40 border border-white/5 rounded-3xl p-8 hover:-translate-y-1.5 transition-all duration-300 flex flex-col justify-between">
              <div className="space-y-4">
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center border border-primary/20">
                  <BookmarkCheck className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-xl font-semibold text-white">Diagnóstico Patrimonial 360º</h3>
                <p className="text-xs text-on-surface-variant leading-relaxed">
                  Estudo completo das holdings imobiliárias, investimentos locais e passivos para mapear as maiores ineficiências de holding CPF existentes de imediato.
                </p>
              </div>
              <div className="pt-6 mt-6 border-t border-white/5 flex items-center justify-between">
                <span className="text-[10px] font-bold text-white tracking-widest uppercase">Raio-X de Ativos</span>
                <ChevronRight className="w-4 h-4 text-primary group-hover:translate-x-1 transition-transform" />
              </div>
            </div>

            {/* Card 2 */}
            <div className="group bg-surface-container-high/60 border border-primary/20 rounded-3xl p-8 hover:-translate-y-1.5 transition-all duration-300 flex flex-col justify-between relative shadow-xl">
              <div className="absolute top-4 right-4 bg-primary/10 border border-primary/30 px-2 py-0.5 rounded text-[9px] text-primary uppercase font-bold tracking-widest">
                Recomendado
              </div>
              <div className="space-y-4 font-display">
                <div className="w-12 h-12 rounded-xl bg-tertiary/10 flex items-center justify-center border border-tertiary/20">
                  <Gem className="w-6 h-6 text-tertiary" />
                </div>
                <h3 className="text-xl font-semibold text-white">Investimentos de Alto Padrão</h3>
                <p className="text-xs text-on-surface-variant leading-relaxed">
                  Calibração global estratégica focado em Private Equity, Real Estate premium e estruturação de carteiras líquidas em moedas fortes sob tutela independente.
                </p>
              </div>
              <div className="pt-6 mt-6 border-t border-white/5 flex items-center justify-between">
                <span className="text-[10px] font-bold text-white tracking-widest uppercase">Alocação Internacional</span>
                <ChevronRight className="w-4 h-4 text-tertiary group-hover:translate-x-1 transition-transform" />
              </div>
            </div>

            {/* Card 3 */}
            <div className="group bg-surface-container/40 border border-white/5 rounded-3xl p-8 hover:-translate-y-1.5 transition-all duration-300 flex flex-col justify-between">
              <div className="space-y-4">
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center border border-primary/20">
                  <Award className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-xl font-semibold text-white">Sucessão e Blindagem Familiar</h3>
                <p className="text-xs text-on-surface-variant leading-relaxed">
                  Redução drástica do atrito de herdeiras e tributação de inventário. Constituição rápida de trusts qualificados, doações em vida com usufrutos.
                </p>
              </div>
              <div className="pt-6 mt-6 border-t border-white/5 flex items-center justify-between">
                <span className="text-[10px] font-bold text-white tracking-widest uppercase">Proteção Familiar</span>
                <ChevronRight className="w-4 h-4 text-primary group-hover:translate-x-1 transition-transform" />
              </div>
            </div>
          </div>
        </section>

        {/* Road map Path "O Caminho para a Excelência" */}
        <section className="py-24 bg-surface-dim px-6 md:px-12 border-y border-white/5">
          <div className="max-w-7xl mx-auto space-y-12">
            <div className="text-center">
              <span className="text-xs font-bold uppercase text-tertiary tracking-widest font-mono">CRONOGRAMA ADMITIDO</span>
              <h2 className="text-3xl font-display font-semibold text-white mt-1">O Caminho para a Excelência</h2>
            </div>

            <div className="grid md:grid-cols-3 gap-8 relative">
              {/* Connecting line */}
              <div className="hidden md:block absolute top-[44px] left-[15%] right-[15%] h-[1px] bg-white/10 z-0" />

              <div className="flex flex-col items-center text-center space-y-4 relative z-10">
                <div className="w-16 h-16 rounded-full bg-surface-container border border-primary/30 flex items-center justify-center text-primary font-bold text-lg shadow-[0_0_20px_rgba(215,186,255,0.1)]">
                  01
                </div>
                <h4 className="text-lg font-semibold text-white font-display">Diagnóstico Inicial</h4>
                <p className="text-xs text-on-surface-variant max-w-xs">
                  Entendimento minucioso das propriedades, holdings de herança e do perfil civil sob regime de confidencialidade (NDA).
                </p>
              </div>

              <div className="flex flex-col items-center text-center space-y-4 relative z-10">
                <div className="w-16 h-16 rounded-full bg-surface-container border border-tertiary/30 flex items-center justify-center text-tertiary font-bold text-lg shadow-[0_0_20px_rgba(117,212,232,0.1)]">
                  02
                </div>
                <h4 className="text-lg font-semibold text-white font-display">Desenho de Arquitetura</h4>
                <p className="text-xs text-on-surface-variant max-w-xs">
                  Apresentação detalhada da otimização de holdings com cálculos de tributos de inventário para aprovação familiar prévia.
                </p>
              </div>

              <div className="flex flex-col items-center text-center space-y-4 relative z-10">
                <div className="w-16 h-16 rounded-full bg-surface-container border border-primary/30 flex items-center justify-center text-primary font-bold text-lg shadow-[0_0_20px_rgba(215,186,255,0.1)]">
                  03
                </div>
                <h4 className="text-lg font-semibold text-white font-display">Gestão &amp; Monitoramento</h4>
                <p className="text-xs text-on-surface-variant max-w-xs">
                  Onboarding operacional de fundos exclusivos tributários e acompanhamento anual conforme o ritmo regulatório nacional.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Interactive Client Testimonials Segments */}
        <section className="py-24 px-6 md:px-12 max-w-7xl mx-auto">
          <Testimonials />
        </section>

        {/* Intelligence, Articles and Trends blog section */}
        <section className="py-12 px-6 md:px-12 max-w-7xl mx-auto border-t border-white/5">
          <BlogSection />
        </section>

        {/* Interactive FAQ component block */}
        <section className="py-24 bg-surface-container-lowest/20 border-t border-white/5 px-6 md:px-12">
          <FaqAccordion />
        </section>

        {/* Interactive Contact & Secure Booking docket section */}
        <section className="py-24 px-6 md:px-12 max-w-7xl mx-auto border-t border-white/5">
          <ContactForm />
        </section>

      </main>

      {/* Luxury certified footer */}
      <footer className="bg-surface-container-lowest pt-16 pb-12 border-t border-white/5 px-6 md:px-12 text-xs text-on-surface-variant/70">
        <div className="max-w-7xl mx-auto grid md:grid-cols-4 gap-8 mb-12">
          <div className="space-y-4 md:col-span-2">
            <span className="font-display text-lg font-bold text-white block">Dra. Andrea Daux</span>
            <p className="max-w-xs leading-relaxed text-xs">
              Consultoria independente e planejamento herdeiro de alto padrão. Estruturação sob regime de absoluto sigilo e governança sênior.
            </p>
            <div className="flex items-center gap-2 text-[10px] text-tertiary">
              <Shield className="w-3.5 h-3.5" />
              <span>Autorização e Credencial de Investimentos Ativos CVM</span>
            </div>
          </div>
          
          <div className="space-y-3">
            <span className="font-semibold text-white font-mono block uppercase tracking-wider">Políticas e Compliance</span>
            <ul className="space-y-1.5">
              <li><a href="#sobre" className="hover:text-primary transition-colors">Termos de Sigilo Geral (NDA)</a></li>
              <li><a href="#servicos" className="hover:text-primary transition-colors font-mono">Canal de Ouvidoria Anonimizado</a></li>
              <li><span className="opacity-60 cursor-not-allowed">Proteção de Dados (LGPD)</span></li>
            </ul>
          </div>

          <div className="space-y-3">
            <span className="font-semibold text-white font-mono block uppercase tracking-wider font-display">Endereço Executivo</span>
            <p className="leading-relaxed">
              Edifício Corporativo High-Standard Office <br />
              Copacabana &amp; Jurerê Internacional, Brasil <br />
              Acesso exclusivo sob agendamento com token ativo.
            </p>
          </div>
        </div>

        <div className="max-w-7xl mx-auto pt-8 border-t border-white/5 flex flex-col sm:flex-row justify-between items-center gap-4 text-center">
          <p>© 2026 Dra. Andrea Daux. Todos os direitos reservados. Gestão de Patrimônio e Reestruturação de Alta Renda.</p>
          <div className="flex items-center gap-2 text-[11px] font-mono text-on-surface-variant/40">
            <span>Servidor Criptografado</span>
            <span className="inline-block w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
          </div>
        </div>
      </footer>
    </div>
  );
}
