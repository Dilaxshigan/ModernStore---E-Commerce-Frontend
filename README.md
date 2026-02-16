# ModernStore - E-Commerce Frontend

A modern, fully responsive e-commerce web application built with React.js, featuring a sleek dark theme design, shopping cart functionality with localStorage persistence, and smooth user experience.

## 🚀 Features

### Core Functionality
- **Product Listing Page** - Browse products with category filtering and search
- **Product Detail Page** - Detailed product information with related products
- **Shopping Cart** - Add/remove products with quantity management
- **Context API** - Global state management for cart operations
- **LocalStorage Persistence** - Cart data persists across browser sessions
- **Responsive Design** - Mobile-first approach, works on all devices
- **Loading Skeletons** - Smooth loading experience with skeleton UI
- **Search & Filter** - Real-time product search and category filtering
- **Sort Options** - Sort by price, rating, or featured products

### UI/UX Features
- Modern dark theme with premium aesthetics
- Smooth animations and transitions
- Image lazy loading for performance
- Interactive hover states
- Toast notifications for cart actions
- Professional typography with custom fonts
- Grain texture overlay for depth
- Responsive navigation with mobile menu

## 📦 Tech Stack

- **React 18.2** - UI library
- **React Router DOM 6** - Client-side routing
- **Context API** - State management
- **Lucide React** - Icon library
- **Vite** - Build tool and dev server
- **CSS3** - Custom styling with CSS variables

## 🛠️ Installation & Setup

### Prerequisites
- Node.js (version 14 or higher)
- npm or yarn package manager
- Visual Studio Code (recommended)

### Step-by-Step Setup

#### 1. Extract/Navigate to Project Directory
```bash
cd ecommerce-store
```

#### 2. Install Dependencies
```bash
npm install
```

This will install all required packages including:
- react
- react-dom
- react-router-dom
- lucide-react
- vite
- @vitejs/plugin-react

#### 3. Start Development Server
```bash
npm run dev
```

The application will automatically open in your default browser at:
```
http://localhost:3000
```

#### 4. Build for Production (Optional)
```bash
npm run build
```

The production-ready files will be in the `dist` folder.

#### 5. Preview Production Build (Optional)
```bash
npm run preview
```

## 📁 Project Structure

```
ecommerce-store/
├── src/
│   ├── components/
│   │   ├── Navbar.jsx           # Navigation bar component
│   │   ├── Navbar.css
│   │   ├── ProductCard.jsx      # Product card component
│   │   └── ProductCard.css
│   ├── context/
│   │   └── CartContext.jsx      # Cart state management
│   ├── data/
│   │   └── products.js          # Mock product data
│   ├── pages/
│   │   ├── Home.jsx             # Home/listing page
│   │   ├── Home.css
│   │   ├── ProductDetail.jsx    # Product detail page
│   │   ├── ProductDetail.css
│   │   ├── Cart.jsx             # Shopping cart page
│   │   └── Cart.css
│   ├── styles/
│   │   └── global.css           # Global styles
│   ├── App.jsx                  # Main app component
│   └── main.jsx                 # Entry point
├── index.html
├── package.json
├── vite.config.js
└── README.md
```

## 🎨 Key Features Explained

### Cart Management (Context API)
The application uses React Context API for global cart state management:
- Add products to cart
- Remove products from cart
- Update product quantities
- Calculate cart totals
- Persist cart data in localStorage

### LocalStorage Persistence
Cart data is automatically saved to browser's localStorage:
- Cart persists across page refreshes
- Cart persists across browser sessions
- Automatic loading on app initialization

### Responsive Design
Mobile-first design approach with breakpoints:
- Mobile: < 768px
- Tablet: 768px - 1024px
- Desktop: > 1024px

### Search & Filter System
Real-time search and filtering:
- Search by product name, description, or category
- Filter by product categories
- Sort by featured, price, or rating
- Results update instantly

## 🎯 Usage

### Browsing Products
1. Visit the home page to see all products
2. Use the search bar to find specific products
3. Click category buttons to filter by category
4. Use the sort dropdown to organize products

### Viewing Product Details
1. Click on any product card
2. View detailed information, images, and features
3. Adjust quantity using + and - buttons
4. Click "Add to Cart" to add to shopping cart
5. View related products at the bottom

### Managing Cart
1. Click the cart icon in the navbar
2. View all items in your cart
3. Adjust quantities with + and - buttons
4. Remove items using the trash icon
5. View order summary with totals
6. Clear entire cart with "Clear Cart" button

## 🎨 Customization

### Changing Colors
Edit CSS variables in `src/styles/global.css`:
```css
:root {
  --color-bg: #0a0a0a;
  --color-accent: #ff6b35;
  /* ... other variables */
}
```

### Adding Products
Add new products in `src/data/products.js`:
```javascript
{
  id: 13,
  name: "Your Product",
  category: "Category",
  price: 99.99,
  image: "image-url",
  description: "Description",
  rating: 4.5,
  reviews: 100,
  inStock: true,
  featured: false
}
```

### Modifying Styles
Each component has its own CSS file for easy customization.

## 🐛 Troubleshooting

### Port Already in Use
If port 3000 is busy, Vite will automatically use the next available port (3001, 3002, etc.)

### Dependencies Not Installing
Try clearing npm cache:
```bash
npm cache clean --force
npm install
```

### Build Errors
Ensure you're using Node.js version 14 or higher:
```bash
node --version
```

## 📝 Future Enhancements

Potential features to add:
- User authentication
- Product reviews and ratings
- Wishlist functionality
- Order history
- Payment integration
- Backend API integration
- Admin dashboard
- Product recommendations
- Email notifications

## 📄 License

This project is open source and available for educational purposes.


