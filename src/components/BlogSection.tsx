import { useState, useMemo, FormEvent } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  BookOpen, 
  Search, 
  Calendar, 
  Clock, 
  ArrowRight, 
  X, 
  Bookmark, 
  Send, 
  Check, 
  User, 
  ArrowLeft,
  Share2,
  FileCheck2
} from 'lucide-react';
import { BlogPost } from '../types';

const ARTICLES: BlogPost[] = [
  {
    id: 'art-1',
    title: 'A Reestruturação Fiscal Pós-Lei 14.754/23: Próximos Passos para Offshores e Exclusivos',
    excerpt: 'Com a unificação da tributação de investimentos no exterior e novos regimes para fundos fechados, entenda o calendário tático de ajustes de carteira recomendados.',
    category: 'Tributação',
    date: '10 de Junho de 2026',
    readTime: '6 min de leitura',
    imageUrl: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=800',
    content: `A sanção da Lei nº 14.754 em dezembro de 2023 consolidou uma das maiores viradas de página no planejamento tributário internacional brasileiro de que se tem registro na história recente. Com a introdução da alíquota unificada de 15% sobre rendimentos gerais de entidades controladas no exterior (offshores) e a incidência anual (o conhecido "come-cotas") sobre fundos fechados de investimento no Brasil, estruturas clássicas de diferimento fiscal passaram a demandar auditoria individual drástica.

Para portadores de patrimônios relevantes, a passividade regulatória deixou de ser um mero custo operacional para tornar-se uma ineficiência fiscal severa. O estoque antigo requeria tomada de decisão sobre atualização do custo de aquisição ou recolhimento escalonado. Agora, em 2026, refinamos a tese de adaptação.

### 1. Estruturação sob Regime de Transparência Fiscal
A escolha entre o cálculo pelo regime de "lucro presumido líquido" ou a consolidação transparente de ativos e trusts internacionais é o primeiro passo de qualquer análise de holding atualizada. Não raro, a melhor resposta está no encerramento de pequenas offshores corporativas em prol de carteiras internacionais integradas com regimes jurídicos específicos de diferimento, reduzindo taxas de administração externas redundantes.

### 2. Fundos de Investimento em Participações (FIPs) e Infraestutura
Para capital doméstico concentrado, os Fundos Fechados que detêm caráter de "entidades de investimento ativo" continuam a preservar regras salutares de diferimento perante a Receita Federal. Estruturar fundos focados em Private Equity (FIP) ou Real Estate corporativo sob governança fiduciária profissional mitiga o come-cotas, injetando liquidez planejada e permitindo reinvestimento tático sem o trâmite doloroso de impostos retidos na fonte a cada alteração de ativo.

### 3. A Importância de um Parecer Técnico Independente
Bancos comerciais e assessores atrelados a corretoras frequentemente sugerem fundos de previdência genéricos ou estruturas pré-fabricadas. A isenção técnica exige um diagnóstico isento para planejar a transição líquida, respeitando o custo de saída de cada classe de ativo anterior.

Converse com sua assessoria antes de assinar novos termos de reestruturação automática oferecidos de forma genérica pelas mesas de private banking tradicionais.`
  },
  {
    id: 'art-2',
    title: 'Como Organizar a Sucessão Patrimonial Através de Holdings Familiares sem Conflitos Judiciais',
    excerpt: 'A transição de gerações não precisa paralisar as empresas da família. Conheça as melhores práticas na elaboração de acordos de sócios e doação com reserva de usufruto.',
    category: 'Sucessão',
    date: '31 de Maio de 2026',
    readTime: '8 min de leitura',
    imageUrl: 'https://images.unsplash.com/photo-1600880292203-757bb62b4baf?auto=format&fit=crop&q=80&w=800',
    content: `O inventário judicial clássico no Brasil é um dos sumidouros de liquidez familiar mais severos que herdeiros podem enfrentar. Além de arrastar-se por anos nos tribunais de justiça, as taxas judiciais, impostos estaduais (ITCMD) e custos advocatícios de contenciosos podem consumir entre 12% a 18% do valor de mercado bruto das propriedades e ativos mobiliários herdados.

Dra. Andrea Daux atua na formatação de uma transição suave, protegendo a harmonia entre familiares e garantindo a continuidade imediata dos negócios.

### 1. Concepção da Holding de Categoria Patrimonial e Imobiliária
A criação de uma sociedade holding não se destina unicamente a economizar impostos, mas sim a encapsular todo o feixe de ativos (propriedades imobiliárias urbanas, fazendas de produção, participações acionárias e haveres líquidos) sob a égide e governança de uma única pessoa jurídica controladora.

### 2. Acordo de Sócios e Cláusulas Limitadoras
A espinha dorsal de uma holding de sucesso reside no seu Acordo de Sócios. Elementos fundamentais incluem:
* **Cláusula de Inalienabilidade:** Previne a venda intempestiva de cotas a terceiros sem concordância do bloco de comando da família.
* **Cláusula de Impenhorabilidade e Incomunicabilidade:** Impede que as cotas da holding familiar sejam arrastadas para casamentos e divórcios imprevistos de herdeiros legítimos.
* **Doação em Vida com Reserva de Usufruto:** Permite transferir a propriedade jurídica das quotas preservando os direitos de voto, controle econômico e dividendos nas mãos dos patriarcas instituidores enquanto viverem.

### 3. Planejamento Sucessório Antecipado e ITCMD
Os governos estaduais no Brasil discutem revisões progressivas e teto expandido para as alíquotas do ITCMD. Antecipar a transferência do patrimônio através de holdings e estruturas de doação programada fixa as alíquotas vigentes mais brandas, poupando milhões de reais em bitributações futuras.

O legado conquistado em uma vida de trabalho merece ser resguardado por regras explícitas, civilizadas e sofisticadas.`
  },
  {
    id: 'art-3',
    title: 'O Papel de Trusts Internacionais e Estruturas de Moeda Forte na Blindagem do Portfólio',
    excerpt: 'A instabilidade geopolítica e cambial exige reservas inteligentes em ecossistemas sob regimes jurídicos estáveis de commom law. Entenda como funcionam os trustes fiduciários.',
    category: 'Alocação Global',
    date: '14 de Maio de 2026',
    readTime: '7 min de leitura',
    imageUrl: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&q=80&w=800',
    content: `Muitos investidores de alta renda equivocadamente confundem a abertura de uma conta corrente internacional em dólar com a proteção absoluta e perene do patrimônio global. Embora o hedge cambial seja salutar, manter vastos ativos declarados de forma direta gera exposição a inventários complexos e impostos de herança pesados perante governos estrangeiros (como o estate tax dos EUA, que tributa ativos em nome de não residentes com alíquotas de até 40% sobre o montante excedente a US$ 60 mil).

Para contornar este risco de forma legítima e eficiente, a utilização dos Trusts Internacionais e fundações sob a lei de Commom Law destaca-se como a ferramenta definitiva.

### 1. A Natureza do Trust Fiduciário
O Trust é uma figura contratual internacional onde o instituidor (Settlor) transfere a custódia fiduciária de determinados ativos para um gestor sênior (Trustee), para que este administre os bens em benefício de terceiros indicados (Beneficiários), tudo segundo as regras rígidas registradas na carta de desejos (Letter of Wishes).

### 2. Separação de Propriedade e Blindagem Civil de Ativos
Ao colocar os haveres sob a titularidade legal do Trustee, cria-se uma separação jurídica permanente. Os bens deixam de figurar no inventário pessoal imediato do instituidor. Assim, na eventual ocorrência de litígios societários, fiscais ou civis graves no mercado emergente, o patrimônio internacional mantido no exterior no Trust de forma consolidada e devidamente informada permanece protegido contra agressões de natureza retroativa.

### 3. Planejamento de Investimentos Globais em Private Debt e Equity
Uma vez estruturado o Trust, a carteira de ativos pode expandir-se para além dos fundos mútuos comuns. Passamos a acessar transações sofisticadas de coinvestimentos em mercados desenvolvidos, créditos corporativos fechados estruturados de alta fidelidade e participações de real estate corporativo maduro.

A proteção internacional legítima não é um artifício de sonegação fiscal, mas um planejamento sofisticado de proteção civil resguardado por convenções globais sólidas.`
  },
  {
    id: 'art-4',
    title: 'Avaliação de Ativos de Luxo e Real Estate Corporativo Frente ao Cenário Imobiliário de Alta Renda',
    excerpt: 'Saiba por que o real estate corporativo de primeira linha em cidades estratégicas brasileiras e americanas continua sendo o porto seguro anti-inflação preferido por grandes famílias.',
    category: 'Alocação Global',
    date: '28 de Abril de 2026',
    readTime: '5 min de leitura',
    imageUrl: 'https://images.unsplash.com/photo-1582407947304-fd86f028f716?auto=format&fit=crop&q=80&w=800',
    content: `Em tempos de volatilidade acentuada dos juros domésticos brasileiros e reformas estruturais urgentes, a busca por ativos tangíveis de alta performance continua batendo recordes históricos no ecossistema Family Office. O mercado urbano de residências e edifícios corporativos Triple A consolida-se como o ancoradouro sólido contra a degradação inflacionária.

Analisamos o cenário para herdeiros e investidores imobiliários na consultoria de alta performance.

### 1. Inquilinos Corporativos Sólidos e Contratos Atípicos (Built to Suit)
Investir na aquisição direta ou coinvestimento de lajes corporativas premium, centros logísticos integrados e edifícios de alta tecnologia gera imunidade cambial temporária. Contratos de longo prazo (atípicos) atrelados a reajustes lineares pelo IPCA/IGP-M protegem os proventos familiares mensais de forma sistemática.

### 2. Planejamento Tributário da Renda Imobiliária
A tributação ordinária sobre aluguéis recebidos por pessoas físicas alcança a alíquota abusiva de 27.5% de carnê-leão. Ao migrar a titularidade dessas propriedades urbanas para uma Holding Imobiliária sob regime de Lucro Presumido, a carga tributária efetiva decorrente da locação consolida-se em níveis muito mais brandos (variando de 11.33% a 14.53%), dobrando de imediato o retorno líquido da carteira imobiliária familiar.

### 3. Transição Inteligente para Ativos Coinvestidos
Sugerimos priorizar o desinvestimento em propriedades físicas antigas, caracterizadas por alta despesa de condomínio ou ineficiência energética, canalizando os haveres para participações em cotas paritárias de fundos de real estate exclusivos. Esses fundos oferecem distribuição mensal de rendimentos isenta de imposto de renda no CPF, além de prover liquidez gerida por profissionais sob medida.

Seu patrimônio imobiliário de luxo não deve ser um vetor de despesa, mas um motor de fluxo de caixa eficiente.`
  }
];

