import { ArrowRight } from 'lucide-react';

interface CTABandeauProps {
  title: string;
  description: string;
  buttonText: string;
  onAction?: () => void;
}

export function CTABandeau({ title, description, buttonText, onAction }: CTABandeauProps) {
  return (
    <div className="bg-[#6E2CB2] rounded-lg p-8 my-8 text-center">
      <h3 className="text-white text-xl font-semibold mb-3">{title}</h3>
      <p className="text-white/90 mb-6 max-w-2xl mx-auto">{description}</p>
      <button
        onClick={onAction}
        className="bg-white text-[#6E2CB2] px-6 py-3 rounded-full font-medium inline-flex items-center gap-2 hover:bg-gray-50 transition-all duration-200 hover:scale-[1.03] hover:-translate-y-0.5"
      >
        <span>{buttonText}</span>
        <ArrowRight className="w-4 h-4" />
      </button>
    </div>
  );
}