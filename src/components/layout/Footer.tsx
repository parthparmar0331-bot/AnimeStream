import Link from 'next/link';
import { PlayCircle, Twitter, Github, Instagram } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-background border-t py-12 px-6 md:px-12 mt-20">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12">
        <div className="space-y-4">
          <Link href="/" className="flex items-center gap-2">
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
              <PlayCircle className="text-white w-6 h-6" />
            </div>
            <span className="font-headline text-xl font-bold tracking-tight text-white">
              Stream<span className="text-primary">Realm</span>
            </span>
          </Link>
          <p className="text-muted-foreground text-sm leading-relaxed max-w-xs">
            The ultimate destination for anime enthusiasts. Watch premium and free titles in 1080p.
          </p>
          <div className="flex gap-4">
            <Twitter className="w-5 h-5 text-muted-foreground hover:text-primary cursor-pointer transition-colors" />
            <Github className="w-5 h-5 text-muted-foreground hover:text-primary cursor-pointer transition-colors" />
            <Instagram className="w-5 h-5 text-muted-foreground hover:text-primary cursor-pointer transition-colors" />
          </div>
        </div>

        <div className="space-y-4">
          <h4 className="font-headline font-bold text-white">Platform</h4>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li><Link href="/browse" className="hover:text-primary">Browse All</Link></li>
            <li><Link href="/my-list" className="hover:text-primary">My List</Link></li>
            <li><Link href="/shop" className="hover:text-primary">Shop</Link></li>
            <li><Link href="/latest" className="hover:text-primary">Latest Episodes</Link></li>
          </ul>
        </div>

        <div className="space-y-4">
          <h4 className="font-headline font-bold text-white">Support</h4>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li><Link href="/help" className="hover:text-primary">Help Center</Link></li>
            <li><Link href="/tos" className="hover:text-primary">Terms of Service</Link></li>
            <li><Link href="/privacy" className="hover:text-primary">Privacy Policy</Link></li>
            <li><Link href="/contact" className="hover:text-primary">Contact Us</Link></li>
          </ul>
        </div>

        <div className="space-y-4">
          <h4 className="font-headline font-bold text-white">Join the Community</h4>
          <p className="text-muted-foreground text-sm">
            Subscribe to get notifications about new seasons and exclusive shop items.
          </p>
          <div className="flex gap-2">
            <input 
              type="email" 
              placeholder="Your email" 
              className="bg-secondary border rounded-md px-3 py-2 text-sm flex-1 outline-none focus:border-primary"
            />
            <button className="bg-primary px-4 py-2 rounded-md text-sm font-bold text-white hover:bg-primary/90 transition-colors">
              Join
            </button>
          </div>
        </div>
      </div>
      <div className="max-w-7xl mx-auto mt-12 pt-8 border-t text-center text-xs text-muted-foreground">
        © {new Date().getFullYear()} StreamRealm Anime. All rights reserved. Built for anime fans, by anime fans.
      </div>
    </footer>
  );
}