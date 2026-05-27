import React from 'react';
import { Star } from 'lucide-react';

interface TestimonialCardProps {
  name: string;
  course: string;
  testimonial: string;
  rating: number;
  avatarColor?: string;
  textColor?: string;
}

export function TestimonialCard({ 
  name, 
  course, 
  testimonial, 
  rating, 
  avatarColor = "bg-gradient-to-br from-green-500 to-green-600",
  textColor = "text-green-400"
}: TestimonialCardProps) {
  return (
    <div className="bg-white rounded-xl  p-6 mx-4 w-80 h-96 flex-shrink-0  transition-all duration-300 flex flex-col">
      <div className="flex items-center mb-4">
        <div className={`w-12 h-12 rounded-full ${avatarColor} flex items-center justify-center text-white font-bold text-lg mr-4`}>
          {name.charAt(0).toUpperCase()}
        </div>
        <div>
          <h4 className="font-semibold text-gray-800">{name}</h4>
          <p className="text-sm text-gray-600">{course}</p>
        </div>
      </div>
      
      <div className="flex items-center mb-3">
        {[...Array(5)].map((_, i) => (
          <Star
            key={i}
            size={16}
            className={`${i < rating ? 'text-yellow-400 fill-current' : 'text-gray-300'}`}
          />
        ))}
      </div>
      
      <div className="flex-1 flex flex-col justify-between">
        <p className="text-gray-700 text-sm leading-relaxed mb-4 break-words hyphens-auto">
          "{testimonial}"
        </p>
        
        <div className={`text-xs font-medium ${textColor} mt-auto`}>
          ★ {rating}/5 Rating
        </div>
      </div>
    </div>
  );
}
