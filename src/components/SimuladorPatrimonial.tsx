import { useState, useMemo } from 'react';
import { motion } from 'motion/react';
import { TrendingUp, ShieldCheck, Percent, HelpCircle, Landmark, Check } from 'lucide-react';

export default function SimuladorPatrimonial() {
  const [patrimony, setPatrimony] = useState<number>(10000000); // Default R$ 10M
  const [intlRatio, setIntlRatio] = useState<number>(30); // 30% international
  const [equityRatio, setEquityRatio] = useState<number>(15); // 15% private equity
  
  const simulation = useMemo(() => {
    // Basic calculation for compound growth over 10 years
    // Local assets average 11% p.a., international average 8% (USD hedge), PE alternative averages 14%
    const localRatio = Math.max(0, 100 - intlRatio - equityRatio);
    
    const blendedRate = (localRatio * 0.11 + intlRatio * 0.08 + equityRatio * 0.14) / 100;
    
    // Growth over 10 years: P * (1 + r)^10
    const growthTenYears = patrimony * Math.pow(1 + blendedRate, 10);
    
    // Tax savings estimation: individual portfolio taxes are average 15-22.5% on gains each turn (with eating away via focus-periodic taxes like "come-cotas" or frequent turnover).
    // Holding/Fund models save roughly 28% of tax liabilities over time, translating to ~1.8% of net asset value per year in tax optimization.
    const taxSavingsEstimated = patrimony * 0.018 * 10;
    
    let riskScore: 'Baixo' | 'Moderado' | 'Alto' = 'Baixo';
    if (equityRatio > 30 || intlRatio > 60) {
      riskScore = 'Alto';
    } else if (equityRatio > 10 || intlRatio > 20) {
      riskScore = 'Moderado';
    }
    
    let recommendedStructure = 'Fundo Exclusivo & Offshore Company';
    if (patrimony < 5000000) {
      recommendedStructure = 'Holding Patrimonial Familiar (Fração Sucessória)';
    } else if (patrimony < 15000000) {
      recommendedStructure = 'FPA (Fundo de Previdência Alta Renda) & Alocação Offshore Direta';
    }

    return {
      growthTenYears,
      taxSavingsEstimated,
      riskScore,
      recommendedStructure,
      blendedRate: blendedRate * 100
    };
  }, [patrimony, intlRatio, equityRatio]);

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL',
      maximumFractionDigits: 0
    }).format(value);
  };

  return (
    <div id="simulador-patrimonial" className="glass-card rounded-3xl p-6 md:p-10 border border-primary/10">
      <div className="mb-8">
        <span className="text-xs font-bold uppercase tracking-widest text-primary flex items-center gap-2 mb-2">
          <Landmark className="w-4 h-4 text-primary" /> Simulador de Eficiência e Crescimento
        </span>
        <h3 className="text-2xl md:text-3xl font-display font-medium text-white">
          Simule a Arquitetura do seu Capital
        </h3>
        <p className="text-sm text-on-surface-variant mt-2 max-w-2xl">
          Ajuste as estimativas de diversificação para verificar o impacto projetado de uma estrutura eficiente contra a deterioração fiscal passiva.
        </p>
      </div>

      <div className="grid md:grid-cols-12 gap-8 items-start">
        {/* Sliders Control Panel */}
        <div className="md:col-span-6 space-y-6 bg-surface-container/60 p-6 rounded-2xl border border-white/5">
          {/* Patrimony slider */}
          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span className="text-on-surface-variant font-medium">Patrimônio Declarado</span>
              <span className="text-primary font-bold font-mono">{formatCurrency(patrimony)}</span>
            </div>
            <input
              type="range"
              min="2000000"
              max="100000000"
              step="500000"
              value={patrimony}
              onChange={(e) => setPatrimony(Number(e.target.value))}
              className="w-full accent-primary h-1.5 bg-black/40 rounded-lg cursor-pointer"
            />
            <div className="flex justify-between text-xs text-on-surface-variant/40 font-mono">
              <span>R$ 2M</span>
              <span>R$ 50M</span>
              <span>R$ 100M+</span>
            </div>
          </div>

          {/* Allocation sliders */}
          <div className="space-y-2 pt-2 border-t border-white/5">
            <div className="flex justify-between text-sm">
              <span className="text-on-surface-variant font-medium flex items-center gap-1.5">
                Alocação Global/Offshore
                <span className="group relative cursor-pointer text-xs text-on-surface-variant/50">
                  <HelpCircle className="w-3.5 h-3.5" />
                  <span className="absolute bottom-6 left-1/2 -translate-x-1/2 w-48 bg-surface-container-high text-xs text-white p-2 rounded shadow-2xl invisible group-hover:visible transition-all leading-tight z-50 font-normal">
                    Fração alocada em moedas fortes e jurisdições internacionais de alta proteção jurídica.
                  </span>
                </span>
              </span>
              <span className="text-tertiary font-bold font-mono">{intlRatio}%</span>
            </div>
            <input
              type="range"
              min="0"
              max="70"
              step="5"
              value={intlRatio}
              onChange={(e) => {
                const val = Number(e.target.value);
                setIntlRatio(val);
                if (val + equityRatio > 90) {
                  setEquityRatio(90 - val);
                }
              }}
              className="w-full accent-tertiary h-1.5 bg-black/40 rounded-lg cursor-pointer"
            />
          </div>

          <div className="space-y-2 pt-2 border-t border-white/5">
            <div className="flex justify-between text-sm">
              <span className="text-on-surface-variant font-medium flex items-center gap-1.5">
                Ativos Alternativos / Private Equity
                <span className="group relative cursor-pointer text-xs text-on-surface-variant/50">
                  <HelpCircle className="w-3.5 h-3.5" />
                  <span className="absolute bottom-6 left-1/2 -translate-x-1/2 w-48 bg-surface-container-high text-xs text-white p-2 rounded shadow-2xl invisible group-hover:visible transition-all leading-tight z-50 font-normal">
                    Fração em Fundos imobiliários fechados, participações societárias diretas ou ativos reais.
                  </span>
                </span>
              </span>
              <span className="text-primary font-bold font-mono">{equityRatio}%</span>
            </div>
            <input
              type="range"
              min="0"
              max="40"
              step="5"
              value={equityRatio}
              onChange={(e) => {
                const val = Number(e.target.value);
                setEquityRatio(val);
                if (val + intlRatio > 90) {
                  setIntlRatio(90 - val);
                }
              }}
              className="w-full accent-primary h-1.5 bg-black/40 rounded-lg cursor-pointer"
            />
          </div>

          <div className="pt-4 border-t border-white/5 text-xs text-on-surface-variant/60">
            <div className="flex items-center justify-between">
              <span>Alocação Doméstica Líquida:</span>
              <span className="font-mono text-white font-medium">{100 - intlRatio - equityRatio}%</span>
            </div>
          </div>
        </div>

        {/* Projections Display Panel */}
        <div className="md:col-span-6 space-y-6">
          <div className="bg-gradient-to-br from-surface-container-high to-surface-container p-6 rounded-2xl border border-white/5 relative overflow-hidden">
            {/* Ambient subtle decorative light */}
            <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 blur-3xl rounded-full"></div>
            
            <h4 className="text-xs uppercase tracking-widest text-on-surface-variant/60 font-medium mb-4">
              Cenário Projetado para 10 Anos
            </h4>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {/* Feature 1: Growth */}
              <div>
                <span className="text-xs text-on-surface-variant/70 flex items-center gap-1.5 mb-1">
                  <TrendingUp className="w-3.5 h-3.5 text-primary" /> Patrimônio Acumulado (Bruto)
                </span>
                <span className="text-2xl font-bold text-white font-mono block">
                  {formatCurrency(simulation.growthTenYears)}
                </span>
                <span className="text-[11px] text-primary/80 font-mono">
                  Taxa média de ~{simulation.blendedRate.toFixed(1)}% a.a.
                </span>
              </div>

              {/* Feature 2: Tax Savings */}
              <div>
                <span className="text-xs text-on-surface-variant/70 flex items-center gap-1.5 mb-1">
                  <ShieldCheck className="w-3.5 h-3.5 text-tertiary" /> Eficiência Tributária Provedora
                </span>
                <span className="text-2xl font-bold text-tertiary font-mono block">
                  {formatCurrency(simulation.taxSavingsEstimated)}
                </span>
                <span className="text-[11px] text-tertiary/80 font-mono">
                  Economia potencial estimada
                </span>
              </div>
            </div>

            <div className="mt-6 pt-6 border-t border-white/5 flex flex-col sm:flex-row justify-between gap-4">
              <div>
                <span className="text-xs text-on-surface-variant/50 block">Estrutura Sugerida</span>
                <span className="text-sm font-semibold text-white flex items-center gap-2 mt-1">
                  <Landmark className="w-4 h-4 text-primary shrink-0" />
                  {simulation.recommendedStructure}
                </span>
              </div>

              <div className="sm:text-right">
                <span className="text-xs text-on-surface-variant/50 block">Nível de Risco Ativo</span>
                <span className={`inline-flex items-center gap-1.5 text-xs font-semibold px-2.5 py-1 rounded-full mt-1 ${
                  simulation.riskScore === 'Baixo' ? 'bg-green-500/10 text-green-400' :
                  simulation.riskScore === 'Moderado' ? 'bg-amber-500/10 text-amber-400' :
                  'bg-red-500/10 text-red-400'
                }`}>
                  <span className={`w-1.5 h-1.5 rounded-full ${
                    simulation.riskScore === 'Baixo' ? 'bg-green-400' :
                    simulation.riskScore === 'Moderado' ? 'bg-amber-400' :
                    'bg-red-400'
                  }`} />
                  {simulation.riskScore}
                </span>
              </div>
            </div>
          </div>

          {/* Quick structural benefits check */}
          <div className="space-y-3">
            <h5 className="text-xs uppercase tracking-widest text-on-surface-variant/50 font-semibold">
              Ganhos Táticos Imediatos da Consultoria
            </h5>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              <div className="flex items-center gap-2 text-on-surface-variant/90">
                <div className="w-5 h-5 bg-white/5 rounded-full flex items-center justify-center">
                  <Check className="w-3 h-3 text-primary" />
                </div>
                Isenção Sucessória (Holding de Categoria Familiar)
              </div>
              <div className="flex items-center gap-2 text-on-surface-variant/90">
                <div className="w-5 h-5 bg-white/5 rounded-full flex items-center justify-center">
                  <Check className="w-3 h-3 text-primary" />
                </div>
                Diferimento Tributário em Reinvestimentos
              </div>
              <div className="flex items-center gap-2 text-on-surface-variant/90">
                <div className="w-5 h-5 bg-white/5 rounded-full flex items-center justify-center">
                  <Check className="w-3 h-3 text-primary" />
                </div>
                Acesso a Fundos Offshore Isentos de Retenção
              </div>
              <div className="flex items-center gap-2 text-on-surface-variant/90">
                <div className="w-5 h-5 bg-white/5 rounded-full flex items-center justify-center">
                  <Check className="w-3 h-3 text-primary" />
                </div>
                Blindagem Patrimonial Legalizada Antirruído
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
