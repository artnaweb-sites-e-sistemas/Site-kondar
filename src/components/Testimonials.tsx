import React from 'react';
import { motion } from 'framer-motion';
import { Quote } from 'lucide-react';

interface TestimonialProps {
  quote: string;
  author: string;
  company: string;
  delay: number;
}

const Testimonial: React.FC<TestimonialProps> = ({ quote, author, company, delay }) => {
  return (
    <motion.div 
      className="bg-white rounded-lg shadow-soft p-6 relative"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay }}
      viewport={{ once: true }}
    >
      <div className="absolute -top-3 -left-3">
        <Quote className="h-8 w-8 text-accent" />
      </div>
      <p className="text-primary-light italic mb-6 pt-4">"{quote}"</p>
      <div className="flex items-center">
        <div className="w-10 h-10 bg-secondary rounded-full flex items-center justify-center mr-3">
          <span className="text-accent font-bold">{author.charAt(0)}</span>
        </div>
        <div>
          <p className="font-semibold text-primary">{author}</p>
          <p className="text-sm text-primary-light">{company}</p>
        </div>
      </div>
    </motion.div>
  );
};

const Testimonials: React.FC = () => {
  const testimonials = [
    {
      quote: "Nossas vendas aumentaram 280% em apenas 3 meses. A gestão de tráfego da Kondar transformou nosso negócio digital.",
      author: "Rafael S.",
      company: "E-commerce de Moda",
      delay: 0
    },
    {
      quote: "A equipe é muito profissional e os resultados são mensuráveis. Conseguimos reduzir o CPA em 40% mantendo a qualidade dos leads.",
      author: "Ana L.",
      company: "Clínica Odontológica",
      delay: 0.2
    },
    {
      quote: "O investimento em tráfego pago passou a fazer sentido. Relatórios detalhados e otimização constante. Recomendo!",
      author: "Carlos M.",
      company: "Escola de Idiomas Online",
      delay: 0.4
    }
  ];

  return (
    <section id="depoimentos" className="py-16 md:py-24 bg-secondary">
      <div className="container mx-auto px-4 md:px-6">
        <motion.div 
          className="text-center max-w-3xl mx-auto mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4">
            O que nossos <span className="text-accent">clientes</span> dizem
          </h2>
          <div className="w-20 h-1 bg-accent mx-auto mb-6"></div>
          <p className="text-lg text-primary-light">
            Histórias reais de empresas que escalaram com nossa gestão de tráfego pago
          </p>
        </motion.div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <Testimonial 
              key={index}
              quote={testimonial.quote}
              author={testimonial.author}
              company={testimonial.company}
              delay={testimonial.delay}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
