import { Card, CardContent } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Star } from 'lucide-react';

const Testimonials = () => {
  const testimonials = [
    {
      id: 1,
      name: 'Emily Rodriguez',
      role: 'Marketing Director',
      company: 'GreenLeaf Organics',
      avatar: '/api/placeholder/64/64',
      rating: 5,
      text: "Sarah transformed our brand identity completely! Her creative vision and attention to detail exceeded our expectations. Our new branding has helped us connect with our audience in ways we never thought possible."
    },
    {
      id: 2,
      name: 'Michael Chen',
      role: 'Founder',
      company: 'TechFlow Solutions',
      avatar: '/api/placeholder/64/64',
      rating: 5,
      text: "Working with Sarah was an absolute pleasure. She understood our vision immediately and created a website design that perfectly represents our innovative approach. Highly recommended!"
    },
    {
      id: 3,
      name: 'Jessica Thompson',
      role: 'Event Planner',
      company: 'Elegant Affairs',
      avatar: '/api/placeholder/64/64',
      rating: 5,
      text: "Sarah's design work for our wedding invitation suite was simply stunning. She captured the elegance and romance we wanted perfectly. Our clients were absolutely thrilled!"
    },
    {
      id: 4,
      name: 'David Park',
      role: 'CEO',
      company: 'FitLife App',
      avatar: '/api/placeholder/64/64',
      rating: 5,
      text: "The branding Sarah created for our fitness app is energetic and motivating - exactly what we needed. Her work has been instrumental in our app's success in the marketplace."
    },
    {
      id: 5,
      name: 'Sophie Williams',
      role: 'Author',
      company: 'Independent',
      avatar: '/api/placeholder/64/64',
      rating: 5,
      text: "Sarah's illustrations for my children's book brought my characters to life in the most beautiful way. She's incredibly talented and a joy to work with. Can't wait for our next project!"
    },
    {
      id: 6,
      name: 'Robert Anderson',
      role: 'Marketing Manager',
      company: 'Bloom Cafe',
      avatar: '/api/placeholder/64/64',
      rating: 5,
      text: "Our complete rebrand with Sarah has been a game-changer. Sales have increased by 40% since launching our new identity. Her work is not just beautiful, but strategic and effective."
    }
  ];

  const renderStars = (rating: number) => {
    return Array.from({ length: rating }, (_, i) => (
      <Star key={i} className="h-4 w-4 fill-yellow-400 text-yellow-400" />
    ));
  };

  return (
    <section id="testimonials" className="py-20 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            What My <span className="gradient-text">Clients</span> Say
          </h2>
          <p className="text-xl text-foreground/70 max-w-3xl mx-auto leading-relaxed">
            I'm proud to have worked with amazing clients who've trusted me with their 
            vision. Here's what they have to say about our collaborations.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial) => (
            <Card key={testimonial.id} className="border-0 shadow-[var(--shadow-soft)] hover:shadow-[var(--shadow-hover)] transition-all duration-300 hover:scale-105 bg-gradient-to-b from-card to-card/80">
              <CardContent className="p-6">
                <div className="flex items-center mb-4">
                  {renderStars(testimonial.rating)}
                </div>
                
                <blockquote className="text-foreground/80 mb-6 leading-relaxed italic">
                  "{testimonial.text}"
                </blockquote>
                
                <div className="flex items-center">
                  <Avatar className="h-12 w-12 mr-4 border-2 border-primary/20">
                    <AvatarImage src={testimonial.avatar} alt={testimonial.name} />
                    <AvatarFallback className="bg-primary/10 text-primary">
                      {testimonial.name.split(' ').map(n => n[0]).join('')}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <div className="font-semibold text-foreground">
                      {testimonial.name}
                    </div>
                    <div className="text-sm text-foreground/60">
                      {testimonial.role}
                    </div>
                    <div className="text-sm text-primary">
                      {testimonial.company}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center mt-16">
          <div className="inline-block bg-gradient-to-r from-primary/10 via-secondary/10 to-accent/10 rounded-full p-8 border border-primary/20">
            <p className="text-2xl md:text-3xl font-bold text-foreground mb-2">
              Ready to work together?
            </p>
            <p className="text-foreground/70 text-lg">
              Let's create something amazing for your brand!
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;