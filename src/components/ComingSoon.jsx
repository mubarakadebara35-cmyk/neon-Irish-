import React from "react";
import Container from "react-bootstrap/Container";
import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";
import MovieCard from "./MovieCard";

const NowShowing = () => {
  const movies = [
    {
      id: 1,
      title: "Avengers:Doomsday",
      rating: "Coupe",
      duration: "1h 48m |   15",
      age: "PG",
      poster:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQYaT6IHyHfx89hyFLymUyZRrgbvUOur2LlhsPLN7IxjA&s=10",
    },
    {
      id: 2,
      title: "The Four",
      rating: "Coupe",
      duration: "1h 35m  |   15",
      age: "R",
      poster:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSuQlw0algfUwDAchxGT-OXPtHKuwq8P8CSdy6vg411ow&s",
    },
    {
      id: 3,
      title: "Jumanji:Open World",
      rating: "Coupe",
      duration: "1h 30m  |   PG-12",
      age: "PG",
      poster:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRTkiBmrurigq7gcl1Y1oUqT6wWFyki9PrLAWLCFadTsQ&s",
    },
    {
      id: 4,
      title: "Bestie",
      rating: "Coupe",
      duration: "2h 5m  |   PG-12",
      age: "R",
      poster:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQjEH9dJ9-S614pYgyuzTW6E31Jvx3-bjD9kmYMpmA83Q&s=10",
    },
  ];
  return (
    <section className="now-showing">
      <Container>
        <div>
          <p>Experience The Magic</p>
          <h2>Coming Soon</h2>
        </div>

        <Row className="g-4">
          {movies.map((movie) => (
            <Col key={movie.id} xs={12} sm={6} md={4} lg={3}>
              <MovieCard movie={movie} />
            </Col>
          ))}
        </Row>
      </Container>
    </section>
  );
};

export default NowShowing;
