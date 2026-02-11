import { motion } from 'motion/react';
import { Link, useLocation } from 'react-router';
import { useState, useEffect } from 'react';
import { Menu, X, Heart, User, Search, LogOut, ChevronDown } from 'lucide-react';
import { Button } from './ui/Button';
import { useUIStore, useUserStore, useAuthStore } from '@/lib/store';
import { cn } from '@/lib/utils';
import { ListPropertyModal } from './ListPropertyModal';
import { SignInModal } from './SignInModal';

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [isListPropertyOpen, setIsListPropertyOpen] = useState(false);
  const [isSignInOpen, setIsSignInOpen] = useState(false);
  const [showUserMenu, setShowUserMenu] = useState(false);
  const { isMobileMenuOpen, toggleMobileMenu } = useUIStore();
  const { savedProperties } = useUserStore();
  const { user, isAuthenticated, signOut } = useAuthStore();
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'Buy', href: '/properties' },
    { label: 'Rent', href: '/properties?type=rent' },
    { label: 'Sell', href: '/sell' },
    { label: 'Agents', href: '/agents' },
    { label: 'About', href: '/about' },
  ];

  // Close mobile menu on route change
  useEffect(() => {
    if (isMobileMenuOpen) {
      toggleMobileMenu();
    }
  }, [location.pathname]);

  // Close user menu when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (showUserMenu) {
        const target = event.target as HTMLElement;
        if (!target.closest('.user-menu-container')) {
          setShowUserMenu(false);
        }
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [showUserMenu]);

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className={cn(
        'fixed top-0 left-0 right-0 z-30 transition-all duration-300',
        scrolled
          ? 'bg-[var(--color-alabaster)]/95 backdrop-blur-md shadow-md'
          : 'bg-transparent'
      )}
    >
      <nav className="container-default py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 group">
            <div className="w-10 h-10 bg-[var(--color-obsidian)] flex items-center justify-center">
              <span className="text-[var(--color-gold)] text-xl font-bold">L</span>
            </div>
            <div>
              <h1 className="text-xl font-bold text-[var(--color-obsidian)] group-hover:text-[var(--color-gold)] transition-colors">
                LUXE
              </h1>
              <p className="text-xs text-[var(--color-muted)] tracking-[0.2em]">
                REALTY
              </p>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                to={link.href}
                className={cn(
                  'text-sm font-medium tracking-wide transition-colors relative group',
                  location.pathname === link.href
                    ? 'text-[var(--color-obsidian)]'
                    : 'text-[var(--color-muted)] hover:text-[var(--color-obsidian)]'
                )}
              >
                {link.label}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-[var(--color-gold)] group-hover:w-full transition-all duration-300" />
              </Link>
            ))}
          </div>

          {/* Actions */}
          <div className="flex items-center gap-3">
            <Link
              to="/properties"
              className="hidden md:block p-2 hover:bg-[var(--color-mist)] rounded-full transition-colors"
              aria-label="Search properties"
            >
              <Search className="w-5 h-5 text-[var(--color-obsidian)]" />
            </Link>

            <Link
              to="/saved"
              className="hidden md:block relative p-2 hover:bg-[var(--color-mist)] rounded-full transition-colors"
              aria-label="Saved properties"
            >
              <Heart className="w-5 h-5 text-[var(--color-obsidian)]" />
              {savedProperties.length > 0 && (
                <span className="absolute -top-1 -right-1 bg-[var(--color-gold)] text-[var(--color-obsidian)] text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center">
                  {savedProperties.length}
                </span>
              )}
            </Link>

            {isAuthenticated ? (
              <div className="relative user-menu-container">
                <button
                  className="flex items-center gap-2 text-sm font-medium tracking-wide transition-colors relative group"
                  onClick={() => setShowUserMenu(!showUserMenu)}
                >
                  <User className="w-5 h-5" />
                  <span>{user.name}</span>
                  <ChevronDown className="w-4 h-4" />
                </button>
                {showUserMenu && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    className="absolute right-0 top-full mt-2 bg-[var(--color-alabaster)]/95 backdrop-blur-md shadow-md rounded-md z-50"
                  >
                    <div className="flex flex-col gap-2 p-2">
                      <Button
                        variant="ghost"
                        className="w-full"
                        onClick={() => signOut()}
                      >
                        <LogOut className="w-5 h-5" />
                        <span>Sign Out</span>
                      </Button>
                      <Button
                        variant="accent"
                        className="w-full"
                        onClick={() => setIsListPropertyOpen(true)}
                      >
                        List Property
                      </Button>
                    </div>
                  </motion.div>
                )}
              </div>
            ) : (
              <Button
                variant="ghost"
                size="sm"
                className="hidden md:inline-flex"
                onClick={() => setIsSignInOpen(true)}
              >
                <User className="w-5 h-5" />
                <span>Sign In</span>
              </Button>
            )}

            <Button
              variant="accent"
              size="sm"
              className="hidden lg:inline-flex"
              magnetic
              onClick={() => setIsListPropertyOpen(true)}
            >
              List Property
            </Button>

            {/* Mobile Menu Toggle */}
            <button
              onClick={toggleMobileMenu}
              className="lg:hidden p-2 hover:bg-[var(--color-mist)] rounded-full transition-colors"
              aria-label="Toggle menu"
            >
              {isMobileMenuOpen ? (
                <X className="w-6 h-6 text-[var(--color-obsidian)]" />
              ) : (
                <Menu className="w-6 h-6 text-[var(--color-obsidian)]" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden mt-4 pt-4 border-t border-[var(--color-border)]"
          >
            <div className="flex flex-col gap-4">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  to={link.href}
                  onClick={toggleMobileMenu}
                  className={cn(
                    'text-lg font-medium transition-colors',
                    location.pathname === link.href
                      ? 'text-[var(--color-obsidian)]'
                      : 'text-[var(--color-muted)]'
                  )}
                >
                  {link.label}
                </Link>
              ))}
              <div className="flex flex-col gap-2 pt-4 border-t border-[var(--color-border)]">
                {isAuthenticated ? (
                  <>
                    <div className="px-3 py-2 text-sm text-[var(--color-obsidian)] font-medium">
                      Welcome, {user.name}!
                    </div>
                    <Button
                      variant="ghost"
                      className="w-full"
                      onClick={() => {
                        signOut();
                        toggleMobileMenu();
                      }}
                    >
                      <LogOut className="w-5 h-5" />
                      Sign Out
                    </Button>
                  </>
                ) : (
                  <Button
                    variant="ghost"
                    className="w-full"
                    onClick={() => setIsSignInOpen(true)}
                  >
                    <User className="w-5 h-5" />
                    Sign In
                  </Button>
                )}
                <Button
                  variant="accent"
                  className="w-full"
                  onClick={() => setIsListPropertyOpen(true)}
                >
                  List Property
                </Button>
              </div>
            </div>
          </motion.div>
        )}
      </nav>
      <ListPropertyModal
        open={isListPropertyOpen}
        onOpenChange={setIsListPropertyOpen}
      />
      <SignInModal open={isSignInOpen} onOpenChange={setIsSignInOpen} />
    </motion.header>
  );
}