// MainRouter.jsx
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import App from './App';
import './App.css'
import ContactPage from './Components/ContactPage';
import AboutPage from './Components/AboutPage';
import BookingPage from './Components/BookingPage';
import CoachingPage from './Components/CoachingPage';
import ReviewsPage from './Components/ReviewsPage';

export default function MainRouter() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<App />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/book" element={<BookingPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/coaching" element={<CoachingPage />} />
        <Route path="/reviews" element={<ReviewsPage />} />
      </Routes>
    </Router>
  );
}
