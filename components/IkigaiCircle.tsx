
import React from 'react';

interface IkigaiCircleProps {
  title: string;
  icon: string;
  placeholder: string;
  value: string;
  onChange: (event: React.ChangeEvent<HTMLTextAreaElement>) => void;
}

const IkigaiCircle: React.FC<IkigaiCircleProps> = ({ title, icon, placeholder, value, onChange }) => {
  return (
    <div className="bg-gray-50 p-4 rounded-lg border border-gray-200">
      <h3 className="text-md font-semibold text-brand-primary mb-2 flex items-center">
        <span className="mr-2 text-xl">{icon}</span>
        {title}
      </h3>
      <textarea
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        className="w-full h-28 p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-brand-accent focus:border-transparent transition-shadow resize-none"
      />
    </div>
  );
};

export default IkigaiCircle;
