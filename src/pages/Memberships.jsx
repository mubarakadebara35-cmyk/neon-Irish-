
import React, { useState } from "react";
import PageBanner from "../components/PageBanner";
import "./MovieDetails.css";

const movies = [
  {
    title: "Doomsday",
    genre: "Action",
    category: "Action",
    description: "A world on the edge of destruction. A thrilling story of survival and courage.",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQYaT6IHyHfx89hyFLymUyZRrgbvUOur2LlhsPLN7IxjA&s=10"
  },
  {
    title: "Street Fighter",
    genre: "Action",
    category: "Action",
    description: "Powerful fighters, rivalries and intense action come together.",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRG_6IU_USzDQoX4lhSbr8UVp4AkIrw3D_DiQpc6x2zFw&s"
  },
  {
    title: "Four Figurines",
    genre: "Drama",
    category: "Drama",
    description: "A story of secrets, relationships and unexpected discoveries.",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTExxwSPh2MFkiuGVPCMXlnKSp7iyH6rlXEakcRkdeeig&s=10"
  },
  {
    title: "How to Rob a Bank",
    genre: "Crime / Thriller",
    category: "Thriller",
    description: "A daring plan, unexpected complications and a thrilling adventure.",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQsbodpRLnl7G5t_LYmkJMoGeE7_3QESdLnwvcDDYcncQ&s"
  },
  {
    title: "The Cat in the Hat",
    genre: "Comedy / Family",
    category: "Comedy",
    description: "A playful adventure filled with mischief, laughter and surprises.",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT68bWGw-32A9CvgZYBMXLHzk6dyb3HHxNQumlAL9Ac3Q&s=10"
  },
  {
    title: "Ramayana",
    genre: "Fantasy / Adventure",
    category: "Fantasy",
    description: "An epic journey of courage, loyalty, destiny and the battle between good and evil.",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTWjicyzVbWOf64Q2KUegEN6m4qPfojyBrbZXIE9YZjWg&s=10"
  },
  {
    title: "Inception",
    genre: "Sci-Fi / Thriller",
    category: "Sci-Fi",
    description: "A mind-bending journey through dreams, imagination and reality.",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRh6Aal13HUFHLMJYB0XMKVlj0P6ZKN6Zi4seKOfNy2sQ&s=10"
  },
  {
    title: "Interstellar",
    genre: "Sci-Fi / Adventure",
    category: "Sci-Fi",
    description: "A journey across space, survival and the mysteries of the universe.",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRN6MBU9VxzNxqU0gzzOsgDR0Mpxn4_6BDHIzD-Xc8YaQ&s=10"
  }
];

const categories = [
  "All",
  "Action",
  "Drama",
  "Thriller",
  "Comedy",
  "Fantasy",
  "Sci-Fi"
];

const MovieDetails = () => {

  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");

  const filteredMovies = movies.filter((movie) => {
    const matchesSearch = movie.title.toLowerCase().includes(search.toLowerCase());

    const matchesCategory =
      selectedCategory === "All" || movie.category === selectedCategory;

    return matchesSearch && matchesCategory;
  });

  return (
    <div className="movies-page">

      <PageBanner
        title="Movie Details"
        subtitle="Explore movies, discover stories and experience the magic"
      />

      <section className="featured-movie">

        <div className="featured-content">
          <span className="featured-label">FEATURED MOVIE</span>

          <h1>Doomsday</h1>

          <p>
            Get ready for an unforgettable cinema experience.
            Discover exciting stories, incredible action and
            entertainment on the big screen.
          </p>

          <div className="featured-buttons">
            <a href="/book-tickets" className="featured-book">
              Book Tickets <i className="bi bi-arrow-right"></i>
            </a>

            <a href="#all-movies" className="featured-explore">
              Explore Movies
            </a>
          </div>
        </div>

        <div className="featured-image">
          <img
            src={movies[0].image}
            alt="Featured movie"
          />
        </div>

      </section>

      <section className="movie-collection" id="all-movies">

        <div className="movie-section-heading">
          <div>
            <span className="movie-small-title">EXPLORE OUR COLLECTION</span>
            <h2>Discover <span>Movies</span></h2>
            <p>Find your next favourite movie.</p>
          </div>

          <div className="movie-count">
            {filteredMovies.length} Movies
          </div>
        </div>

        <div className="movie-search">
          <i className="bi bi-search"></i>

          <input
            type="text"
            placeholder="Search for a movie..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <div className="movie-filters">
          {categories.map((category) => (
            <button
              key={category}
              className={selectedCategory === category ? "active-filter" : ""}
              onClick={() => setSelectedCategory(category)}
            >
              {category}
            </button>
          ))}
        </div>

        <div className="movies-grid">

          {filteredMovies.length > 0 ? (
            filteredMovies.map((movie) => (
              <div className="movie-card" key={movie.title}>

                <div className="movie-poster">
                  <img
                    src={movie.image}
                    alt={movie.title}
                    loading="lazy"
                  />

                  <span className="movie-category">
                    {movie.genre}
                  </span>
                </div>

                <div className="movie-card-content">

                  <h3>{movie.title}</h3>

                  <p>{movie.description}</p>

                  <a href="/book-tickets" className="movie-book-link">
                    Book Tickets
                    <i className="bi bi-arrow-up-right"></i>
                  </a>

                </div>

              </div>
            ))
          ) : (
            <div className="no-movies">
              <i className="bi bi-film"></i>
              <h3>No movies found</h3>
              <p>Try searching for another movie.</p>
            </div>
          )}

        </div>

      </section>

      <section className="movies-bottom">
        <span>YOUR NEXT MOVIE EXPERIENCE AWAITS</span>
        <h2>Every Movie Has A Story.</h2>
        <p>Find yours at Neon Iris Cinema.</p>

        <a href="/book-tickets">
          Reserve Your Tickets
          <i className="bi bi-arrow-right"></i>
        </a>
      </section>

    </div>
  );
};

export default MovieDetails;
