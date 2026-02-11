import { Link } from 'react-router';
import { Hero } from '@/components/sections/Hero';
import { PropertyCard } from '@/components/composite/PropertyCard';
import { Button } from '@/components/ui/Button';
import { properties } from '@/lib/data/mockData';
import { ArrowRight, Building2, Shield, Award, TrendingUp } from 'lucide-react';
import { motion } from 'motion/react';

export function HomePage() {
  // Get featured properties (highest priced, for sale)
  const featuredProperties = properties
    .filter(p => p.status === 'For Sale')
    .sort((a, b) => b.price - a.price)
    .slice(0, 6);
  
  const features = [
    {
      icon: Building2,
      title: 'Premium Properties',
      description: 'Curated selection of the finest luxury estates and properties worldwide',
    },
    {
      icon: Shield,
      title: 'Trusted Service',
      description: 'Over 20 years of excellence in luxury real estate transactions',
    },
    {
      icon: Award,
      title: 'Expert Agents',
      description: 'Award-winning team of experienced real estate professionals',
    },
    {
      icon: TrendingUp,
      title: 'Market Insights',
      description: 'In-depth market analysis and investment advisory services',
    },
  ];
  
  return (
    <div>
      {/* Hero Section */}
      <Hero />
      
      {/* Featured Properties */}
      <section id="featured" className="py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="text-accent uppercase tracking-[0.2em] text-sm font-medium mb-3"
            >
              Featured Listings
            </motion.p>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="text-fluid-3xl font-serif mb-4"
            >
              Exclusive Properties
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="text-muted-foreground max-w-2xl mx-auto"
            >
              Discover our handpicked selection of the most prestigious properties available
            </motion.p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
            {featuredProperties.map((property, index) => (
              <PropertyCard key={property.id} property={property} index={index} />
            ))}
          </div>
          
          <div className="text-center">
            <Link to="/properties">
              <Button variant="accent" size="lg">
                View All Properties
                <ArrowRight className="w-5 h-5" />
              </Button>
            </Link>
          </div>
        </div>
      </section>
      
      {/* Features Section */}
      <section className="py-20 bg-secondary/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-fluid-3xl font-serif mb-4"
            >
              Why Choose LuxEstate
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-muted-foreground max-w-2xl mx-auto"
            >
              Experience the difference with our comprehensive luxury real estate services
            </motion.p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="text-center p-6 bg-card rounded-lg hover:shadow-lg transition-shadow"
              >
                <div className="w-16 h-16 mx-auto mb-4 bg-accent/10 rounded-full flex items-center justify-center">
                  <feature.icon className="w-8 h-8 text-accent" />
                </div>
                <h3 className="text-xl font-semibold mb-3">{feature.title}</h3>
                <p className="text-muted-foreground">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
      
      {/* CTA Section */}
      <section className="py-20 bg-primary text-primary-foreground">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-fluid-3xl font-serif mb-6"
          >
            Ready to Find Your Dream Home?
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-xl mb-8 text-primary-foreground/80"
          >
            Connect with our expert agents and start your journey to luxury living today
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <Link to="/contact">
              <Button variant="accent" size="lg">
                Get Started
              </Button>
            </Link>
            <Link to="/agents">
              <Button
                variant="outline"
                size="lg"
                className="bg-white/10 border-white/20 text-white hover:bg-white/20"
              >
                Meet Our Agents
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
