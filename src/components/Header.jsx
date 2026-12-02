import Container from "react-bootstrap/Container";
import Nav from "react-bootstrap/Nav";
import Navbar from "react-bootstrap/Navbar";
import NavDropdown from "react-bootstrap/NavDropdown";

function Header() {
  return (
    <Navbar expand="lg" className="bg-black" variant="dark" sticky="top">
      <Container>
        <Navbar.Brand href="/">
          <img src="/Cinema.png" alt="Neon Iris Cinema" height="100px" />
        </Navbar.Brand>

        <Navbar.Toggle aria-controls="basic-navbar-nav" />

        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="me-auto w-100 align-items-center">
            <Nav.Link href="/">Home</Nav.Link>

            <NavDropdown title="Movies" id="movies-dropdown">
              <NavDropdown.Item href="/nowshowing">
                Now Showing
              </NavDropdown.Item>

              <NavDropdown.Item href="/comingsoon">
                Coming Soon
              </NavDropdown.Item>
            </NavDropdown>

            <Nav.Link href="/movie-details">Movie Details</Nav.Link>
            <Nav.Link href="/book-tickets">Book Tickets</Nav.Link>
            <Nav.Link href="/about-us">About Us</Nav.Link>
            <Nav.Link href="/services">Services</Nav.Link>
            <Nav.Link href="/create-account">Create Account</Nav.Link>
            <Nav.Link href="/contact" className="contact-btn">Contact</Nav.Link>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}

export default Header;