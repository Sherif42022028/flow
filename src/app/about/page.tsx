import { Star, ShieldCheck, Heart, Sparkles } from 'lucide-react';
import Link from 'next/link';

export const metadata = {
  title: 'Our Story | FLOW',
  description: 'Learn about FLOW, a luxury streetwear brand for youth, crafting heavy fabrics and gold details in Egypt.',
};

export default function AboutPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 w-full flex-grow space-y-16">
      {/* Brand Intro */}
      <section className="text-center space-y-4">
        <Star className="w-10 h-10 text-gold mx-auto animate-spin" style={{ animationDuration: '8s' }} />
        <h1 className="text-4xl font-extrabold uppercase tracking-widest text-foreground">
          The <span className="text-gold">FLOW</span> Story
        </h1>
        <p className="text-sm text-text-secondary max-w-xl mx-auto font-medium uppercase tracking-wider">
          Premium Streetwear • Luxury Aesthetics • Personal Care
        </p>
      </section>

      {/* Story Narrative */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
        <div className="space-y-4 text-sm leading-relaxed text-text-secondary">
          <h3 className="text-xl font-bold uppercase tracking-wider text-foreground">
            Born in the <span className="text-gold">Dark</span>, Gilded in <span className="text-gold">Gold</span>
          </h3>
          <p>
            FLOW was founded in Cairo, Egypt, as a response to generic fast-fashion. We saw a gap in the streetwear market for clothing that combines high-weight luxury cotton with high-contrast, premium metallic details.
          </p>
          <p>
            Our brand name defines our identity. We design minimalist, black-and-gold t-shirts that allow the youth to stand out with understated elegance and bold structures.
          </p>
          <p>
            By designing and manufacturing 100% of our products locally, we source the highest grade of world-renowned Egyptian cotton, tailoring items that keep their shape, soft finish, and gold prints intact.
          </p>
        </div>
        <div className="bg-bg-secondary p-8 rounded-lg border border-border space-y-6 flex flex-col justify-center">
          <h4 className="text-base font-bold uppercase tracking-wider text-gold border-b border-border pb-2 flex items-center gap-2">
            <Sparkles className="w-5 h-5" /> Our Quality Pillars
          </h4>
          <div className="space-y-4 text-xs">
            <div className="flex gap-3">
              <ShieldCheck className="w-6 h-6 text-gold flex-shrink-0" />
              <div>
                <strong className="text-foreground block uppercase mb-0.5">Heavyweight Fabric</strong>
                <span>We use 240+ GSM combed Egyptian cotton for our premium t-shirts to ensure thick, durable shapes.</span>
              </div>
            </div>
            <div className="flex gap-3">
              <Star className="w-6 h-6 text-gold flex-shrink-0" />
              <div>
                <strong className="text-foreground block uppercase mb-0.5">Gold Typography</strong>
                <span>Our prints use premium metallic gold accents that do not fade or wear off with wash cycles.</span>
              </div>
            </div>
            <div className="flex gap-3">
              <Heart className="w-6 h-6 text-gold flex-shrink-0" />
              <div>
                <strong className="text-foreground block uppercase mb-0.5">Direct Chat Relationship</strong>
                <span>No cold, automated checkouts. We speak with you on WhatsApp to double-check fits, recommend sizes, and ensure satisfaction.</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Philosophy Section */}
      <section className="text-center max-w-2xl mx-auto space-y-4 py-8 border-y border-border/60">
        <h3 className="text-lg font-bold uppercase tracking-widest text-foreground">
          Why <span className="text-gold">WhatsApp Only</span>?
        </h3>
        <p className="text-xs text-text-secondary leading-relaxed">
          Standard websites treat customers like order numbers. We want to treat you like a guest in our studio. By directing checkout to WhatsApp, we help you pick sizes based on height/weight, verify delivery addresses, coordinate exact shipping dates, and support custom styling requests. It provides the security of Cash on Delivery coupled with personal support.
        </p>
      </section>

      {/* CTA Footer */}
      <section className="text-center">
        <Link
          href="/shop"
          className="px-8 py-4 bg-gold hover:bg-gold-hover text-black font-bold uppercase tracking-wider text-sm rounded-full transition-all duration-300 shadow-lg shadow-gold/20 hover:scale-105 inline-block"
        >
          Explore Signature Drops
        </Link>
      </section>
    </div>
  );
}
