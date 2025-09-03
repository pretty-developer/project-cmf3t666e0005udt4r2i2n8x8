import { Button } from '@/components/ui/button';
import { ArrowRight, Download } from 'lucide-react';

const Hero = () => {
  const scrollToPortfolio = () => {
    const element = document.querySelector('#portfolio');
    element?.scrollIntoView({ behavior: 'smooth' });
  };

  const scrollToContact = () => {
    const element = document.querySelector('#contact');
    element?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="home" className="min-h-screen flex items-center justify-center px-4 pt-20">
      <div className="max-w-4xl mx-auto text-center">
        <div className="mb-8">
          <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
            Hi, I'm <span className="gradient-text">Sarah</span>
          </h1>
          <h2 className="text-2xl md:text-3xl text-foreground/80 mb-6 font-light">
            Freelance Graphic Designer
          </h2>
          <p className="text-lg md:text-xl text-foreground/70 mb-8 max-w-2xl mx-auto leading-relaxed">
            I create beautiful, meaningful designs that tell your story and connect with your audience. 
            Let's bring your vision to life with creative solutions that stand out.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
          <Button 
            onClick={scrollToPortfolio}
            size="lg" 
            className="bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-6 text-lg rounded-full shadow-[var(--shadow-soft)] hover:shadow-[var(--shadow-hover)] transition-all duration-300 transform hover:scale-105"
          >
            View My Work
            <ArrowRight className="ml-2 h-5 w-5" />
          </Button>
          
          <Button 
            onClick={scrollToContact}
            variant="outline" 
            size="lg" 
            className="px-8 py-6 text-lg rounded-full border-2 border-primary/30 hover:border-primary hover:bg-primary/5 transition-all duration-300"
          >
            Get In Touch
            <Download className="ml-2 h-5 w-5" />
          </Button>
        </div>

        {/* Floating Elements */}
        <div className="relative">
          <div className="absolute -top-20 -left-20 w-32 h-32 bg-primary/20 rounded-full blur-xl animate-pulse"></div>
          <div className="absolute -bottom-20 -right-20 w-40 h-40 bg-accent/20 rounded-full blur-xl animate-pulse delay-1000"></div>
          <div className="absolute top-10 right-10 w-20 h-20 bg-secondary/30 rounded-full blur-lg animate-pulse delay-500"></div>
        </div>
      </div>
    </section>
  );
};

export default Hero;