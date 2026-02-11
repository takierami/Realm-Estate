import { motion } from 'motion/react';
import { Header } from '../components/Header';
import { Footer } from '../components/Footer';
import { PropertyCard } from '../components/PropertyCard';
import { Button } from '../components/ui/Button';
import { Heart, ArrowRight } from 'lucide-react';
import { useUserStore } from '../lib/store';
import { properties } from '../lib/data';
import { useNavigate } from 'react-router';

export function Saved() {
  const navigate = useNavigate();
  const { savedProperties } = useUserStore();

  const savedPropertyObjects = properties.filter((p) =>
    savedProperties.includes(p.id)
  );

  return (
    <div className="min-h-screen">
      <Header />

      <main className="pt-24 min-h-[80vh]">
        {/* Hero Section */}
        <div className="bg-[var(--color-obsidian)] text-white py-16">
          <div className="container-default text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex items-center justify-center gap-3 mb-4"
            >
              <Heart className="w-12 h-12 text-[var(--color-gold)]" />
              <h1 className="text-5xl font-bold">Saved Properties</h1>
            </motion.div>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-xl text-white/80"
            >
              {savedProperties.length > 0
                ? `You have ${savedProperties.length} saved ${
                    savedProperties.length === 1 ? 'property' : 'properties'
                  }`
                : 'Start saving properties you love'}
            </motion.p>
          </div>
        </div>

        {/* Content */}
        <section className="py-16">
          <div className="container-default">
            {savedPropertyObjects.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {savedPropertyObjects.map((property, index) => (
                  <PropertyCard
                    key={property.id}
                    property={property}
                    index={index}
                  />
                ))}
              </div>
            ) : (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-center py-16"
              >
                <Heart className="w-24 h-24 mx-auto mb-6 text-[var(--color-muted)]" />
                <h2 className="text-3xl font-bold mb-4">No Saved Properties Yet</h2>
                <p className="text-xl text-[var(--color-muted)] mb-8 max-w-md mx-auto">
                  Start exploring our luxury collection and save properties you love for
                  easy access later.
                </p>
                <Button
                  variant="accent"
                  size="lg"
                  onClick={() => navigate('/properties')}
                  magnetic
                >
                  Browse Properties
                  <ArrowRight className="w-5 h-5" />
                </Button>
              </motion.div>
            )}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
