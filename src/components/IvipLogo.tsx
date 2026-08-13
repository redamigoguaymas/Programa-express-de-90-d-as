import React from 'react';

const logoImg = 'https://res.cloudinary.com/szpff8gk/image/upload/v1786575222/logo_2.jpg';

interface IvipLogoProps {
  className?: string;
  variant?: 'full' | 'compact' | 'light' | 'dark';
  size?: 'sm' | 'md' | 'lg' | 'xl';
}

export const IvipLogo: React.FC<IvipLogoProps> = ({
  className = '',
  variant = 'compact',
  size = 'md',
}) => {
  const imageSizes = {
    sm: 'w-10 h-10',
    md: 'w-12 h-12 sm:w-14 sm:h-14',
    lg: 'w-16 h-16 sm:w-20 sm:h-20',
    xl: 'w-24 h-24 sm:w-28 sm:h-28',
  };

  return (
    <div className={`inline-flex items-center gap-3 select-none ${className}`}>
      {/* Official IVIP Logo Image */}
      <div className={`relative shrink-0 rounded-xl bg-white p-1 shadow-md border border-slate-200/80 overflow-hidden flex items-center justify-center ${imageSizes[size]}`}>
        <img
          src={logoImg}
          alt="Instituto Virtual Internacional del Pacífico"
          className="w-full h-full object-contain"
        />
      </div>

      {/* Typography */}
      <div className="flex flex-col text-left">
        <span className="text-[10px] sm:text-xs tracking-widest font-semibold text-sky-400 uppercase leading-tight">
          INSTITUTO VIRTUAL
        </span>
        <span className={`font-black tracking-wider uppercase leading-tight ${
          size === 'sm' ? 'text-xs' : size === 'md' ? 'text-sm sm:text-base' : 'text-base sm:text-lg'
        } ${variant === 'light' ? 'text-slate-900' : 'text-white'}`}>
          INTERNACIONAL DEL PACÍFICO
        </span>
        <span className="text-[9px] sm:text-[10px] font-bold tracking-wider text-amber-400 mt-0.5">
          EDUCACIÓN SIN FRONTERAS, FUTURO SIN LÍMITES
        </span>
      </div>
    </div>
  );
};

