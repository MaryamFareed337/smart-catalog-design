import { BookOpen, User, ShoppingBag, Bell } from "lucide-react";

export const Header = () => {
  return (
    <header className="sticky top-0 z-50 bg-card/95 backdrop-blur-sm border-b border-border">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <div className="p-2 library-gradient rounded-lg">
              <BookOpen className="w-6 h-6 text-primary-foreground" />
            </div>
            <div>
              <h1 className="font-heading font-bold text-xl text-foreground">
                University Library
              </h1>
              <p className="text-xs text-muted-foreground -mt-0.5">
                Digital Catalog System
              </p>
            </div>
          </div>

          {/* Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            <a href="#" className="text-sm font-medium text-foreground hover:text-primary transition-colors">
              Catalog
            </a>
            <a href="#" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">
              My Account
            </a>
            <a href="#" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">
              Resources
            </a>
            <a href="#" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">
              Help
            </a>
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-2">
            <button className="relative p-2.5 text-muted-foreground hover:text-foreground hover:bg-secondary rounded-lg transition-colors">
              <Bell className="w-5 h-5" />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-library-gold rounded-full" />
            </button>
            <button className="relative p-2.5 text-muted-foreground hover:text-foreground hover:bg-secondary rounded-lg transition-colors">
              <ShoppingBag className="w-5 h-5" />
              <span className="absolute -top-0.5 -right-0.5 w-5 h-5 bg-primary text-primary-foreground text-xs font-bold rounded-full flex items-center justify-center">
                3
              </span>
            </button>
            <button className="flex items-center gap-2 ml-2 pl-2 pr-4 py-2 bg-secondary hover:bg-secondary/80 rounded-lg transition-colors">
              <div className="w-8 h-8 library-gradient rounded-full flex items-center justify-center">
                <User className="w-4 h-4 text-primary-foreground" />
              </div>
              <span className="text-sm font-medium text-foreground hidden sm:block">
                Student
              </span>
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};
