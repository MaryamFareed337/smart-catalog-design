import { useState } from "react";
import { Header } from "@/components/layout/Header";
import { SearchBar } from "@/components/ui/SearchBar";
import { FilterChip } from "@/components/ui/FilterChip";
import { BookCard, type Book } from "@/components/ui/BookCard";
import { BookDetails } from "@/components/ui/BookDetails";
import { BookOpen, Grid3X3, List, ChevronDown } from "lucide-react";

// Sample data
const sampleBooks: Book[] = [
  {
    id: "1",
    title: "21st Century Quranic Studies: Contemporary Approaches",
    author: "Dr. Ahmad Hassan",
    year: 2023,
    callNumber: "BP130.4 .H37 2023",
    location: "Main Library - 3rd Floor",
    availability: "available",
    copiesAvailable: 4,
    totalCopies: 5,
    coverColor: "hsl(220, 60%, 30%)",
    isbn: "978-0-12345-678-9",
    publisher: "Cambridge University Press",
    pages: 456,
    subject: "Islamic Studies",
  },
  {
    id: "2",
    title: "Modern Arabic Literature: A Critical Introduction",
    author: "Dr. Fatima Al-Rashid",
    year: 2022,
    callNumber: "PJ7510 .A45 2022",
    location: "Main Library - 2nd Floor",
    availability: "limited",
    copiesAvailable: 1,
    totalCopies: 3,
    coverColor: "hsl(38, 70%, 45%)",
    isbn: "978-0-98765-432-1",
    publisher: "Oxford Academic",
    pages: 328,
    subject: "Arabic Literature",
  },
  {
    id: "3",
    title: "Islamic Philosophy: From Classical to Contemporary",
    author: "Prof. Muhammad Zaki",
    year: 2021,
    callNumber: "B741 .Z35 2021",
    location: "Reference Section",
    availability: "unavailable",
    copiesAvailable: 0,
    totalCopies: 2,
    coverColor: "hsl(152, 50%, 35%)",
    isbn: "978-0-55566-789-0",
    publisher: "Edinburgh Press",
    pages: 512,
    subject: "Philosophy",
  },
  {
    id: "4",
    title: "Hadith Sciences: Methods and Applications",
    author: "Dr. Yusuf ibn Abdullah",
    year: 2024,
    callNumber: "BP135.5 .Y87 2024",
    location: "Main Library - 3rd Floor",
    availability: "available",
    copiesAvailable: 6,
    totalCopies: 8,
    coverColor: "hsl(280, 45%, 35%)",
    isbn: "978-0-11223-344-5",
    publisher: "Brill Academic",
    pages: 384,
    subject: "Hadith Studies",
  },
];

const filterCategories = [
  "All",
  "Available Now",
  "E-Books",
  "Journals",
  "Theses",
  "Reference",
  "New Arrivals",
];

