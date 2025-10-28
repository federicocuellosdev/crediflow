interface CategoryChipProps {
  category: string;
  variant?: 'default' | 'hero';
}

export function CategoryChip({ category, variant = 'default' }: CategoryChipProps) {
  const categoryNames: Record<string, string> = {
    'primer-paso': 'Tu primer paso',
    'escala': 'Escalá paso a paso',
    'consejos': "Consejos Flowy",
    'historias': 'Historias que inspiran',
    'faq': 'Preguntas frecuentes'
  };

  const chipStyles = variant === 'hero'
    ? 'inline-block bg-white/20 text-white px-3 py-1 rounded-full text-sm font-medium'
    : 'inline-block bg-[#6E2CB2]/10 text-[#6E2CB2] px-3 py-1 rounded-full text-sm font-medium';

  return (
    <span className={chipStyles}>
      {categoryNames[category] || category}
    </span>
  );
}