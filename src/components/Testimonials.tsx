import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ClientProfile } from '../types';
import { Quote, Landmark, Sparkles, KeySquare } from 'lucide-react';

const PROFILES: ClientProfile[] = [
  {
    id: '1',
    category: 'Família',
    title: 'Sucessão Organizada Família Albuquerque',
    text: 'A Andrea trouxe uma clareza que eu não encontrava nos grandes bancos. Sua abordagem técnica aliada à discrição absoluta me permitiu finalmente organizar a sucessão familiar com tranquilidade e eficiência.',
    quoteBy: 'J. F. Albuquerque',
    quoteRole: 'CEO & Fundador, Grupo Holding',
    patrimonyRange: 'R$ 50M - R$ 100M'
  },
  {
    id: '2',
    category: 'Empresário',
    title: 'Blindagem Tributária e Eficiência Societária',
    text: 'A reestruturação societária proposta pela Andrea reduziu nossa alíquota média de impostos em mais de 40%, permitindo reinjetar capital no nosso core business familiar com o máximo de sigilo jurídico.',
    quoteBy: 'Ricardo Brandão',
    quoteRole: 'Exportadora Brandão S/A',
    patrimonyRange: 'R$ 20M - R$ 50M'
  },
  {
    id: '3',
    category: 'C-Level',
    title: 'Planejamento de Liquidez e Diversificação Global',
    text: 'Com a assessoria internacional em trusts da Dra. Andrea, consegui blindar e rentabilizar meus ganhos em moedas fortes e ativos imobiliários em Miami, fugindo da instabilidade de mercados emergentes.',
    quoteBy: 'Stella Dornelles',
    quoteRole: 'VP de Inovação e Tecnologia',
    patrimonyRange: 'R$ 10M - R$ 25M'
  }
];

