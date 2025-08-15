import React from 'react';
import { ChevronRight } from 'lucide-react';

const ToolCard = ({ icon: Icon, title, description, isActive, onClick }) => {
  return (
    <div 
      onClick={onClick}
      className={`p-6 rounded-2xl border cursor-pointer transition-all duration-300 transform hover:-translate-y-1 ${
        isActive 
          ? 'bg-gradient-to-r from-rose-500 to-purple-600 text-white shadow-lg border-transparent'
          : 'bg-white/60 backdrop-blur-sm border-white/20 hover:bg-white/80'
      }`}
    >
      <Icon className={`w-8 h-8 mb-4 ${isActive ? 'text-white' : 'text-rose-500'}`} />
      <h3 className={`text-xl font-bold mb-2 ${isActive ? 'text-white' : 'text-gray-900'}`}>{title}</h3>
      <p className={isActive ? 'text-rose-100' : 'text-gray-600'}>{description}</p>
      <ChevronRight className={`w-5 h-5 mt-4 ${isActive ? 'text-white' : 'text-gray-400'}`} />
    </div>
  );
};

export default ToolCard;