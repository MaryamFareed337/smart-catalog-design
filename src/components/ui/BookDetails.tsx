import { BookOpen, MapPin, Calendar, Hash, Building2, FileText, Tag, Copy, ArrowLeft, Bookmark, ShoppingBag } from "lucide-react";
import type { Book } from "./BookCard";

interface BookDetailsProps {
  book: Book;
  onBack?: () => void;
  onSave?: (book: Book) => void;
  onAddToBag?: (book: Book) => void;
}

const availabilityConfig = {
  available: {
    label: "Available",
    className: "availability-available",
    message: "This item is available for checkout",
  },
  limited: {
    label: "Limited Copies",
    className: "availability-limited",
    message: "Only a few copies remaining",
  },
  unavailable: {
    label: "Currently Unavailable",
    className: "availability-unavailable",
    message: "All copies are currently checked out",
  },
};

export const BookDetails = ({ book, onBack, onSave, onAddToBag }: BookDetailsProps) => {
  const availability = availabilityConfig[book.availability];

  const metadata = [
    { icon: Hash, label: "Call Number", value: book.callNumber },
    { icon: MapPin, label: "Location", value: book.location },
    { icon: Calendar, label: "Publication Year", value: book.year.toString() },
    { icon: Building2, label: "Publisher", value: book.publisher || "Academic Press" },
    { icon: FileText, label: "Pages", value: book.pages ? `${book.pages} pages` : "320 pages" },
    { icon: Tag, label: "Subject", value: book.subject || "Islamic Studies" },
    { icon: Copy, label: "Copies", value: `${book.copiesAvailable || 3} of ${book.totalCopies || 5} available` },
  ];

  return (
    <div className="bg-card border border-border rounded-xl overflow-hidden animate-fade-in">
      {/* Header */}
      <div className="library-gradient p-6 text-primary-foreground">
        <button
          onClick={onBack}
          className="flex items-center gap-2 text-primary-foreground/80 hover:text-primary-foreground text-sm font-medium mb-4 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Results
        </button>
        
        <div className="flex gap-6">
          {/* Book Cover */}
          <div 
            className="w-36 h-48 flex-shrink-0 rounded-lg flex items-center justify-center shadow-lg"
            style={{ backgroundColor: book.coverColor || "hsl(220, 45%, 35%)" }}
          >
            <div className="p-4 text-center">
              <BookOpen className="w-12 h-12 text-white/90 mx-auto mb-2" />
              <p className="text-xs text-white/70 font-medium line-clamp-3">
                {book.title}
              </p>
            </div>
          </div>

          {/* Title & Author */}
          <div className="flex-1">
            <h1 className="font-heading text-2xl sm:text-3xl font-bold leading-tight mb-2">
              {book.title}
            </h1>
            <p className="text-primary-foreground/80 text-lg mb-4">
              by <span className="text-primary-foreground font-medium">{book.author}</span>
            </p>
            <span className={`inline-block px-4 py-1.5 text-sm font-semibold rounded-full border ${availability.className}`}>
              {availability.label}
            </span>
            <p className="text-primary-foreground/70 text-sm mt-2">
              {availability.message}
            </p>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="p-6">
        {/* Metadata Grid */}
        <h2 className="font-heading text-lg font-bold text-foreground mb-4">
          Bibliographic Information
        </h2>
        <div className="grid sm:grid-cols-2 gap-4 mb-6">
          {metadata.map(({ icon: Icon, label, value }) => (
            <div key={label} className="flex items-start gap-3 p-4 bg-secondary/50 rounded-lg">
              <div className="p-2 bg-primary/10 rounded-lg">
                <Icon className="w-5 h-5 text-primary" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">{label}</p>
                <p className="font-medium text-foreground">{value}</p>
              </div>
            </div>
          ))}
        </div>

        {/* ISBN */}
        {book.isbn && (
          <div className="p-4 bg-muted rounded-lg mb-6">
            <p className="text-sm text-muted-foreground mb-1">ISBN</p>
            <p className="font-mono text-sm text-foreground">{book.isbn}</p>
          </div>
        )}

        {/* Actions */}
        <div className="flex flex-wrap gap-3 pt-4 border-t border-border">
          <button
            onClick={() => onSave?.(book)}
            className="flex items-center gap-2 px-6 py-3 bg-primary text-primary-foreground font-medium rounded-lg hover:bg-primary/90 transition-colors"
          >
            <Bookmark className="w-5 h-5" />
            Save to List
          </button>
          <button
            onClick={() => onAddToBag?.(book)}
            className="flex items-center gap-2 px-6 py-3 bg-library-gold text-accent-foreground font-medium rounded-lg hover:bg-library-gold/90 transition-colors"
          >
            <ShoppingBag className="w-5 h-5" />
            Add to Book Bag
          </button>
        </div>
      </div>
    </div>
  );
};
