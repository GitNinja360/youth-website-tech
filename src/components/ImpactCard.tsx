import React from 'react';

interface ImpactCardProps {
  number: string;
  label: string;
  delay?: number;
}

const ImpactCard: React.FC<ImpactCardProps> = ({ number, label, delay = 0 }) => {
  return (
    <div 
      className="bg-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1 p-6 text-center border border-gray-100"
      style={{ animationDelay: `${delay}ms` }}
    >
      <div className="text-4xl font-bold text-[#2F868F] mb-2">
        {number}
      </div>
      <div className="text-gray-600 font-medium">
        {label}
      </div>
    </div>
  );
};

export default ImpactCard;