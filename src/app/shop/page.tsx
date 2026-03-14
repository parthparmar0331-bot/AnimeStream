import { ShoppingBag, Filter, Star, Truck, ShieldCheck, Tag } from 'lucide-react';
import { SHOP_ITEMS } from '@/lib/mock-data';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

export default function ShopPage() {
  return (
    <div className="pt-28 pb-20 px-6 md:px-12 max-w-7xl mx-auto space-y-12 min-h-screen">
      <header className="space-y-4">
        <div className="flex items-center gap-2 text-primary">
          <ShoppingBag className="w-6 h-6" />
          <h1 className="text-3xl font-bold font-headline text-white">Anime Merchandise Store</h1>
        </div>
        <p className="text-muted-foreground max-w-2xl">
          Exclusive figures, apparel, and collectibles from your favorite series. Premium members get 15% off all items!
        </p>
      </header>

      {/* Hero Promo */}
      <div className="relative rounded-3xl overflow-hidden h-80 flex items-center bg-primary/10 border border-primary/20">
        <div className="relative z-10 p-12 space-y-6 max-w-lg">
          <Badge className="bg-accent text-accent-foreground font-bold">LIMITED EDITION</Badge>
          <h2 className="text-4xl font-bold font-headline text-white">Starlight Voyager: Collector's Kit</h2>
          <p className="text-muted-foreground">Pre-order the ultimate bundle including a 1/7 scale figure and exclusive soundtrack vinyl.</p>
          <Button size="lg" className="bg-primary hover:bg-primary/90 font-bold rounded-xl h-12">Pre-order Now</Button>
        </div>
        <div className="absolute right-0 top-0 h-full w-1/2 hidden md:block">
           <Image src="https://picsum.photos/seed/shophero/800/400" alt="Special Offer" fill className="object-cover opacity-60" />
           <div className="absolute inset-0 bg-gradient-to-r from-background to-transparent" />
        </div>
      </div>

      <div className="flex flex-col md:flex-row gap-12">
        {/* Sidebar Filters */}
        <aside className="w-full md:w-64 space-y-8">
           <div className="space-y-4">
              <h3 className="font-bold font-headline flex items-center gap-2 text-white">
                <Filter className="w-4 h-4" /> Filter Categories
              </h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li className="flex items-center justify-between hover:text-primary cursor-pointer transition-colors group">
                  <span className="group-hover:translate-x-1 transition-transform">All Items</span>
                  <span className="bg-secondary px-2 py-0.5 rounded text-xs">42</span>
                </li>
                {['Figures', 'Apparel', 'Collectibles', 'Media'].map((cat) => (
                  <li key={cat} className="flex items-center justify-between hover:text-primary cursor-pointer transition-colors group">
                    <span className="group-hover:translate-x-1 transition-transform">{cat}</span>
                    <span className="bg-secondary px-2 py-0.5 rounded text-xs">
                      {SHOP_ITEMS.filter(i => i.category === cat).length}
                    </span>
                  </li>
                ))}
              </ul>
           </div>

           <div className="p-6 bg-secondary/30 rounded-2xl border border-white/5 space-y-4">
              <div className="flex items-center gap-3 text-accent">
                <Truck className="w-5 h-5" />
                <p className="text-sm font-bold">Fast Delivery</p>
              </div>
              <p className="text-xs text-muted-foreground leading-relaxed">Free international shipping on orders over $100.</p>
              
              <div className="flex items-center gap-3 text-green-500">
                <ShieldCheck className="w-5 h-5" />
                <p className="text-sm font-bold">Authentic Only</p>
              </div>
              <p className="text-xs text-muted-foreground leading-relaxed">We source directly from official studios in Japan.</p>
           </div>
           
           <div className="p-6 bg-primary/10 rounded-2xl border border-primary/20 space-y-4">
              <div className="flex items-center gap-2 text-primary">
                <Tag className="w-5 h-5" />
                <p className="text-sm font-bold">Member Perks</p>
              </div>
              <p className="text-xs text-muted-foreground leading-relaxed">Ultimate Fan members get 15% off their entire order.</p>
              <Button variant="link" className="text-primary p-0 h-auto text-xs font-bold">UPGRADE NOW</Button>
           </div>
        </aside>

        {/* Product Grid */}
        <div className="flex-1 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
           {SHOP_ITEMS.map((item) => (
             <div key={item.id} className="group flex flex-col bg-card rounded-2xl overflow-hidden border border-white/5 hover:border-primary/50 transition-all hover:shadow-xl hover:shadow-primary/5">
                <div className="aspect-square relative overflow-hidden bg-white/5">
                  <Image 
                    src={item.image} 
                    alt={item.name} 
                    fill 
                    className="object-cover group-hover:scale-110 transition-transform duration-500"
                    data-ai-hint="anime merch"
                  />
                  <div className="absolute top-3 left-3">
                    <Badge variant="outline" className="bg-background/60 backdrop-blur-md border-white/10">{item.category}</Badge>
                  </div>
                </div>
                <div className="p-6 space-y-4 flex flex-col flex-1">
                  <div className="flex-1 space-y-2">
                    <div className="flex items-center justify-between">
                      <h4 className="font-bold text-white group-hover:text-primary transition-colors">{item.name}</h4>
                      <div className="flex items-center gap-1 text-yellow-500">
                        <Star className="w-3 h-3 fill-current" />
                        <span className="text-xs">4.8</span>
                      </div>
                    </div>
                    <p className="text-xs text-muted-foreground line-clamp-2 leading-relaxed">
                      {item.description || "Authentic high-quality merchandise for true anime fans."}
                    </p>
                  </div>
                  <div className="flex items-center justify-between pt-2">
                    <span className="text-2xl font-bold font-headline text-white">${item.price.toFixed(2)}</span>
                    <Button size="sm" className="bg-primary hover:bg-primary/90 font-bold px-6">Add to Cart</Button>
                  </div>
                </div>
             </div>
           ))}
        </div>
      </div>
    </div>
  );
}
