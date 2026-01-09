import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ChevronDown, ChevronUp } from 'lucide-react';

interface FAQItemProps {
  question: string;
  answer: string;
  isOpen: boolean;
  onClick: () => void;
  delay: number;
}

const FAQItem: React.FC<FAQItemProps> = ({ question, answer, isOpen, onClick, delay }) => {
  return (
    <motion.div 
      className="border-b border-gray-200 last:border-b-0"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay }}
      viewport={{ once: true }}
    >
      <button
        className="flex justify-between items-center w-full py-4 text-left focus:outline-none"
        onClick={onClick}
      >
        <span className="font-medium text-lg text-primary">{question}</span>
        <span className="text-accent ml-4">
          {isOpen ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
        </span>
      </button>
      
      <div 
        className={`overflow-hidden transition-all duration-300 ${
          isOpen ? 'max-h-96 pb-4' : 'max-h-0'
        }`}
      >
        <p className="text-primary-light">{answer}</p>
      </div>
    </motion.div>
  );
};

const FAQ: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  
  const faqs = [
    {
      question: "Quais plataformas vocês gerenciam?",
      answer: "Gerenciamos campanhas em Google Ads, Meta Ads (Facebook e Instagram), LinkedIn Ads e TikTok Ads. A escolha das plataformas depende da estratégia definida para seu negócio e público-alvo."
    },
    {
      question: "Como funciona o investimento em mídia?",
      answer: "O investimento em mídia é separado do valor da agência. Você define um orçamento mínimo e máximo conforme sua capacidade, e nossa equipe gerencia esse investimento de forma otimizada para maximizar seus resultados. Em alguns planos, o investimento é ilimitado."
    },
    {
      question: "Quanto tempo leva para ver resultados?",
      answer: "Os primeiros resultados começam a aparecer entre 15 a 30 dias, dependendo da plataforma e da estratégia. Campanhas de busca (Google) tendem a mostrar resultados mais rápidos, enquanto campanhas de tráfego (Meta) podem levar um pouco mais para otimizar."
    },
    {
      question: "Vocês criam os criativos (imagens e vídeos)?",
      answer: "Sim! Nossos planos incluem designer gráfico para criativos estáticos e, nos planos superiores, também incluímos videomaker. Criamos materiais otimizados para cada plataforma, seguindo as melhores práticas de cada mídia."
    },
    {
      question: "Como funciona a comunicação e acompanhamento?",
      answer: "Você terá acesso via WhatsApp para comunicação rápida e reuniões pontuais ou estratégicas (dependendo do plano). Além disso, receberá relatórios detalhados de performance com métricas e análises das campanhas."
    },
    {
      question: "Posso mudar de plano durante o contrato?",
      answer: "Sim, é possível ajustar o plano conforme sua necessidade e crescimento. Entre em contato conosco para avaliar a melhor opção para seu momento de negócio."
    }
  ];

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="faq" className="py-16 md:py-24">
      <div className="container mx-auto px-4 md:px-6">
        <motion.div 
          className="text-center max-w-3xl mx-auto mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4">
            Perguntas <span className="text-accent">Frequentes</span>
          </h2>
          <div className="w-20 h-1 bg-accent mx-auto mb-6"></div>
          <p className="text-lg text-primary-light">
            Tire suas dúvidas sobre gestão de tráfego pago
          </p>
        </motion.div>
        
        <div className="max-w-3xl mx-auto bg-white rounded-lg shadow-soft p-6 md:p-8">
          {faqs.map((faq, index) => (
            <FAQItem 
              key={index}
              question={faq.question}
              answer={faq.answer}
              isOpen={openIndex === index}
              onClick={() => toggleFAQ(index)}
              delay={index * 0.1}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQ;
