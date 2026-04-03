"use client";

interface TopbarProps {
  title: string;
  description?: string;
  action?: {
    label: string;
    onClick: () => void;
  };
}

export default function Topbar({ title, description, action }: TopbarProps) {
  return (
    <header className="h-16 bg-white border-b border-neutral-200 flex items-center justify-between px-8 shrink-0">
      <div>
        <h1 className="text-lg font-semibold text-neutral-900">{title}</h1>
        {description && (
          <p className="text-xs text-neutral-500 mt-0.5">{description}</p>
        )}
      </div>
      <div className="flex items-center gap-4">
        {action && (
          <button
            onClick={action.onClick}
            className="inline-flex items-center gap-2 px-4 py-2 bg-amber-600 text-white text-sm font-medium rounded-lg hover:bg-amber-700 transition-colors shadow-sm"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.5v15m7.5-7.5h-15" />
            </svg>
            {action.label}
          </button>
        )}
        {/* User avatar */}
        <div className="w-8 h-8 rounded-full bg-amber-600/10 flex items-center justify-center">
          <span className="text-xs font-semibold text-amber-600">A</span>
        </div>
      </div>
    </header>
  );
}
