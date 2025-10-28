import { useEffect } from "react";
import { Button } from "./ui/button";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { useIntersectionObserver } from "./hooks/useIntersectionObserver";

interface Article {
  id: string;
  title: string;
  excerpt: string;
  image: string;
  category: string;
  readTime: string;
  tags: string[];
}

interface ArticleCardProps {
  article: Article;
  onReadMore: (articleId: string) => void;
  index?: number;
}

export function ArticleCard({ article, onReadMore, index = 0 }: ArticleCardProps) {
  const { elementRef, isVisible, setIndex } = useIntersectionObserver({
    threshold: 0.2,
    staggerDelay: 80
  });

  useEffect(() => {
    setIndex(index);
  }, [index, setIndex]);

  return (
    <div 
      ref={elementRef}
      className={`h-full flex flex-col shadow-md border-l-4 border-l-[#FFCFAC] bg-white rounded-lg card-hover ${
        isVisible ? 'card-visible' : 'card-hidden'
      }`}
    >
      <div className="relative">
        <ImageWithFallback
          src={article.image}
          alt={article.title}
          className="w-full h-40 sm:h-48 object-cover rounded-t-lg"
        />
        <div className="absolute top-2 sm:top-3 left-2 sm:left-3 bg-[#FFB400] text-white px-2 sm:px-3 py-0.5 sm:py-1 rounded-full text-xs sm:text-sm">
          {article.readTime}
        </div>
      </div>
      
      <div className="flex-1 p-4 sm:p-6">
        <h3 className="mb-2 sm:mb-3 line-clamp-2 text-base sm:text-lg">
          {article.title}
        </h3>
        <p className="text-gray-600 mb-3 sm:mb-4 line-clamp-3 text-sm sm:text-base">
          {article.excerpt}
        </p>
        <div className="flex flex-wrap gap-1.5 sm:gap-2">
          {article.tags.map((tag, index) => (
            <span
              key={index}
              className="bg-[#6E2CB2]/10 text-[#6E2CB2] px-2 py-0.5 sm:py-1 rounded-full text-xs sm:text-sm"
            >
              #{tag}
            </span>
          ))}
        </div>
      </div>
      
      <div className="p-4 sm:p-6 pt-0">
        <Button
          onClick={() => onReadMore(article.id)}
          className="w-full bg-[#8417F1] hover:bg-[#6A12C9] text-white text-sm sm:text-base"
        >
          Leer más
        </Button>
      </div>
    </div>
  );
}