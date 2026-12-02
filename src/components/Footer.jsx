import { useState } from 'react';
import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import Button from 'react-bootstrap/Button';

const columns = [
  {
    title: 'Movies',
    links: [
      { label: 'Now Showing', path: '/nowshowing'},
      { label: 'Coming Soon', path: '/coming-soon' },
      { label: 'Top Rated', path: '/top-rated' },
      { label: 'New Releases', path: '/new-releases' },
      { label: 'Imax', path: '/imax' },
      { label: '3D Movies', path: '/3d-movies' },
    ],
  },
  {
    title: 'Tickets',
    links: [
      { label: 'Book Tickets', path: '/book-tickets' },
      { label: 'Showtimes', path: '/showtimes' },
      { label: 'Ticket Prices', path: '/ticket-prices' },
      { label: 'Gift Cards', path: '/gift-cards' },
      { label: 'Group Bookings', path: '/group-bookings' },
      { label: 'Offers & Deals', path: '/offers-deals' },
    ],
  },
  {
    title: 'Experience',
    links: [
      { label: 'Food & Drinks', path: '/food-drinks' },
      { label: 'VIP Lounge', path: '/vip-lounge' },
      { label: 'Private Screenings', path: '/private-screenings' },
      { label: 'Birthday Parties', path: '/birthday-parties' },
      { label: 'Memberships', path: '/memberships' },
      { label: 'Special Events', path: '/special-events' },
    ],
  },
  {
    title: 'About Us',
    links: [
      { label: 'About us', path: '/about-us' },
      { label: 'Locations', path: '/locations' },
      { label: 'Careers', path: '/careers' },
      { label: 'FAQs', path: '/faqs' },
      { label: 'News', path: '/news' },
      { label: 'Contact Us', path: '/contact' },
    ],
  },
];

function Footer() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email.trim()) return;
    // Send `email` to your backend or newsletter service here.
    setSubscribed(true);
    setEmail('');
  };

  return (
    <footer className="f-footer">
      <div className="f-footer-top">
        <Container>
          <Row className="gy-5">
            <Col>
              <a href="/">
                <img src="/Cinema.png" alt="The Neon Iris" height="90" />
              </a>
              <p className="f-brand-mark"></p>
              <h2 className="f-brand-title">The Neon Iris</h2>
              <p className="f-brand-text">
                The Neon Iris is your home for the latest movies, unforgettable nights
                and the best seats in town.
              </p>
            </Col>

            {columns.map((col) => (
              <Col key={col.title} xs={6} lg={2}>
                <h3 className="f-col-title">{col.title}</h3>
                <ul className="f-col-list">
                  {col.links.map((link) => (
                    <li key={link.label}>
                      <a href={link.path}>{link.label}</a>
                    </li>
                  ))}
                </ul>
              </Col>
            ))}
          </Row>
        </Container>
      </div>

      {/* Newsletter */}
      <div className="f-news">
        <Container>
          <Row className="align-items-center gy-4">
            <Col lg={5}>
              <h3>Stay updated with The Neon Iris</h3>
              <p>Get the latest showtimes, new releases and exclusive offers.</p>
            </Col>
            <Col lg={7}>
              <form onSubmit={handleSubmit}>
                <label htmlFor="f-email" className="f-label">
                  Email address
                </label>
                <input
                  id="f-email"
                  type="email"
                  className="f-input"
                  placeholder="you@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
                <Button type="submit" className="f-subscribe">
                  Subscribe
                </Button>
                {subscribed && <p className="f-thanks">Thanks, you're subscribed.</p>}
              </form>
            </Col>
          </Row>
        </Container>
      </div>

      {/* Copyright */}
      <div className="f-bottom">
        <Container>© {new Date().getFullYear()} The Neon Iris. All Rights Reserved.</Container>
      </div>
    </footer>
  );
}

export default Footer;
