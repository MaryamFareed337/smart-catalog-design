import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Mail, Phone, MapPin, Award } from "lucide-react";

interface TrainerCardProps {
  name: string;
  title: string;
  department: string;
  email: string;
  phone: string;
  specializations: string[];
  imageUrl?: string;
  onClick: () => void;
}

const TrainerCard = ({
  name,
  title,
  department,
  email,
  phone,
  specializations,
  imageUrl,
  onClick,
}: TrainerCardProps) => {
  return (
    <Card
      className="group cursor-pointer transition-all duration-300 hover:shadow-xl hover:-translate-y-1 border-library-gold/20 bg-card"
      onClick={onClick}
    >
      <CardContent className="p-6">
        <div className="flex gap-5">
          {/* Profile Image */}
          <div className="flex-shrink-0">
            <div className="w-24 h-24 rounded-full bg-library-navy/10 border-2 border-library-gold/30 overflow-hidden flex items-center justify-center">
              {imageUrl ? (
                <img
                  src={imageUrl}
                  alt={name}
                  className="w-full h-full object-cover"
                />
              ) : (
                <span className="text-3xl font-serif text-library-navy font-bold">
                  {name.split(' ').map(n => n[0]).join('')}
                </span>
              )}
            </div>
          </div>

          {/* Info */}
          <div className="flex-1 min-w-0">
            <h3 className="text-xl font-serif font-bold text-library-navy group-hover:text-library-gold transition-colors">
              {name}
            </h3>
            <p className="text-library-navy/70 font-medium mt-0.5">{title}</p>
            <p className="text-sm text-muted-foreground flex items-center gap-1.5 mt-1">
              <MapPin className="w-3.5 h-3.5" />
              {department}
            </p>

            {/* Contact */}
            <div className="flex flex-wrap gap-4 mt-3 text-sm text-muted-foreground">
              <span className="flex items-center gap-1.5">
                <Mail className="w-3.5 h-3.5 text-library-gold" />
                {email}
              </span>
              <span className="flex items-center gap-1.5">
                <Phone className="w-3.5 h-3.5 text-library-gold" />
                {phone}
              </span>
            </div>

            {/* Specializations */}
            <div className="flex flex-wrap gap-2 mt-4">
              {specializations.slice(0, 3).map((spec, index) => (
                <Badge
                  key={index}
                  variant="secondary"
                  className="bg-library-navy/5 text-library-navy border border-library-navy/10 text-xs"
                >
                  {spec}
                </Badge>
              ))}
              {specializations.length > 3 && (
                <Badge
                  variant="outline"
                  className="text-library-gold border-library-gold/30 text-xs"
                >
                  +{specializations.length - 3} more
                </Badge>
              )}
            </div>
          </div>

          {/* Award indicator */}
          <div className="flex-shrink-0 self-start">
            <div className="p-2 rounded-full bg-library-gold/10">
              <Award className="w-5 h-5 text-library-gold" />
            </div>
          </div>
        </div>

        {/* View Profile hint */}
        <div className="mt-4 pt-4 border-t border-library-gold/10 text-center">
          <span className="text-sm text-library-navy/50 group-hover:text-library-gold transition-colors">
            Click to view full profile →
          </span>
        </div>
      </CardContent>
    </Card>
  );
};

export default TrainerCard;
