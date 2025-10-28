import { Info } from 'lucide-react';

interface InfoBoxProps {
  title: string;
  children: React.ReactNode;
}

export function InfoBox({ title, children }: InfoBoxProps) {
  return (
    <div className="bg-[#6E2CB2]/5 border border-[#E8DFFC] rounded-lg p-4 sm:p-6 my-4 sm:my-6">
      <div className="flex items-start gap-2 sm:gap-3">
        <div className="flex-shrink-0 w-5 h-5 sm:w-6 sm:h-6 bg-[#6E2CB2]/10 rounded-full flex items-center justify-center mt-0.5 sm:mt-1">
          <Info className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#6E2CB2]" />
        </div>
        <div className="flex-1">
          <h4 className="text-sm sm:text-base text-gray-900 mb-1.5 sm:mb-2">{title}</h4>
          <div className="text-sm sm:text-base text-gray-700 prose prose-sm max-w-none">
            {children}
          </div>
        </div>
      </div>
    </div>
  );
}