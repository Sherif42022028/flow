import { Ruler, Info, ShieldAlert } from 'lucide-react';
import Link from 'next/link';

export const metadata = {
  title: 'Size Guide | FLOW',
  description: 'Detailed size charts and measurements guide for FLOW streetwear clothing drops.',
};

export default function SizeGuidePage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 w-full flex-grow">
      {/* Title */}
      <div className="text-center mb-12 space-y-2">
        <Ruler className="w-10 h-10 text-gold mx-auto" />
        <h1 className="text-3xl font-extrabold uppercase tracking-widest text-foreground">
          Size <span className="text-gold">Guide</span>
        </h1>
        <p className="text-sm text-text-secondary max-w-md mx-auto">
          Find your perfect fit. Our sizes are tailored for a relaxed, oversized streetwear silhouette.
        </p>
      </div>

      {/* Measurement Tables */}
      <div className="space-y-12">
        {/* Table 1: Hoodies */}
        <div className="bg-bg-secondary border border-border rounded-lg overflow-hidden p-6 shadow-md space-y-4">
          <h3 className="text-lg font-bold uppercase tracking-wider text-gold border-b border-border/80 pb-2">
            Signature Oversized Tees
          </h3>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs sm:text-sm border-collapse">
              <thead>
                <tr className="border-b border-border font-bold uppercase text-text-secondary bg-background/50">
                  <th className="py-3 px-4">Size</th>
                  <th className="py-3 px-4">Chest Width (cm)</th>
                  <th className="py-3 px-4">Length (cm)</th>
                  <th className="py-3 px-4">Sleeve Length (cm)</th>
                  <th className="py-3 px-4">Recommended Height (cm)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border/60">
                <tr className="hover:bg-background/25">
                  <td className="py-3 px-4 font-bold">S</td>
                  <td className="py-3 px-4">58</td>
                  <td className="py-3 px-4">68</td>
                  <td className="py-3 px-4">58</td>
                  <td className="py-3 px-4">160–170</td>
                </tr>
                <tr className="hover:bg-background/25">
                  <td className="py-3 px-4 font-bold">M</td>
                  <td className="py-3 px-4">61</td>
                  <td className="py-3 px-4">71</td>
                  <td className="py-3 px-4">60</td>
                  <td className="py-3 px-4">170–178</td>
                </tr>
                <tr className="hover:bg-background/25">
                  <td className="py-3 px-4 font-bold">L</td>
                  <td className="py-3 px-4">64</td>
                  <td className="py-3 px-4">74</td>
                  <td className="py-3 px-4">62</td>
                  <td className="py-3 px-4">178–185</td>
                </tr>
                <tr className="hover:bg-background/25">
                  <td className="py-3 px-4 font-bold">XL</td>
                  <td className="py-3 px-4">67</td>
                  <td className="py-3 px-4">77</td>
                  <td className="py-3 px-4">64</td>
                  <td className="py-3 px-4">185+</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        {/* Table 2: T-Shirts */}
        <div className="bg-bg-secondary border border-border rounded-lg overflow-hidden p-6 shadow-md space-y-4">
          <h3 className="text-lg font-bold uppercase tracking-wider text-gold border-b border-border/80 pb-2">
            Streetwear Heavyweight Tees
          </h3>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs sm:text-sm border-collapse">
              <thead>
                <tr className="border-b border-border font-bold uppercase text-text-secondary bg-background/50">
                  <th className="py-3 px-4">Size</th>
                  <th className="py-3 px-4">Chest Width (cm)</th>
                  <th className="py-3 px-4">Length (cm)</th>
                  <th className="py-3 px-4">Shoulders Width (cm)</th>
                  <th className="py-3 px-4">Recommended Height (cm)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border/60">
                <tr className="hover:bg-background/25">
                  <td className="py-3 px-4 font-bold">S</td>
                  <td className="py-3 px-4">54</td>
                  <td className="py-3 px-4">70</td>
                  <td className="py-3 px-4">48</td>
                  <td className="py-3 px-4">160–170</td>
                </tr>
                <tr className="hover:bg-background/25">
                  <td className="py-3 px-4 font-bold">M</td>
                  <td className="py-3 px-4">57</td>
                  <td className="py-3 px-4">73</td>
                  <td className="py-3 px-4">51</td>
                  <td className="py-3 px-4">170–178</td>
                </tr>
                <tr className="hover:bg-background/25">
                  <td className="py-3 px-4 font-bold">L</td>
                  <td className="py-3 px-4">60</td>
                  <td className="py-3 px-4">76</td>
                  <td className="py-3 px-4">54</td>
                  <td className="py-3 px-4">178–185</td>
                </tr>
                <tr className="hover:bg-background/25">
                  <td className="py-3 px-4 font-bold">XL</td>
                  <td className="py-3 px-4">63</td>
                  <td className="py-3 px-4">79</td>
                  <td className="py-3 px-4">57</td>
                  <td className="py-3 px-4">185+</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Measurement Tips */}
      <div className="mt-12 bg-gold/10 border border-gold/25 p-6 rounded-lg space-y-4">
        <h4 className="text-sm font-bold uppercase tracking-wider text-gold flex items-center gap-2">
          <Info className="w-5 h-5" /> How to Measure
        </h4>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-xs leading-relaxed text-foreground/95">
          <div className="space-y-1">
            <span className="font-bold uppercase text-gold block">1. Chest Width</span>
            <p>Measure flat across the chest from armpit to armpit. Double this number for full chest circumference.</p>
          </div>
          <div className="space-y-1">
            <span className="font-bold uppercase text-gold block">2. Front Length</span>
            <p>Measure from the highest point of the shoulder (beside the collar) down to the bottom hem of the garment.</p>
          </div>
          <div className="space-y-1">
            <span className="font-bold uppercase text-gold block">3. Sleeve Length</span>
            <p>On oversized tees, measure from the shoulder seam edge down to the end of the sleeve cuff.</p>
          </div>
        </div>
      </div>

      {/* Still unsure banner */}
      <div className="mt-10 text-center space-y-3 bg-bg-secondary p-8 rounded-lg border border-border">
        <ShieldAlert className="w-8 h-8 text-gold mx-auto" />
        <h4 className="font-bold uppercase tracking-wider">Still Unsure About Your Size?</h4>
        <p className="text-xs text-text-secondary max-w-md mx-auto">
          We want to make sure you get the absolute best fit. When you place your order via WhatsApp, our team will review your height and weight inputs to double-check size compatibility before shipping.
        </p>
        <div className="pt-2">
          <Link
            href="/shop"
            className="inline-block px-6 py-2.5 bg-gold hover:bg-gold-hover text-black font-bold uppercase tracking-wider text-xs rounded-full transition-all duration-300"
          >
            Start Shopping
          </Link>
        </div>
      </div>
    </div>
  );
}
