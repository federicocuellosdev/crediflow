import { CheckCircle } from 'lucide-react';

interface TipBoxProps {
  title: string;
  children: React.ReactNode;
}

export function TipBox({ title, children }: TipBoxProps) {
  return (
    <div className="bg-green-50 border border-green-200 rounded-lg p-4 sm:p-6 my-4 sm:my-6">
      <div className="flex items-start gap-2 sm:gap-3">
        <div className="flex-shrink-0 w-5 h-5 sm:w-6 sm:h-6 bg-green-100 rounded-full flex items-center justify-center mt-0.5 sm:mt-1">
          <CheckCircle className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-green-600" />
        </div>
        <div className="flex-1">
          <h4 className="text-sm sm:text-base text-green-900 mb-1.5 sm:mb-2">💡 Tip de Flowy: {title}</h4>
          <div className="text-sm sm:text-base text-green-800 prose prose-sm max-w-none">
            {children}
          </div>
        </div>
      </div>
    </div>
  );
}