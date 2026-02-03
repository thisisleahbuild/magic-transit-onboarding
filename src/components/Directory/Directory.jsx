import { useRef, useEffect } from 'react';
import { CloudflareIcon } from '../UI/Icons';

// Main title component
export const DirectoryTitle = () => {
  return (
    <div className="bg-white py-16 px-16">
      <div className="flex items-center gap-4">
        <h1 className="text-4xl font-display font-normal text-cf-gray-900 tracking-tight">
          Networking onboarding
        </h1>
        <CloudflareIcon width={36} height={36} />
      </div>
    </div>
  );
};

// Directory item - full view
export const DirectoryItem = ({ number, name, description, onClick, isActive }) => {
  const minimizedRef = useRef(null);

  useEffect(() => {
    if (isActive && minimizedRef.current) {
      minimizedRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, [isActive]);

  if (isActive) {
    // Minimized progress bar view
    return (
      <div 
        ref={minimizedRef}
        onClick={onClick}
        className="bg-white py-6 px-16 border-t border-cf-gray-100 cursor-pointer hover:bg-cf-gray-50 transition-colors"
      >
        <div className="flex items-center gap-4">
          <span className="text-sm text-cf-gray-600 font-light">{number}</span>
          <div className="flex-1 h-px bg-cf-gray-300"></div>
          <span className="text-sm font-sans text-cf-gray-900">{name}</span>
        </div>
      </div>
    );
  }

  // Full directory view
  return (
    <div 
      onClick={onClick}
      className="bg-white py-24 px-16 border-t border-cf-gray-100 cursor-pointer hover:bg-cf-gray-50 transition-colors"
    >
      <div className="flex items-start gap-16">
        {/* Left side - Description and number */}
        <div className="w-80 flex-shrink-0">
          <p className="text-base text-cf-gray-900 font-light leading-relaxed mb-8">
            {description}
          </p>
          <span className="text-sm text-cf-gray-600 font-light">
            {number}
          </span>
        </div>
        
        {/* Right side - Large product name */}
        <div className="flex-1">
          <h2 className="text-5xl font-sans font-normal text-cf-gray-900 tracking-tight leading-none group-hover:text-cf-gray-600 transition-colors" style={{ fontFamily: 'Inter Variable, Inter, sans-serif' }}>
            {name}
          </h2>
        </div>
      </div>
    </div>
  );
};

// Default export for backward compatibility
const Directory = () => {
  return (
    <>
      <DirectoryTitle />
    </>
  );
};

export default Directory;
