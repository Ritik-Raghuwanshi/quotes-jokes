import { createFileRoute } from '@tanstack/react-router'
import { useEffect, useState } from 'react';
import getQuotes from '../api/quotes.api';
import QuoteCard from '../components/QuoteCard';
import "./quotes.css";

export const Route = createFileRoute('/quotes')({
  component: Quotes,
})

function Quotes() {
  const [quotes, setQuotes] = useState([]);

  const getQuoteData = async () => {
    const res = await getQuotes();
    const allQuotes = res.data.data;

    const shuffled = allQuotes.sort(() => 0.5 - Math.random());
    const selected = shuffled.slice(0, 3);

    setQuotes(selected);
  };

  useEffect(() => {
    getQuoteData();
  }, []);

  return (
    <div className="quotes-page">

      {/* 🔥 HEADING */}
      <div className="quotes-header">
        <h1 className="quotes-title">Quotes of the Day ✨</h1>
        <p className="quotes-subtitle">
          A little inspiration to keep you going
        </p>
      </div>

      {/* CARDS */}
      <div className="quotes-grid">
        {quotes.map((q, i) => (
          <QuoteCard
            key={i}
            content={q.content}
            author={q.author}
          />
        ))}
      </div>

    </div>
  );
}