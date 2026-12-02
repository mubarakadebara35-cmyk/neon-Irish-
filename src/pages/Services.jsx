import React from 'react';
import '../index.css';

const services = [
  {
    icon: 'bi bi-ticket-perforated',
    title: 'Online Ticket Booking',
    text: 'Choose your seats and buy your tickets from our website in just a few clicks.'
  },
  {
    icon: 'bi bi-film',
    title: 'Movie Discovery',
    text: 'Find films by genre, mood, or who you are watching with.'
  },
  {
    icon: 'bi bi-tv',
    title: 'Premium Recliner Seating',
    text: 'Enjoy our comfortable seats while watching your favourite movies.'
  },
  {
    icon: 'bi bi-calendar-event',
    title: 'Private Screenings & Events',
    text: 'Book a screen for birthdays, celebrations and private movie shows.'
  },
  {
    icon: 'bi bi-people',
    title: 'Group & Family Bookings',
    text: 'Book tickets easily for your friends and family.'
  },
  {
    icon: 'bi bi-cup-straw',
    title: 'Food & Drinks',
    text: 'Enjoy popcorn, snacks and refreshing drinks while watching movies.'
  },
  {
    icon: 'bi bi-star',
    title: 'Membership & Rewards',
    text: 'Enjoy special benefits and rewards when you visit us.'
  },
  {
    icon: 'bi bi-gift',
    title: 'Gift Cards',
    text: 'Give your friends and family cinema gift cards.'
  },
  {
    icon: 'bi bi-newspaper',
    title: 'Movie News',
    text: 'Stay updated about new movies and upcoming releases.'
  },
  {
    icon: 'bi bi-universal-access',
    title: 'Accessibility Support',
    text: 'We make sure everyone can enjoy their movie experience.'
  }
];

function Services() {
  return (
    <div className="services">

      <section className="services-header">
        <p>The Neon Iris Cinema</p>
        <h1>Our Services</h1>
        <h4>Everything we offer to make your movie night better</h4>
        <p>Home / Services</p>
      </section>

      <section className="services-intro">
        <h2>What We Offer</h2>
        <p>
          From booking your seats to finding your favourite movies,
          we offer different services to make your cinema experience enjoyable.
        </p>
      </section>

      <div className="services-container">

        {services.map((item, index) => (
          <div className="service-card" key={index}>

            <i className={item.icon}></i>

            <h3>{item.title}</h3>

            <p>{item.text}</p>

          </div>
        ))}

      </div>

      <section className="highlights">

        <h2>Why Choose <span>Neon Iris?</span></h2>

        <div className="highlight-container">

          <div className="highlight-card">
            <i className="bi bi-gem"></i>
            <h3>Premium Movie Experience</h3>
            <p>Enjoy movies in a comfortable environment.</p>
          </div>

          <div className="highlight-card">
            <i className="bi bi-camera-reels"></i>
            <h3>Private Screenings</h3>
            <p>Enjoy private movie shows with friends and family.</p>
          </div>

          <div className="highlight-card">
            <i className="bi bi-star"></i>
            <h3>Unforgettable Moments</h3>
            <p>Create wonderful memories with every movie.</p>
          </div>

        </div>

      </section>

      <section className="services-footer">

        <h2>Ready for Your Next Movie?</h2>

        <p>Book your tickets today and enjoy the cinema experience.</p>

        <a href="/book-tickets">Book Tickets</a>

      </section>

    </div>
  );
}

export default Services;