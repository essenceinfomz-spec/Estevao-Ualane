import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Menu, 
  X, 
  MessageCircle, 
  Rocket, 
  GraduationCap, 
  CheckCircle2, 
  Instagram, 
  Facebook, 
  Linkedin,
  Phone,
  Mail,
  ArrowRight,
  Star,
  Users,
  Target,
  Lightbulb,
  ShieldCheck,
  Heart,
  Award
} from 'lucide-react';

// --- Components ---

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Início', href: '#home' },
    { name: 'Marketing', href: '#marketing' },
    { name: 'Carreira', href: '#carreira' },
    { name: 'Sobre', href: '#sobre' },
    { name: 'Contacto', href: '#contacto' },
  ];

  return (
    <nav className={`fixed w-full z-50 transition-all duration-300 bg-essence-blue shadow-lg ${isScrolled ? 'py-2' : 'py-4'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          <div className="flex items-center">
            <a href="#home" className="flex items-center gap-3 group">
              <div className="relative w-12 h-12 bg-essence-orange rounded-xl flex items-center justify-center shadow-lg transition-transform group-hover:scale-105">
                {/* Stylized 'S' icon like the logo */}
                <div className="w-8 h-8 relative">
                  <div className="absolute top-0 left-0 w-5 h-5 border-4 border-white rounded-sm"></div>
                  <div className="absolute bottom-0 right-0 w-5 h-5 border-4 border-white rounded-sm"></div>
                </div>
              </div>
              <div className="flex flex-col">
                <span className="font-black text-2xl leading-none tracking-tighter text-essence-orange">
                  ESSENCE
                </span>
                <span className="text-[8px] font-bold tracking-[0.2em] uppercase text-white">
                  CONSULTORIA & SERVIÇOS
                </span>
              </div>
            </a>
          </div>
          
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-8">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="px-3 py-2 rounded-md text-sm font-bold transition-colors text-essence-orange hover:text-white"
                >
                  {link.name}
                </a>
              ))}
              <a href="https://wa.me/258873453569" target="_blank" rel="noopener noreferrer" className="btn-primary py-2 px-6 text-sm">
                WhatsApp
              </a>
            </div>
          </div>

          <div className="md:hidden">
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="p-2 rounded-md text-white"
            >
              {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-essence-blue border-t border-white/10 overflow-hidden"
          >
            <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="block px-3 py-2 rounded-md text-base font-bold text-essence-orange hover:bg-white/10"
                >
                  {link.name}
                </a>
              ))}
              <a
                href="https://wa.me/258873453569"
                target="_blank"
                rel="noopener noreferrer"
                className="block w-full text-center bg-essence-orange text-white font-bold py-3 rounded-md mt-4"
              >
                Falar no WhatsApp
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Hero = () => {
  return (
    <section id="home" className="relative min-h-screen flex items-center pt-32 md:pt-20 overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-0 right-0 w-1/2 h-full bg-essence-blue/5 skew-x-12 transform translate-x-20"></div>
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-essence-orange/10 rounded-full blur-3xl -translate-x-1/2 translate-y-1/2"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid md:grid-cols-2 gap-12 items-center text-center md:text-left">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <span className="inline-block py-1 px-4 rounded-full bg-essence-orange/10 text-essence-orange font-semibold text-sm mb-6">
              O seu futuro começa aqui
            </span>
            <h1 className="text-4xl md:text-6xl font-bold text-essence-blue leading-tight mb-6">
              Impulsionamos negócios e carreiras com estratégias que geram <span className="text-essence-orange">resultados reais.</span>
            </h1>
            <p className="text-lg text-gray-600 mb-10 max-w-lg mx-auto md:mx-0">
              Soluções completas em marketing digital e desenvolvimento profissional em Moçambique.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
              <a href="https://wa.me/258873453569" target="_blank" rel="noopener noreferrer" className="btn-primary flex items-center justify-center gap-2">
                <MessageCircle size={20} />
                Falar no WhatsApp
              </a>
              <a href="#contacto" className="btn-secondary flex items-center justify-center gap-2">
                Solicitar Orçamento
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
            className="relative mt-8 md:mt-0"
          >
            <div className="relative z-10 rounded-2xl overflow-hidden shadow-2xl border-4 md:border-8 border-white bg-gray-100">
              <img 
                src="https://images.unsplash.com/photo-1531384441138-2736e62e0919?auto=format&fit=crop&w=800&q=80" 
                alt="Estêvão Dulcídio Ualane - CEO Essence" 
                className="w-full h-auto object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            {/* Decorative boxes */}
            <div className="absolute -top-6 -right-6 w-24 h-24 bg-essence-orange rounded-2xl -z-10 animate-pulse"></div>
            <div className="absolute -bottom-6 -left-6 w-32 h-32 bg-essence-blue rounded-2xl -z-10"></div>
            
            <div className="absolute bottom-10 -right-10 glass-card p-6 rounded-xl hidden lg:block">
              <div className="flex items-center gap-4">
                <div className="bg-green-100 p-2 rounded-full text-green-600">
                  <CheckCircle2 size={24} />
                </div>
                <div>
                  <p className="text-sm font-bold text-essence-blue">Impacto Social</p>
                  <p className="text-xs text-gray-500">Transformando vidas</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

const MarketingSection = () => {
  const services = [
    "Criação de conteúdos",
    "Gestão de redes sociais",
    "Copywriting",
    "Tráfego pago",
    "Estratégia digital"
  ];

  const plans = [
    {
      name: "Básico",
      price: "5.000 MT",
      features: ["8 conteúdos", "1 rede social", "Design profissional", "Planeamento"],
      popular: false
    },
    {
      name: "Intermédio",
      price: "10.000 MT",
      features: ["16 conteúdos", "Até 2 redes sociais", "Copywriting", "Tráfego básico", "Suporte"],
      popular: false
    },
    {
      name: "Premium",
      price: "15.000 MT",
      features: ["25 conteúdos", "Redes sociais ilimitadas", "Tráfego profissional", "Relatórios mensais", "Suporte prioritário"],
      popular: true
    }
  ];

  return (
    <section id="marketing" className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <div className="flex justify-center mb-4">
              <div className="bg-essence-orange/10 p-3 rounded-2xl text-essence-orange">
                <Rocket size={32} />
              </div>
            </div>
            <h2 className="section-title">Marketing Digital</h2>
            <p className="section-subtitle">
              Ajudamos empresas a crescer, aumentar a visibilidade e gerar mais vendas através de estratégias digitais eficazes.
            </p>
          </motion.div>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 mb-20 items-center">
          <div className="space-y-6">
            <h3 className="text-2xl font-bold text-essence-blue">Nossos Serviços de Marketing</h3>
            <div className="grid sm:grid-cols-2 gap-4">
              {services.map((service, idx) => (
                <motion.div 
                  key={idx}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                  className="flex items-center gap-3 bg-white p-4 rounded-xl shadow-sm border border-gray-100"
                >
                  <CheckCircle2 className="text-essence-orange" size={20} />
                  <span className="font-medium">{service}</span>
                </motion.div>
              ))}
            </div>
          </div>
          <div className="rounded-2xl overflow-hidden shadow-xl">
            <img 
              src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=800&q=80" 
              alt="Marketing Digital" 
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </div>
        </div>

        <div className="text-center mb-12">
          <h3 className="text-2xl font-bold text-essence-blue mb-2">Pacotes Mensais</h3>
          <p className="text-gray-500">Escolha o plano ideal para o seu negócio</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {plans.map((plan, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.2 }}
              className={`relative bg-white rounded-3xl p-8 shadow-xl border-2 transition-transform hover:-translate-y-2 ${plan.popular ? 'border-essence-orange' : 'border-transparent'}`}
            >
              {plan.popular && (
                <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-essence-orange text-white px-4 py-1 rounded-full text-sm font-bold uppercase tracking-wider">
                  Mais Procurado
                </div>
              )}
              <h4 className="text-xl font-bold text-essence-blue mb-4">{plan.name}</h4>
              <div className="mb-6">
                <span className="text-4xl font-bold text-essence-blue">{plan.price}</span>
                <span className="text-gray-500 ml-1">/ mês</span>
              </div>
              <ul className="space-y-4 mb-8">
                {plan.features.map((feature, fIdx) => (
                  <li key={fIdx} className="flex items-center gap-3 text-gray-600">
                    <CheckCircle2 size={18} className="text-essence-orange shrink-0" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
              <a 
                href={`https://wa.me/258873453569?text=Olá! Gostaria de saber mais sobre o plano ${plan.name} de Marketing Digital.`} 
                target="_blank" 
                rel="noopener noreferrer"
                className={`block w-full text-center py-3 rounded-xl font-bold transition-all ${plan.popular ? 'bg-essence-orange text-white hover:bg-essence-orange-light' : 'bg-essence-blue text-white hover:bg-blue-900'}`}
              >
                Escolher Plano
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const CareerSection = () => {
  const services = [
    { title: "Criação de CV", desc: "Currículos modernos e optimizados para ATS." },
    { title: "LinkedIn Profissional", desc: "Perfil estratégico para atrair recrutadores." },
    { title: "Preparação para Entrevistas", desc: "Simulações e técnicas de comunicação." },
    { title: "Coaching de Carreira", desc: "Orientação personalizada para o seu crescimento." }
  ];

  return (
    <section id="carreira" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <div className="flex justify-center mb-4">
              <div className="bg-essence-blue/10 p-3 rounded-2xl text-essence-blue">
                <GraduationCap size={32} />
              </div>
            </div>
            <h2 className="section-title">Desenvolvimento de Carreira</h2>
            <p className="section-subtitle">
              Capacitação profissional para jovens e profissionais que desejam entrar ou crescer no mercado de trabalho.
            </p>
          </motion.div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-20">
          {services.map((service, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="bg-gray-50 p-6 rounded-2xl border border-gray-100 hover:border-essence-blue/30 transition-all group"
            >
              <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center text-essence-blue mb-4 shadow-sm group-hover:bg-essence-blue group-hover:text-white transition-colors">
                <Award size={24} />
              </div>
              <h4 className="font-bold text-essence-blue mb-2">{service.title}</h4>
              <p className="text-sm text-gray-600">{service.desc}</p>
            </motion.div>
          ))}
        </div>

        {/* Featured Course */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-essence-blue rounded-3xl overflow-hidden shadow-2xl"
        >
          <div className="grid md:grid-cols-2">
            <div className="p-8 md:p-12 text-white">
              <span className="inline-block py-1 px-4 rounded-full bg-essence-orange text-white font-bold text-xs mb-6 uppercase tracking-widest">
                Treinamento em Destaque
              </span>
              <h3 className="text-3xl font-bold mb-4">Call Center e Atendimento ao Cliente</h3>
              <p className="text-blue-100 mb-8">
                Domine as técnicas essenciais para se destacar em uma das áreas que mais contrata em Moçambique.
              </p>
              
              <ul className="space-y-3 mb-10">
                {[
                  "Comunicação eficaz",
                  "Técnicas de atendimento persuasivo",
                  "Simulação de chamadas",
                  "Certificado incluso"
                ].map((item, idx) => (
                  <li key={idx} className="flex items-center gap-3">
                    <CheckCircle2 size={20} className="text-essence-orange" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="flex items-center gap-6">
                <div>
                  <p className="text-blue-200 text-sm">Investimento</p>
                  <p className="text-3xl font-bold">1.250 MZN</p>
                </div>
                <a 
                  href="https://wa.me/258873453569?text=Olá! Gostaria de me inscrever no curso de Call Center e Atendimento ao Cliente." 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="btn-primary"
                >
                  Inscrever-se Agora
                </a>
              </div>
            </div>
            <div className="relative h-64 md:h-auto">
              <img 
                src="https://images.unsplash.com/photo-1549923746-c502d488b3ea?auto=format&fit=crop&w=800&q=80" 
                alt="Call Center Training" 
                className="absolute inset-0 w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-essence-blue via-transparent to-transparent md:bg-gradient-to-r md:from-essence-blue md:to-transparent"></div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

const AboutSection = () => {
  const values = [
    { icon: <ShieldCheck />, title: "Profissionalismo", desc: "Ética e rigor em cada projecto." },
    { icon: <Lightbulb />, title: "Inovação", desc: "Sempre à frente das tendências." },
    { icon: <Target />, title: "Resultados", desc: "Foco total no crescimento do cliente." },
    { icon: <Heart />, title: "Impacto Social", desc: "Transformando a realidade local." }
  ];

  return (
    <section id="sobre" className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-12 lg:gap-16 items-center mb-24">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="text-center md:text-left"
          >
            <h2 className="section-title md:text-left mb-8">Sobre a ESSENCE</h2>
            <div className="space-y-8">
              <div>
                <h4 className="text-xl font-bold text-essence-orange mb-3 flex items-center gap-2">
                  <Target size={24} /> Missão
                </h4>
                <p className="text-gray-600 leading-relaxed">
                  Fortalecer a presença digital de empresas e apoiar o desenvolvimento profissional de indivíduos, criando oportunidades reais de crescimento e empregabilidade em Moçambique.
                </p>
              </div>
              <div>
                <h4 className="text-xl font-bold text-essence-orange mb-3 flex items-center gap-2">
                  <Award size={24} /> Visão
                </h4>
                <p className="text-gray-600 leading-relaxed">
                  Tornar-se uma referência em soluções digitais e desenvolvimento profissional em Moçambique, expandindo o impacto e a qualidade dos serviços prestados.
                </p>
              </div>
            </div>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-12 md:mt-0"
          >
            {values.map((value, idx) => (
              <div key={idx} className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
                <div className="text-essence-orange mb-4">{value.icon}</div>
                <h5 className="font-bold text-essence-blue mb-2">{value.title}</h5>
                <p className="text-xs text-gray-500">{value.desc}</p>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

const SocialProof = () => {
  const stats = [
    { label: "Clientes Atendidos", value: "150+" },
    { label: "CVs Criados", value: "500+" },
    { label: "Alunos Formados", value: "200+" },
    { label: "Crescimento Médio", value: "45%" }
  ];

  const testimonials = [
    {
      name: "Maria Santos",
      role: "Empreendedora",
      text: "A ESSENCE transformou as redes sociais da minha loja. Em 3 meses, as vendas aumentaram significativamente."
    },
    {
      name: "João Langa",
      role: "Recém-licenciado",
      text: "Graças à consultoria de CV e LinkedIn, consegui o meu primeiro emprego em menos de um mês."
    }
  ];

  return (
    <section className="py-24 bg-essence-blue text-white overflow-hidden relative">
      <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
        <div className="absolute top-10 left-10 w-64 h-64 border-2 border-white rounded-full"></div>
        <div className="absolute bottom-10 right-10 w-96 h-96 border-2 border-white rounded-full"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid md:grid-cols-4 gap-8 mb-20">
          {stats.map((stat, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, scale: 0.5 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="text-center"
            >
              <p className="text-5xl font-bold text-essence-orange mb-2">{stat.value}</p>
              <p className="text-blue-200 uppercase tracking-widest text-sm">{stat.label}</p>
            </motion.div>
          ))}
        </div>

        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold mb-4">O que dizem nossos clientes</h2>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {testimonials.map((t, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, x: idx % 2 === 0 ? -30 : 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-white/10 backdrop-blur-sm p-8 rounded-3xl border border-white/10"
            >
              <div className="flex gap-1 text-essence-orange mb-4">
                {[...Array(5)].map((_, i) => <Star key={i} size={16} fill="currentColor" />)}
              </div>
              <p className="text-lg italic mb-6">"{t.text}"</p>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-essence-orange rounded-full flex items-center justify-center font-bold">
                  {t.name[0]}
                </div>
                <div>
                  <p className="font-bold">{t.name}</p>
                  <p className="text-sm text-blue-300">{t.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const ContactSection = () => {
  return (
    <section id="contacto" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="section-title text-left">Pronto para começar?</h2>
            <p className="text-gray-600 mb-10 text-lg">
              Entre em contacto connosco hoje mesmo e descubra como podemos ajudar o seu negócio ou a sua carreira a atingir o próximo nível.
            </p>

            <div className="space-y-6">
              <a href="https://wa.me/258873453569" className="flex items-center gap-4 p-6 bg-gray-50 rounded-2xl hover:bg-essence-orange/5 transition-colors group">
                <div className="w-12 h-12 bg-essence-orange text-white rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform">
                  <Phone size={24} />
                </div>
                <div>
                  <p className="text-sm text-gray-500">WhatsApp</p>
                  <p className="text-xl font-bold text-essence-blue">+258 873 453 569</p>
                </div>
              </a>

              <a href="mailto:essenceinfomz@gmail.com" className="flex items-center gap-4 p-6 bg-gray-50 rounded-2xl hover:bg-essence-blue/5 transition-colors group">
                <div className="w-12 h-12 bg-essence-blue text-white rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform">
                  <Mail size={24} />
                </div>
                <div>
                  <p className="text-sm text-gray-500">Email</p>
                  <p className="text-xl font-bold text-essence-blue">essenceinfomz@gmail.com</p>
                </div>
              </a>
            </div>

            <div className="mt-10 flex gap-4">
              <a href="#" className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center text-essence-blue hover:bg-essence-orange hover:text-white transition-all">
                <Instagram size={20} />
              </a>
              <a href="#" className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center text-essence-blue hover:bg-essence-orange hover:text-white transition-all">
                <Facebook size={20} />
              </a>
              <a href="#" className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center text-essence-blue hover:bg-essence-orange hover:text-white transition-all">
                <Linkedin size={20} />
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-gray-50 p-8 md:p-10 rounded-3xl border border-gray-100 shadow-lg"
          >
            <h3 className="text-2xl font-bold text-essence-blue mb-6">Solicitar Orçamento</h3>
            <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
              <div className="grid md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-sm font-semibold text-gray-700">Nome Completo</label>
                  <input type="text" className="w-full p-3 rounded-xl border border-gray-200 focus:border-essence-orange outline-none transition-all" placeholder="Seu nome" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-semibold text-gray-700">WhatsApp</label>
                  <input type="tel" className="w-full p-3 rounded-xl border border-gray-200 focus:border-essence-orange outline-none transition-all" placeholder="+258" />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-semibold text-gray-700">Serviço de Interesse</label>
                <select className="w-full p-3 rounded-xl border border-gray-200 focus:border-essence-orange outline-none transition-all bg-white">
                  <optgroup label="Marketing Digital">
                    <option>Criação de conteúdos</option>
                    <option>Gestão de redes sociais</option>
                    <option>Copywriting (Escrita persuasiva)</option>
                    <option>Tráfego Pago (Anúncios)</option>
                    <option>Estratégia Digital Completa</option>
                  </optgroup>
                  <optgroup label="Desenvolvimento de Carreira">
                    <option>Elaboração de CV Profissional</option>
                    <option>Otimização de LinkedIn</option>
                    <option>Preparação para Entrevistas</option>
                    <option>Coaching de Carreira</option>
                    <option>Treinamento: Call Center e Atendimento ao Cliente</option>
                  </optgroup>
                  <option>Outros</option>
                </select>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-semibold text-gray-700">Mensagem</label>
                <textarea className="w-full p-3 rounded-xl border border-gray-200 focus:border-essence-orange outline-none transition-all h-32" placeholder="Como podemos ajudar?"></textarea>
              </div>
              <button type="submit" className="w-full btn-primary py-4 text-lg">
                Enviar Solicitação
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-4 gap-12 mb-12">
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center gap-3 mb-6">
              <div className="relative w-10 h-10 bg-essence-orange rounded-lg flex items-center justify-center shadow-lg">
                <div className="w-6 h-6 relative">
                  <div className="absolute top-0 left-0 w-4 h-4 border-[3px] border-white rounded-sm"></div>
                  <div className="absolute bottom-0 right-0 w-4 h-4 border-[3px] border-white rounded-sm"></div>
                </div>
              </div>
              <div className="flex flex-col">
                <span className="font-black text-xl leading-none tracking-tighter">ESSENCE</span>
                <span className="text-[6px] font-bold tracking-[0.2em] uppercase text-white/70">CONSULTORIA & SERVIÇOS</span>
              </div>
            </div>
            <p className="text-gray-400 max-w-sm mb-6">
              Consultoria e Serviços especializados em Marketing Digital e Desenvolvimento de Carreira em Moçambique. Transformando o seu futuro hoje.
            </p>
            <p className="text-essence-orange font-bold">“O seu futuro começa aqui.”</p>
          </div>
          
          <div>
            <h4 className="font-bold mb-6 text-lg">Links Rápidos</h4>
            <ul className="space-y-3 text-gray-400">
              <li><a href="#home" className="hover:text-essence-orange transition-colors">Início</a></li>
              <li><a href="#marketing" className="hover:text-essence-orange transition-colors">Marketing Digital</a></li>
              <li><a href="#carreira" className="hover:text-essence-orange transition-colors">Carreira</a></li>
              <li><a href="#sobre" className="hover:text-essence-orange transition-colors">Sobre Nós</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold mb-6 text-lg">Legal</h4>
            <ul className="space-y-3 text-gray-400">
              <li><a href="#" className="hover:text-essence-orange transition-colors">Privacidade</a></li>
              <li><a href="#" className="hover:text-essence-orange transition-colors">Termos de Uso</a></li>
              <li><a href="#" className="hover:text-essence-orange transition-colors">FAQ</a></li>
            </ul>
          </div>
        </div>
        
        <div className="pt-8 border-t border-gray-800 text-center text-gray-500 text-sm">
          <p>© {new Date().getFullYear()} ESSENCE Consultoria e Serviços. Todos os direitos reservados.</p>
          <p className="mt-2">Desenvolvido com foco em resultados.</p>
        </div>
      </div>
    </footer>
  );
};

const FloatingWhatsApp = () => {
  return (
    <a
      href="https://wa.me/258873453569"
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-50 bg-green-500 text-white p-4 rounded-full shadow-2xl hover:bg-green-600 transition-all duration-300 transform hover:scale-110 flex items-center justify-center"
      aria-label="Falar no WhatsApp"
    >
      <MessageCircle size={32} />
      <span className="absolute -top-2 -left-2 flex h-4 w-4">
        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
        <span className="relative inline-flex rounded-full h-4 w-4 bg-green-500"></span>
      </span>
    </a>
  );
};

// --- Main App ---

export default function App() {
  return (
    <div className="min-h-screen selection:bg-essence-orange selection:text-white">
      <Navbar />
      <main>
        <Hero />
        <MarketingSection />
        <CareerSection />
        <AboutSection />
        <SocialProof />
        <ContactSection />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}
