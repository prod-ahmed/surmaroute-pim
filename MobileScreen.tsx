import React from 'react';

interface MobileScreenProps {
  children: React.ReactNode;
  className?: string;
  statusBar?: boolean;
}

export function MobileScreen({ children, className = '', statusBar = true }: MobileScreenProps) {
  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100 p-4">
      <div className="relative w-full max-w-[390px] h-[844px] bg-white rounded-[36px] shadow-2xl overflow-hidden">
        {statusBar && (
          <div className="absolute top-0 left-0 right-0 h-11 flex items-center justify-between px-8 bg-white z-10">
            <span className="text-sm font-medium text-black">9:41</span>
            <div className="flex gap-1.5">
              <div className="w-4 h-3 border border-black rounded-sm relative">
                <div className="absolute right-[-2px] top-1/2 -translate-y-1/2 w-[2px] h-1.5 bg-black rounded-r-sm"></div>
              </div>
            </div>
          </div>
        )}
        <div className={`h-full overflow-auto ${statusBar ? 'pt-11' : ''} ${className}`}>
          {children}
        </div>
      </div>
    </div>
  );
}
