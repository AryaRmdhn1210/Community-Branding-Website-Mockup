import { Quote } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";

interface TestimonialCardProps {
  name: string;
  role: string;
  content: string;
  image: string;
}

export function TestimonialCard({ name, role, content, image }: TestimonialCardProps) {
  return (
    <div className="bg-white rounded-2xl p-6 shadow-md hover:shadow-lg transition-shadow">
      <Quote className="text-[#d4a574] mb-4" size={32} />
      <p className="text-[#2d2d2d] mb-6 italic">"{content}"</p>
      <div className="flex items-center gap-4">
        <ImageWithFallback
          src={image}
          alt={name}
          className="w-14 h-14 rounded-full object-cover"
        />
        <div>
          <div className="font-semibold text-[#2d2d2d]">{name}</div>
          <div className="text-sm text-[#8b6f47]">{role}</div>
        </div>
      </div>
    </div>
  );
}
