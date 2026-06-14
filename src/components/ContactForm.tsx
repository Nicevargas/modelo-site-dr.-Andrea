import { useState, FormEvent } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Lock, FileText, CheckCircle2, ShieldCheck, Mail, Phone, RefreshCw, Copy, Check } from 'lucide-react';

export default function ContactForm() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [objective, setObjective] = useState('Diversificação Global');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedData, setSubmittedData] = useState<any | null>(null);
  const [copied, setCopied] = useState(false);

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!name.trim()) newErrors.name = 'Nome completo é obrigatório';
    if (!email.trim()) {
      newErrors.email = 'E-mail é obrigatório';
    } else if (!/\S+@\S+\.\S+/.test(email)) {
      newErrors.email = 'E-mail corporativo inválido';
    }
    if (!phone.trim()) {
      newErrors.phone = 'Telefone para contato é obrigatório';
    } else if (phone.length < 9) {
      newErrors.phone = 'Insira um telefone e DDD válido';
    }
    return newErrors;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    
    setErrors({});
    setIsSubmitting(true);

    // Simulate luxury API response / secure processing
    setTimeout(() => {
      setIsSubmitting(false);
      const uuid = 'NDA-' + Math.floor(100000 + Math.random() * 900000) + '-2026';
      setSubmittedData({
        id: uuid,
        name,
        email,
        phone,
        objective,
        message: message || 'Nenhuma nota adicional compartilhada.',
        timestamp: new Date().toLocaleString('pt-BR'),
        token: 'CIP-' + btoa(email).substring(0, 10).toUpperCase()
      });
    }, 1500);
  };

  const handleCopy = () => {
    if (!submittedData) return;
    const textToCopy = `SOLICITAÇÃO DE CONSULTORIA PREMIUM\nProtocolo: ${submittedData.id}\nNome: ${submittedData.name}\nE-mail: ${submittedData.email}\nObjetivo: ${submittedData.objective}\nAssinatura Token: ${submittedData.token}\nData: ${submittedData.timestamp}`;
    navigator.clipboard.writeText(textToCopy);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleReset = () => {
    setName('');
    setEmail('');
    setPhone('');
    setObjective('Diversificação Global');
    setMessage('');
    setSubmittedData(null);
  };

  return (
    <div id="agendar-consultoria" className="grid md:grid-cols-2 gap-16 items-center">
      {/* Informative Side */}
      <div className="space-y-8">
        <div>
          <span className="text-xs font-bold uppercase tracking-widest text-[#d7baff] flex items-center gap-2 mb-3">
            <Lock className="w-4 h-4 text-primary" /> Atendimento Exclusivo &amp; Criptografado
          </span>
          <h2 className="text-3xl md:text-5xl font-display font-medium text-white tracking-tight leading-tight">
            Solicite um Diagnóstico <span className="text-gradient italic">Reservado</span>
          </h2>
          <p className="text-sm md:text-base text-on-surface-variant leading-relaxed mt-4">
            O primeiro passo para consolidar e proteger o patrimônio gerado por várias gerações é uma avaliação técnica detalhada. Forneça os canais adequados; entraremos em contato com absoluto sigilo.
          </p>
        </div>

        <div className="space-y-6">
          <div className="flex items-start gap-4 p-4 bg-surface-container/40 rounded-xl border border-white/5">
            <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
              <ShieldCheck className="w-5 h-5 text-primary" />
            </div>
            <div>
              <h4 className="text-sm font-semibold text-white">Segredo Profissional Resguardado</h4>
              <p className="text-xs text-on-surface-variant mt-1">
                Todas as tratativas iniciais realizam-se sob os termos da LGPD e sigilo financeiro estrito.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-4 p-4 bg-surface-container/40 rounded-xl border border-white/5">
            <div className="w-10 h-10 rounded-full bg-tertiary/10 flex items-center justify-center shrink-0">
              <Mail className="w-5 h-5 text-tertiary" />
            </div>
            <div>
              <h4 className="text-sm font-semibold text-white">Retorno de Alto Escalão</h4>
              <p className="text-xs text-on-surface-variant mt-1">
                Sua resposta inicial será agendada e encaminhada diretamente em até 24 horas úteis.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Form Container */}
      <div className="relative">
        <AnimatePresence mode="wait">
          {!submittedData ? (
            <motion.div
              key="contact-form"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="glass-card p-6 md:p-8 rounded-3xl"
            >
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="space-y-1.5">
                  <label className="text-[11px] font-semibold uppercase tracking-widest text-on-surface-variant">
                    Nome Completo
                  </label>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Ex: Roberto S. de Albuquerque"
                    className="w-full bg-surface-container-low/60 border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder-on-surface-variant/40 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all font-sans"
                  />
                  {errors.name && <p className="text-rose-400 text-xs mt-1">{errors.name}</p>}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-[11px] font-semibold uppercase tracking-widest text-on-surface-variant">
                      E-mail Corporativo
                    </label>
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="roberto@empresa.com"
                      className="w-full bg-surface-container-low/60 border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder-on-surface-variant/40 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all"
                    />
                    {errors.email && <p className="text-rose-400 text-xs mt-1">{errors.email}</p>}
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-[11px] font-semibold uppercase tracking-widest text-on-surface-variant">
                      Telefone / WhatsApp
                    </label>
                    <input
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+55 11 99999-9999"
                      className="w-full bg-surface-container-low/60 border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder-on-surface-variant/40 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all"
                    />
                    {errors.phone && <p className="text-rose-400 text-xs mt-1">{errors.phone}</p>}
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="text-[11px] font-semibold uppercase tracking-widest text-on-surface-variant">
                    Objetivo Principal
                  </label>
                  <select
                    value={objective}
                    onChange={(e) => setObjective(e.target.value)}
                    className="w-full bg-surface-container-low text-on-surface border border-white/10 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-primary transition-all"
                  >
                    <option value="Diversificação Global">Diversificação Global / Estrutura Offshore</option>
                    <option value="Planejamento Sucessório">Holding Familiar / Planejamento Sucessório</option>
                    <option value="Diagnóstico de Ativos">Diagnóstico de Carteira de Alta Renda</option>
                    <option value="Fundos Exclusivos">Planejamento Tributário &amp; Fundos Exclusivos</option>
                  </select>
                </div>

                <div className="space-y-1.5">
                  <label className="text-[11px] font-semibold uppercase tracking-widest text-on-surface-variant">
                    Notas Opcionais (Sigiloso)
                  </label>
                  <textarea
                    rows={3}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Descreva brevemente sua situação de patrimônio ou questões específicas..."
                    className="w-full bg-surface-container-low/60 border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder-on-surface-variant/40 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all"
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-primary text-on-primary py-4 rounded-xl font-bold text-sm tracking-wider uppercase hover:brightness-110 active:scale-[0.99] transition-all duration-200 shadow-md shadow-primary/10 flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
                >
                  {isSubmitting ? (
                    <>
                      <RefreshCw className="w-4 h-4 animate-spin" /> Verificando Criptografia...
                    </>
                  ) : (
                    <>Solicitar Atendimento Exclusivo</>
                  )}
                </button>
              </form>
            </motion.div>
          ) : (
            <motion.div
              key="intake-receipt"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-surface-container-high border border-primary/20 p-6 md:p-8 rounded-3xl text-left"
            >
              <div className="flex items-center gap-3 mb-6">
                <CheckCircle2 className="w-8 h-8 text-emerald-400 shrink-0" />
                <div>
                  <h3 className="text-xl font-display font-bold text-white">Solicitação Encodada</h3>
                  <span className="text-xs text-on-surface-variant font-mono">Processado localmente em canal seguro</span>
                </div>
              </div>

              {/* Docket Certificate Style layout */}
              <div className="bg-black/40 p-5 rounded-2xl border border-white/5 space-y-4 font-mono text-xs text-on-surface-variant">
                <div className="flex justify-between border-b border-white/5 pb-2">
                  <span>Protocolo ID:</span>
                  <span className="text-white font-bold">{submittedData.id}</span>
                </div>
                <div className="flex justify-between border-b border-white/5 pb-2">
                  <span>Requerente:</span>
                  <span className="text-white text-right max-w-[200px] truncate">{submittedData.name}</span>
                </div>
                <div className="flex justify-between border-b border-white/5 pb-2">
                  <span>Canal Registro:</span>
                  <span className="text-white">{submittedData.email}</span>
                </div>
                <div className="flex justify-between border-b border-white/5 pb-2">
                  <span>Foco Estrutural:</span>
                  <span className="text-tertiary font-bold">{submittedData.objective}</span>
                </div>
                <div className="flex justify-between border-b border-white/5 pb-2">
                  <span>Data/Hora UTC:</span>
                  <span>{submittedData.timestamp}</span>
                </div>
                <div className="pt-2">
                  <span className="block mb-1 text-on-surface-variant/60">Chave Hash de Assinatura (MOCK):</span>
                  <span className="text-[10px] bg-white/5 p-1 rounded text-primary block truncate select-all">
                    {submittedData.token}
                  </span>
                </div>
              </div>

              <div className="mt-6 flex flex-col sm:flex-row gap-3">
                <button
                  onClick={handleCopy}
                  className="flex-1 bg-white/5 hover:bg-white/10 text-white font-semibold flex items-center justify-center gap-2 py-3 px-4 rounded-xl text-xs tracking-wider uppercase border border-white/5 transition-all"
                >
                  {copied ? (
                    <>
                      <Check className="w-4 h-4 text-green-400" /> Copiado!
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4 text-primary" /> Copiar Ficha Completa
                    </>
                  )}
                </button>
                <button
                  onClick={handleReset}
                  className="text-on-surface-variant hover:text-white flex items-center justify-center gap-1.5 py-3 px-4 rounded-xl text-xs font-semibold uppercase transition-all"
                >
                  <RefreshCw className="w-3.5 h-3.5" /> Fazer Outra Reserva
                </button>
              </div>

              <div className="mt-6 flex items-center justify-center gap-2 text-[10px] text-on-surface-variant/40">
                <Lock className="w-3 h-3 text-emerald-400" /> Criptografia de canal ponta a ponta simulada com sucesso
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
