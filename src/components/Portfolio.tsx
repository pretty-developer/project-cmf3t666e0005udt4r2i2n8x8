import { useState } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { ExternalLink, Eye } from 'lucide-react';

const Portfolio = () => {
  const [filter, setFilter] = useState('All');

  const categories = ['All', 'Branding', 'Web Design', 'Print', 'Illustration'];

  const projects = [
    {
      id: 1,
      title: 'Bloom Cafe Brand Identity',
      category: 'Branding',
      image: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?w=600&h=400&fit=crop',
      description: 'Complete brand identity for a local organic cafe including logo, business cards, and packaging design.',
      tags: ['Logo Design', 'Brand Guide', 'Packaging']
    },
    {
      id: 2,
      title: 'Tech Startup Website',
      category: 'Web Design',
      image: 'https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?w=600&h=400&fit=crop',
      description: 'Modern, user-friendly website design for an innovative AI startup company.',
      tags: ['UI/UX', 'Responsive', 'Modern']
    },
    {
      id: 3,
      title: 'Annual Report Design',
      category: 'Print',
      image: 'https://images.unsplash.com/photo-1586281380349-632531db7ed4?w=600&h=400&fit=crop',
      description: 'Clean and professional annual report layout with infographics and data visualization.',
      tags: ['Layout', 'Infographics', 'Corporate']
    },
    {
      id: 4,
      title: 'Custom Illustrations',
      category: 'Illustration',
      image: 'https://images.unsplash.com/photo-1513475382585-d06e58bcb0e0?w=600&h=400&fit=crop',
      description: 'Whimsical character illustrations for a children\'s book and educational materials.',
      tags: ['Digital Art', 'Characters', 'Children\'s Book']
    },
    {
      id: 5,
      title: 'Fitness App Branding',
      category: 'Branding',
      image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=600&h=400&fit=crop',
      description: 'Energetic brand identity for a fitness app including app icons and marketing materials.',
      tags: ['App Design', 'Sports', 'Energetic']
    },
    {
      id: 6,
      title: 'Wedding Invitations',
      category: 'Print',
      image: 'https://images.unsplash.com/photo-1519741497674-611481863552?w=600&h=400&fit=crop',
      description: 'Elegant wedding invitation suite with custom typography and floral elements.',
      tags: ['Typography', 'Elegant', 'Wedding']
    }
  ];

  const filteredProjects = filter === 'All' ? projects : projects.filter(p => p.category === filter);

  return (
    <section id="portfolio" className="py-20 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            My <span className="gradient-text">Portfolio</span>
          </h2>
          <p className="text-xl text-foreground/70 max-w-3xl mx-auto leading-relaxed mb-12">
            Here's a collection of projects I've worked on recently. Each piece represents 
            a unique challenge and creative solution tailored to my clients' needs.
          </p>

          {/* Filter Buttons */}
          <div className="flex flex-wrap justify-center gap-3 mb-12">
            {categories.map((category) => (
              <Button
                key={category}
                onClick={() => setFilter(category)}
                variant={filter === category ? "default" : "outline"}
                className={`rounded-full px-6 py-2 transition-all duration-300 ${
                  filter === category 
                    ? 'bg-primary text-primary-foreground shadow-[var(--shadow-soft)]' 
                    : 'hover:bg-primary/5 hover:border-primary'
                }`}
              >
                {category}
              </Button>
            ))}
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((project) => (
            <Card key={project.id} className="group overflow-hidden border-0 shadow-[var(--shadow-soft)] hover:shadow-[var(--shadow-hover)] transition-all duration-500 hover:scale-105 bg-gradient-to-b from-card to-card/80">
              <div className="relative overflow-hidden">
                <img 
                  src={project.image} 
                  alt={project.title}
                  className="w-full h-48 object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/50 transition-all duration-300 flex items-center justify-center opacity-0 group-hover:opacity-100">
                  <div className="flex gap-2">
                    <Button size="sm" className="bg-white/20 hover:bg-white/30 text-white border-white/20 rounded-full">
                      <Eye className="h-4 w-4 mr-1" />
                      View
                    </Button>
                    <Button size="sm" className="bg-white/20 hover:bg-white/30 text-white border-white/20 rounded-full">
                      <ExternalLink className="h-4 w-4 mr-1" />
                      Live
                    </Button>
                  </div>
                </div>
              </div>
              <CardContent className="p-6">
                <div className="mb-3">
                  <Badge variant="secondary" className="bg-primary/10 text-primary border-primary/20">
                    {project.category}
                  </Badge>
                </div>
                <h3 className="text-xl font-semibold mb-3 text-foreground">
                  {project.title}
                </h3>
                <p className="text-foreground/70 mb-4 leading-relaxed">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span 
                      key={tag}
                      className="px-3 py-1 bg-secondary/50 text-secondary-foreground rounded-full text-xs border border-secondary"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Portfolio;