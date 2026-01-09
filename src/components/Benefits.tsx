import React from 'react';
import { motion } from 'framer-motion';
import { TrendingUp, Target, BarChart3, Zap, Users, Shield } from 'lucide-react';

interface BenefitProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  delay: number;
}

const Benefit: React.FC<BenefitProps> = ({ icon, title, description, delay }) => {
  return (
    <motion.div 
      className="flex flex-col items-start p-6 bg-white rounded-lg shadow-soft"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: delay }}
      viewport={{ once: true }}
    >
      <div className="bg-secondary p-3 rounded-full mb-4">
        {icon}
      </div>
      <h3 className="text-xl font-semibold mb-3 text-primary">{title}</h3>
      <p className="text-primary-light">{description}</p>
    </motion.div>
  );
};

const Benefits: React.FC = () => {
  const benefits = [
    {
      icon: <TrendingUp className="h-6 w-6 text-accent" />,
      title: "Resultados Comprovados",
      description: "Aumento médio de 350% em conversões com estratégias testadas e otimizadas para cada mídia.",
      delay: 0
    },
    {
      icon: <Target className="h-6 w-6 text-accent" />,
      title: "Segmentação Precisa",
      description: "Alcance o público certo no momento certo com campanhas segmentadas e estratégias personalizadas.",
      delay: 0.1
    },
    {
      icon: <BarChart3 className="h-6 w-6 text-accent" />,
      title: "Análise em Tempo Real",
      description: "Acompanhe métricas detalhadas, ROI e performance com relatórios completos e reuniões estratégicas.",
      delay: 0.2
    },
    {
      icon: <Zap className="h-6 w-6 text-accent" />,
      title: "Criativos de Alta Performance",
      description: "Designer gráfico e videomaker profissionais criando materiais que convertem em cada plataforma.",
      delay: 0.3
    },
    {
      icon: <Users className="h-6 w-6 text-accent" />,
      title: "Equipe Dedicada",
      description: "Head de estratégia, gestor de projetos e especialistas trabalhando exclusivamente para seu sucesso.",
      delay: 0.4
    },
    {
      icon: <Shield className="h-6 w-6 text-accent" />,
      title: "Gestão de Orçamento",
      description: "Controle total sobre investimento em mídia, com monitoramento e otimização contínua dos gastos.",
      delay: 0.5
    }
  ];

  return (
    <section id="beneficios" className="py-16 md:py-24 bg-secondary">
      <div className="container mx-auto px-4 md:px-6">
        <motion.div 
          className="text-center max-w-3xl mx-auto mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4">
            Por que escolher a <span className="text-accent">Kondar</span>?
          </h2>
          <div className="w-20 h-1 bg-accent mx-auto mb-6"></div>
          <p className="text-lg text-primary-light">
            Gestão profissional de tráfego pago com foco em resultados e crescimento sustentável
          </p>
        </motion.div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {benefits.map((benefit, index) => (
            <Benefit 
              key={index}
              icon={benefit.icon}
              title={benefit.title}
              description={benefit.description}
              delay={benefit.delay}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Benefits;
