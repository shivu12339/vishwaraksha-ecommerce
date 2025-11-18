# Vishwaraksha - Natural Herbal Products E-Commerce

## 🌿 About
Vishwaraksha is a modern e-commerce platform for 100% natural, chemical-free herbal products.

## 🚀 Quick Start

### Prerequisites
- Node.js (v18 or higher)
- npm or yarn
- Spring Boot backend running on port 8080

### Installation

1. Clone the repository
```bash
git clone https://github.com/yourusername/vishwaraksha-frontend.git
cd vishwaraksha-frontend
```

2. Install dependencies
```bash
npm install
```

3. Create .env file
```bash
cp .env.example .env
```

Update the `.env` file with your configuration:
```
VITE_API_BASE_URL=http://localhost:8080/api
```

4. Start development server
```bash
npm run dev
```

5. Open browser
```
http://localhost:3000
```

## 📁 Project Structure

```
vishwaraksha-frontend/
├── public/               # Static files
├── src/
│   ├── api/             # API configuration & endpoints
│   ├── assets/          # Images, fonts, icons
│   ├── components/      # React components
│   │   ├── auth/        # Authentication components
│   │   ├── cart/        # Shopping cart components
│   │   ├── common/      # Shared components
│   │   ├── home/        # Home page components
│   │   ├── layout/      # Layout components
│   │   └── product/     # Product components
│   ├── context/         # React Context providers
│   ├── hooks/           # Custom React hooks
│   ├── pages/           # Page components
│   ├── routes/          # Routing configuration
│   ├── services/        # Business logic services
│   ├── styles/          # CSS files
│   ├── utils/           # Utility functions
│   ├── App.jsx          # Main App component
│   └── index.js         # Entry point
├── .env                 # Environment variables
├── package.json         # Dependencies
├── vite.config.js       # Vite configuration
└── tailwind.config.js   # Tailwind CSS configuration
```

## 🛠️ Tech Stack

- **React 18** - UI Library
- **Vite** - Build Tool
- **React Router v6** - Routing
- **Tailwind CSS** - Styling
- **Axios** - HTTP Client
- **Lucide React** - Icons
- **React Toastify** - Notifications

## 🔧 Available Scripts

```bash
npm run dev       # Start development server
npm run build     # Build for production
npm run preview   # Preview production build
npm run lint      # Run ESLint
```

## 🌐 Backend Integration

The frontend is configured to work with a Spring Boot backend running on `http://localhost:8080`

### API Endpoints Expected:

- `GET /api/products` - Get all products
- `GET /api/products/:id` - Get product by ID
- `POST /api/cart/add` - Add item to cart
- `PUT /api/cart/update` - Update cart item
- `DELETE /api/cart/remove/:id` - Remove from cart
- `POST /api/auth/send-otp` - Send OTP
- `POST /api/auth/verify-otp` - Verify OTP
- `POST /api/auth/register` - Register user
- `POST /api/orders` - Create order

## 📱 Features

✅ Product browsing with category filters
✅ Product search functionality
✅ Shopping cart management
✅ User authentication (OTP-based)
✅ User registration
✅ Checkout process
✅ Responsive design (mobile, tablet, desktop)
✅ Toast notifications
✅ Loading states
✅ Error handling
✅ Local storage for cart persistence

## 🎨 Customization

### Colors
Update colors in `tailwind.config.js`:
```javascript
colors: {
  primary: {
    600: '#16a34a', // Main green color
    // ... other shades
  }
}
```

### API URL
Update in `.env`:
```
VITE_API_BASE_URL=http://your-api-url/api
```

## 🚀 Deployment

### Build for production
```bash
npm run build
```

The build files will be in the `dist/` directory.

### Deploy to Vercel
```bash
npm install -g vercel
vercel
```

### Deploy to Netlify
```bash
npm install -g netlify-cli
netlify deploy --prod
```

## 📝 Environment Variables

| Variable | Description | Default |
|----------|-------------|---------|
| `VITE_API_BASE_URL` | Backend API URL | `http://localhost:8080/api` |
| `VITE_API_TIMEOUT` | API request timeout | `30000` |
| `VITE_ENABLE_LOGS` | Enable console logs | `true` |

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License.

## 📧 Contact

**Vishwaraksha**
- Email: vishwararaksha.com@gmail.com
- Phone: 7019327963 / 9353092862

**Manufacturing Unit:**
Sri Raghavendra Soap Nut Works
Siddanahalli, Madhugiri (Taluk)
Tumkur - 572175, Karnataka

---

Made with ❤️ by Vishwaraksha Team