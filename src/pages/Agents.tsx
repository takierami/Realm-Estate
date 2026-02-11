import { motion } from 'motion/react';
import { useState } from 'react';
import { Header } from '../components/Header';
import { Footer } from '../components/Footer';
import { Button } from '../components/ui/Button';
import { AgentMatchingModal } from '../components/AgentMatchingModal';
import { Mail, Phone, Star, Award } from 'lucide-react';
import { agents } from '../lib/data';

export function Agents() {
  const [isMatchingModalOpen, setIsMatchingModalOpen] = useState(false);

  return (
    <div className="min-h-screen">
      <Header />

      <main className="pt-24">
        {/* Hero Section */}
        <div className="bg-[var(--color-obsidian)] text-white py-16">
          <div className="container-default text-center">
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-5xl font-bold mb-4"
            >
              Meet Our Expert Agents
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-xl text-white/80 max-w-2xl mx-auto"
            >
              Dedicated professionals with unparalleled market knowledge and proven track records
            </motion.p>
          </div>
        </div>

        {/* Agents Grid */}
        <section className="py-16">
          <div className="container-default">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {agents.map((agent, index) => (
                <motion.div
                  key={agent.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="bg-white border border-[var(--color-border)] overflow-hidden group hover:shadow-xl transition-shadow duration-300"
                >
                  {/* Photo */}
                  <div className="relative aspect-square overflow-hidden">
                    <img
                      src={agent.photoUrl}
                      alt={agent.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  </div>

                  {/* Content */}
                  <div className="p-6">
                    <h3 className="text-xl font-semibold mb-1">{agent.name}</h3>
                    <p className="text-sm text-[var(--color-gold)] mb-3">{agent.title}</p>

                    {/* Rating */}
                    <div className="flex items-center gap-2 mb-4">
                      <div className="flex">
                        {[...Array(5)].map((_, i) => (
                          <Star
                            key={i}
                            className={`w-4 h-4 ${
                              i < Math.floor(agent.rating)
                                ? 'fill-[var(--color-gold)] text-[var(--color-gold)]'
                                : 'text-gray-300'
                            }`}
                          />
                        ))}
                      </div>
                      <span className="text-sm text-[var(--color-muted)]">
                        {agent.rating.toFixed(1)} ({agent.reviewCount})
                      </span>
                    </div>

                    {/* Stats */}
                    <div className="space-y-2 mb-4 pb-4 border-b border-[var(--color-border)]">
                      <div className="flex justify-between text-sm">
                        <span className="text-[var(--color-muted)]">Experience</span>
                        <span className="font-medium">{agent.yearsExperience} years</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-[var(--color-muted)]">Transactions</span>
                        <span className="font-medium">{agent.transactionCount}+</span>
                      </div>
                    </div>

                    {/* Specialties */}
                    <div className="mb-4">
                      <div className="text-xs text-[var(--color-muted)] mb-2">Specialties:</div>
                      <div className="flex flex-wrap gap-2">
                        {agent.specialty.slice(0, 2).map((spec) => (
                          <span
                            key={spec}
                            className="text-xs px-2 py-1 bg-[var(--color-mist)] text-[var(--color-muted)]"
                          >
                            {spec}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Contact Buttons */}
                    <div className="space-y-2">
                      <Button variant="accent" size="sm" className="w-full">
                        <Phone className="w-4 h-4" />
                        Call
                      </Button>
                      <Button variant="outline" size="sm" className="w-full">
                        <Mail className="w-4 h-4" />
                        Email
                      </Button>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 bg-[var(--color-mist)]">
          <div className="container-default text-center">
            <Award className="w-16 h-16 mx-auto mb-6 text-[var(--color-gold)]" />
            <h2 className="text-3xl font-bold mb-4">Not Sure Who to Work With?</h2>
            <p className="text-xl text-[var(--color-muted)] mb-8 max-w-2xl mx-auto">
              Let us match you with the perfect agent based on your specific needs and preferences.
            </p>
            <Button
              variant="accent"
              size="lg"
              magnetic
              onClick={() => setIsMatchingModalOpen(true)}
            >
              Get Matched with an Agent
            </Button>
          </div>
        </section>
      </main>

      <Footer />

      {/* Agent Matching Modal */}
      <AgentMatchingModal
        open={isMatchingModalOpen}
        onOpenChange={setIsMatchingModalOpen}
      />
    </div>
  );
}