
import React from 'react';
import type { IkigaiResult } from '../types';

interface IkigaiResultDisplayProps {
  result: IkigaiResult;
}

const IkigaiResultDisplay: React.FC<IkigaiResultDisplayProps> = ({ result }) => {
  return (
    <div className="mt-8 p-6 bg-blue-50 border-l-4 border-brand-accent rounded-r-lg">
      <h3 className="text-xl font-bold text-brand-accent mb-4">Your Ikigai Analysis</h3>
      <p className="text-brand-primary mb-6 italic">{result.summary}</p>
      <div className="space-y-4">
        {result.ikigaiPaths.map((path, index) => (
          <div key={index} className="bg-white p-4 rounded-lg border border-gray-200">
            <h4 className="font-semibold text-lg text-brand-accent">{path.title}</h4>
            <p className="text-brand-secondary mt-1">{path.explanation}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default IkigaiResultDisplay;
