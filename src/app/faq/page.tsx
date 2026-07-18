import { MessageSquare, HelpCircle } from 'lucide-react';
import Link from 'next/link';

export const metadata = {
  title: 'Frequently Asked Questions | FLOW',
  description: 'Learn about our WhatsApp ordering process, shipping times in Egypt, return policies, and materials.',
};

export default function FAQPage() {
  const faqs = [
    {
      q: 'How does the ordering process work?',
      a: 'We operate a WhatsApp-only ordering system. When you find an item you like on our catalog, select your size and color and click "Order on WhatsApp". This will open a conversation with our team with your order request pre-filled. We will confirm your details, inspect stock levels, and issue your order invoice directly in chat.',
    },
    {
      q: 'Why don\'t you have a standard shopping cart or checkout?',
      a: 'To guarantee the perfect fit and personal service. Streetwear fits vary and we prefer chatting with our customers to double check measurements (height/weight) before shipping items out. It eliminates wrong-size shipping errors and supports custom assistance.',
    },
    {
      q: 'What payment methods do you support?',
      a: 'We support Cash on Delivery (COD) across Egypt. You pay only after inspecting the product upon arrival. For refunds or returns, we transfer funds back via Vodafone Cash, InstaPay, or bank transfers.',
    },
    {
      q: 'What is the shipping cost and delivery duration?',
      a: 'We ship to all governorates in Egypt. Delivery typically takes 2 to 4 business days. Standard shipping rates vary by governorate: Cairo & Giza (60 EGP), Alexandria (75 EGP), and Other Governorates (90 EGP).',
    },
    {
      q: 'What is your return and exchange policy?',
      a: 'We offer a 14-day return and exchange policy starting from the date of delivery. Items must be unworn, unwashed, and in their original packaging with tags attached. Just message us on WhatsApp with your Order ID, and we will send a courier to collect the exchange or return.',
    },
    {
      q: 'Where are your clothes manufactured?',
      a: 'All our products are proudly designed and manufactured in Egypt. We source premium heavyweight Egyptian cotton and use high-grade embroidery machines to deliver high-end international streetwear standards locally.',
    },
  ];

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-16 w-full flex-grow">
      {/* Title */}
      <div className="text-center mb-12 space-y-2">
        <HelpCircle className="w-10 h-10 text-gold mx-auto" />
        <h1 className="text-3xl font-extrabold uppercase tracking-widest text-foreground">
          FAQs & <span className="text-gold">Support</span>
        </h1>
        <p className="text-sm text-text-secondary">
          Find answers to common questions about our brand, shipping, and WhatsApp orders.
        </p>
      </div>

      {/* FAQs List */}
      <div className="space-y-6">
        {faqs.map((faq, idx) => (
          <div
            key={idx}
            className="bg-bg-secondary border border-border/80 rounded-lg p-6 shadow-sm hover:border-gold/30 transition-all duration-300"
          >
            <h3 className="text-base font-bold text-foreground uppercase tracking-wide mb-3 flex items-start gap-2.5">
              <span className="text-gold font-extrabold">Q.</span>
              {faq.q}
            </h3>
            <p className="text-sm text-text-secondary leading-relaxed pl-6 border-l border-gold/30">
              {faq.a}
            </p>
          </div>
        ))}
      </div>

      {/* Call to action */}
      <div className="mt-12 text-center p-8 bg-bg-secondary border border-border rounded-lg space-y-4">
        <MessageSquare className="w-8 h-8 text-gold mx-auto" />
        <h4 className="font-bold uppercase tracking-wider">Have Another Question?</h4>
        <p className="text-xs text-text-secondary max-w-sm mx-auto">
          Our team is active daily on WhatsApp to help you with sizes, orders, and tracking.
        </p>
        <div className="pt-2">
          <a
            href="https://wa.me/201035269808"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 bg-gold hover:bg-gold-hover text-black font-bold uppercase tracking-wider text-xs rounded-full transition-colors shadow-md hover:shadow-gold/20"
          >
            Chat with Customer Care
          </a>
        </div>
      </div>
    </div>
  );
}
