
import React, { useState } from 'react';
import IkigaiCircle from './IkigaiCircle';
import IkigaiResultDisplay from './IkigaiResultDisplay';
import Loader from './Loader';
import { findMyIkigai } from '../services/geminiService';
import type { IkigaiData, IkigaiResult } from '../types';

const IkigaiTracker: React.FC = () => {
  const [ikigaiData, setIkigaiData] = useState<IkigaiData>({
    love: '',
    goodAt: '',
    worldNeeds: '',
    paidFor: '',
  });
  const [result, setResult] = useState<IkigaiResult | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const handleChange = (field: keyof IkigaiData, value: string) => {
    setIkigaiData(prev => ({ ...prev, [field]: value }));
  };

  const isFormValid = () => {
    return Object.values(ikigaiData).every(value => value.trim() !== '');
  };

  const handleSubmit = async () => {
    if (!isFormValid()) {
      setError("Please fill out all four areas to find your Ikigai.");
      return;
    }
    setError(null);
    setIsLoading(true);
    setResult(null);

    try {
      const analysisResult = await findMyIkigai(ikigaiData);
      setResult(analysisResult);
    } catch (err) {
      setError('An error occurred while analyzing your Ikigai. Please try again.');
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="bg-brand-card p-6 md:p-8 rounded-xl shadow-md border border-gray-200">
      <h2 className="text-2xl font-bold text-brand-accent mb-2">Find Your Ikigai</h2>
      <p className="text-brand-secondary mb-6">Fill in the four pillars of Ikigai to discover your purpose.</p>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
        <IkigaiCircle
          title="What You LOVE"
          icon="❤️"
          placeholder="e.g., Painting, hiking, teaching kids..."
          value={ikigaiData.love}
          onChange={e => handleChange('love', e.target.value)}
        />
        <IkigaiCircle
          title="What You Are GOOD AT"
          icon="💪"
          placeholder="e.g., Public speaking, coding, problem-solving..."
          value={ikigaiData.goodAt}
          onChange={e => handleChange('goodAt', e.target.value)}
        />
        <IkigaiCircle
          title="What The World NEEDS"
          icon="🌍"
          placeholder="e.g., Clean energy, mental health support..."
          value={ikigaiData.worldNeeds}
          onChange={e => handleChange('worldNeeds', e.target.value)}
        />
        <IkigaiCircle
          title="What You Can Be PAID FOR"
          icon="💰"
          placeholder="e.g., Software development, consulting, graphic design..."
          value={ikigaiData.paidFor}
          onChange={e => handleChange('paidFor', e.target.value)}
        />
      </div>

      <button
        onClick={handleSubmit}
        disabled={isLoading || !isFormValid()}
        className="w-full bg-brand-accent text-white py-3 px-4 rounded-lg text-lg font-semibold hover:bg-opacity-90 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-brand-accent disabled:bg-gray-400 disabled:cursor-not-allowed transition-all duration-300"
      >
        {isLoading ? 'Discovering...' : 'Find My Ikigai'}
      </button>

      {error && <p className="text-red-500 mt-4 text-center">{error}</p>}
      
      {isLoading && <div className="mt-8 flex justify-center"><Loader /></div>}

      {result && <IkigaiResultDisplay result={result} />}
    </div>
  );
};

export default IkigaiTracker;
