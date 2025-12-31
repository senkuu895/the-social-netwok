
import React from 'react';

const Sidebar: React.FC = () => {
  const menuItems = [
    { label: "Pomodoro Timer", active: true },
    { label: "My Stats", active: false },
    { label: "Settings", active: false },
    { label: "About the Project", active: false },
  ];

  return (
    <aside className="w-full flex-shrink-0">
      <div className="border border-[#D8DFEA] p-2 bg-[#F7F7F7] mb-0">
        <div className="bg-[#3B5998] text-white font-bold text-[11px] p-1 mb-2">
          Navigation
        </div>
        <ul className="text-[11px]">
          {menuItems.map((item) => (
            <li key={item.label} className="mb-1">
              <a 
                href="#" 
                className={`${item.active ? 'font-bold' : ''} text-[#3B5998] hover:underline`}
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
      
      {/* Sidebar can contain other widgets if needed */}
    </aside>
  );
};

export default Sidebar;
