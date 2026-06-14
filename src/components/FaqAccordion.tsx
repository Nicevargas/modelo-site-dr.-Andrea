import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronDown, HelpCircle } from 'lucide-react';
import { FaqItem } from '../types';

const FAQ_ITEMS: FaqItem[] = [
  {
    id: '1',
    question: 'Como é garantida a discrição absoluta?',
    answer: 'Trabalhamos sob rigorosos acordos de confidencialidade (NDA) e utilizamos canais de comunicação criptografados. Todo o fluxo de dados patrimoniais é segmentado e gerido diretamente pela assessoria de Andrea Daux, sem vazamento de metadados ou repasses sem autorização registrada.'
  },
  {
    id: '2',
    question: 'A consultoria é independente ou vinculada a bancos?',
    answer: 'Nossa consultoria é 100% livre e independente. Não recebemos comissões ocultas ou incentivos de corretoras por recomendação de produtos arbitrários; entregamos estratégia pura de alocação patrimonial livre de conflitos de interesse.'
  },
  {
    id: '3',
    question: 'Qual o perfil de cliente atendido?',
    answer: 'Atendemos famílias abastadas, herdeiros, fundadores de marcas e profissionais liberais com patrimônio líquido consolidado acima de R$ 2.000.000 que demandam assessoria global, reestruturação societária, holding familiar ou blindagem herdeira.'
  },
  {
    id: '4',
    question: 'Como se inicia o diagnóstico e há custos na primeira reunião?',
    answer: 'O primeiro atendimento serve para mapearmos seus objetivos macro e avaliar a sinergia consultiva. Esta reunião é coberta sob segredo profissional e é gratuita. O plano de ação global subsequente é precificado sob formato fee-only após aceite.'
  }
];

export default function FaqAccordion() {
  const [openId, setOpenId] = useState<string | null>(null);

  const toggleItem = (id: string) => {
    setOpenId(openId === id ? null : id);
  };

  return (
    <div className="max-w-3xl mx-auto">
      <div className="text-center mb-12">
        <span className="text-xs font-bold uppercase tracking-widest text-primary flex items-center justify-center gap-2 mb-2">
          <HelpCircle className="w-4 h-4 text-primary" /> Canal de Esclarecimentos
        </span>
        <h3 className="text-3xl font-display font-medium text-white">
          Dúvidas Frequentes
        </h3>
        <p className="text-sm text-on-surface-variant mt-2">
          Entenda as bases éticas e operacionais de uma consultoria de altíssima fidelidade.
        </p>
      </div>

      <div className="space-y-4">
        {FAQ_ITEMS.map((item) => {
          const isOpen = openId === item.id;
          return (
            <div
              key={item.id}
              className="glass-card rounded-2xl border border-white/5 overflow-hidden transition-all duration-300"
            >
              <button
                onClick={() => toggleItem(item.id)}
                className="w-full flex justify-between items-center text-left p-5 md:p-6 font-semibold text-white hover:text-primary transition-colors focus:outline-none"
              >
                <span className="font-display pr-4 text-base md:text-lg">{item.question}</span>
                <ChevronDown
                  className={`w-5 h-5 text-on-surface-variant shrink-0 transition-transform duration-300 ${
                    isOpen ? 'rotate-180 text-primary' : ''
                  }`}
                />
              </button>

              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.25, ease: 'easeOut' }}
                  >
                    <div className="p-5 md:p-6 pt-0 text-sm md:text-base text-on-surface-variant leading-relaxed border-t border-white/5 bg-black/10">
                      {item.answer}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </div>
    </div>
  );
}