const CATEGORIES = ['Todos', 'Tributação', 'Sucessão', 'Alocação Global'];

export default function BlogSection() {
  const [selectedCategory, setSelectedCategory] = useState('Todos');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedArticle, setSelectedArticle] = useState<BlogPost | null>(null);
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterSubmitted, setNewsletterSubmitted] = useState(false);
  const [errorText, setErrorText] = useState('');

  const filteredArticles = useMemo(() => {
    return ARTICLES.filter(art => {
      const matchCategory = selectedCategory === 'Todos' || art.category === selectedCategory;
      const matchSearch = art.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          art.excerpt.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          art.content.toLowerCase().includes(searchQuery.toLowerCase());
      return matchCategory && matchSearch;
    });
  }, [selectedCategory, searchQuery]);

  const handleNewsletterSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!newsletterEmail.trim() || !/\S+@\S+\.\S+/.test(newsletterEmail)) {
      setErrorText('Por favor, informe um e-mail corporativo válido.');
      return;
    }
    setErrorText('');
    setNewsletterSubmitted(true);
    setTimeout(() => {
      setNewsletterEmail('');
    }, 3000);
  };

  return (
    <div id="blog-section" className="py-12 relative">
      {/* Decorative blurred soft gradient */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-primary/5 blur-[120px] rounded-full pointer-events-none z-0"></div>

      <div className="relative z-10 space-y-12">
        {/* Header content */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 border-b border-white/5 pb-8">
          <div className="max-w-2xl space-y-3">
            <span className="text-xs font-bold uppercase tracking-widest text-primary flex items-center gap-2">
              <BookOpen className="w-4 h-4 text-primary" /> Inteligência Patrimonial
            </span>
            <h2 className="text-3xl md:text-5xl font-display font-semibold text-white tracking-tight">
              Artigos, Pareceres e <span className="text-gradient">Tendências Fiscais</span>
            </h2>
            <p className="text-sm md:text-base text-on-surface-variant max-w-xl leading-relaxed">
              Mantenha-se atualizado frente às rápidas transições regulatórias domésticas e internacionais com pareceres técnicos isentos dedicados à alta renda.
            </p>
          </div>

          {/* Quick search panel input */}
          <div className="w-full md:w-80 relative">
            <input
              type="text"
              placeholder="Buscar parecer ou análise..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-surface-container-low/60 border border-white/10 rounded-xl px-4 py-2.5 pl-10 text-xs text-white placeholder-on-surface-variant/45 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all font-sans"
            />
            <Search className="w-4 h-4 text-on-surface-variant/50 absolute left-3.5 top-3" />
            {searchQuery && (
              <button 
                onClick={() => setSearchQuery('')}
                className="absolute right-3 top-2.5 text-xs text-on-surface-variant/70 hover:text-white"
              >
                Limpar
              </button>
            )}
          </div>
        </div>

        {/* Categories navigation switcher */}
        <div className="flex flex-wrap gap-2 pb-2">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-2 rounded-full text-xs font-semibold tracking-wider uppercase transition-all duration-300 cursor-pointer ${
                selectedCategory === cat
                  ? 'bg-primary text-on-primary font-bold shadow-md shadow-primary/10'
                  : 'bg-surface-container-low/50 text-on-surface-variant hover:text-white hover:bg-white/5 border border-white/5'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Articles Grid container */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          <AnimatePresence mode="popLayout">
            {filteredArticles.length > 0 ? (
              filteredArticles.map((art) => (
                <motion.article
                  key={art.id}
                  layout
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.25 }}
                  className="group bg-[#1c1b1b]/30 hover:bg-[#201f1f]/50 border border-white/5 rounded-2xl overflow-hidden transition-all duration-300 flex flex-col justify-between h-full relative"
                >
                  <div>
                    {/* Cover Photo */}
                    <div className="aspect-[16/9] w-full overflow-hidden bg-black/40 relative">
                      <img
                        alt={art.title}
                        src={art.imageUrl}
                        className="w-full h-full object-cover grayscale-[0.35] group-hover:grayscale-0 group-hover:scale-105 transition-all duration-500 object-center"
                        referrerPolicy="no-referrer"
                      />
                      <div className="absolute top-3 left-3 bg-[#0f0f0f]/95 border border-white/10 px-2.5 py-1 rounded text-[10px] text-primary font-bold tracking-widest uppercase">
                        {art.category}
                      </div>
                    </div>

                    {/* Meta info & content summary */}
                    <div className="p-6 space-y-3">
                      <div className="flex items-center gap-3 text-[10px] text-on-surface-variant/60 font-mono">
                        <span className="flex items-center gap-1">
                          <Calendar className="w-3 h-3 text-tertiary" /> {art.date}
                        </span>
                        <span>•</span>
                        <span className="flex items-center gap-1">
                          <Clock className="w-3 h-3 text-primary" /> {art.readTime}
                        </span>
                      </div>

                      <h3 className="font-display font-medium text-lg leading-tight text-white group-hover:text-primary transition-colors">
                        {art.title}
                      </h3>

                      <p className="text-xs text-on-surface-variant/80 leading-relaxed line-clamp-3">
                        {art.excerpt}
                      </p>
                    </div>
                  </div>

                  {/* Call to action footer layout */}
                  <div className="p-6 pt-0 mt-auto border-t border-white/5 flex items-center justify-between text-xs font-bold uppercase tracking-widest text-[#d7baff]">
                    <button 
                      onClick={() => setSelectedArticle(art)}
                      className="group/btn flex items-center gap-1.5 hover:text-white transition-colors cursor-pointer text-left focus:outline-none"
                    >
                      Ler Parecer Completo 
                      <ArrowRight className="w-3.5 h-3.5 text-primary group-hover/btn:translate-x-1.5 transition-transform" />
                    </button>
                    <Bookmark className="w-4 h-4 text-on-surface-variant/20 hover:text-primary transition-colors cursor-pointer" />
                  </div>
                </motion.article>
              ))
            ) : (
              <div className="md:col-span-3 text-center py-12 bg-surface-container/20 rounded-2xl border border-white/5 p-6">
                <p className="text-on-surface-variant">Nenhum artigo correspondente encontrado nos servidores.</p>
                <button 
                  onClick={() => { setSelectedCategory('Todos'); setSearchQuery(''); }}
                  className="mt-3 text-xs font-bold uppercase tracking-wider text-primary underline hover:text-white"
                >
                  Restaurar Filtros Completos
                </button>
              </div>
            )}
          </AnimatePresence>
        </div>

        {/* Luxury Private Advisory Newsletter signup */}
        <div className="bg-gradient-to-br from-surface-container-low to-surface-container-lowest border border-primary/10 rounded-2xl p-6 md:p-8 flex flex-col md:flex-row justify-between items-center gap-6 relative overflow-hidden mt-8 shadow-xl">
          <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 blur-3xl rounded-full"></div>
          <div className="space-y-2 text-left w-full md:max-w-lg">
            <span className="text-[10px] font-bold text-tertiary tracking-widest uppercase font-mono block">Relatórios Criptografados</span>
            <h4 className="text-lg font-semibold text-white font-display">Receba Artigos Exclusivos no seu E-mail</h4>
            <p className="text-xs text-on-surface-variant/80">
              Disparos esporádicos e altamente técnicos abordando blindagem societária, governança sucessória e alocação offshore direta. Sem publicidade comercial externa.
            </p>
          </div>

          <div className="w-full md:w-auto min-w-[300px]">
            <AnimatePresence mode="wait">
              {!newsletterSubmitted ? (
                <form onSubmit={handleNewsletterSubmit} className="space-y-2">
                  <div className="flex gap-2">
                    <input
                      type="email"
                      value={newsletterEmail}
                      onChange={(e) => setNewsletterEmail(e.target.value)}
                      placeholder="seu.email@corporativo.com"
                      className="flex-grow bg-black/40 border border-white/10 rounded-xl px-4 py-2.5 text-xs text-white placeholder-on-surface-variant/35 focus:outline-none focus:border-primary transition-all font-sans"
                    />
                    <button
                      type="submit"
                      className="bg-primary text-on-primary font-bold text-[10px] tracking-widest uppercase px-5 py-2.5 rounded-xl hover:brightness-110 active:scale-95 transition-all flex items-center justify-center gap-1.5 cursor-pointer shrink-0 shadow-md shadow-primary/10"
                    >
                      Inscrever <Send className="w-3 h-3" />
                    </button>
                  </div>
                  {errorText && <p className="text-rose-400 text-[10px]">{errorText}</p>}
                </form>
              ) : (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex items-center gap-2 text-emerald-400 text-xs font-semibold py-2"
                >
                  <Check className="w-4 h-4 text-emerald-400 shrink-0" /> Inscrito com sucesso! Seu token corporativo de privacidade foi registrado.
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* Complete Reading Immersive Drawer Overlay */}
        <AnimatePresence>
          {selectedArticle && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/85 backdrop-blur-md z-50 flex justify-end"
            >
              {/* Overlay Backdrop Closer */}
              <div 
                className="absolute inset-0 z-0 cursor-zoom-out"
                onClick={() => setSelectedArticle(null)}
              />

              {/* Slider panel content */}
              <motion.div
                initial={{ x: '100%' }}
                animate={{ x: 0 }}
                exit={{ x: '100%' }}
                transition={{ type: 'spring', damping: 25, stiffness: 200 }}
                className="relative z-10 w-full md:max-w-3xl bg-[#0f0f0f] border-l border-white/10 h-full overflow-y-auto shadow-2xl flex flex-col"
              >
                {/* Visual Top image banner */}
                <div className="h-64 md:h-80 w-full relative bg-black/40">
                  <img
                    alt={selectedArticle.title}
                    src={selectedArticle.imageUrl}
                    className="w-full h-full object-cover grayscale-[0.2]"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0f0f0f] via-[#0f0f0f]/50 to-transparent"></div>
                  
                  {/* Sticky Header Actions */}
                  <div className="absolute top-4 left-4 right-4 flex justify-between items-center">
                    <button
                      onClick={() => setSelectedArticle(null)}
                      className="bg-[#0f0f0f]/90 hover:bg-black text-white p-2.5 rounded-full border border-white/10 transition-colors flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider cursor-pointer shadow-lg"
                    >
                      <ArrowLeft className="w-4 h-4" /> Voltar ao Portal
                    </button>

                    <div className="flex gap-2">
                      <button 
                        onClick={() => {
                          navigator.clipboard.writeText(window.location.href);
                          alert('Link de compartilhamento copiado com segurança.');
                        }}
                        className="bg-[#0f0f0f]/90 hover:bg-black text-white p-2.5 rounded-full border border-white/10 transition-colors cursor-pointer"
                        title="Copiar Link Seguro"
                      >
                        <Share2 className="w-4 h-4 text-primary" />
                      </button>
                      <button
                        onClick={() => setSelectedArticle(null)}
                        className="bg-[#0f0f0f]/90 hover:bg-black text-white p-2.5 rounded-full border border-white/10 transition-colors cursor-pointer"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>

                {/* Article body wrapper */}
                <div className="p-6 md:p-10 flex-grow space-y-6 pt-2">
                  <div className="flex items-center gap-3 text-xs text-on-surface-variant/60 font-mono">
                    <span className="px-2.5 py-1 bg-primary/10 border border-primary/20 text-primary uppercase font-bold text-[9px] rounded">
                      {selectedArticle.category}
                    </span>
                    <span>•</span>
                    <span className="flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5" /> {selectedArticle.date}
                    </span>
                    <span>•</span>
                    <span className="flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5" /> {selectedArticle.readTime}
                    </span>
                  </div>

                  <h1 className="text-2xl md:text-4xl font-display font-medium text-white tracking-tight leading-tight">
                    {selectedArticle.title}
                  </h1>

                  {/* Prose style text rendering with beautiful structure */}
                  <div className="text-on-surface-variant font-sans text-sm md:text-base leading-relaxed space-y-6 whitespace-pre-wrap border-t border-white/5 pt-6">
                    {selectedArticle.content}
                  </div>

                  {/* High Quality signature signoff card */}
                  <div className="bg-surface-container/60 p-6 rounded-2xl border border-white/5 mt-12 flex flex-col md:flex-row items-center gap-6 justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 rounded-full overflow-hidden shrink-0 border border-white/10">
                        <img 
                          alt="Dra. Andrea Daux"
                          className="w-full h-full object-cover object-top grayscale"
                          src="https://lh3.googleusercontent.com/aida-public/AB6AXuDdbE2zHQnct1Ad8-t4omo2q3Pal1qqT7CKdsj6HtTjJ5VLR06VQC5Epyo04MHHdDh1w9m9I1du2KnMKSPY0j-NYzgANYCwJ5ZtD83wHo26HVjZrQy_a6zrRGZZcSitkGV4MGNRm2vWpMtFxAyvvCJWQf7aU5ecB4yXvLrW6sCDHAMvypQlbGT3ji8epjawInOC89wIRerehQGv0iSwsrqsP6RlxmSOtZSkl2lktfnKRyiwPAV47RUysDxrHLNQP_z98pCoyMZ-0vY"
                          referrerPolicy="no-referrer"
                        />
                      </div>
                      <div>
                        <span className="text-[10px] uppercase font-mono tracking-widest text-[#d7baff]">Autoria e Parecer por</span>
                        <h4 className="text-sm font-semibold text-white font-display">Dra. Andrea Daux</h4>
                        <p className="text-xs text-on-surface-variant/70">Wealth Advisor Certificada CVM</p>
                      </div>
                    </div>

                    <button
                      onClick={() => {
                        setSelectedArticle(null);
                        const contactSel = document.getElementById('agendar-consultoria');
                        if (contactSel) {
                          contactSel.scrollIntoView({ behavior: 'smooth' });
                        }
                      }}
                      className="bg-primary hover:brightness-110 text-on-primary font-bold text-xs tracking-wider uppercase py-3 px-5 rounded-xl transition-all cursor-pointer shadow-md shadow-primary/10 flex items-center gap-1.5"
                    >
                      Solicitar Onboarding da Tese <FileCheck2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                {/* Footer close tag with luxury encryption look */}
                <div className="p-6 bg-[#0c0c0c] border-t border-white/5 text-center text-[10px] text-on-surface-variant/40 flex items-center justify-center gap-1.5 font-mono">
                  <span>Sessão de Leitura Protegida por Mecanismo Local</span>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
