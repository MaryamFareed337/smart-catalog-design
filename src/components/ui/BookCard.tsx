import { BookOpen, Bookmark, Eye, ShoppingBag, MapPin, Calendar } from "lucide-react";

export interface Book {
  id: string;
  title: string;
  author: string;
  year: number;
  callNumber: string;
  location: string;
  availability: "available" | "limited" | "unavailable";
  copiesAvailable?: number;
  totalCopies?: number;
  coverColor?: string;
  isbn?: string;
  publisher?: string;
  pages?: number;
  subject?: string;
}

interface BookCardProps {
  book: Book;
  onView?: (book: Book) => void;
  onSave?: (book: Book) => void;
  onAddToBag?: (book: Book) => void;
}

const availabilityConfig = {
  available: {
    label: "Available",
    className: "availability-available",
  },
  limited: {
    label: "Limited Copies",
    className: "availability-limited",
  },
  unavailable: {
    label: "Unavailable",
    className: "availability-unavailable",
  },
};

export const BookCard = ({ book, onView, onSave, onAddToBag }: BookCardProps) => {
  const availability = availabilityConfig[book.availability];

  return (
    <div className="bg-card border border-border rounded-xl overflow-hidden card-hover group">
      <div className="flex">
        {/* Book Cover Placeholder */}
        <div 
          className="w-28 sm:w-32 flex-shrink-0 flex items-center justify-center"
          style={{ backgroundColor: book.coverColor || "hsl(220, 60%, 25%)" }}
        >
          <div className="p-4 text-center">
            <BookOpen className="w-10 h-10 text-white/80 mx-auto mb-2" />
            <p className="text-xs text-white/60 font-medium line-clamp-2">
              {book.title.split(" ").slice(0, 3).join(" ")}
            </p>
          </div>
        </div>

        {/* Book Details */}
        <div className="flex-1 p-5">
          <div className="flex items-start justify-between gap-4">
            <div className="flex-1 min-w-0">
              <h3 className="font-heading font-bold text-lg text-foreground group-hover:text-primary transition-colors line-clamp-2">
                {book.title}
              </h3>
              <p className="text-muted-foreground mt-1">
                by <span className="text-foreground font-medium">{book.author}</span>
              </p>
            </div>
            <span className={`px-3 py-1 text-xs font-semibold rounded-full border flex-shrink-0 ${availability.className}`}>
              {availability.label}
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 mt-4 text-sm text-muted-foreground">
            <span className="flex items-center gap-1.5">
              <Calendar className="w-4 h-4" />
              {book.year}
            </span>
            <span className="flex items-center gap-1.5">
              <MapPin className="w-4 h-4" />
              {book.location}
            </span>
            <span className="font-mono text-xs bg-secondary px-2 py-1 rounded">
              {book.callNumber}
            </span>
          </div>

          {/* Action Buttons */}
          <div className="flex items-center gap-2 mt-4 pt-4 border-t border-border">
            <button
              onClick={() => onView?.(book)}
              className="flex items-center gap-2 px-4 py-2 bg-primary text-primary-foreground text-sm font-medium rounded-lg hover:bg-primary/90 transition-colors"
            >
              <Eye className="w-4 h-4" />
              View Details
            </button>
            <button
              onClick={() => onSave?.(book)}
              className="flex items-center gap-2 px-4 py-2 bg-secondary text-secondary-foreground text-sm font-medium rounded-lg hover:bg-secondary/80 transition-colors"
            >
              <Bookmark className="w-4 h-4" />
              Save
            </button>
            <button
              onClick={() => onAddToBag?.(book)}
              className="flex items-center gap-2 px-4 py-2 bg-library-gold/10 text-library-gold text-sm font-medium rounded-lg hover:bg-library-gold/20 transition-colors"
            >
              <ShoppingBag className="w-4 h-4" />
              Add to Bag
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
