import React from "react";
import { Container, Row, Col } from "react-bootstrap";

const OurMissionVision = () => {
  const cardStyle = {
    backgroundColor: "#f8f9fa",
    border: "1.5px solid magenta",
    borderRadius: "14px",
  };

  const iconCircleStyle = {
    width: "75px",
    height: "75px",
    minWidth: "75px",
    backgroundColor: "#0a1128",
    color: "#ffffff",
    borderRadius: "50%",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: "2rem",
  };

  const dividerStyle = {
    width: "3px",
    backgroundColor: "magenta",
    alignSelf: "stretch",
    margin: "0 20px",
  };

  return (
    <section className="bg-white py-5">
      <Container fluid className="px-4 px-md-5">
        <Row className="g-4">
          {/* Our Mission Card */}
          <Col md={6}>
            <div className="d-flex align-items-center p-4 h-100" style={cardStyle}>
              <div style={iconCircleStyle}>
                <i className="bi bi-bullseye"></i>
              </div>

              <div style={dividerStyle} />

              <div>
                <h3 className="fw-bold mb-2" style={{ color: "#0a1128" }}>
                  Our Mission
                </h3>
                <p className="text-secondary mb-0">
                  To deliver exceptional cinema experiences by combining quality
                  entertainment, excellent customer service, and a welcoming
                  environment where everyone can enjoy the magic of movies.
                </p>
              </div>
            </div>
          </Col>

          {/* Our Vision Card */}
          <Col md={6}>
            <div className="d-flex align-items-center p-4 h-100" style={cardStyle}>
              <div style={iconCircleStyle}>
                <i className="bi bi-eye-fill"></i>
              </div>

              <div style={dividerStyle} />

              <div>
                <h3 className="fw-bold mb-2" style={{ color: "#0a1128" }}>
                  Our Vision
                </h3>
                <p className="text-secondary mb-0">
                  To become a leading cinema destination known for outstanding
                  entertainment experiences, innovation, customer satisfaction,
                  and a lasting connection with movie lovers.
                </p>
              </div>
            </div>
          </Col>
        </Row>
      </Container>
    </section>
  );
};

export default OurMissionVision;

