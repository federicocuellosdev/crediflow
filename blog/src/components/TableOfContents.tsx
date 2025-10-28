import { useState, useEffect } from 'react';
import { motion } from 'motion/react';

interface TOCItem {
  id: string;
  title: string;
  level: number;
}

interface TableOfContentsProps {
  items: TOCItem[];
}

export function TableOfContents({ items }: TableOfContentsProps) {
  const [activeId, setActiveId] = useState<string>('');

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        });
      },
      {
        rootMargin: '-20% 0% -35% 0%',
        threshold: 0
      }
    );

    items.forEach((item) => {
      const element = document.getElementById(item.id);
      if (element) {
        observer.observe(element);
      }
    });

    return () => observer.disconnect();
  }, [items]);

  const handleClick = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      const yOffset = -96; // Offset for sticky header
      const y = element.getBoundingClientRect().top + window.pageYOffset + yOffset;
      window.scrollTo({ top: y, behavior: 'smooth' });
    }
  };

  return (
    <div className="sticky top-24 h-fit">
      <div className="bg-white border border-[#E8DFFC] rounded-xl p-6">
        <h3 className="font-medium text-gray-900 mb-4">En este artículo</h3>
        <nav>
          <ul className="space-y-2">
            {items.map((item) => (
              <li key={item.id} className="relative">
                <button
                  onClick={() => handleClick(item.id)}
                  className={`w-full text-left text-sm transition-colors duration-180 hover:text-[#6E2CB2] ${
                    item.level === 3 ? 'pl-4' : ''
                  } ${
                    activeId === item.id
                      ? 'text-[#6E2CB2] font-medium'
                      : 'text-gray-600'
                  }`}
                >
                  {item.title}
                </button>
                {activeId === item.id && (
                  <motion.div
                    layoutId="toc-indicator"
                    className="absolute left-0 top-0 w-1 h-full bg-[#6E2CB2] rounded-full"
                    transition={{ duration: 0.18 }}
                  />
                )}
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </div>
  );
}