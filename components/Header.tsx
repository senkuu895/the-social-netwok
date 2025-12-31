
import React from 'react';
import { COLORS } from '../constants';

interface HeaderProps {
  isWiredIn?: boolean;
}

const Header: React.FC<HeaderProps> = ({ isWiredIn = false }) => {
  return (
    <header className="w-full">
      <div style={{ backgroundColor: COLORS.NAV_BLUE }} className="h-10 px-4 flex items-center justify-between overflow-hidden">
        <div className="flex items-center space-x-3">
          <div className="bg-white/20 p-0.5 rounded flex items-center">
             <svg width="20" height="20" viewBox="0 0 24 24" fill="white">
                <path d="M12,2C6.48,2,2,6.48,2,12s4.48,10,10,10,10-4.48,10-10S17.52,2,12,2ZM12,20c-4.41,0-8-3.59-8-8s3.59-8,8-8,8,3.59,8,8-3.59,8-8,8ZM7,13h10v2H7v-2ZM7,9h10v2H7V9Z"/>
             </svg>
          </div>
          <h1 className="text-white text-lg font-bold tracking-normal">thesocialnetwork</h1>
        </div>
        
        <div className="text-[10px] font-bold text-white/50 uppercase tracking-widest">
          Kirkland Edition
        </div>
      </div>
      
      <div className="bg-white border-b border-[#D8DFEA] min-h-6 flex flex-wrap items-center px-4 py-1 justify-between gap-y-1">
         <div className="flex space-x-4 text-[10px]">
            <span className="text-gray-500">Mark</span>
            <span className="text-gray-400">|</span>
            <span className="text-[#3B5998] font-bold hover:underline cursor-pointer">Profile</span>
            <span className="text-gray-400">|</span>
            <span className="text-[#3B5998] font-bold hover:underline cursor-pointer">Friends</span>
            <span className="text-gray-400">|</span>
            <span className="text-[#3B5998] font-bold hover:underline cursor-pointer">Networks</span>
         </div>
         <div className="text-[10px] text-[#3B5998] font-bold">
            [ <span className="text-black font-normal italic">Status:</span> {isWiredIn ? 'Wired In' : 'At the Desk'} ]
         </div>
      </div>
    </header>
  );
};

export default Header;
