import React from "react";
import Container from "react-bootstrap/Container";
import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";
import MovieCard from "./MovieCard";

const NowShowing = () => {
  const movies = [
    {
      id: 1,
      title: "CLAYFACE",
      rating: "Coupe",
      duration: "1h 48m |   15",
      age: "R",
      poster:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQsE_JvfPwlLtvzTgwxA-6pubRaqA9Db-EO898yyS-YVQ&s=10",
    },
    {
      id: 2,
      title: "LOVING ITOHAN",
      rating: "Coupe",
      duration: "1h 39m  |   15",
      age:"PG",
      poster:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS9kxDDC42euS7N4iq2mg6we2JziFpwEnxtq8SYc_qKFQ&s=10",
    },
    {
      id: 3,
      title: "GHOST SOLDIER",
      rating: "Coupe",
      duration: "1h 30m  |   12",
      age: "PG",
      poster:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSopNdSJPIO8mqyKb_S0cWbO8VsykDcnopxFNqVMxgB_w&s",
    },
    {
      id: 4,
      title: "STREET FIGHTER",
      rating: "Coupe",
      duration: "2h 5m  |   13",
      age:"PG",
      poster:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRG_6IU_USzDQoX4lhSbr8UVp4AkIrw3D_DiQpc6x2zFw&s",
    },
    {
      id: 5,
      title: "RESIDENT EVIL",
      rating: "Convertible",
      duration: "1h 34m  |   18+",
      age:"R",
      poster:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRWzK0YH04IChU4NhbDmZtcpbJycKrXK6mD2lE1SPv5pw&s=10",
    },
    {
      id: 6,
      title: "AGBARA NLA",
      rating: "SUV",
      duration: "2h 37m  |   12",
      age:"PG",
      poster:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSdURjQKVmznyAt51YyP4mW53r7hbkhpfCDjRaFIyKUKw&s=10",
    },
    {
      id: 7,
      title: "WHALE FALL",
      rating: "Coupe",
      duration: "1h 46m  |   13",
      age:"PG",
      poster:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQhqSwqZo1I-nUcHTIcUVm55e7LKpL-rgT5cELGkNTBtA&s=10",
    },
    {
      id: 8,
      title: "NO FURY",
      rating: "Barchetta",
      duration: "1h 55m  |   18+",
      age:"R",
      poster:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSXn_HrXxSTyYQA4ILAOdVAjhUaA0f5BPTgfnIp4BThSg&s",
    },{
      id: 9,
      title: "THE HUNGER GAMES ...",
      rating: "Barchetta",
      duration: "1h 41m  |   18+",
      age:"R",
      poster:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRXUhUk0s5I3AsUttiwPfrAENwKp4I3EJxwwdQc3Ynrbg&s=10",
    },{
      id: 10,
      title: "THE PERFECT SPEC",
      rating: "Barchetta",
      duration: "1h 55m  |   18+",
      age:"R",
      poster:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS7EvmN9i494vk8hZMSF0sbGLpgz5bLv2ZH79vxW_zqoQ&s",
    },{
      id: 11,
      title: "FIVE FIGURINES",
      rating: "Barchetta",
      duration: "2h 00m  |   18+",
      age:"R",
      poster:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTfktrfdSP78XML6VNc1oR-0nrCwJ0hLvGtl3OxGdTH0A&s=10",
    },{
      id: 12,
      title: "THE ODYSSEY",
      rating: "Barchetta",
      duration: "2h 53m  |   18+",
      age:"R",
      poster:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRlNOMCL9r4iXSlcsGOnhRfQm9etyiGoOMhDcR-QFlqmA&s=10",
    },{
      id: 13,
      title: "SPIDER MAN BRAND...",
      rating: "Barchetta",
      duration: "2h 25m  |   18+",
      age:"R",
      poster:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQxaTgORXr1j8lygIwxexvYZovIz8eDeUVNu6IEs0BPog&s",
    },{
      id: 14,
      title: "THE CAT IN THE HAT",
      rating: "Barchetta",
      duration: "1h 31m  |   18+",
      age:"G",
      poster:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQSLcjo7NOkA1JRjSWgGFTYourhN8olUtgSsjltu3GFrg&s",
    },{
      id: 15,
      title: "FORGOTTEN ISLAND",
      rating: "Barchetta",
      duration: "1h 49m  |   18+",
      age:"PG",
      poster:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT7d3hopCLbskKomfouOoD5QbhX4mEqotT-IqDvxZeC1Q&s=10",
    },{
      id: 16,
      title: "HOW TO ROB A BANK",
      rating: "Barchetta",
      duration: "2h 01m  |   18+",
      age:"R",
      poster:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQsbodpRLnl7G5t_LYmkJMoGeE7_3QESdLnwvcDDYcncQ&s",
    },{
      id: 17,
      title: "ARNIE & BARNEY",
      rating: "Barchetta",
      duration: "1h 15m  |   ",
      age:"G",
      poster:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT4tvSd1hbf9Ap3A6nUXFf5WM6o07Wlvwla0JuqTuw4SQ&s=10",
    },{
      id: 18,
      title: "RAMAYANA",
      rating: "Barchetta",
      duration: "3h 15m  |   13+",
      age:"R",
      poster:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT0BkPD6YqWPI5tb-BIedsOMr9vRD2BPSnM16_0WbaP_g&s=10",
    },
  ];
  return (
    <section className="now-showing">
      <Container>
        <div>
          <p>Experience The Magic</p>
          <h2>Now Showing</h2>
        </div>

        <Row className="g-4">
  {movies.map((movie) => (
    <Col key={movie.id} xs={12} sm={6} md={4} lg={2}>
      <MovieCard movie={movie} />
    </Col>
  ))}
</Row>
      </Container>
    </section>
  );
};

export default NowShowing;
