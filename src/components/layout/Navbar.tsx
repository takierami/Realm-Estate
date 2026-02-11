import { Link, useLocation } from 'react-router';
import { useState, useEffect } from 'react';
import { Menu, X, Heart, User, Search } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Button } from '@/components/ui/Button';
import { useAppStore } from '@/lib/store/appStore';
import { cn } from '@/lib/utils';

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();
  const favorites = useAppStore(state => state.favorites);
  
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);
  
  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [location.pathname]);
  
  const navLinks = [
    { to: '/', label: 'Home' },
    { to: '/properties', label: 'Properties' },
    { to: '/agents', label: 'Agents' },
    { to: '/contact', label: 'Contact' },
  ];
  
  return (
    <>
      <motion.nav
        className={cn(
          'fixed top-0 left-0 right-0 z-40 transition-all duration-300',
          isScrolled
            ? 'bg-background/95 backdrop-blur-md shadow-sm'
            : 'bg-transparent'
        )}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            {/* Logo */}
            <Link to="/" className="flex items-center gap-2 group">
              <div className="w-10 h-10 bg-accent rounded-md flex items-center justify-center">
                <span className="text-2xl font-bold text-accent-foreground">L</span>
              </div>
              <span className="text-2xl font-bold font-serif">
                Lux<span className="gradient-gold">Estate</span>
              </span>
            </Link>
            
            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center gap-8">
              {navLinks.map(link => (
                <Link
                  key={link.to}
                  to={link.to}
                  className={cn(
                    'text-sm font-medium transition-colors hover:text-accent',
                    location.pathname === link.to
                      ? 'text-accent'
                      : 'text-foreground/80'
                  )}
                >
                  {link.label}
                </Link>
              ))}
            </div>
            
            {/* Right Actions */}
            <div className="hidden md:flex items-center gap-4">
              <Link to="/properties">
                <Button variant="ghost" size="sm">
                  <Search className="w-4 h-4" />
                </Button>
              </Link>
              
              <Link to="/favorites" className="relative">
                <Button variant="ghost" size="sm">
                  <Heart className="w-4 h-4" />
                  {favorites.length > 0 && (
                    <span className="absolute -top-1 -right-1 w-5 h-5 bg-accent text-accent-foreground text-xs rounded-full flex items-center justify-center">
                      {favorites.length}
                    </span>
                  )}
                </Button>
              </Link>
              
              <Button variant="ghost" size="sm">
                <User className="w-4 h-4" />
              </Button>
              
              <Link to="/contact">
                <Button variant="accent" size="sm">
                  Get Started
                </Button>
              </Link>
            </div>
            
            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="md:hidden p-2"
            >
              {isMobileMenuOpen ? (
                <X className="w-6 h-6" />
              ) : (
                <Menu className="w-6 h-6" />
              )}
            </button>
          </div>
        </div>
      </motion.nav>
      
      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.2 }}
            className="fixed top-20 left-0 right-0 bg-background/98 backdrop-blur-lg shadow-lg z-40 md:hidden"
          >
            <div className="px-4 py-6 space-y-4">
              {navLinks.map(link => (
                <Link
                  key={link.to}
                  to={link.to}
                  className={cn(
                    'block text-lg font-medium py-2 transition-colors',
                    location.pathname === link.to
                      ? 'text-accent'
                      : 'text-foreground/80'
                  )}
                >
                  {link.label}
                </Link>
              ))}
              
              <div className="pt-4 space-y-3">
                <Link to="/favorites" className="block">
                  <Button variant="outline" size="md" className="w-full">
                    <Heart className="w-4 h-4" />
                    Favorites ({favorites.length})
                  </Button>
                </Link>
                
                <Link to="/contact" className="block">
                  <Button variant="accent" size="md" className="w-full">
                    Get Started
                  </Button>
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
