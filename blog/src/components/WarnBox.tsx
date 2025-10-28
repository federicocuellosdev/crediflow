import { AlertTriangle } from 'lucide-react';

interface WarnBoxProps {
  title: string;
  children: React.ReactNode;
}

export function WarnBox({ title, children }: WarnBoxProps) {
  return (
    <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-6 my-6">
      <div className="flex items-start gap-3">
        <div className="flex-shrink-0 w-6 h-6 bg-yellow-100 rounded-full flex items-center justify-center mt-1">
          <AlertTriangle className="w-4 h-4 text-yellow-600" />
        </div>
        <div className="flex-1">
          <h4 className="font-semibold text-yellow-900 mb-2">{title}</h4>
          <div className="text-yellow-800 prose prose-sm max-w-none">
            {children}
          </div>
        </div>
      </div>
    </div>
  );
}