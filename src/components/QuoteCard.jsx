import "./QuoteCard.css";

function QuoteCard({ content, author }) {
  return (
    <div className="quote-card">
      
      {/* Quote */}
      <p className="quote-card__text">
        “{content}”
      </p>

      {/* Author */}
      <p className="quote-card__author">
        — {author}
      </p>


    </div>
  );
}

export default QuoteCard;