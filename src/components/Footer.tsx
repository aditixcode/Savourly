import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Smartphone, Mail, Phone, MapPin, X, Instagram, Twitter, Linkedin } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { BrandLogo } from './BrandLogo';
import { useToast } from '../context/ToastContext';

type InfoTopic = 'about' | 'contact' | 'help' | 'terms' | 'privacy' | null;

const INFO_CONTENT: Record<
  Exclude<InfoTopic, null>,
  { title: string; body: string[] }
> = {
  about: {
    title: 'About Savourly',
    body: [
      'Savourly ("Good food, better moments.") is a modern food discovery and delivery platform that helps you find meals based on your cravings, preferences, budgets, and social plans.',
      'This web application is a full-featured product demonstration built with React, TypeScript, Tailwind CSS, and persistent browser LocalStorage.',
    ],
  },
  contact: {
    title: 'Contact Savourly',
    body: [
      'Headquarters: 100 Feet Road, Indiranagar, Bengaluru 560038, India',
      'Support Email: care@savourly.in (Demo)',
      'Partner Hotline: +91 80 4123 9800 (Mon–Sun, 8 AM – 11 PM IST)',
    ],
  },
  help: {
    title: 'Help & Frequently Asked Questions',
    body: [
      'Order Tracking: Visit My Orders or the Order Confirmation page to watch live 5-step progress updates from Kitchen Confirmed to Delivered.',
      'Demo Coupons: Try SAVOURLY50 (50% off up to ₹120), BIRYANI100 (Flat ₹100 off above ₹399), FEAST200, or FREEDEL.',
      'Demo Payments & Auth: No real money or payment credentials are collected or transmitted. All data lives locally in your browser.',
    ],
  },
  terms: {
    title: 'Terms of Use (Demo)',
    body: [
      'Savourly is a demonstration food discovery and delivery platform designed to showcase modern online food ordering workflows.',
      'All restaurant menus, FSSAI numbers, prices in INR, and delivery timings are illustrative sample data.',
    ],
  },
  privacy: {
    title: 'Privacy Notice',
    body: [
      'Your cart items, demo profile details, saved addresses, favourites, and order history are stored solely inside your browser LocalStorage.',
      'Clearing site data in your browser will reset the demo state back to defaults.',
    ],
  },
};

