import mealmintHome from '../assets/images/projects/mealmint/mealmint-home.png';
import mealmintMenu from '../assets/images/projects/mealmint/mealmint-menu.png';
import aiInterviewLogin from '../assets/images/projects/ai-interview/ai-interview-login.png';
import aiInterviewDashboard from '../assets/images/projects/ai-interview/ai-interview-dashboard.png';
import footstreamHome from '../assets/images/projects/footstream/footstream-login.png';
import footstreamLive from '../assets/images/projects/footstream/footstream-live-match.png';

export const projects = [
  {
    id: 'mealmint', index: '01', title: 'MealMint', subtitle: 'Full Stack Food Delivery Platform', accent: '#ff916a',
    description: 'A complete MERN food delivery platform with separate customer and admin applications, secure authentication, cart management, order processing and Razorpay integration.',
    problem: 'Unify discovery, checkout, payment verification, order tracking, and restaurant operations without weakening trust at the client boundary.',
    features: ['Customer registration & login', 'JWT authentication', 'Persistent cart', 'Order placement & history', 'Razorpay payments', 'Admin food & order management', 'Image uploads', 'Responsive customer app'],
    tech: ['React', 'Vite', 'Node.js', 'Express.js', 'MongoDB', 'Mongoose', 'JWT', 'Multer', 'Razorpay'],
    architecture: 'Two React clients communicate with an Express REST API. Authentication middleware protects user and admin workflows, while MongoDB stores users, cart state, food, and orders.',
    highlight: 'Implemented secure Razorpay order creation and server-side payment signature verification, validating payment success on the backend instead of trusting the client.',
    challenges: ['Secure payment verification', 'Separate customer/admin flows', 'Persistent state across sessions', 'Production CORS configuration'],
    future: ['Customer live URL', 'Admin live URL', 'Richer order notifications'],
    images: [
      { src: mealmintHome, alt: 'MealMint food delivery home page', label: 'Home page' },
      { src: mealmintMenu, alt: 'MealMint food menu and ordering interface', label: 'Menu experience' },
    ],
    github: 'https://github.com/SatyamSrivastav07/Food-Delivery', live: 'https://food-delivery-2kg37n64f-satyamsricr07-8839s-projects.vercel.app/',
  },
  {
    id: 'ai-interview', index: '02', title: 'AI Interview Platform', subtitle: 'Preparation & Self-Assessment', accent: '#9f8cff',
    description: 'An AI-powered self-assessment and interview preparation platform that generates role-specific questions from uploaded resumes and stores interview activity for future review.',
    note: 'Designed for interview preparation and self-assessment — not automated candidate surveillance or hiring evaluation.',
    problem: 'Turn a static resume into a repeatable, private preparation workflow with relevant questions and useful session history.',
    features: ['JWT authentication', 'PDF & DOCX uploads', 'Resume text extraction', 'Role-specific questions', 'Generative AI integration', 'Interview history', 'Protected dashboard', 'Backend validation'],
    tech: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'Mongoose', 'JWT', 'Multer', 'Generative AI'],
    architecture: 'A protected React dashboard connects to modular authentication, resume, and interview API domains. User ownership is enforced for uploaded documents and generated interview records.',
    highlight: 'Designed a modular backend with separate models, controllers, routes and middleware for authentication, resume handling and interview workflows.',
    challenges: ['Safe document handling', 'Reliable text extraction', 'User-scoped history', 'AI API error handling'],
    future: ['Voice-to-text answers', 'Text-to-speech questions', 'Improved analytics', 'Better feedback', 'More role-specific sessions'],
    images: [
      { src: aiInterviewLogin, alt: 'AI Interview Platform login page', label: 'Secure login' },
      { src: aiInterviewDashboard, alt: 'AI Interview Platform preparation dashboard', label: 'Preparation dashboard' },
    ],
    github: 'https://github.com/SatyamSrivastav07/AI-Interview-Platform', live: 'https://ai-interview-platform-seven-zeta.vercel.app/login',
  },
  {
    id: 'footstream', index: '03', title: 'FootStream', subtitle: 'Live Football Operations Platform', status: 'Ongoing', accent: '#41e6d2',
    description: 'A football management and public match platform for fixtures, squads, live events, results, streams and tournament data.',
    problem: 'Keep complex live match state accurate for admins and viewers while every goal, card, substitution, timer transition, and undo changes multiple connected records.',
    features: ['Super Admin & Team Admin roles', 'HTTP-only cookie auth', 'Squad & lineup management', 'Match lifecycle & live timer', 'Goals, cards & substitutions', 'Undo last event', 'Socket.IO updates', 'Public live pages & streams'],
    tech: ['React.js', 'Vite', 'Node.js', 'Express.js', 'MongoDB', 'Socket.IO', 'JWT', 'Cloudinary', 'Helmet'],
    architecture: 'Admins publish domain events to an Express backend. The server recalculates authoritative match state, persists it to MongoDB, and broadcasts updates to match-specific Socket.IO rooms.',
    highlight: 'Built event-driven live match controls where every event updates score, player state, lineup state and connected viewers through Socket.IO rooms.',
    challenges: ['Server-authoritative event state', 'Reliable event undo', 'Live room synchronization', 'Role and ownership controls'],
    future: ['Tournament APIs & standings', 'Public team/player profiles', 'Match statistics', 'Awards & leaderboards', 'SEO and accessibility', 'Production hardening'],
    images: [
      { src: footstreamHome, alt: 'FootStream public football platform home page', label: 'Public platform' },
      { src: footstreamLive, alt: 'FootStream live match administration interface', label: 'Live match operations' },
    ],
    github: 'https://github.com/SatyamSrivastav07/footstream', live: 'https://footstream-eta.vercel.app/',
  },
];
