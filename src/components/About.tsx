import { Card, CardContent } from '@/components/ui/card';
import { Palette, Heart, Zap, Users } from 'lucide-react';

const About = () => {
  const values = [
    {
      icon: <Palette className="h-8 w-8" />,
      title: 'Creative Excellence',
      description: 'Every design is crafted with attention to detail and artistic flair that makes your brand memorable.'
    },
    {
      icon: <Heart className="h-8 w-8" />,
      title: 'Passion-Driven',
      description: 'I pour my heart into every project, ensuring each design reflects your unique story and vision.'
    },
    {
      icon: <Zap className="h-8 w-8" />,
      title: 'Fast & Efficient',
      description: 'Quick turnarounds without compromising quality. I respect your time and deadlines.'
    },
    {
      icon: <Users className="h-8 w-8" />,
      title: 'Collaborative',
      description: 'Your input matters. I work closely with you to ensure the final result exceeds expectations.'
    }
  ];

  return (
    <section id="about" className="py-20 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            About <span className="gradient-text">Me</span>
          </h2>
          <p className="text-xl text-foreground/70 max-w-3xl mx-auto leading-relaxed">
            With over 5 years of experience in graphic design, I've had the joy of working with 
            amazing clients from startups to established brands, creating designs that not only 
            look beautiful but also drive results.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
          <div className="space-y-6">
            <h3 className="text-3xl font-bold text-foreground">
              Creating Designs That Tell Stories
            </h3>
            <p className="text-lg text-foreground/70 leading-relaxed">
              Hi there! I'm Sarah, a freelance graphic designer based in Portland. 
              My journey started with a simple love for colors and shapes, and has 
              evolved into a passion for helping businesses and individuals express 
              their unique identity through thoughtful design.
            </p>
            <p className="text-lg text-foreground/70 leading-relaxed">
              When I'm not designing, you'll find me exploring local coffee shops, 
              hiking in the beautiful Pacific Northwest, or experimenting with new 
              art techniques. I believe that inspiration comes from everywhere, 
              and I love bringing fresh perspectives to every project.
            </p>
            <div className="flex flex-wrap gap-3 pt-4">
              {['Adobe Creative Suite', 'Figma', 'Brand Identity', 'Web Design', 'Print Design', 'Illustration'].map((skill) => (
                <span 
                  key={skill}
                  className="px-4 py-2 bg-secondary/50 text-secondary-foreground rounded-full text-sm border border-secondary"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>

          <div className="relative">
            <div className="w-full h-96 bg-gradient-to-br from-primary/20 via-secondary/20 to-accent/20 rounded-3xl flex items-center justify-center">
              <div className="text-center">
                <div className="w-32 h-32 bg-primary/30 rounded-full mx-auto mb-4 flex items-center justify-center">
                  <Palette className="h-16 w-16 text-primary" />
                </div>
                <p className="text-foreground/60 text-lg">Professional Photo Coming Soon</p>
              </div>
            </div>
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {values.map((value, index) => (
            <Card key={index} className="border-0 shadow-[var(--shadow-soft)] hover:shadow-[var(--shadow-hover)] transition-all duration-300 hover:scale-105 bg-gradient-to-b from-card to-card/50">
              <CardContent className="p-6 text-center">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4 text-primary">
                  {value.icon}
                </div>
                <h4 className="text-xl font-semibold mb-3 text-foreground">
                  {value.title}
                </h4>
                <p className="text-foreground/70 leading-relaxed">
                  {value.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;