const Index = () => {
  const [selectedFilter, setSelectedFilter] = useState("All");
  const [selectedBook, setSelectedBook] = useState<Book | null>(null);
  const [viewMode, setViewMode] = useState<"grid" | "list">("list");

  const handleSearch = (query: string) => {
    console.log("Searching for:", query);
  };

  const handleViewBook = (book: Book) => {
    setSelectedBook(book);
  };

  const handleBack = () => {
    setSelectedBook(null);
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <main className="container mx-auto px-4 py-8">
        {/* Sample UI Labels */}
        <div className="text-center mb-8">
          <span className="inline-block px-4 py-2 bg-library-gold/10 text-library-gold font-semibold text-sm rounded-full mb-4">
            Proposed UI Design Samples
          </span>
          <h1 className="font-heading text-3xl sm:text-4xl font-bold text-foreground mb-2">
            Modern Library Catalog System
          </h1>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Professional, user-friendly interface replacing legacy table-based listings with intuitive card layouts and smart search functionality.
          </p>
        </div>

        {selectedBook ? (
          /* Sample UI 3 — Book Details Page */
          <div className="max-w-4xl mx-auto">
            <div className="mb-6">
              <span className="inline-flex items-center gap-2 px-3 py-1 bg-primary/10 text-primary text-sm font-semibold rounded-full">
                <span className="w-2 h-2 bg-primary rounded-full" />
                Sample UI 3 — Book Details Page
              </span>
            </div>
            <BookDetails 
              book={selectedBook} 
              onBack={handleBack}
              onSave={() => console.log("Saved:", selectedBook.title)}
              onAddToBag={() => console.log("Added to bag:", selectedBook.title)}
            />
          </div>
        ) : (
          <>
            {/* Sample UI 1 — Modern Library Search & Results */}
            <section className="mb-12">
              <div className="mb-6">
                <span className="inline-flex items-center gap-2 px-3 py-1 bg-primary/10 text-primary text-sm font-semibold rounded-full">
                  <span className="w-2 h-2 bg-primary rounded-full" />
                  Sample UI 1 — Modern Library Search & Results
                </span>
              </div>

              {/* Hero Search Section */}
              <div className="library-gradient rounded-2xl p-8 sm:p-12 mb-8">
                <div className="text-center text-primary-foreground mb-8">
                  <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 rounded-full text-sm mb-4">
                    <BookOpen className="w-4 h-4" />
                    Over 500,000 resources available
                  </div>
                  <h2 className="font-heading text-2xl sm:text-3xl font-bold mb-2">
                    Discover Academic Resources
                  </h2>
                  <p className="text-primary-foreground/80">
                    Search our comprehensive catalog of books, journals, and digital resources
                  </p>
                </div>
                <SearchBar onSearch={handleSearch} />
              </div>

              {/* Filters */}
              <div className="flex items-center gap-3 overflow-x-auto pb-2 mb-6">
                {filterCategories.map((filter) => (
                  <FilterChip
                    key={filter}
                    label={filter}
                    active={selectedFilter === filter}
                    onToggle={() => setSelectedFilter(filter)}
                  />
                ))}
              </div>

              {/* Results Header */}
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h3 className="font-heading text-xl font-bold text-foreground">
                    Search Results
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    Showing {sampleBooks.length} resources
                  </p>
                </div>
                <div className="flex items-center gap-3">
                  <div className="flex items-center gap-1 bg-secondary rounded-lg p-1">
                    <button
                      onClick={() => setViewMode("list")}
                      className={`p-2 rounded-md transition-colors ${
                        viewMode === "list" 
                          ? "bg-card text-foreground shadow-sm" 
                          : "text-muted-foreground hover:text-foreground"
                      }`}
                    >
                      <List className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => setViewMode("grid")}
                      className={`p-2 rounded-md transition-colors ${
                        viewMode === "grid" 
                          ? "bg-card text-foreground shadow-sm" 
                          : "text-muted-foreground hover:text-foreground"
                      }`}
                    >
                      <Grid3X3 className="w-4 h-4" />
                    </button>
                  </div>
                  <button className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-foreground bg-secondary hover:bg-secondary/80 rounded-lg transition-colors">
                    Sort by: Relevance
                    <ChevronDown className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </section>

            {/* Sample UI 2 — Book Card & Listing View */}
            <section>
              <div className="mb-6">
                <span className="inline-flex items-center gap-2 px-3 py-1 bg-primary/10 text-primary text-sm font-semibold rounded-full">
                  <span className="w-2 h-2 bg-primary rounded-full" />
                  Sample UI 2 — Book Card & Listing View
                </span>
              </div>

              {/* Book Cards */}
              <div className={`grid gap-4 ${viewMode === "grid" ? "sm:grid-cols-2" : "grid-cols-1"}`}>
                {sampleBooks.map((book, index) => (
                  <div 
                    key={book.id} 
                    className="animate-fade-in"
                    style={{ animationDelay: `${index * 100}ms` }}
                  >
                    <BookCard
                      book={book}
                      onView={handleViewBook}
                      onSave={() => console.log("Saved:", book.title)}
                      onAddToBag={() => console.log("Added to bag:", book.title)}
                    />
                  </div>
                ))}
              </div>
            </section>
          </>
        )}

        {/* Footer Note */}
        <div className="mt-12 p-6 bg-secondary/50 rounded-xl text-center">
          <p className="text-sm text-muted-foreground">
            <strong className="text-foreground">Design Note:</strong> These sample interfaces demonstrate the proposed modern catalog system. 
            Each book is displayed as an interactive card with clear availability indicators, 
            replacing the legacy table-based layout with an intuitive, scannable format.
          </p>
        </div>
      </main>
    </div>
  );
};

export default Index;