export function Footer() {
  const [topic, setTopic] = useState<InfoTopic>(null);
  const { showToast } = useToast();

  const handleSocialClick = (platform: string) => {
    showToast({
      type: 'info',
      title: `Savourly on ${platform}`,
      description: 'Official social channel link (demo preview).',
    });
  };

  return (
    <>
      <footer className="mt-20 border-t border-[#DCE3D8] bg-[#174C3C] text-[#F7F5EB]">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
          <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-12">
            {/* Brand Column */}
            <div className="lg:col-span-3">
              <BrandLogo darkBg size="lg" />
              <p className="mt-3 text-sm font-semibold text-[#E6B88A]">
                Good food, better moments.
              </p>
              <p className="mt-1 text-xs font-medium tracking-wider uppercase text-[#A8C686]">
                Discover. Crave. Savour.
              </p>
              <p className="mt-3 max-w-sm text-sm leading-relaxed text-[#F7F5EB]/80">
                Discover handpicked Indian restaurants, regional favourites, and thoughtfully prepared dishes delivered warm to your doorstep.
              </p>
              <div className="mt-5 flex items-center gap-3">
                {[
                  { name: 'Instagram', Icon: Instagram },
                  { name: 'Twitter', Icon: Twitter },
                  { name: 'LinkedIn', Icon: Linkedin },
                ].map(({ name, Icon }) => (
                  <button
                    key={name}
                    type="button"
                    onClick={() => handleSocialClick(name)}
                    className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/10 text-[#F7F5EB]/85 transition-colors duration-200 hover:bg-[#E6B88A] hover:text-[#174C3C]"
                    aria-label={name}
                  >
                    <Icon className="h-4 w-4" />
                  </button>
                ))}
              </div>
            </div>

            {/* Discover Features */}
            <div className="lg:col-span-2">
              <h3 className="text-sm font-bold text-white">Features</h3>
              <ul className="mt-4 space-y-2.5 text-sm text-[#F7F5EB]/75">
                <li>
                  <Link to="/cravematch" className="transition-colors hover:text-[#E6B88A]">
                    CraveCompass
                  </Link>
                </li>
                <li>
                  <Link to="/smartbite" className="transition-colors hover:text-[#E6B88A]">
                    SavourSmart
                  </Link>
                </li>
                <li>
                  <Link to="/bitetogether" className="transition-colors hover:text-[#E6B88A]">
                    SavourTogether
                  </Link>
                </li>
                <li>
                  <Link to="/stories" className="transition-colors hover:text-[#E6B88A]">
                    The Savour Edit
                  </Link>
                </li>
              </ul>
            </div>

            {/* Company Links */}
            <div className="lg:col-span-2">
              <h3 className="text-sm font-bold text-white">Company</h3>
              <ul className="mt-4 space-y-2.5 text-sm text-[#F7F5EB]/75">
                <li>
                  <button
                    type="button"
                    onClick={() => setTopic('about')}
                    className="transition-colors hover:text-[#E6B88A]"
                  >
                    About Us
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => setTopic('contact')}
                    className="transition-colors hover:text-[#E6B88A]"
                  >
                    Contact
                  </button>
                </li>
                <li>
                  <Link to="/explore" className="transition-colors hover:text-[#E6B88A]">
                    Partner Kitchens
                  </Link>
                </li>
                <li>
                  <Link to="/orders" className="transition-colors hover:text-[#E6B88A]">
                    Track Order
                  </Link>
                </li>
              </ul>
            </div>

            {/* Support & Legal */}
            <div className="lg:col-span-2">
              <h3 className="text-sm font-bold text-white">Support &amp; Legal</h3>
              <ul className="mt-4 space-y-2.5 text-sm text-[#F7F5EB]/75">
                <li>
                  <button
                    type="button"
                    onClick={() => setTopic('help')}
                    className="transition-colors hover:text-[#E6B88A]"
                  >
                    Help &amp; FAQs
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => setTopic('terms')}
                    className="transition-colors hover:text-[#E6B88A]"
                  >
                    Terms of Use
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => setTopic('privacy')}
                    className="transition-colors hover:text-[#E6B88A]"
                  >
                    Privacy Policy
                  </button>
                </li>
              </ul>
            </div>

            {/* App Promo Card */}
            <div className="lg:col-span-3">
              <div className="rounded-[20px] border border-white/15 bg-white/5 p-5">
                <div className="flex items-center gap-3">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#E6B88A] text-[#174C3C]">
                    <Smartphone className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-white">Get the Savourly App</h3>
                    <p className="text-xs text-[#F7F5EB]/75">
                      Live rider map &amp; curated seasonal menus
                    </p>
                  </div>
                </div>
                <div className="mt-4 grid grid-cols-2 gap-2.5">
                  <button
                    type="button"
                    onClick={() =>
                      showToast({
                        type: 'info',
                        title: 'Google Play Store',
                        description: 'Android app download link (demo preview).',
                      })
                    }
                    className="rounded-xl bg-[#F7F5EB] px-3 py-2 text-left text-[#252923] transition-colors hover:bg-[#E8EDE5]"
                  >
                    <span className="block text-[10px] text-[#596154]">GET IT ON</span>
                    <span className="text-xs font-bold">Google Play</span>
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      showToast({
                        type: 'info',
                        title: 'Apple App Store',
                        description: 'iOS app download link (demo preview).',
                      })
                    }
                    className="rounded-xl bg-[#F7F5EB] px-3 py-2 text-left text-[#252923] transition-colors hover:bg-[#E8EDE5]"
                  >
                    <span className="block text-[10px] text-[#596154]">Download on</span>
                    <span className="text-xs font-bold">App Store</span>
                  </button>
                </div>

                <div className="mt-4 flex flex-wrap items-center gap-4 border-t border-white/15 pt-3 text-xs text-[#F7F5EB]/70">
                  <span className="inline-flex items-center gap-1">
                    <Mail className="h-3.5 w-3.5 text-[#E6B88A]" /> care@savourly.in
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <Phone className="h-3.5 w-3.5 text-[#E6B88A]" /> +91 80 4123 9800
                  </span>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-white/15 pt-6 text-xs text-[#F7F5EB]/65 sm:flex-row">
            <p>© {new Date().getFullYear()} Savourly Technologies Pvt. Ltd. Demo Platform.</p>
            <p className="inline-flex items-center gap-1">
              <MapPin className="h-3.5 w-3.5 text-[#E6B88A]" />
              Serving Bengaluru, Mumbai, Delhi, Hyderabad &amp; Pune
            </p>
          </div>
        </div>
      </footer>

      <AnimatePresence>
        {topic && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#252923]/50 p-4 backdrop-blur-sm"
            onClick={() => setTopic(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 10 }}
              transition={{ duration: 0.2 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-lg rounded-[20px] border border-[#DCE3D8] bg-white p-6 shadow-2xl"
              role="dialog"
              aria-modal="true"
            >
              <div className="flex items-center justify-between border-b border-[#DCE3D8] pb-3">
                <h3 className="font-display text-xl font-bold text-[#252923]">
                  {INFO_CONTENT[topic].title}
                </h3>
                <button
                  type="button"
                  onClick={() => setTopic(null)}
                  className="rounded-lg p-1.5 text-[#596154] hover:bg-[#E8EDE5] hover:text-[#174C3C]"
                  aria-label="Close"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
              <div className="mt-4 space-y-3 text-sm leading-relaxed text-[#596154]">
                {INFO_CONTENT[topic].body.map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))}
              </div>
              <div className="mt-6 flex justify-end">
                <button
                  type="button"
                  onClick={() => setTopic(null)}
                  className="rounded-xl bg-[#174C3C] px-5 py-2 text-sm font-semibold text-white hover:bg-[#103A2D]"
                >
                  Got it
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
