interface StepperProps {
  steps: Array<{
    title: string;
    description: string;
  }>;
}

export function Stepper({ steps }: StepperProps) {
  return (
    <div className="my-8">
      {steps.map((step, index) => (
        <div key={index} className="flex items-start gap-4 mb-6 last:mb-0">
          <div className="flex flex-col items-center">
            <div className="w-8 h-8 bg-[#6E2CB2] text-white rounded-full flex items-center justify-center font-semibold text-sm">
              {index + 1}
            </div>
            {index < steps.length - 1 && (
              <div className="w-0.5 h-8 bg-[#6E2CB2]/20 mt-2" />
            )}
          </div>
          <div className="flex-1 pt-1">
            <h4 className="font-semibold text-gray-900 mb-2">{step.title}</h4>
            <p className="text-gray-700 leading-relaxed">{step.description}</p>
          </div>
        </div>
      ))}
    </div>
  );
}