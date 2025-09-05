
import React, { useState, useEffect, useCallback } from 'react';
import QuoteCard from './components/QuoteCard';
import IkigaiTracker from './components/IkigaiTracker';
import { getMotivationalQuote } from './services/geminiService';
import { Quote } from './types';

const App: React.FC = () => {
  const [quote, setQuote] = useState<Quote | null>(null);
  const [isLoadingQuote, setIsLoadingQuote] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  const fetchQuote = useCallback(async () => {
    setIsLoadingQuote(true);
    setError(null);
    try {
      const newQuote = await getMotivationalQuote();
      setQuote(newQuote);
    } catch (err) {
      setError('Failed to fetch a new quote. Please try again later.');
      console.error(err);
    } finally {
      setIsLoadingQuote(false);
    }
  }, []);

  useEffect(() => {
    fetchQuote();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className="min-h-screen bg-brand-bg text-brand-primary font-sans antialiased">
      <main className="container mx-auto p-4 md:p-8">
        <header className="text-center mb-10">
          <h1 className="text-4xl md:text-5xl font-bold text-brand-accent tracking-tight">Ikigai Navigator</h1>
          <p className="mt-2 text-lg text-brand-secondary">Discover your purpose and stay motivated.</p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
          <div className="lg:col-span-1">
            <QuoteCard 
              quote={quote} 
              isLoading={isLoadingQuote} 
              error={error} 
              onNewQuote={fetchQuote} 
            />
          </div>
          <div className="lg:col-span-2">
            <IkigaiTracker />
          </div>
        </div>
        <footer className="text-center mt-12 py-4 text-brand-secondary">
          <p>&copy; {new Date().getFullYear()} Ikigai Navigator. All rights reserved.</p>
        </footer>
      </main>
    </div>
  );
};

export default App;