export default function Testimonials() {
  const [activeTab, setActiveTab] = useState<'Família' | 'Empresário' | 'C-Level'>('Família');
  const activeProfile = PROFILES.find(p => p.category === activeTab) || PROFILES[0];

  return (
    <div className="flex flex-col md:flex-row items-center gap-12">
      {/* Testimonials block */}
      <div className="w-full md:w-1/2 flex flex-col justify-between">
        <div className="mb-6">
          <span className="text-xs font-bold uppercase tracking-widest text-primary flex items-center gap-2 mb-3">
            <Sparkles className="w-4 h-4 text-primary" /> Relatos de Legados Protegidos
          </span>
          <h3 className="text-3xl font-display font-medium text-white mb-2 leading-tight">
            Casos de Sucesso em <span className="text-gradient">Alta Gestão</span>
          </h3>
          <p className="text-sm text-on-surface-variant max-w-md">
            Selecione o perfil que melhor se assemelha aos seus desafios atuais e visualize o impacto real da nossa consultoria especializada.
          </p>
        </div>

        {/* Tab Selection */}
        <div className="flex bg-surface-container-low p-1 rounded-xl gap-1 mb-8 max-w-md border border-white/5">
          {(['Família', 'Empresário', 'C-Level'] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`flex-1 text-center py-2.5 rounded-lg text-xs font-semibold tracking-wider uppercase transition-all duration-300 ${
                activeTab === tab
                  ? 'bg-primary text-on-primary font-bold shadow-md shadow-primary/10'
                  : 'text-on-surface-variant hover:text-white hover:bg-white/5'
              }`}
            >
              {tab === 'Família' ? 'Famílias' : tab === 'Empresário' ? 'Empresários' : 'C-Level'}
            </button>
          ))}
        </div>

        {/* Active testimonial Content */}
        <div className="relative min-h-[220px]">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3 }}
              className="relative"
            >
              <Quote className="text-primary/15 w-24 h-24 absolute -top-10 -left-6 z-0" />
              <div className="relative z-10 pl-4">
                <h4 className="text-lg font-display font-semibold text-primary mb-2">
                  {activeProfile.title}
                </h4>
                <blockquote className="text-lg font-light italic text-on-surface leading-normal mb-6">
                  "{activeProfile.text}"
                </blockquote>
                <div className="flex items-center gap-3">
                  <div className="h-10 w-10 rounded-full bg-gradient-to-br from-primary to-tertiary flex items-center justify-center text-on-primary font-bold text-xs uppercase">
                    {activeProfile.quoteBy.split(' ').map(n => n[0]).join('')}
                  </div>
                  <div>
                    <p className="font-semibold text-sm text-white">{activeProfile.quoteBy}</p>
                    <p className="text-xs text-on-surface-variant uppercase tracking-widest flex items-center gap-2">
                      {activeProfile.quoteRole} <span className="text-white/20">•</span> 
                      <span className="text-tertiary font-medium">{activeProfile.patrimonyRange}</span>
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* Portrait Grid & Media Content */}
      <div className="w-full md:w-1/2 grid grid-cols-2 gap-4">
        <div className="space-y-4 pt-12">
          <div className="relative rounded-2xl overflow-hidden group border border-white/5 shadow-2xl">
            <img
              alt="Escritório de alto padrão com design minimalista"
              className="rounded-2xl w-full aspect-square object-cover grayscale brightness-50 group-hover:scale-105 transition-transform duration-700"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuAGgyvtC7tecvxM6dlvp3ZI4Kbi9ijpSHsU96QmLuibLZw_dc5Tef0gjONk_I3N6TNCxPFCrMxJLRd1xHlX9YV2ai-EWwR4B4c9furlZwLvXkFZbFkWTBP9r1Dp8oObPcbQVWwmrB8oe0PPh_Qu8Q_J-J-EGAO-Ooadjn51kmKewWs_ZmSREzxiC3udBl0azNjYDp1ZfeEvCp268XTdIgsE0m4XQb7hocwbtO9NE2W2-KxzxKUzVbR0p4zwsB2MT71uvCZ724coIiw"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent p-4 flex items-end">
              <span className="text-xs uppercase tracking-widest text-white/50">Ambiente de Reuniões</span>
            </div>
          </div>
          <div className="relative rounded-2xl overflow-hidden group border border-white/5 shadow-2xl">
            <img
              alt="Detalhes de relógio de luxo e acessórios sofisticados"
              className="rounded-2xl w-full aspect-[4/5] object-cover group-hover:scale-105 transition-transform duration-700"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuBzEP97JHiU25BNWZL3nOy17gZ4hNbhIzTUVuJmZjYPAmhEmmTTig_DFzzxJYLmBo1PtnGknyfUzCi3gZAcGAY2RYsixAu3rnxbTlmMtrlmYSVVkuMWSktVKnZmxj7KXEq8jaSg_MwRH0CYWYWYSdIoVRYf6MhSnWA9b9xFZIf1pyF_dReG1QqnLImUHYm0aCVWnlLUw9FLkuDaiDpKm3G4rAxaVWspd8IjATU2lpXyNbG3Whbcsq3Qf8-U2haKuIbbr59Ax6Vvug8"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent p-4 flex items-end">
              <span className="text-xs uppercase tracking-widest text-white/50">Ativos Reais</span>
            </div>
          </div>
        </div>
        
        <div className="space-y-4">
          <div className="relative rounded-2xl overflow-hidden group border border-white/5 shadow-2xl">
            <img
              alt="Sala de reuniões exclusiva com vista para a cidade"
              className="rounded-2xl w-full aspect-[4/5] object-cover grayscale brightness-75 group-hover:scale-105 transition-transform duration-700"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuCkCtiwENZEUWlowHZlsLnvJYYmf2RuSZTbmPDEvgiNJ-gUtIBznyGl5DWnUkh9mrxpmEp06mZqzmzpSfedhXe3vyjdL5mMeY5FWGffMZp1VTRSZyIHfX0D6IQkfLGCuCUc1g_VSkjzdtAn6R-fvjsreeFyLt1yrQZA0zvrbL7AsDA-yiyi0ul3WK6PvRGS4GwFqYwGPNWT3QuiQ8Smq7ZfrjyAxFL_Q62TZpW5apwttnb0V8Hc02HDkkcuHQWTM1eE7qvNTcbkuaY"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent p-4 flex items-end">
              <span className="text-xs uppercase tracking-widest text-white/50">Privacidade Global</span>
            </div>
          </div>
          <div className="bg-primary/5 border border-primary/20 rounded-2xl p-6 h-32 flex flex-col items-center justify-center text-center group hover:bg-primary/10 transition-all duration-300">
            <KeySquare className="w-8 h-8 text-primary mb-2 group-hover:scale-110 transition-transform" />
            <span className="text-xs font-semibold tracking-widest uppercase text-white/80">
              Certificação de Sigilo (NDA)
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
