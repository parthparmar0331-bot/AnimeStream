import { Check, Crown, Zap, ShieldCheck, Star } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { SUBSCRIPTION_TIERS } from '@/lib/mock-data';
import { cn } from '@/lib/utils';
import { Badge } from '@/components/ui/badge';

export default function SubscriptionsPage() {
  return (
    <div className="pt-28 pb-20 px-6 md:px-12 max-w-7xl mx-auto space-y-16 min-h-screen">
      <header className="text-center space-y-4 max-w-2xl mx-auto">
        <h1 className="text-4xl md:text-5xl font-bold font-headline text-white">Choose Your Journey</h1>
        <p className="text-muted-foreground text-lg">
          Unlock the ultimate anime experience. Ad-free, high-definition, and exclusive perks waiting for you.
        </p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {SUBSCRIPTION_TIERS.map((tier) => (
          <div 
            key={tier.id} 
            className={cn(
              "relative flex flex-col p-8 rounded-3xl border transition-all hover:scale-[1.02]",
              tier.isPopular ? "bg-secondary/40 border-primary shadow-2xl shadow-primary/10" : "bg-card border-white/5"
            )}
          >
            {tier.isPopular && (
              <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                <Badge className="bg-primary hover:bg-primary text-white px-4 py-1 text-xs font-bold uppercase tracking-wider">
                  Most Popular
                </Badge>
              </div>
            )}

            <div className="space-y-6 flex-1">
              <div className="space-y-2">
                <h3 className="text-2xl font-bold font-headline text-white">{tier.name}</h3>
                <div className="flex items-baseline gap-1">
                  <span className="text-4xl font-bold text-white">{tier.price}</span>
                  <span className="text-muted-foreground text-sm">{tier.period}</span>
                </div>
              </div>

              <div className="space-y-4">
                <p className="text-xs font-bold text-muted-foreground uppercase tracking-widest">What's Included</p>
                <ul className="space-y-3">
                  {tier.features.map((feature, i) => (
                    <li key={i} className="flex items-start gap-3 text-sm text-white/80">
                      <div className={cn("mt-1 p-0.5 rounded-full", tier.isPopular ? "bg-primary/20 text-primary" : "bg-white/10 text-white")}>
                        <Check className="w-3 h-3" />
                      </div>
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <Button 
              className={cn(
                "mt-8 w-full h-12 font-bold text-lg rounded-xl",
                tier.isPopular ? "bg-primary hover:bg-primary/90" : "bg-secondary hover:bg-secondary/80"
              )}
            >
              {tier.id === 'free' ? 'Get Started' : 'Upgrade Now'}
            </Button>
          </div>
        ))}
      </div>

      {/* Comparison Section */}
      <section className="bg-secondary/20 rounded-3xl border border-white/5 p-8 md:p-12 space-y-12">
        <div className="text-center space-y-2">
          <h2 className="text-3xl font-bold font-headline text-white">Compare All Features</h2>
          <p className="text-muted-foreground">Detailed breakdown of what each tier offers.</p>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-white/10">
                <th className="py-4 px-6 text-sm font-bold text-muted-foreground uppercase tracking-widest">Features</th>
                <th className="py-4 px-6 text-center text-white font-headline font-bold">Fan</th>
                <th className="py-4 px-6 text-center text-primary font-headline font-bold">Mega Fan</th>
                <th className="py-4 px-6 text-center text-accent font-headline font-bold">Ultimate</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {[
                { label: 'Ad-free experience', fan: false, mega: true, ultimate: true },
                { label: 'Simulcasts from Japan', fan: false, mega: true, ultimate: true },
                { label: 'Max Video Quality', fan: '720p', mega: '1080p', ultimate: '4K/HDR' },
                { label: 'Offline Downloads', fan: false, mega: true, ultimate: true },
                { label: 'Simultaneous Streams', fan: '1', mega: '4', ultimate: '6' },
                { label: 'Store Discount', fan: '0%', mega: '0%', ultimate: '15%' },
                { label: 'Annual Swag Bag', fan: false, mega: false, ultimate: true },
              ].map((row, i) => (
                <tr key={i} className="hover:bg-white/5 transition-colors">
                  <td className="py-4 px-6 text-sm text-white font-medium">{row.label}</td>
                  <td className="py-4 px-6 text-center">
                    {typeof row.fan === 'boolean' ? (
                      row.fan ? <Check className="w-5 h-5 text-green-500 mx-auto" /> : <ShieldCheck className="w-5 h-5 text-muted-foreground/30 mx-auto" />
                    ) : (
                      <span className="text-sm text-muted-foreground">{row.fan}</span>
                    )}
                  </td>
                  <td className="py-4 px-6 text-center">
                    {typeof row.mega === 'boolean' ? (
                      row.mega ? <Check className="w-5 h-5 text-primary mx-auto" /> : <ShieldCheck className="w-5 h-5 text-muted-foreground/30 mx-auto" />
                    ) : (
                      <span className="text-sm text-primary font-bold">{row.mega}</span>
                    )}
                  </td>
                  <td className="py-4 px-6 text-center">
                    {typeof row.ultimate === 'boolean' ? (
                      row.ultimate ? <Check className="w-5 h-5 text-accent mx-auto" /> : <ShieldCheck className="w-5 h-5 text-muted-foreground/30 mx-auto" />
                    ) : (
                      <span className="text-sm text-accent font-bold">{row.ultimate}</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* FAQ */}
      <section className="max-w-3xl mx-auto space-y-8">
        <h2 className="text-3xl font-bold font-headline text-white text-center">Frequently Asked Questions</h2>
        <div className="grid gap-6">
          {[
            { q: "Can I cancel my subscription anytime?", a: "Yes, you can cancel your subscription at any time through your profile settings. You will continue to have access until the end of your billing cycle." },
            { q: "How do I get the 15% store discount?", a: "Ultimate Fan members automatically see discounted prices in the shop when logged into their account." },
            { q: "What is a 'Simulcast'?", a: "Simulcasts are new episodes that are available on StreamRealm shortly after they air on television in Japan." }
          ].map((faq, i) => (
            <div key={i} className="p-6 bg-card border border-white/5 rounded-2xl space-y-2">
              <h4 className="font-bold text-white">{faq.q}</h4>
              <p className="text-sm text-muted-foreground">{faq.a}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
