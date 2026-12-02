import { BrowserRouter, Routes, Route } from "react-router-dom";
import Header from "./components/Header";
import Footer from "./components/Footer";

import Home from "./pages/Home";
import NowShowingPage from "./pages/NowShowingPage";
import ComingSoonPage from "./pages/ComingSoonPage";
import TopRated from "./pages/TopRated";
import NewReleases from "./pages/NewReleases";
import IMAX from "./pages/IMAX";
import ThreeDMovies from "./pages/3DMovies";
import BookTickets from "./pages/BookTickets";
import Showtimes from "./pages/Showtimes";
import TicketPrices from "./pages/Ticket Prices";
import GiftCards from "./pages/GiftCards";
import GroupBookings from "./pages/GroupBookings";
import OffersDeals from "./pages/Offers & Deals";
import FoodDrinks from "./pages/Food&Drinks";
import VipLounge from "./pages/VIP Lounge";
import PrivateScreenings from "./pages/Private Screenings";
import BirthdayParties from "./pages/Birthday Parties";
import Memberships from "./pages/Memberships";
import SpecialEvents from "./pages/Special Events";
import OurStory from "./pages/AboutUs";
import Locations from "./pages/Locations";
import Careers from "./pages/Careers";
import FAQ from "./pages/FAQ";
import News from "./pages/News";
import ContactUs from "./pages/Contact Us";
import Services from "./pages/Services";
import CreateAccount from "./pages/CreateAccount";

const App = () => {
  return (
    <BrowserRouter>
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/nowshowing" element={<NowShowingPage />} />
        <Route path="/coming-soon" element={<ComingSoonPage />} />
        <Route path="/comingsoon" element={<ComingSoonPage />} />
        <Route path="/top-rated" element={<TopRated />} />
        <Route path="/new-releases" element={<NewReleases />} />
        <Route path="/imax" element={<IMAX />} />
        <Route path="/3d-movies" element={<ThreeDMovies />} />
        <Route path="/book-tickets" element={<BookTickets />} />
        <Route path="/showtimes" element={<Showtimes />} />
        <Route path="/ticket-prices" element={<TicketPrices />} />
        <Route path="/gift-cards" element={<GiftCards />} />
        <Route path="/group-bookings" element={<GroupBookings />} />
        <Route path="/offers-deals" element={<OffersDeals />} />
        <Route path="/food-drinks" element={<FoodDrinks />} />
        <Route path="/vip-lounge" element={<VipLounge />} />
        <Route path="/private-screenings" element={<PrivateScreenings />} />
        <Route path="/birthday-parties" element={<BirthdayParties />} />
        <Route path="/memberships" element={<Memberships />} />
        <Route path="/special-events" element={<SpecialEvents />} />
        <Route path="/services" element={<Services />} />
        <Route path="/about-us" element={<OurStory />} />
        <Route path="/locations" element={<Locations />} />
        <Route path="/careers" element={<Careers />} />
        <Route path="/faqs" element={<FAQ />} />
        <Route path="/faq" element={<FAQ />} />
        <Route path="/news" element={<News />} />
        <Route path="/contact" element={<ContactUs />} />
        <Route path="/contact-us" element={<ContactUs />} />
        <Route path="/create-account" element={<CreateAccount />} />
        <Route path="/signup" element={<CreateAccount />} />
        <Route path="/register" element={<CreateAccount />} />
        <Route path="/NowShowingPage" element={<NowShowingPage />} />
        <Route path="*" element={<Home />} />
      </Routes>
      <Footer />
    </BrowserRouter>
  );
};

export default App;