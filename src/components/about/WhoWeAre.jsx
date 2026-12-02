import React from "react";
import { Container, Row, Col } from "react-bootstrap";

const WhoWeAre = () => {
  return (
    <Container fluid className="bg-white py-5 px-4 px-md-5">
      <Row className="align-items-center g-4 g-lg-5">
        {/* Left Column: Rounded Image */}
        <Col md={6}>
          <img
            src="/NeonNight.png"
            alt="Neon Iris Cinema"
            className="img-fluid rounded-4 w-100 shadow-sm"
            style={{ objectFit: "cover", maxHeight: "420px" }}
          />
        </Col>

        <Col md={6} className="text-dark">
          {/* Small Red Line */}
          <div/>

          <h2 className="fw-bold mb-3">Who We Are</h2>

          <p className="text-secondary">
            Welcome to Neon Iris Cinema, where entertainment meets imagination.
            We are a movie-focused platform created for people who appreciate
            the magic of storytelling and the excitement of cinema. Our goal is
            to bring movie enthusiasts closer to the films they love by
            providing a place to discover movies, explore different genres, and
            stay connected with the latest happenings in the entertainment
            world.
          </p>

          <p className="text-secondary mb-0">
            At Neon Iris Cinema, we believe that watching a movie should be more
            than just sitting in front of a screen. It should be an opportunity
            to escape into another world, share unforgettable moments with loved
            ones, and experience the magic of storytelling.
          </p>
        </Col>
      </Row>
    </Container>
  );
};

export default WhoWeAre;
