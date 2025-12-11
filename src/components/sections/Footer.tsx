import { motion } from 'framer-motion';
import { Github, Linkedin, Mail, Twitter, Heart, Instagram } from 'lucide-react';
import { Link } from 'react-router-dom';

const socialLinks = [
  { icon: Github, href: 'https://github.com/Jaswanth5278', label: 'GitHub' },
  { icon: Linkedin, href: 'https://www.linkedin.com/in/dugasani-jaswanth-reddy-755a08383?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app', label: 'LinkedIn' },
  { icon: Instagram, href: 'https://www.instagram.com/jaswanth._.reddy._.dugasani_46', label: 'Instagram' },
  { icon: Mail, href: 'mailto:dugasanijaswanthreddy@gmail.com', label: 'Email' }


];

const navLinks = [
  { href: '/', label: '' },
  { href: '/', label: 'Home' }, 
  { href: '/about', label: 'About' },
  { href: '/skills', label: 'Skills' },
  { href: '/projects', label: 'Projects' },
  { href: '/resume', label: 'Resume' },
  { href: '/contact', label: 'Contact' },
];

export default function Footer() {
  const handleSocialClick = (href: string, label: string) => {
    // Ensure all social links open properly
    if (href.startsWith('mailto:')) {
      // For email links, open default email client
      window.location.href = href;
    } else {
      // For external links, open in new tab
      window.open(href, '_blank', 'noopener,noreferrer');
    }
  };

  return (
    <footer className="relative py-12 overflow-hidden border-t border-border/50">
      {/* Running Light Bar */}
      <div className="absolute top-0 left-0 right-0 h-px overflow-hidden">
        <motion.div
          className="h-full w-32 bg-gradient-to-r from-transparent via-primary to-transparent"
          animate={{ x: ['-100%', '100vw'] }}
          transition={{ duration: 4, repeat: Infinity, ease: 'linear' }}
        />
      </div>

      <div className="container relative z-10 px-4 md:px-6">
        <div className="flex flex-col items-center text-center space-y-8">
          {/* Logo */}
          <motion.div whileHover={{ scale: 1.05 }}>
            <Link to="/" className="font-display text-2xl font-semibold text-foreground tracking-wide">
              D . Jaswanth Reddy 
            </Link>
          </motion.div>

          {/* Navigation */}
          <nav className="flex flex-wrap justify-center gap-6">
            {navLinks.map((link) => (
              <Link
                key={link.label}
                to={link.href}
                className="text-sm text-muted-foreground hover:text-primary transition-colors"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Social Links */}
          <div className="flex gap-4">
            {socialLinks.map(({ icon: Icon, href, label }) => (
              <motion.a
                key={label}
                href={href}
                onClick={(e) => {
                  e.preventDefault();
                  handleSocialClick(href, label);
                }}
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 border border-border rounded-full hover:border-primary hover:text-primary transition-all duration-300 cursor-pointer"
                whileHover={{ y: -5 }}
                aria-label={label}
              >
                <Icon className="w-5 h-5" />
              </motion.a>
            ))}
          </div>

          {/* Divider */}
          <div className="w-full max-w-md h-px bg-gradient-to-r from-transparent via-border to-transparent" />

          {/* Copyright */}
          <p className="text-sm text-muted-foreground flex items-center gap-1">
            © {new Date().getFullYear()} D . Jaswanth Reddy. Built with
            <Heart className="w-4 h-4 text-primary inline fill-current" />
          </p>
        </div>
      </div>
    </footer>
  );
}
