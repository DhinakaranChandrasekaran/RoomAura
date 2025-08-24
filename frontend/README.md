# RoomAura Frontend - Smart Room E-Commerce Platform

A modern React.js frontend for the RoomAura e-commerce platform, featuring room size compatibility checking, smart furniture recommendations, and a complete shopping experience.

## 🚀 Features

- **Modern UI/UX** - Clean, responsive design with Tailwind CSS
- **Room Size Compatibility** - Check if furniture fits your room dimensions
- **Smart Search** - Advanced product search with suggestions
- **Shopping Cart** - Full cart management with room size tracking
- **User Authentication** - JWT-based auth with OTP login support
- **Order Management** - Complete order tracking and history
- **Admin Dashboard** - Product and order management for admins
- **Payment Integration** - Stripe payment processing
- **Delivery Checker** - Pincode-based delivery availability
- **Chatbot Integration** - Dialogflow-powered customer support
- **Animations** - Smooth transitions with Framer Motion

## 🛠 Tech Stack

- **React.js** - Frontend framework
- **React Router DOM** - Client-side routing
- **Tailwind CSS** - Utility-first CSS framework
- **Framer Motion** - Animation library
- **Axios** - HTTP client for API calls
- **React Slick** - Carousel/slider component
- **Context API** - State management for auth and cart

## 📁 Project Structure

\`\`\`
src/
├── api/                 # API service functions
│   ├── axios.js         # Axios configuration
│   ├── authService.js   # Authentication APIs
│   ├── productService.js # Product APIs
│   ├── cartService.js   # Cart APIs
│   ├── orderService.js  # Order APIs
│   └── adminService.js  # Admin APIs
├── components/          # Reusable UI components
│   ├── Navbar.jsx       # Navigation bar
│   ├── Footer.jsx       # Footer component
│   ├── ProductCard.jsx  # Product display card
│   ├── CategoryCard.jsx # Category display card
│   ├── SearchBar.jsx    # Search functionality
│   ├── DeliveryPincodeChecker.jsx # Delivery checker
│   ├── ChatWidget.jsx   # Chatbot widget
│   ├── PrivateRoute.jsx # Protected route wrapper
│   └── AdminRoute.jsx   # Admin-only route wrapper
├── context/             # React Context providers
│   ├── AuthContext.jsx  # Authentication state
│   └── CartContext.jsx  # Shopping cart state
├── pages/               # Page components
│   ├── HomePage.jsx     # Landing page
│   ├── PackagesPage.jsx # Product listing
│   ├── PackageDetailPage.jsx # Product details
│   ├── CartPage.jsx     # Shopping cart
│   ├── CheckoutPage.jsx # Checkout process
│   ├── LoginPage.jsx    # User login
│   ├── RegisterPage.jsx # User registration
│   ├── ProfilePage.jsx  # User profile
│   ├── AdminDashboard.jsx # Admin panel
│   └── NotFoundPage.jsx # 404 error page
├── utils/               # Helper functions
├── App.jsx              # Main app component
├── index.jsx            # Entry point
└── index.css            # Global styles
\`\`\`

## 🚀 Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn
- Backend API running on http://localhost:5000

### Installation

1. **Clone the repository**
   \`\`\`bash
   git clone <repository-url>
   cd roomaura-frontend
   \`\`\`

2. **Install dependencies**
   \`\`\`bash
   npm install
   \`\`\`

3. **Set up environment variables**
   \`\`\`bash
   cp .env.example .env
   \`\`\`
   
   Update the `.env` file with your configuration:
   \`\`\`env
   REACT_APP_API_URL=http://localhost:5000/api
   REACT_APP_STRIPE_PUBLISHABLE_KEY=your_stripe_key
   REACT_APP_DIALOGFLOW_AGENT_ID=your_dialogflow_agent_id
   \`\`\`

4. **Start the development server**
   \`\`\`bash
   npm start
   \`\`\`

5. **Open your browser**
   Navigate to `http://localhost:3000`

## 📦 Build for Production

\`\`\`bash
npm run build
\`\`\`

This creates an optimized production build in the `build` folder.

## 🔧 Available Scripts

- `npm start` - Start development server
- `npm run build` - Build for production
- `npm test` - Run tests
- `npm run eject` - Eject from Create React App

## 🎨 Key Features

### Authentication
- Email/password login
- OTP-based login
- User registration
- JWT token management
- Protected routes

### Product Catalog
- Category-based browsing
- Advanced search with suggestions
- Product filtering and sorting
- Room size compatibility checking
- Delivery pincode verification

### Shopping Experience
- Add to cart with room size tracking
- Cart management (update quantities, remove items)
- Checkout process with address form
- Stripe payment integration
- Order confirmation and tracking

### Admin Features
- Product management (CRUD operations)
- Order management and status updates
- Dashboard with analytics
- User management

### UI/UX Features
- Fully responsive design
- Smooth animations with Framer Motion
- Loading states and error handling
- Toast notifications
- Modal dialogs
- Carousel sliders for featured content

## 🔗 API Integration

The frontend integrates with the backend API for:

- User authentication and profile management
- Product catalog and search
- Shopping cart operations
- Order processing and tracking
- Admin panel functionality
- Payment processing

## 🎯 Deployment

### Vercel (Recommended)
1. Connect your GitHub repository to Vercel
2. Set environment variables in Vercel dashboard
3. Deploy automatically on push to main branch

### Other Platforms
The build folder can be deployed to any static hosting service like:
- Netlify
- AWS S3 + CloudFront
- Firebase Hosting
- GitHub Pages

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License.
