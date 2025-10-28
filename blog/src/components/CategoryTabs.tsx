import { useState } from "react";
import { Button } from "./ui/button";

const categories = [
  { id: "primer-paso", name: "Tu primer paso", icon: "🏃" },
  { id: "escala", name: "Escala paso a paso", icon: "📈" },
  { id: "consejos", name: "Consejos Flowy", icon: "💡" },
  { id: "historias", name: "Historias que inspiran", icon: "⭐" },
  { id: "faq", name: "Preguntas frecuentes", icon: "❓" }
];

interface CategoryTabsProps {
  activeCategory: string;
  onCategoryChange: (category: string) => void;
}

export function CategoryTabs({ activeCategory, onCategoryChange }: CategoryTabsProps) {
  return (
    <div className="bg-white py-4 sm:py-6 lg:py-8 px-4 border-b overflow-x-auto">
      <div className="max-w-7xl mx-auto">
        <div className="flex gap-2 sm:gap-3 justify-start sm:justify-center lg:justify-start min-w-min">
          {categories.map((category) => (
            <Button
              key={category.id}
              variant={activeCategory === category.id ? "default" : "outline"}
              onClick={() => onCategoryChange(category.id)}
              className={`flex items-center gap-1.5 sm:gap-2 whitespace-nowrap text-xs sm:text-sm px-3 sm:px-4 ${
                activeCategory === category.id
                  ? "bg-[#8417F1] hover:bg-[#6A12C9] text-white"
                  : "border-[#8417F1] text-[#8417F1] hover:bg-[#8417F1]/10"
              }`}
            >
              <span className="text-base sm:text-lg">{category.icon}</span>
              <span className="hidden md:inline">{category.name}</span>
              <span className="md:hidden">{category.name.split(' ')[0]}</span>
            </Button>
          ))}
        </div>
      </div>
    </div>
  );
}