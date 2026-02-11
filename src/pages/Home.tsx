import { Header } from '../components/Header';
import { Hero } from '../components/Hero';
import { Footer } from '../components/Footer';
import { motion } from 'motion/react';
import { Button } from '../components/ui/Button';
import { PropertyCard } from '../components/PropertyCard';
import { ArrowRight, Award, Users, TrendingUp, Shield } from 'lucide-react';
import { getFeaturedProperties } from '../lib/data';
import { useNavigate } from 'react-router';

export function Home() {
  const navigate = useNavigate();
  const featuredProperties = getFeaturedProperties(6);

  const features = [
    {
      icon: Award,
      title: 'Curated Excellence',
      description: 'Every property hand-selected for exceptional quality, location, and value.',
    },
    {
      icon: Users,
      title: 'Expert Guidance',
      description: 'Seasoned professionals with deep market knowledge and proven track records.',
    },
    {
      icon: TrendingUp,
      title: 'Market Intelligence',
      description: 'Data-driven insights and real-time market analysis for informed decisions.',
    },
    {
      icon: Shield,
      title: 'Trusted Service',
      description: 'Uncompromising integrity and confidentiality throughout your journey.',
    },
  ];

  return (
    <div className="min-h-screen">
      <Header />
      <Hero />

      {/* Featured Properties Section */}
      <section className="py-24 bg-white">
        <div className="container-default">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-5xl font-bold mb-4">Featured Properties</h2>
            <p className="text-xl text-[var(--color-muted)] max-w-2xl mx-auto">
              Explore our handpicked selection of the most prestigious properties
              available today.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
            {featuredProperties.map((property, index) => (
              <PropertyCard key={property.id} property={property} index={index} />
            ))}
          </div>

          <div className="text-center">
            <Button
              variant="outline"
              size="lg"
              onClick={() => navigate('/properties')}
            >
              View All Properties
              <ArrowRight className="w-5 h-5" />
            </Button>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 bg-[var(--color-mist)]">
        <div className="container-default">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-5xl font-bold mb-4">The Luxe Difference</h2>
            <p className="text-xl text-[var(--color-muted)] max-w-2xl mx-auto">
              Experience a new standard of real estate excellence
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="text-center group"
              >
                <div className="w-16 h-16 mx-auto mb-6 bg-[var(--color-gold)] flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                  <feature.icon className="w-8 h-8 text-[var(--color-obsidian)]" />
                </div>
                <h3 className="text-xl font-semibold mb-3">{feature.title}</h3>
                <p className="text-[var(--color-muted)] leading-relaxed">
                  {feature.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-[var(--color-obsidian)] text-white">
        <div className="container-default">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-4xl mx-auto text-center"
          >
            <h2 className="text-5xl font-bold mb-6">
              Ready to Find Your Dream Home?
            </h2>
            <p className="text-xl text-white/80 mb-12 leading-relaxed">
              Let our expert agents guide you through every step of your real estate
              journey. From initial consultation to closing, we're here to make your
              dreams a reality.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Button
                variant="accent"
                size="lg"
                magnetic
                onClick={() => navigate('/properties')}
              >
                Browse Properties
              </Button>
              <Button
                variant="outline"
                size="lg"
                className="bg-transparent border-white text-white hover:bg-white/10"
                onClick={() => navigate('/agents')}
              >
                Schedule Consultation
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-24 bg-white">
        <div className="container-default">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-5xl font-bold mb-4">Client Testimonials</h2>
            <p className="text-xl text-[var(--color-muted)]">
              What our clients say about working with Luxe Realty
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                name: 'Sarah Johnson',
                role: 'First-time Buyer',
                content:
                  'Working with Luxe Realty was an absolute pleasure. Their team made the home buying process seamless and stress-free. Highly recommended!',
              },
              {
                name: 'Michael Chen',
                role: 'Investment Property',
                content:
                  'The market insights and professional guidance I received were invaluable. They helped me find the perfect investment property that exceeded my expectations.',
              },
              {
                name: 'Emily Rodriguez',
                role: 'Luxury Home Seller',
                content:
                  'Exceptional service from start to finish. They marketed my property beautifully and achieved a sale price well above asking. True professionals.',
              },
            ].map((testimonial, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-[var(--color-mist)] p-8"
              >
                <div className="text-[var(--color-gold)] text-4xl mb-4">"</div>
                <p className="text-[var(--color-obsidian)] mb-6 leading-relaxed">
                  {testimonial.content}
                </p>
                <div className="border-t border-[var(--color-border)] pt-4">
                  <p className="font-semibold text-[var(--color-obsidian)]">
                    {testimonial.name}
                  </p>
                  <p className="text-sm text-[var(--color-muted)]">
                    {testimonial.role}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
