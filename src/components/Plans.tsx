import React from 'react';
import { motion } from 'framer-motion';
import { Check, TrendingUp, Users, Rocket, Sparkles } from 'lucide-react';

interface PlanFeature {
  text: string;
}

interface Plan {
  name: string;
  icon: React.ReactNode;
  description: string;
  features: PlanFeature[];
  highlight?: boolean;
  delay: number;
}

const Plans: React.FC = () => {
  const plans: Plan[] = [
    {
      name: 'Tráfego Start',
      icon: <TrendingUp className="h-6 w-6 text-white" />,
      description: 'Ideal para empresas que estão começando sua jornada em tráfego pago',
      features: [
        { text: 'Gestão de tráfego em até 1 mídia (Google ou Meta)' },
        { text: 'Criação e otimização de campanhas' },
        { text: 'Monitoramento de orçamento e pagamentos' },
        { text: 'Comunicação via WhatsApp e reuniões pontuais' },
        { text: 'Landing Page Fast e copywriter conforme necessidade' },
        { text: 'Acesso à plataforma Blue Academy' },
      ],
      delay: 0
    },
    {
      name: 'Squad Pro Mídias',
      icon: <Users className="h-6 w-6 text-white" />,
      description: 'Solução completa com equipe dedicada para maximizar seus resultados',
      features: [
        { text: 'Gestão de tráfego em até 2 mídias (Google, Meta, LinkedIn ou TikTok)' },
        { text: 'Head de estratégia e gestor de projetos' },
        { text: 'Designer gráfico para criativos estáticos' },
        { text: 'Copywriter e Landing Page Fast (a cada 4 meses, conforme necessidade)' },
        { text: 'Social Media com 2 posts por semana' },
        { text: 'Relatórios, reuniões e suporte via WhatsApp' },
        { text: 'Acesso à Blue Academy' },
        { text: 'Gravação para clientes locais (Salvador/BA e Região metropolitana)' },
      ],
      highlight: true,
      delay: 0.2
    },
    {
      name: 'Squad Master',
      icon: <Rocket className="h-6 w-6 text-white" />,
      description: 'Plano máximo com investimento ilimitado e equipe completa dedicada',
      features: [
        { text: 'Gestão de tráfego em até 4 mídias (Google, Meta, LinkedIn e TikTok)' },
        { text: 'Investimento em mídia ilimitado' },
        { text: 'Head de estratégia dedicado' },
        { text: 'Copywriter e Landing Page Fast mensal' },
        { text: 'Designer gráfico e videomaker' },
        { text: 'Social Media com 5 posts por semana e planejamento mensal' },
        { text: 'Consultoria de mídias sociais' },
        { text: 'Consultoria comercial' },
        { text: 'Relatórios, reuniões estratégicas e suporte contínuo' },
        { text: 'Acesso à Blue Academy' },
        { text: 'Gravação para clientes locais (Salvador/BA e Região metropolitana)' },
      ],
      delay: 0.4
    }
  ];

  return (
    <section id="planos" className="py-16 md:py-24 bg-gradient-to-b from-secondary to-white relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-accent opacity-5 rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-accent opacity-5 rounded-full blur-3xl"></div>
      
      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <motion.div 
          className="text-center max-w-3xl mx-auto mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4">
            Nossos <span className="text-accent">Planos</span>
          </h2>
          <div className="w-20 h-1 bg-accent mx-auto mb-6"></div>
          <p className="text-lg text-primary-light">
            Escolha o plano ideal para escalar seu negócio com tráfego pago de alta performance
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 max-w-7xl mx-auto">
          {plans.map((plan, index) => (
            <motion.div
              key={index}
              className={`relative rounded-2xl shadow-lg transition-all duration-300 flex flex-col h-full ${
                plan.highlight 
                  ? 'bg-gradient-to-br from-[#027A47] via-[#035A36] to-[#023C24] text-white transform md:scale-105 md:-translate-y-2' 
                  : 'bg-white'
              }`}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: plan.delay }}
              viewport={{ once: true }}
              whileHover={{ scale: plan.highlight ? 1.03 : 1.02, y: plan.highlight ? -4 : -2 }}
            >
              {plan.highlight && (
                <>
                  {/* Shine effect */}
                  <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-white to-transparent opacity-30"></div>
                  
                  {/* Popular badge */}
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 bg-white text-[#027A47] px-6 py-2 rounded-full shadow-lg font-bold text-sm flex items-center gap-2">
                    <Sparkles className="h-4 w-4 text-[#027A47]" />
                    Mais Popular
                  </div>
                </>
              )}

              <div className={`p-8 flex flex-col flex-grow ${plan.highlight ? 'pt-12' : 'pt-8'}`}>
                {/* Icon */}
                <div className={`mb-6 w-fit p-4 rounded-2xl flex items-center justify-center ${
                  plan.highlight 
                    ? 'bg-white bg-opacity-20 backdrop-blur-sm' 
                    : 'bg-gradient-to-br from-accent to-accent-dark'
                }`}>
                  {plan.icon}
                </div>

                {/* Title */}
                <h3 className={`text-2xl md:text-3xl font-bold mb-3 ${
                  plan.highlight ? 'text-white' : 'text-primary'
                }`}>
                  {plan.name}
                </h3>

                {/* Description */}
                <p className={`mb-8 text-sm leading-relaxed ${
                  plan.highlight ? 'text-white' : 'text-primary-light'
                }`}>
                  {plan.description}
                </p>

                {/* Features */}
                <div className="mb-8 flex-grow">
                  <h4 className={`text-xs font-bold uppercase tracking-wider mb-5 ${
                    plan.highlight ? 'text-white' : 'text-primary'
                  }`}>
                    Entregáveis
                  </h4>
                  <ul className="space-y-3">
                    {plan.features.map((feature, featureIndex) => (
                      <motion.li 
                        key={featureIndex} 
                        className="flex items-start"
                        initial={{ opacity: 0, x: -10 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.3, delay: plan.delay + (featureIndex * 0.05) }}
                        viewport={{ once: true }}
                      >
                        <Check className={`h-5 w-5 mr-3 flex-shrink-0 mt-0.5 ${
                          plan.highlight ? 'text-white' : 'text-accent'
                        }`} />
                        <span className={`text-sm leading-relaxed ${
                          plan.highlight ? 'text-white' : 'text-primary-light'
                        }`}>
                          {feature.text}
                        </span>
                      </motion.li>
                    ))}
                  </ul>
                </div>

                {/* CTA Button - sempre no rodapé */}
                <motion.a
                  href={`https://wa.me/5571991252935?text=Ol%C3%A1%2C%20gostaria%20de%20saber%20mais%20sobre%20o%20plano%20${encodeURIComponent(plan.name)}`}
                  className={`block w-full text-center py-4 px-6 rounded-xl font-semibold transition-all duration-300 shadow-lg mt-auto ${
                    plan.highlight
                      ? 'bg-white text-[#027A47] hover:bg-gray-50 hover:shadow-xl'
                      : 'bg-gradient-to-r from-accent to-accent-dark text-white hover:from-accent-dark hover:to-accent hover:shadow-xl'
                  }`}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  Solicitar Informações
                </motion.a>
              </div>

              {/* Bottom accent for highlighted plan */}
              {plan.highlight && (
                <div className="absolute bottom-0 left-0 right-0 h-2 bg-white bg-opacity-20 rounded-b-2xl"></div>
              )}
            </motion.div>
          ))}
        </div>

        <motion.div 
          className="mt-12 text-center max-w-2xl mx-auto bg-white rounded-xl p-6 shadow-md border border-gray-100"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.6 }}
          viewport={{ once: true }}
        >
          <p className="text-primary font-medium text-sm mb-2 flex items-center justify-center gap-2">
            <Sparkles className="h-4 w-4 text-accent" />
            Todos os planos incluem investimento em anúncios conforme seu orçamento
          </p>
          <p className="text-primary-light text-xs">
            Valores e condições de investimento em mídia podem variar. Entre em contato para um orçamento personalizado.
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default Plans;
