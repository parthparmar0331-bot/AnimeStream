import { User, Mail, CreditCard, History, Settings, ShieldCheck, Clock, Crown } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import Image from 'next/image';
import { ANIME_DATA } from '@/lib/mock-data';

export default function ProfilePage() {
  const watchHistory = ANIME_DATA.slice(0, 3);

  return (
    <div className="pt-28 pb-20 px-6 md:px-12 max-w-5xl mx-auto space-y-12">
      <header className="flex flex-col md:flex-row items-center gap-8 pb-12 border-b border-white/10">
        <div className="relative w-32 h-32 rounded-full overflow-hidden border-4 border-primary/20 shadow-2xl shadow-primary/20">
          <Image src="https://picsum.photos/seed/useravatar/200/200" alt="Avatar" fill className="object-cover" />
        </div>
        <div className="flex-1 text-center md:text-left space-y-4">
          <div className="space-y-1">
            <h1 className="text-4xl font-bold font-headline text-white">Alex Rivera</h1>
            <p className="text-muted-foreground">Member since November 2023</p>
          </div>
          <div className="flex flex-wrap justify-center md:justify-start gap-3">
            <Badge className="bg-primary hover:bg-primary text-white py-1 px-4 text-sm font-bold flex gap-2">
              <Crown className="w-4 h-4" /> PREMIUM PLUS
            </Badge>
            <Badge variant="outline" className="border-white/20 text-muted-foreground py-1 px-4 text-sm font-bold">
              LVL 24 OTK
            </Badge>
          </div>
        </div>
        <Button variant="outline" className="border-white/20">
          <Settings className="w-4 h-4 mr-2" /> Edit Profile
        </Button>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
        <aside className="space-y-8">
           <div className="space-y-4">
              <h3 className="text-sm font-bold text-muted-foreground uppercase tracking-widest">Account Details</h3>
              <div className="space-y-4">
                <div className="flex items-center gap-3 text-white">
                  <Mail className="w-5 h-5 text-primary" />
                  <div>
                    <p className="text-xs text-muted-foreground">Email</p>
                    <p className="text-sm font-medium">alex.rivera@example.com</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 text-white">
                  <CreditCard className="w-5 h-5 text-primary" />
                  <div>
                    <p className="text-xs text-muted-foreground">Payment Method</p>
                    <p className="text-sm font-medium">Visa ending in 4242</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 text-white">
                  <ShieldCheck className="w-5 h-5 text-primary" />
                  <div>
                    <p className="text-xs text-muted-foreground">Privacy</p>
                    <p className="text-sm font-medium">Content Filter: OFF</p>
                  </div>
                </div>
              </div>
           </div>

           <Button className="w-full bg-secondary hover:bg-secondary/80 border-white/5 text-white">
             Manage Subscription
           </Button>
        </aside>

        <div className="md:col-span-2 space-y-8">
           <div className="space-y-6">
              <div className="flex items-center justify-between">
                <h3 className="text-xl font-bold font-headline text-white flex items-center gap-2">
                  <History className="w-5 h-5 text-primary" /> Recently Watched
                </h3>
                <Button variant="link" className="text-accent text-sm">View Full History</Button>
              </div>
              <div className="space-y-4">
                {watchHistory.map((anime) => (
                  <div key={anime.id} className="group flex items-center gap-4 bg-card p-3 rounded-2xl border border-white/5 hover:border-primary/30 transition-all cursor-pointer">
                    <div className="w-20 h-28 relative rounded-lg overflow-hidden flex-shrink-0">
                      <Image src={anime.coverImage} alt={anime.title} fill className="object-cover" />
                    </div>
                    <div className="flex-1 space-y-2">
                       <h4 className="font-bold text-white group-hover:text-primary transition-colors">{anime.title}</h4>
                       <div className="flex items-center gap-2 text-xs text-muted-foreground">
                         <Clock className="w-3 h-3" />
                         <span>Last watched 2 days ago</span>
                       </div>
                       <div className="w-full h-1.5 bg-secondary rounded-full overflow-hidden">
                         <div className="h-full bg-primary w-[75%]" />
                       </div>
                       <p className="text-[10px] text-muted-foreground">EPISODE 14 • 18:45 REMAINING</p>
                    </div>
                    <Button variant="ghost" size="icon" className="text-primary opacity-0 group-hover:opacity-100 transition-opacity">
                       <PlayCircle className="w-8 h-8 fill-current" />
                    </Button>
                  </div>
                ))}
              </div>
           </div>

           <div className="p-8 rounded-3xl bg-gradient-to-br from-primary/20 via-background to-background border border-primary/20 space-y-4">
              <h3 className="text-2xl font-bold font-headline text-white">Invite your friends!</h3>
              <p className="text-muted-foreground text-sm">Give your friends 30 days of free Premium and earn 500 Realm Coins for every person who stays.</p>
              <div className="flex gap-2">
                 <input 
                   readOnly 
                   value="streamrealm.ai/ref/alex24" 
                   className="bg-black/40 border border-white/10 rounded-lg px-4 py-2 text-sm flex-1 font-mono text-primary outline-none"
                 />
                 <Button className="bg-primary hover:bg-primary/90 font-bold">Copy Link</Button>
              </div>
           </div>
        </div>
      </div>
    </div>
  );
}

// Minimalistic play icon for the history list
function PlayCircle(props: any) {
  return (
    <svg 
      {...props}
      xmlns="http://www.w3.org/2000/svg" 
      width="24" 
      height="24" 
      viewBox="0 0 24 24" 
      fill="currentColor" 
      stroke="none" 
      strokeWidth="2" 
      strokeLinecap="round" 
      strokeLinejoin="round"
    >
      <circle cx="12" cy="12" r="10"/><polygon points="10 8 16 12 10 16 10 8"/>
    </svg>
  );
}