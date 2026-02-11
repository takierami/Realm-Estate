import { motion } from 'motion/react';
import { Link } from 'react-router';
import { Facebook, Twitter, Instagram, Linkedin, Mail, Phone, MapPin } from 'lucide-react';
import { Button } from './ui/Button';
import { Input } from './ui/Input';

export function Footer() {
  const currentYear = new Date().getFullYear();

  const footerLinks = {
    'For Buyers': [
      { label: 'Browse Properties', href: '/properties' },
      { label: 'Luxury Estates', href: '/properties?type=luxury-estate' },
      { label: 'Condominiums', href: '/properties?type=condo' },
      { label: 'Mortgage Calculator', href: '/mortgage-calculator' },
    ],
    'For Sellers': [
      { label: 'List Your Property', href: '/list-property' },
      { label: 'Home Valuation', href: '/valuation' },
      { label: 'Marketing Services', href: '/marketing' },
      { label: 'Seller Resources', href: '/resources' },
    ],
    'About Us': [
      { label: 'Our Story', href: '/about' },
      { label: 'Meet Our Agents', href: '/agents' },
      { label: 'Careers', href: '/careers' },
      { label: 'Press', href: '/press' },
    ],
    'Resources': [
      { label: 'Market Reports', href: '/market-reports' },
      { label: 'Neighborhood Guides', href: '/neighborhoods' },
      { label: 'Blog & Insights', href: '/blog' },
      { label: 'FAQ', href: '/faq' },
    ],
  };

  return (
    <footer className="bg-[var(--color-obsidian)] text-[var(--color-alabaster)] mt-24">
      {/* Newsletter Section */}
      <div className="border-b border-white/10">
        <div className="container-default py-16">
          <div className="max-w-2xl mx-auto text-center">
            <h2 className="text-3xl font-semibold mb-4">
              Stay Informed
            </h2>
            <p className="text-[var(--color-mist)] mb-6">
              Subscribe to receive exclusive listings, market insights, and luxury real estate updates.
            </p>
            <form className="flex gap-3 max-w-md mx-auto">
              <Input
                type="email"
                placeholder="Enter your email"
                className="flex-1 bg-white/10 border-white/20 text-white placeholder:text-white/50"
              />
              <Button variant="accent" type="submit">
                Subscribe
              </Button>
            </form>
          </div>
        </div>
      </div>

      {/* Main Footer Content */}
      <div className="container-default py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-8 lg:gap-12">
          {/* Brand Column */}
          <div className="lg:col-span-2">
            <Link to="/" className="flex items-center gap-2 mb-4">
              <div className="w-12 h-12 bg-[var(--color-gold)] flex items-center justify-center">
                <span className="text-[var(--color-obsidian)] text-2xl font-bold">L</span>
              </div>
              <div>
                <h3 className="text-2xl font-bold">LUXE</h3>
                <p className="text-xs text-[var(--color-mist)] tracking-[0.2em]">
                  REALTY
                </p>
              </div>
            </Link>
            <p className="text-[var(--color-mist)] mb-6 leading-relaxed">
              Defining luxury real estate excellence since 2010. Serving discerning clients with unparalleled market expertise and world-class service.
            </p>
            
            {/* Contact Info */}
            <div className="space-y-3 text-sm">
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-[var(--color-gold)]" />
                <a href="tel:+18005551234" className="hover:text-[var(--color-gold)] transition-colors">
                  (800) 555-1234
                </a>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-[var(--color-gold)]" />
                <a href="mailto:info@luxerealty.com" className="hover:text-[var(--color-gold)] transition-colors">
                  info@luxerealty.com
                </a>
              </div>
              <div className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-[var(--color-gold)] mt-0.5" />
                <span className="text-[var(--color-mist)]">
                  123 Madison Avenue<br />New York, NY 10016
                </span>
              </div>
            </div>
          </div>

          {/* Links Columns */}
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h4 className="font-semibold mb-4">{category}</h4>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link.href}>
                    <Link
                      to={link.href}
                      className="text-sm text-[var(--color-mist)] hover:text-[var(--color-gold)] transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/10">
        <div className="container-default py-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            {/* Copyright */}
            <p className="text-sm text-[var(--color-mist)]">
              © {currentYear} Luxe Realty. All rights reserved.
            </p>

            {/* Legal Links */}
            <div className="flex items-center gap-6 text-sm">
              <Link to="/privacy" className="text-[var(--color-mist)] hover:text-[var(--color-gold)] transition-colors">
                Privacy Policy
              </Link>
              <Link to="/terms" className="text-[var(--color-mist)] hover:text-[var(--color-gold)] transition-colors">
                Terms of Service
              </Link>
              <Link to="/accessibility" className="text-[var(--color-mist)] hover:text-[var(--color-gold)] transition-colors">
                Accessibility
              </Link>
            </div>

            {/* Social Links */}
            <div className="flex items-center gap-4">
              <motion.a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.1 }}
                className="p-2 bg-white/10 rounded-full hover:bg-[var(--color-gold)] transition-colors"
                aria-label="Facebook"
              >
                <Facebook className="w-4 h-4" />
              </motion.a>
              <motion.a
                href="https://twitter.com"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.1 }}
                className="p-2 bg-white/10 rounded-full hover:bg-[var(--color-gold)] transition-colors"
                aria-label="Twitter"
              >
                <Twitter className="w-4 h-4" />
              </motion.a>
              <motion.a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.1 }}
                className="p-2 bg-white/10 rounded-full hover:bg-[var(--color-gold)] transition-colors"
                aria-label="Instagram"
              >
                <Instagram className="w-4 h-4" />
              </motion.a>
              <motion.a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.1 }}
                className="p-2 bg-white/10 rounded-full hover:bg-[var(--color-gold)] transition-colors"
                aria-label="LinkedIn"
              >
                <Linkedin className="w-4 h-4" />
              </motion.a>
            </div>
          </div>

          {/* Compliance Notice */}
          <div className="mt-6 pt-6 border-t border-white/10 text-xs text-[var(--color-mist)] text-center">
            <p className="max-w-4xl mx-auto">
              Equal Housing Opportunity. All information deemed reliable but not guaranteed. All properties are subject to prior sale, change, or withdrawal. Neither listing broker(s) nor Luxe Realty shall be responsible for any typographical errors, misinformation, or misprints and shall be held totally harmless.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
