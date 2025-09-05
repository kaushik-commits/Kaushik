
import React from 'react';
import type { Quote } from '../types';
import Loader from './Loader';

interface QuoteCardProps {
  quote: Quote | null;
  isLoading: boolean;
  error: string | null;
  onNewQuote: () => void;
}

const QuoteCard: React.FC<QuoteCardProps> = ({ quote, isLoading, error, onNewQuote }) => {
  return (
    <div className="bg-brand-card p-6 rounded-xl shadow-md h-full flex flex-col justify-between min-h-[250px] border border-gray-200">
      <div>
        <h2 className="text-xl font-semibold text-brand-accent mb-4">Daily Motivation</h2>
        <div className="relative">
          {isLoading && <Loader />}
          {error && <p className="text-red-500">{error}</p>}
          {!isLoading && !error && quote && (
            <blockquote className="transition-opacity duration-300">
              <p className="text-lg text-brand-primary italic">"{quote.quote}"</p>
              <footer className="mt-4 text-right text-brand-secondary font-medium">- {quote.author}</footer>
            </blockquote>
          )}
        </div>
      </div>
      <button
        onClick={onNewQuote}
        disabled={isLoading}
        className="mt-6 w-full bg-brand-accent text-white py-2 px-4 rounded-lg hover:bg-opacity-90 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-brand-accent disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors"
      >
        {isLoading ? 'Inspiring...' : 'New Quote'}
      </button>
    </div>
  );
};

export default QuoteCard;
