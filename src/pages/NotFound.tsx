import { motion } from 'motion/react';
import { Home } from 'lucide-react';
import { Button } from '../components/ui/Button';
import { useNavigate } from 'react-router';

export function NotFound() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex items-center justify-center bg-[var(--color-alabaster)]">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center px-6"
      >
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.2, type: 'spring', stiffness: 200 }}
          className="text-[12rem] font-bold text-[var(--color-gold)] leading-none mb-4"
        >
          404
        </motion.div>
        <h1 className="text-4xl font-bold mb-4">Page Not Found</h1>
        <p className="text-xl text-[var(--color-muted)] mb-8 max-w-md">
          The property you're looking for seems to have been sold. Let's get you back
          home.
        </p>
        <Button variant="accent" size="lg" onClick={() => navigate('/')} magnetic>
          <Home className="w-5 h-5" />
          Return Home
        </Button>
      </motion.div>
    </div>
  );
}
