
import React from "react";
import { Container, Row, Col } from "react-bootstrap";

const OurStory = () => {
  return (
    <section
      className="text-white py-5"
      style={{
        backgroundColor: "#000000",
        backgroundImage: `linear-gradient(to right, rgba(0, 0, 0, 0.96) 35%, rgba(0, 0, 0, 0.45) 70%, rgba(0, 0, 0, 0.1) 100%), url("/NeonIris.png")`,
        backgroundSize: "cover",
        backgroundPosition: "center right",
        backgroundRepeat: "no-repeat",
      }}
    >
      <Container fluid className="px-4 px-md-5 py-3">
        <Row>
          <Col md={6} lg={5}>
            <h2 className="fw-bold mb-3">Our Story</h2>

            <p>
              Neon Iris Cinema started with a simple idea:
              making it easier for people to find movies
              worth watching. We wanted to create a space
              where discovering a good film feels just as
              exciting as watching one.
            </p>

            <p>
              Whether you're into action-packed adventures,
              interesting dramas, comedy, romance or
              animation, there's always something new to
              explore. We bring different kinds of movies
              together so everyone can find something they enjoy.
            </p>

            <p>
              From finding a movie for a quiet evening to
              choosing something to watch with friends and
              family, Neon Iris Cinema is here to make
              your movie discovery experience easier and
              more enjoyable.
            </p>
          </Col>
        </Row>
      </Container>
    </section>
  );
};

export default OurStory;
