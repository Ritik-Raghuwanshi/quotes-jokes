import { createFileRoute } from '@tanstack/react-router'
import getJokes from '../api/Jokes.api';
import { useState,useEffect } from 'react';
import JokeCard from '../components/JokeCard';
import "./jokes.css"

export const Route = createFileRoute('/jokes')({
  component: Jokes,
})

const emojis = ["😂", "🤣", "😜", "🤪", "😹", "😆"];

function Jokes() {
  const [jokes, setJokes] = useState([]);
  const [emoji, setEmoji] = useState("😂");

  const fetchJokes = async () => {
    const res = await getJokes();
    const allJokes = res.data.data;

    // random 3 jokes
    const shuffled = allJokes.sort(() => 0.5 - Math.random());
    setJokes(shuffled.slice(0, 3));

    const randomEmoji = emojis[Math.floor(Math.random() * emojis.length)];
    setEmoji(randomEmoji);
  };

  useEffect(() => {
    fetchJokes();
  }, [Jokes]);

  return (
    <div className="jokes-page">

      {/* HEADER */}
      <div className="jokes-header">
        <h1 className="jokes-title">
          Jokes of the Day {emoji}
        </h1>
        <p className="jokes-subtitle">
          Laugh a little, stress a little less 😄
        </p>
      </div>

      {/* GRID */}
      <div className="jokes-grid">
        {jokes.map((j, i) => (
          <JokeCard
            key={i}
            content={j.content}
          />
        ))}
      </div>

    </div>
  );
}

