import React from "react";
import { Container } from "react-bootstrap";

const PageBanner = ({ title, subtitle, backgroundImage }) => {
  
  const styles = {
    banner: {
      width: "100%",
      minHeight: "280px",
      backgroundImage: `linear-gradient(to right, rgba(255, 0, 255, 0.6), rgba(9, 0, 0, 0.85)), url(${backgroundImage})`,
      backgroundSize: "cover",
      backgroundPosition: "center",
      backgroundRepeat: "no-repeat",
      display: "flex",
      alignItems: "center",
      color: "white",
      marginBottom: "24px",
      padding: "40px 0",
      boxSizing: "border-box",
    },
    smallText: {
      letterSpacing: "3px",
      textTransform: "uppercase",
      fontSize: "13px",
      fontWeight: "600",
      opacity: 0.9,
      margin: "0 0 10px 0",
      color: "#ffccff",
    },
    title: {
      fontSize: "52px",
      fontWeight: "800",
      textTransform: "uppercase",
      margin: "0",
      lineHeight: "1.1",
      letterSpacing: "1px",
    },
    subtitle: {
      fontWeight: "400",
      fontSize: "18px",
      marginTop: "10px",
      marginBottom: "0",
      opacity: 0.9,
    },
    breadcrumb: {
      marginTop: "18px",
      fontSize: "13px",
      opacity: 0.8,
      borderTop: "1px solid rgba(255,255,255,0.25)",
      paddingTop: "14px",
      display: "inline-block",
    },
  };

  return (
    <section style={styles.banner}>
      <Container>
        <div>
          <p style={styles.smallText}>The Neon Iris Cinema</p>

          <h1 style={styles.title}>{title}</h1>
          <h5 style={styles.subtitle}>{subtitle}</h5>

          <aside style={styles.breadcrumb}>Home / {title}</aside>
        </div>
      </Container>
    </section>
  );
};

export default PageBanner;