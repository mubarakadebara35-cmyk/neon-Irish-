import React from "react";
import { Container, Row, Col } from "react-bootstrap";

function WhyChooseUs() {

  const features = [
    {
      icon: "bi-gem",
      title: "Premium Movie Experience",
      description: "Enjoy your favourite movies in a comfortable and nice environment."
    },
    {
      icon: "bi-people-fill",
      title: "Movies for Everyone",
      description: "We have different kinds of movies for everyone to enjoy."
    },
    {
      icon: "bi-cup-hot-fill",
      title: "Comfort and Convenience",
      description: "We make sure our visitors enjoy their time while watching movies."
    },
    {
      icon: "bi-star-fill",
      title: "Unforgettable Moments",
      description: "Enjoy exciting, funny and interesting moments with every movie."
    }
  ];

  return (
    <section className="text-white py-5" style={{ backgroundColor: "#05050a" }}>

      <Container>

        <div className="text-center mb-5">
          <h2>
            Why Choose <span style={{ color: "magenta" }}>Neon Iris?</span>
          </h2>
          <p>Here are some reasons why you should choose us.</p>
        </div>

        <Row>

          {features.map((item, index) => (
            <Col md={6} lg={3} className="mb-4" key={index}>

              <div
                className="text-center p-4 h-100"
                style={{
                  backgroundColor: "#12121c",
                  border: "1px solid magenta",
                  borderRadius: "10px"
                }}
              >

                <i
                  className={`bi ${item.icon}`}
                  style={{ fontSize: "35px", color: "magenta" }}
                ></i>

                <h5 className="mt-3">{item.title}</h5>

                <p>{item.description}</p>

              </div>

            </Col>
          ))}

        </Row>

      </Container>

    </section>
  );
}

export default WhyChooseUs;