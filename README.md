# CoachUp: High-Performance Triathlon Coaching

CoachUp is a premium web application designed for professional triathlon coaches to manage their brand, showcase success stories, and facilitate seamless client onboarding. Built with a focus on high-end aesthetics and performance, the platform integrates Stripe for payments, Calendly for scheduling, and GSAP for state-of-the-art interactive experiences.

---

## Technical Overview

The application is built using a modern React stack, prioritizing speed, maintainability, and a "wow" factor for the end-user. 

### Core Features

*   **Glassmorphic Design System**: Leveraging Tailwind CSS and custom utility classes to create a sophisticated, depth-oriented UI that feels premium and light.
*   **GSAP-Powered Interactions**: 
    *   **Infinite Image Carousel**: A seamless, high-performance horizontal scroller showcasing athletic excellence.
    *   **Scroll-Triggered Entry**: Staggered animations that bring content to life as the user explores the page.
    *   **Interactive 3D Scaling**: Cards and interactive elements respond to user input with physics-based smooth scaling.
*   **Stripe Checkout Integration**: A fully functional payment flow integrated with the Stripe JS SDK, supporting subscription-based coaching plans.
*   **Calendly Scheduling**: Embedded scheduling widget for discovery calls, synchronized with the coach's real-time availability.
*   **Responsive Architecture**: A mobile-first approach ensuring the coaching experience is flawless on any device, from smartphones to ultra-wide displays.

---

## Technology Stack

*   **Frontend Library**: [React 19](https://react.dev/)
*   **Build Tool**: [Vite](https://vitejs.dev/)
*   **Styling**: [Tailwind CSS 4](https://tailwindcss.com/)
*   **Animations**: [GSAP (GreenSock Animation Platform)](https://greensock.com/gsap/)
*   **Routing**: [React Router 7](https://reactrouter.com/)
*   **Payments**: [Stripe](https://stripe.com/)
*   **Icons**: [Lucide React](https://lucide.dev/) & [React Icons](https://react-icons.github.io/react-icons/)

---

## Project Structure

```text
src/
├── Components/         # Reusable UI components
│   ├── About.jsx       # About us section
│   ├── Coaching.jsx    # Pricing & Stripe integration
│   ├── ImageCarousel.jsx # GSAP infinite scroller
│   ├── Navbar.jsx      # Glassmorphic navigation
│   └── ...
├── App.jsx             # Root application assembly
├── MainRouter.jsx      # Client-side routing configuration
└── index.css           # Global styles and design tokens
```

---

## Setup & Local Development

### Prerequisites

*   Node.js (v18.0.0 or higher)
*   npm or yarn
*   A Stripe account (for API keys)

### Installation

1.  **Clone the repository**:
    ```bash
    git clone https://github.com/your-username/coachup.git
    cd coachup
    ```

2.  **Install dependencies**:
    ```bash
    npm install
    ```

3.  **Environment Configuration**:
    Create a `.env` file in the root directory and add your API keys:
    ```env
    VITE_STRIPE_PUBLISHABLE_KEY=pk_test_...
    VITE_STRIPE_SECRET_KEY=sk_test_...
    VITE_CALENDLY_LINK=https://calendly.com/your-link
    ```

4.  **Run the development server**:
    ```bash
    npm run dev
    ```

---

## Deployment

The project is optimized for deployment on [Vercel](https://vercel.com/) or [Netlify](https://www.netlify.com/).

1.  Connect your GitHub repository to your hosting provider.
2.  Configure the build command as `npm run build` and the output directory as `dist`.
3.  Add your production environment variables in the provider's dashboard.

---

## Performance & Optimization

*   **Asset Management**: Images are lazy-loaded and served from high-performance CDNs.
*   **Code Splitting**: Routes are loaded dynamically to minimize initial bundle size.
*   **GSAP Optimization**: ScrollTrigger instances are automatically cleaned up on component unmount to prevent memory leaks.

---

## License

This project is licensed under the MIT License.
