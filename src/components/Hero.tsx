import React from 'react';
import { motion } from 'framer-motion';
import { TrendingUp, BarChart3, Target } from 'lucide-react';

const Hero: React.FC = () => {
  return (
    <section className="pt-24 pb-16 md:pt-32 md:pb-24 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute top-0 right-0 w-1/3 h-full bg-secondary opacity-50 -skew-x-12 transform translate-x-1/3"></div>
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-accent opacity-5 rounded-full transform -translate-x-1/4 translate-y-1/4"></div>
      
      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="flex flex-col lg:flex-row items-center">
          <motion.div 
            className="w-full lg:w-1/2 mb-10 lg:mb-0"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold leading-tight text-primary mb-6">
              Gestão de <span className="text-accent">Tráfego Pago</span> que escala seu negócio
            </h1>
            
            <p className="text-lg md:text-xl text-primary-light mb-8 max-w-xl">
              Maximize seus resultados com campanhas estratégicas em Google, Meta, LinkedIn e TikTok. 
              Equipe especializada, criativos de alta performance e análise de dados em tempo real.
            </p>

            <div className="flex flex-wrap gap-4 mb-8">
              <div className="flex items-center text-primary-light">
                <TrendingUp className="h-5 w-5 text-accent mr-2" />
                <span className="text-sm">Resultados Mensuráveis</span>
              </div>
              <div className="flex items-center text-primary-light">
                <BarChart3 className="h-5 w-5 text-accent mr-2" />
                <span className="text-sm">ROI Otimizado</span>
              </div>
              <div className="flex items-center text-primary-light">
                <Target className="h-5 w-5 text-accent mr-2" />
                <span className="text-sm">Múltiplas Mídias</span>
              </div>
            </div>
            
            <motion.a 
              href="https://wa.me/5571991252935?text=Ol%C3%A1%2C%20gostaria%20de%20saber%20mais%20sobre%20gest%C3%A3o%20de%20tr%C3%A1fego%20pago"
              className="inline-flex items-center bg-accent hover:bg-accent-dark text-white font-medium px-6 py-3 rounded-md transition-colors duration-300 text-lg shadow-sm"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <span className="mr-2">🚀</span> Fale com um Especialista
            </motion.a>
          </motion.div>
          
          <motion.div 
            className="w-full lg:w-1/2 pl-0 lg:pl-10"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <div className="relative bg-white rounded-xl shadow-soft p-6 md:p-8">
              {/* Estatísticas de Performance */}
              <div className="space-y-6">
                <div className="text-center mb-6">
                  <div className="text-4xl font-bold text-accent mb-2">+350%</div>
                  <p className="text-primary-light">Aumento médio de conversões</p>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div className="bg-secondary p-4 rounded-lg text-center">
                    <div className="text-lg font-bold text-primary">Google Ads</div>
                  </div>
                  <div className="bg-secondary p-4 rounded-lg text-center">
                    <div className="text-lg font-bold text-primary">Meta Ads</div>
                  </div>
                  <div className="bg-secondary p-4 rounded-lg text-center">
                    <div className="text-lg font-bold text-primary">LinkedIn Ads</div>
                  </div>
                  <div className="bg-secondary p-4 rounded-lg text-center">
                    <div className="text-lg font-bold text-primary">TikTok Ads</div>
                  </div>
                </div>

                <div className="bg-accent bg-opacity-10 p-4 rounded-lg border-l-4 border-accent">
                  <p className="text-sm text-primary font-medium">
                    ✓ Gestão completa de campanhas<br/>
                    ✓ Criativos profissionais<br/>
                    ✓ Análise e otimização contínua<br/>
                    ✓ Relatórios detalhados
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
