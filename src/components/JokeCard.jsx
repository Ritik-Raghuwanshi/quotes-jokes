import "./JokeCard.css";

function JokeCard({ content, author }) {
  return (
    <div className="joke-card">
      <p className="joke-card__text">
        {content}
      </p>
    </div>
  );
}

export default JokeCard;