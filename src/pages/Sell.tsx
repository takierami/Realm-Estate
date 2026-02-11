import { motion } from 'motion/react';
import { useState } from 'react';
import { Button } from '@/components/ui/Button';
import { 
  Home, 
  DollarSign, 
  Camera, 
  TrendingUp, 
  Users, 
  Award, 
  CheckCircle,
  ArrowRight,
  MapPin
} from 'lucide-react';
import { ListPropertyModal } from '@/components/ListPropertyModal';

export function Sell() {
  const [isListPropertyOpen, setIsListPropertyOpen] = useState(false);

  const benefits = [
    {
      icon: DollarSign,
      title: 'Maximum Value',
      description: 'Our expert pricing strategy ensures you get the best market value for your property.',
    },
    {
      icon: Camera,
      title: 'Professional Marketing',
      description: 'Stunning photography, virtual tours, and targeted digital campaigns to showcase your home.',
    },
    {
      icon: TrendingUp,
      title: 'Market Expertise',
      description: 'Deep knowledge of luxury markets and current trends to position your property perfectly.',
    },
    {
      icon: Users,
      title: 'Qualified Buyers',
      description: 'Access to our exclusive network of pre-qualified luxury home buyers.',
    },
  ];

  const process = [
    {
      step: 1,
      title: 'Property Evaluation',
      description: 'We conduct a comprehensive market analysis to determine the optimal listing price.',
    },
    {
      step: 2,
      title: 'Professional Staging',
      description: 'Expert staging and professional photography to present your home at its best.',
    },
    {
      step: 3,
      title: 'Strategic Marketing',
      description: 'Multi-channel marketing campaign targeting qualified luxury buyers.',
    },
    {
      step: 4,
      title: 'Negotiation & Closing',
      description: 'Expert negotiation to secure the best terms and seamless closing process.',
    },
  ];

  const stats = [
    { value: '98%', label: 'Client Satisfaction' },
    { value: '$2.5M', label: 'Average Sale Price' },
    { value: '45', label: 'Days to Sell' },
    { value: '120+', label: 'Homes Sold This Year' },
  ];

  const testimonials = [
    {
      name: 'Michael Chen',
      role: 'Luxury Estate Owner',
      location: 'Pacific Heights',
      quote: 'LUXE REALTY sold our property above asking price in just 3 weeks. Their marketing was exceptional and they guided us through every step.',
    },
    {
      name: 'Sarah Martinez',
      role: 'Property Investor',
      location: 'Marina District',
      quote: 'Professional, knowledgeable, and results-driven. They understood the luxury market perfectly and delivered beyond our expectations.',
    },
  ];

  return (
    <div className="min-h-screen bg-[var(--color-alabaster)]">
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 bg-gradient-to-br from-[var(--color-obsidian)] to-[var(--color-bronze)]">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGRlZnM+PHBhdHRlcm4gaWQ9ImdyaWQiIHdpZHRoPSI2MCIgaGVpZ2h0PSI2MCIgcGF0dGVyblVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHBhdGggZD0iTSAxMCAwIEwgMCAwIDAgMTAiIGZpbGw9Im5vbmUiIHN0cm9rZT0id2hpdGUiIHN0cm9rZS13aWR0aD0iMSIvPjwvcGF0dGVybj48L2RlZnM+PHJlY3Qgd2lkdGg9IjEwMCUiIGhlaWdodD0iMTAwJSIgZmlsbD0idXJsKCNncmlkKSIvPjwvc3ZnPg==')] opacity-20" />
        </div>

        <div className="container-default relative z-10">
          <div className="max-w-3xl mx-auto text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <h1 className="text-5xl md:text-6xl font-serif mb-6 text-[var(--color-alabaster)]">
                Sell Your Property<br />with Confidence
              </h1>
              <p className="text-xl text-[var(--color-alabaster)]/80 mb-8">
                Experience the LUXE REALTY difference. We specialize in selling luxury properties at premium prices with unmatched service.
              </p>
              <Button
                variant="accent"
                size="lg"
                magnetic
                onClick={() => setIsListPropertyOpen(true)}
              >
                <Home className="w-5 h-5" />
                Get Started
              </Button>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-white">
        <div className="container-default">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="text-center"
              >
                <div className="text-4xl md:text-5xl font-bold text-[var(--color-gold)] mb-2">
                  {stat.value}
                </div>
                <div className="text-sm text-[var(--color-muted)]">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-20">
        <div className="container-default">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-serif mb-4 text-[var(--color-obsidian)]">
              Why Sell with LUXE REALTY
            </h2>
            <p className="text-lg text-[var(--color-muted)] max-w-2xl mx-auto">
              Our comprehensive approach ensures your property sells quickly and for the best possible price.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {benefits.map((benefit, index) => (
              <motion.div
                key={benefit.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-white p-8 rounded-lg shadow-sm hover:shadow-md transition-shadow"
              >
                <div className="w-12 h-12 bg-[var(--color-gold)]/10 rounded-lg flex items-center justify-center mb-4">
                  <benefit.icon className="w-6 h-6 text-[var(--color-gold)]" />
                </div>
                <h3 className="text-xl font-semibold mb-3 text-[var(--color-obsidian)]">
                  {benefit.title}
                </h3>
                <p className="text-[var(--color-muted)]">{benefit.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-20 bg-white">
        <div className="container-default">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-serif mb-4 text-[var(--color-obsidian)]">
              Our Selling Process
            </h2>
            <p className="text-lg text-[var(--color-muted)] max-w-2xl mx-auto">
              A proven, streamlined process designed to maximize your property's value and minimize stress.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {process.map((item, index) => (
              <motion.div
                key={item.step}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="relative"
              >
                <div className="text-center">
                  <div className="w-16 h-16 bg-[var(--color-gold)] rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="text-2xl font-bold text-white">{item.step}</span>
                  </div>
                  <h3 className="text-lg font-semibold mb-3 text-[var(--color-obsidian)]">
                    {item.title}
                  </h3>
                  <p className="text-sm text-[var(--color-muted)]">{item.description}</p>
                </div>
                {index < process.length - 1 && (
                  <div className="hidden lg:block absolute top-8 left-[60%] w-[80%] h-0.5 bg-[var(--color-gold)]/20" />
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 bg-[var(--color-mist)]">
        <div className="container-default">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-serif mb-4 text-[var(--color-obsidian)]">
              Success Stories
            </h2>
            <p className="text-lg text-[var(--color-muted)]">
              Hear from our satisfied clients
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={testimonial.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-white p-8 rounded-lg shadow-sm"
              >
                <div className="flex items-start gap-2 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Award key={i} className="w-5 h-5 text-[var(--color-gold)] fill-current" />
                  ))}
                </div>
                <p className="text-[var(--color-obsidian)] mb-6 italic">
                  "{testimonial.quote}"
                </p>
                <div className="flex items-center gap-3">
                  <div>
                    <div className="font-semibold text-[var(--color-obsidian)]">
                      {testimonial.name}
                    </div>
                    <div className="text-sm text-[var(--color-muted)]">
                      {testimonial.role}
                    </div>
                    <div className="text-sm text-[var(--color-muted)] flex items-center gap-1">
                      <MapPin className="w-3 h-3" />
                      {testimonial.location}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-[var(--color-obsidian)] to-[var(--color-bronze)]">
        <div className="container-default text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl font-serif mb-6 text-[var(--color-alabaster)]">
              Ready to Sell Your Property?
            </h2>
            <p className="text-xl text-[var(--color-alabaster)]/80 mb-8 max-w-2xl mx-auto">
              Let's discuss how we can help you achieve your real estate goals. Our team is ready to provide a complimentary property evaluation.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                variant="accent"
                size="lg"
                magnetic
                onClick={() => setIsListPropertyOpen(true)}
              >
                <Home className="w-5 h-5" />
                List Your Property
              </Button>
              <Button
                variant="outline"
                size="lg"
                className="bg-white/10 border-white/20 text-white hover:bg-white/20"
              >
                Schedule Consultation
                <ArrowRight className="w-5 h-5" />
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      <ListPropertyModal
        open={isListPropertyOpen}
        onOpenChange={setIsListPropertyOpen}
      />
    </div>
  );
}
