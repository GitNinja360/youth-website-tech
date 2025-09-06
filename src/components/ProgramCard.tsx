import React from 'react';
import { Link } from 'react-router-dom';
import { ExternalLink, Clock, Users } from 'lucide-react';

interface ProgramCardProps {
  title: string;
  description: string;
  duration?: string;
  level?: string;
  features: string[];
  icon: React.ReactNode;
  link?: string;
  isExternal?: boolean;
}

const ProgramCard: React.FC<ProgramCardProps> = ({
  title,
  description,
  duration,
  level,
  features,
  icon,
  link = '/contact',
  isExternal = false,
}) => {
  const CardContent = () => (
    <div className="bg-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-2 p-6 h-full flex flex-col">
      {/* Icon */}
      <div className="w-16 h-16 bg-gradient-to-r from-[#2F868F] to-[#0284c7] rounded-xl flex items-center justify-center text-white text-2xl mb-4">
        {icon}
      </div>

      {/* Title and Duration */}
      <div className="mb-4">
        <h3 className="text-xl font-semibold text-gray-900 mb-2">{title}</h3>
        {(duration || level) && (
          <div className="flex items-center text-sm text-gray-600 space-x-4">
            {duration && (
              <div className="flex items-center">
                <Clock className="h-4 w-4 mr-1" />
                {duration}
              </div>
            )}
            {level && (
              <div className="flex items-center">
                <Users className="h-4 w-4 mr-1" />
                {level}
              </div>
            )}
          </div>
        )}
      </div>

      {/* Description */}
      <p className="text-gray-600 mb-4 flex-grow">{description}</p>

      {/* Features */}
      {features.length > 0 && (
        <div className="mb-6">
          <div className="flex flex-wrap gap-2">
            {features.map((feature, index) => (
              <span
                key={index}
                className="px-3 py-1 bg-[#2F868F]/10 text-[#2F868F] text-sm rounded-full border border-[#2F868F]/20"
              >
                {feature}
              </span>
            ))}
          </div>
        </div>
      )}

      {/* Action Button */}
      <div className="mt-auto">
        <div className="inline-flex items-center px-4 py-2 bg-gradient-to-r from-[#2F868F] to-[#0284c7] text-white rounded-lg hover:shadow-lg transition-all duration-200 text-sm font-medium">
          {isExternal ? 'Learn More' : 'Apply Now'}
          {isExternal && <ExternalLink className="ml-2 h-4 w-4" />}
        </div>
      </div>
    </div>
  );

  if (isExternal) {
    return (
      <a
        href={link}
        target="_blank"
        rel="noopener noreferrer"
        className="block h-full"
      >
        <CardContent />
      </a>
    );
  }

  return (
    <Link to={link} className="block h-full">
      <CardContent />
    </Link>
  );
};

export default ProgramCard;