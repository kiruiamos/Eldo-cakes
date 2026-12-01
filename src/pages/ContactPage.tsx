import { CheckCircle2, Clock, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { useState, type FormEvent } from 'react';
import { api } from '../lib/api';

export function ContactPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [sent, setSent] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);
    setSent(false);

    if (name.trim().length < 2) {
      setError('Please enter your name.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }
    if (subject.trim().length < 3) {
      setError('Please enter a subject.');
      return;
    }
    if (message.trim().length < 10) {
      setError('Please enter a message of at least 10 characters.');
      return;
    }

    setSubmitting(true);
    try {
      await api.sendContact({
        name: name.trim(),
        email: email.trim(),
        subject: subject.trim(),
        message: message.trim(),
      });
      setSent(true);
      setName('');
      setEmail('');
      setSubject('');
      setMessage('');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to send message.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="mx-auto max-w-6xl space-y-12 px-4 py-12 sm:px-6">
      <div className="max-w-2xl">
        <p className="text-xs font-semibold tracking-wider text-[#E91E63] uppercase">
          Get in Touch
        </p>
        <h1 className="font-display mt-1 text-4xl text-[#3E2723]">
          Talk to Our Eldoret Bakers
        </h1>
        <p className="mt-2 text-sm text-[#6D4C41]">
          Questions about wedding tastings, custom theme cakes, dietary requests, or same-day orders? Send us a note and we will reply promptly.
        </p>
      </div>

      <div className="grid items-start gap-8 lg:grid-cols-12">
        {/* Contact Form */}
        <form
          onSubmit={handleSubmit}
          className="space-y-4 rounded-3xl border border-[#3E2723]/10 bg-white p-6 shadow-sm sm:p-8 lg:col-span-7"
        >
          <h2 className="text-xl font-semibold text-[#3E2723]">Send a Message</h2>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="contact-name" className="block text-xs font-medium text-[#3E2723]">
                Full Name *
              </label>
              <input
                id="contact-name"
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. Sharon Bett"
                className="mt-1 w-full rounded-xl border border-[#3E2723]/15 bg-[#FFF8F0]/50 px-3.5 py-2.5 text-sm text-[#3E2723] focus:border-[#E91E63] focus:bg-white focus:outline-none"
              />
            </div>

            <div>
              <label htmlFor="contact-email" className="block text-xs font-medium text-[#3E2723]">
                Email Address *
              </label>
              <input
                id="contact-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="sharon@example.com"
                className="mt-1 w-full rounded-xl border border-[#3E2723]/15 bg-[#FFF8F0]/50 px-3.5 py-2.5 text-sm text-[#3E2723] focus:border-[#E91E63] focus:bg-white focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label htmlFor="contact-subject" className="block text-xs font-medium text-[#3E2723]">
              Subject *
            </label>
            <input
              id="contact-subject"
              type="text"
              required
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              placeholder="e.g. Wedding Cake Tasting Booking"
              className="mt-1 w-full rounded-xl border border-[#3E2723]/15 bg-[#FFF8F0]/50 px-3.5 py-2.5 text-sm text-[#3E2723] focus:border-[#E91E63] focus:bg-white focus:outline-none"
            />
          </div>

          <div>
            <label htmlFor="contact-message" className="block text-xs font-medium text-[#3E2723]">
              Message *
            </label>
            <textarea
              id="contact-message"
              required
              rows={5}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Share your event date, guest count, flavor ideas, or delivery location..."
              className="mt-1 w-full rounded-xl border border-[#3E2723]/15 bg-[#FFF8F0]/50 px-3.5 py-2.5 text-sm text-[#3E2723] focus:border-[#E91E63] focus:bg-white focus:outline-none"
            />
          </div>

          {error && (
            <div className="rounded-xl border border-[#E91E63]/30 bg-[#FFF0F5] px-4 py-2.5 text-xs font-medium text-[#C2185B]">
              {error}
            </div>
          )}

          {sent && (
            <div className="flex items-center gap-2 rounded-xl bg-[#64FFDA]/25 px-4 py-3 text-xs font-medium text-[#3E2723]">
              <CheckCircle2 className="h-4 w-4 shrink-0 text-[#E91E63]" aria-hidden="true" />
              <span>Message received! Our bakery coordinator will reply shortly.</span>
            </div>
          )}

          <button
            type="submit"
            disabled={submitting}
            className="cursor-pointer rounded-full bg-gradient-to-r from-[#E91E63] to-[#C2185B] px-7 py-3 text-sm font-semibold text-white shadow-sm transition-transform duration-150 hover:-translate-y-0.5 disabled:opacity-60"
          >
            {submitting ? 'Sending...' : 'Send Message'}
          </button>
        </form>

        {/* Direct Details & Location Card */}
        <div className="space-y-6 lg:col-span-5">
          <div className="space-y-4 rounded-3xl border border-[#3E2723]/10 bg-white p-6 shadow-sm">
            <h2 className="text-lg font-semibold text-[#3E2723]">Visit Our Bakery</h2>
            <ul className="space-y-3 text-sm text-[#6D4C41]">
              <li className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#E91E63]" aria-hidden="true" />
                <span>University of Eldoret, Main Campus (Chepkoilel), Eldoret</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="h-4 w-4 shrink-0 text-[#E91E63]" aria-hidden="true" />
                <a
                  href="tel:+254799474782"
                  className="tabular-nums transition-colors hover:text-[#E91E63]"
                >
                  +254 799 474 782
                </a>
              </li>
              <li className="flex items-center gap-3">
                <MessageCircle className="h-4 w-4 shrink-0 text-[#00897B]" aria-hidden="true" />
                <a
                  href="https://wa.me/254799474782"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium text-[#00695C] tabular-nums transition-colors hover:underline"
                >
                  Chat on WhatsApp (+254 799 474 782)
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="h-4 w-4 shrink-0 text-[#E91E63]" aria-hidden="true" />
                <a
                  href="mailto:dramoskemboikirui@gmail.com"
                  className="break-all transition-colors hover:text-[#E91E63]"
                >
                  dramoskemboikirui@gmail.com
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#E91E63]" aria-hidden="true" />
                <span>Mon – Sat: 7:30 AM – 7:30 PM · Sun: 10:00 AM – 5:00 PM</span>
              </li>
            </ul>

            <a
              href="https://wa.me/254799474782"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-order-glow inline-flex w-full items-center justify-center gap-2 rounded-full px-5 py-2.5 text-xs font-semibold"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              <span>Order or Inquire on WhatsApp</span>
            </a>
          </div>

          {/* Clean Eldoret Neighborhood Map Illustration */}
          <div className="overflow-hidden rounded-3xl border border-[#3E2723]/10 bg-white shadow-sm">
            <svg
              viewBox="0 0 400 220"
              className="h-52 w-full bg-[#FFF8F0]"
              role="img"
              aria-label="Map showing ELDO CAKES at University of Eldoret, Main Campus"
            >
              <rect width="400" height="220" fill="#FFF8F0" />
              <path d="M0 115 L400 95" stroke="#EFE0D5" strokeWidth="18" />
              <path d="M195 0 L215 220" stroke="#EFE0D5" strokeWidth="14" />
              <path d="M80 0 L95 220" stroke="#F5EBE2" strokeWidth="8" />
              <rect x="218" y="34" width="142" height="44" rx="8" fill="#F3EEFF" stroke="#B388FF" />
              <text x="289" y="60" textAnchor="middle" fill="#3E2723" fontSize="11" fontWeight="600">
                University of Eldoret
              </text>
              <text x="92" y="94" fill="#6D4C41" fontSize="10" fontWeight="500">
                Eldoret – Ziwa Rd
              </text>
              <circle cx="205" cy="138" r="22" fill="#E91E63" fillOpacity="0.14" />
              <circle cx="205" cy="138" r="10" fill="#E91E63" />
              <rect x="145" y="160" width="120" height="28" rx="14" fill="#3E2723" />
              <text x="205" y="178" textAnchor="middle" fill="#FFFFFF" fontSize="11" fontWeight="600">
                ELDO CAKES
              </text>
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}
