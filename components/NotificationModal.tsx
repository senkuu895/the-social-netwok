
import React from 'react';

interface NotificationModalProps {
  show: boolean;
  onClose: () => void;
  title: string;
  message: string;
}

const NotificationModal: React.FC<NotificationModalProps> = ({ show, onClose, title, message }) => {
  if (!show) return null;

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
      <div className="bg-white border-2 border-[#3B5998] w-80 shadow-2xl">
        <div className="bg-[#3B5998] text-white p-2 flex justify-between items-center">
          <span className="font-bold text-xs">{title}</span>
          <button onClick={onClose} className="text-white font-bold hover:text-gray-300 text-xs">X</button>
        </div>
        <div className="p-4 flex items-start space-x-3">
          <div className="bg-[#F7F7F7] p-1 border border-[#D8DFEA]">
            <svg width="40" height="40" viewBox="0 0 24 24" fill="#3B5998">
              <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"/>
            </svg>
          </div>
          <div>
            <p className="text-xs font-bold text-[#3B5998] mb-1">Mark Zuckerberg</p>
            <p className="text-[11px] text-gray-700">{message}</p>
          </div>
        </div>
        <div className="bg-[#F7F7F7] border-t border-[#D8DFEA] p-2 flex justify-end space-x-2">
          <button 
            onClick={onClose}
            className="bg-[#3B5998] text-white font-bold text-[10px] px-3 py-1 border border-black"
          >
            Confirm
          </button>
          <button 
            onClick={onClose}
            className="bg-white text-gray-600 font-bold text-[10px] px-3 py-1 border border-gray-300"
          >
            Ignore
          </button>
        </div>
      </div>
    </div>
  );
};

export default NotificationModal;
