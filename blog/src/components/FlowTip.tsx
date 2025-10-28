interface FlowTipProps {
  children: React.ReactNode;
  type?: "tip" | "warning" | "success";
}

export function FlowTip({ children, type = "tip" }: FlowTipProps) {
  const colors = {
    tip: "bg-[#FFB400]/10 border-[#FFB400] text-[#B8860B]",
    warning: "bg-red-50 border-red-300 text-red-700",
    success: "bg-[#2EC9C3]/10 border-[#2EC9C3] text-[#1A7A76]"
  };

  const icons = {
    tip: "💡",
    warning: "⚠️",
    success: "✅"
  };

  return (
    <div className={`p-4 rounded-lg border-l-4 my-6 ${colors[type]}`}>
      <div className="flex items-start gap-3">
        <span className="text-xl flex-shrink-0">{icons[type]}</span>
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-2">
            <span className="text-sm uppercase tracking-wide">
              Tip Flowy
            </span>
          </div>
          <div className="text-sm leading-relaxed">
            {children}
          </div>
        </div>
      </div>
    </div>
  );
}