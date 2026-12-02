import React from "react";
import Button from "react-bootstrap/Button";
import Card from "react-bootstrap/Card";

function MovieCard({ movie }) {
  return (
    <Card className="movie-card">
      <div className="movie-poster-wrap">
        <Card.Img src={movie.poster} className="movie-poster" />
        <span className="movie-age">{movie.age}</span>

        <button className="trailer-pill">
          <span className="play-circle">▶</span> Play Trailer
        </button>

        <div className="movie-body">
          <h5>{movie.title}</h5>
          <p className="movie-meta">
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <circle cx="12" cy="12" r="10" />
              <path d="M12 6v6l4 2" />
            </svg>
            <span>{movie.duration}</span>
            <span className="meta-divider"></span>
            <span className="age-box">{movie.age}</span>
          </p>

          <hr className="movie-divider" />

          <Button className="buy-btn">Buy Tickets</Button>
          <a href="#" className="info-link">
            More Info →
          </a>
        </div>
      </div>
    </Card>
  );
}

export default MovieCard;
