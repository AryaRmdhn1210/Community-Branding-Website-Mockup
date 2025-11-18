import { MapPin, Star } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";

interface UMKMCardProps {
  name: string;
  sector: string;
  location: string;
  rating: number;
  image: string;
  onClick?: () => void;
}

export function UMKMCard({ name, sector, location, rating, image, onClick }: UMKMCardProps) {
  return (
    <div
      onClick={onClick}
      className="bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all cursor-pointer group"
    >
      <div className="aspect-[4/3] overflow-hidden relative">
        <ImageWithFallback
          src={image}
          alt={name}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
        />
        <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full flex items-center gap-1">
          <Star size={14} className="fill-[#d4a574] text-[#d4a574]" />
          <span className="text-sm font-medium">{rating}</span>
        </div>
      </div>
      <div className="p-5">
        <div className="inline-block px-3 py-1 rounded-full bg-[#e8dcc4] text-[#7d2c2f] text-sm mb-3">
          {sector}
        </div>
        <h4 className="mb-2">{name}</h4>
        <div className="flex items-center gap-2 text-[#8b6f47] text-sm">
          <MapPin size={16} />
          <span>{location}</span>
        </div>
      </div>
    </div>
  );
}
