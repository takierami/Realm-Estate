import { motion } from 'motion/react';
import { Header } from '../components/Header';
import { Footer } from '../components/Footer';
import { Button } from '../components/ui/Button';
import { Award, Users, TrendingUp, Target, Globe, Shield } from 'lucide-react';

export function About() {
  const values = [
    {
      icon: Award,
      title: 'Excellence',
      description: 'We maintain the highest standards in every transaction and relationship.',
    },
    {
      icon: Shield,
      title: 'Integrity',
      description: 'Trust and transparency form the foundation of everything we do.',
    },
    {
      icon: Users,
      title: 'Client-Centric',
      description: 'Your goals and satisfaction drive our relentless commitment to service.',
    },
    {
      icon: Target,
      title: 'Results-Driven',
      description: 'We deliver measurable outcomes through strategic thinking and execution.',
    },
    {
      icon: Globe,
      title: 'Global Reach',
      description: 'Local expertise combined with international network and resources.',
    },
    {
      icon: TrendingUp,
      title: 'Innovation',
      description: 'Leveraging cutting-edge technology and market intelligence.',
    },
  ];

  const milestones = [
    { year: '2010', title: 'Founded', description: 'Luxe Realty established in New York' },
    { year: '2015', title: '$500M+', description: 'First half-billion in sales achieved' },
    { year: '2018', title: 'Expansion', description: 'Opened offices in 5 major cities' },
    { year: '2020', title: '1,000+', description: 'Properties sold milestone reached' },
    { year: '2023', title: 'Recognition', description: 'Industry Leader Award recipient' },
    { year: '2026', title: '$2.4B+', description: 'Total transaction volume to date' },
  ];

  return (
    <div className="min-h-screen">
      <Header />

      <main className="pt-24">
        {/* Hero Section */}
        <div className="bg-[var(--color-obsidian)] text-white py-24">
          <div className="container-default text-center">
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-6xl font-bold mb-6"
            >
              Defining Luxury Real Estate Excellence
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-2xl text-white/80 max-w-3xl mx-auto leading-relaxed"
            >
              Since 2010, we've been setting the standard for exceptional service,
              market expertise, and client satisfaction in luxury real estate.
            </motion.p>
          </div>
        </div>

        {/* Story Section */}
        <section className="py-24 bg-white">
          <div className="container-default">
            <div className="max-w-4xl mx-auto">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
              >
                <h2 className="text-4xl font-bold mb-6">Our Story</h2>
                <div className="space-y-6 text-lg text-[var(--color-muted)] leading-relaxed">
                  <p>
                    Luxe Realty was founded on a simple yet powerful vision: to redefine
                    the luxury real estate experience by combining unparalleled service,
                    deep market knowledge, and cutting-edge technology.
                  </p>
                  <p>
                    What began as a boutique firm in New York has grown into a
                    nationally recognized leader in high-end residential real estate.
                    Our success is built on the strength of our relationships, the
                    expertise of our agents, and an unwavering commitment to our
                    clients' goals.
                  </p>
                  <p>
                    Today, we represent some of the most prestigious properties across
                    major metropolitan markets, serving a discerning clientele that
                    expects nothing less than excellence at every touchpoint.
                  </p>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Values Section */}
        <section className="py-24 bg-[var(--color-mist)]">
          <div className="container-default">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <h2 className="text-4xl font-bold mb-4">Our Values</h2>
              <p className="text-xl text-[var(--color-muted)] max-w-2xl mx-auto">
                The principles that guide every decision and interaction
              </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {values.map((value, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="bg-white p-8 text-center group hover:shadow-xl transition-shadow duration-300"
                >
                  <div className="w-16 h-16 mx-auto mb-6 bg-[var(--color-gold)] flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                    <value.icon className="w-8 h-8 text-[var(--color-obsidian)]" />
                  </div>
                  <h3 className="text-xl font-semibold mb-3">{value.title}</h3>
                  <p className="text-[var(--color-muted)] leading-relaxed">
                    {value.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Timeline Section */}
        <section className="py-24 bg-white">
          <div className="container-default">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <h2 className="text-4xl font-bold mb-4">Our Journey</h2>
              <p className="text-xl text-[var(--color-muted)]">
                Key milestones in the Luxe Realty story
              </p>
            </motion.div>

            <div className="max-w-5xl mx-auto">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {milestones.map((milestone, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    className="relative pl-8 border-l-2 border-[var(--color-gold)]"
                  >
                    <div className="absolute -left-[9px] top-0 w-4 h-4 bg-[var(--color-gold)] rounded-full" />
                    <div className="text-3xl font-bold text-[var(--color-gold)] mb-2">
                      {milestone.year}
                    </div>
                    <h3 className="text-xl font-semibold mb-2">{milestone.title}</h3>
                    <p className="text-[var(--color-muted)]">{milestone.description}</p>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Stats Section */}
        <section className="py-24 bg-[var(--color-obsidian)] text-white">
          <div className="container-default">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              {[
                { value: '$2.4B+', label: 'Total Sales Volume' },
                { value: '5,000+', label: 'Happy Clients' },
                { value: '150+', label: 'Active Listings' },
                { value: '8', label: 'Expert Agents' },
              ].map((stat, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="text-center"
                >
                  <div className="text-5xl font-bold text-[var(--color-gold)] mb-2">
                    {stat.value}
                  </div>
                  <div className="text-lg text-white/80">{stat.label}</div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-24 bg-white">
          <div className="container-default text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="max-w-3xl mx-auto"
            >
              <h2 className="text-4xl font-bold mb-6">Ready to Get Started?</h2>
              <p className="text-xl text-[var(--color-muted)] mb-8">
                Experience the Luxe Realty difference. Connect with our team to begin
                your journey to exceptional real estate.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <Button variant="accent" size="lg" magnetic>
                  Contact Us Today
                </Button>
                <Button variant="outline" size="lg">
                  Meet Our Agents
                </Button>
              </div>
            </motion.div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
