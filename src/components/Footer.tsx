import { Heart, Coffee } from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="py-12 px-4 bg-gradient-to-t from-card/50 to-transparent">
      <div className="max-w-7xl mx-auto">
        <div className="text-center space-y-4">
          <div className="text-2xl font-bold gradient-text">
            Sarah Chen
          </div>
          
          <p className="text-foreground/70 max-w-md mx-auto leading-relaxed">
            Freelance Graphic Designer creating beautiful, meaningful designs 
            that tell your story and connect with your audience.
          </p>
          
          <div className="flex items-center justify-center space-x-2 text-foreground/60">
            <span>Made with</span>
            <Heart className="h-4 w-4 text-primary fill-current" />
            <span>and lots of</span>
            <Coffee className="h-4 w-4 text-primary" />
            <span>in Portland, OR</span>
          </div>
          
          <div className="border-t border-primary/20 pt-6">
            <p className="text-foreground/50 text-sm">
              © {currentYear} Sarah Chen Design. All rights reserved. ✨
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;