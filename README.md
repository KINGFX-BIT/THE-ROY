# 🧥 Men's Clothing Brand – Full Stack E-Commerce Application

A **full-stack e-commerce web application** dedicated **only to men's clothing brands**, built using modern frontend and backend technologies with clean architecture and best practices.

---

## 📌 Project Description

This project is a **men-only clothing brand platform** where users can browse products from popular men's brands, add items to cart, place orders, and manage their profile. An **admin panel** is included to manage products, brands, users, and orders.

---

## 🎯 Target Audience

- **Men**
- **Clothing Categories:**
  - Casual Wear
  - Formal Wear
  - Sportswear
  - Ethnic Wear
  - Streetwear

---

## 🛠️ Tech Stack

### Frontend
- **React.js** - UI Library
- **Redux Toolkit** - State Management
- **React Router DOM** - Routing
- **Tailwind CSS** - Styling
- **Axios** - HTTP Client
- **React Icons** - Icons
- **React Toastify** - Notifications
- **Vite** - Build Tool

### Backend
- **Node.js** - Runtime Environment
- **Express.js** - Web Framework
- **REST APIs** - API Architecture
- **JWT** - Authentication

### Database
- **MongoDB** - NoSQL Database
- **Mongoose** - ODM

### Tools & Services
- **Git & GitHub** - Version Control
- **Postman** - API Testing
- **Cloudinary** - Image Upload (Optional)
- **Nodemon** - Development Server

---

## 📂 Project Folder Structure

```
Clothing Brand/
├── backend/
│   ├── config/
│   │   ├── db.js
│   │   └── cloudinary.js
│   ├── controllers/
│   │   ├── authController.js
│   │   ├── productController.js
│   │   ├── brandController.js
│   │   ├── cartController.js
│   │   ├── orderController.js
│   │   └── userController.js
│   ├── middleware/
│   │   └── auth.js
│   ├── models/
│   │   ├── User.js
│   │   ├── Product.js
│   │   ├── Brand.js
│   │   ├── Cart.js
│   │   └── Order.js
│   ├── routes/
│   │   ├── authRoutes.js
│   │   ├── productRoutes.js
│   │   ├── brandRoutes.js
│   │   ├── cartRoutes.js
│   │   ├── orderRoutes.js
│   │   └── userRoutes.js
│   ├── utils/
│   │   └── generateToken.js
│   ├── .env.example
│   ├── package.json
│   └── server.js
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Navbar.jsx
│   │   │   ├── Footer.jsx
│   │   │   ├── ProductCard.jsx
│   │   │   ├── Loader.jsx
│   │   │   ├── PrivateRoute.jsx
│   │   │   └── AdminRoute.jsx
│   │   ├── pages/
│   │   │   ├── Home.jsx
│   │   │   ├── Products.jsx
│   │   │   ├── ProductDetail.jsx
│   │   │   ├── Cart.jsx
│   │   │   ├── Checkout.jsx
│   │   │   ├── Orders.jsx
│   │   │   ├── OrderDetail.jsx
│   │   │   ├── Profile.jsx
│   │   │   ├── Login.jsx
│   │   │   ├── Register.jsx
│   │   │   └── admin/
│   │   │       ├── AdminDashboard.jsx
│   │   │       ├── AdminProducts.jsx
│   │   │       ├── AdminOrders.jsx
│   │   │       ├── AdminUsers.jsx
│   │   │       └── AdminBrands.jsx
│   │   ├── store/
│   │   │   ├── slices/
│   │   │   │   ├── authSlice.js
│   │   │   │   ├── productSlice.js
│   │   │   │   ├── cartSlice.js
│   │   │   │   └── orderSlice.js
│   │   │   └── store.js
│   │   ├── utils/
│   │   │   └── api.js
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   ├── index.html
│   ├── package.json
│   ├── tailwind.config.js
│   └── vite.config.js
├── .gitignore
├── package.json
└── README.md
```

---

## 🚀 Getting Started

### Prerequisites

- Node.js (v16 or higher)
- MongoDB (local or MongoDB Atlas)
- npm or yarn

### Installation

1. **Clone the repository**

```bash
git clone <repository-url>
cd "Clothing Brand"
```

2. **Install root dependencies**

```bash
npm install
```

3. **Install backend dependencies**

```bash
cd backend
npm install
```

4. **Install frontend dependencies**

```bash
cd ../frontend
npm install
```

5. **Set up environment variables**

Create a `.env` file in the `backend` folder:

```env
PORT=5000
NODE_ENV=development

# Database
MONGO_URI=mongodb://localhost:27017/mens_clothing_db

# JWT
JWT_SECRET=your_jwt_secret_key_here
JWT_EXPIRE=7d

# Cloudinary (Optional)
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret

# Frontend URL
CLIENT_URL=http://localhost:3000
```

6. **Start MongoDB**

If using local MongoDB:
```bash
mongod
```

Or use MongoDB Atlas connection string in MONGO_URI.

---

## 🎯 Running the Application

### Option 1: Run both servers concurrently (from root)

```bash
npm run dev
```

### Option 2: Run servers separately

**Backend:**
```bash
cd backend
npm run dev
```

**Frontend:**
```bash
cd frontend
npm run dev
```

The application will be available at:
- **Frontend:** http://localhost:3000
- **Backend:** http://localhost:5000

---

## 📱 Features

### User Features
- ✅ User Registration & Login
- ✅ Browse Products by Category
- ✅ Product Search & Filtering
- ✅ Product Details with Reviews
- ✅ Shopping Cart Management
- ✅ Checkout & Order Placement
- ✅ Order History & Tracking
- ✅ User Profile Management
- ✅ Multiple Payment Options (COD, Card, UPI)

### Admin Features
- ✅ Admin Dashboard with Statistics
- ✅ Product Management (CRUD)
- ✅ Brand Management (CRUD)
- ✅ Order Management & Status Updates
- ✅ User Management
- ✅ Role-based Access Control

---

## 🔐 API Endpoints

### Authentication
```
POST   /api/auth/register      - Register new user
POST   /api/auth/login         - Login user
POST   /api/auth/logout        - Logout user
GET    /api/auth/me            - Get current user
```

### Products
```
GET    /api/products           - Get all products (with filters)
GET    /api/products/featured  - Get featured products
GET    /api/products/:id       - Get single product
POST   /api/products           - Create product (Admin)
PUT    /api/products/:id       - Update product (Admin)
DELETE /api/products/:id       - Delete product (Admin)
POST   /api/products/:id/reviews - Create product review
```

### Brands
```
GET    /api/brands             - Get all brands
GET    /api/brands/:id         - Get single brand
POST   /api/brands             - Create brand (Admin)
PUT    /api/brands/:id         - Update brand (Admin)
DELETE /api/brands/:id         - Delete brand (Admin)
```

### Cart
```
GET    /api/cart               - Get user cart
POST   /api/cart               - Add item to cart
PUT    /api/cart/:itemId       - Update cart item
DELETE /api/cart/:itemId       - Remove item from cart
DELETE /api/cart               - Clear cart
```

### Orders
```
POST   /api/orders             - Create order
GET    /api/orders/myorders    - Get user orders
GET    /api/orders/:id         - Get order by ID
GET    /api/orders             - Get all orders (Admin)
PUT    /api/orders/:id/status  - Update order status (Admin)
PUT    /api/orders/:id/pay     - Update order to paid
PUT    /api/orders/:id/cancel  - Cancel order
```

### Users
```
GET    /api/users              - Get all users (Admin)
GET    /api/users/:id          - Get user by ID (Admin)
PUT    /api/users/profile      - Update user profile
POST   /api/users/address      - Add address
PUT    /api/users/address/:id  - Update address
DELETE /api/users/address/:id  - Delete address
DELETE /api/users/:id          - Delete user (Admin)
PUT    /api/users/:id/role     - Update user role (Admin)
```

---

## 🎨 Product Categories

### Main Categories
1. **Casual Wear** - Everyday comfortable clothing
2. **Formal Wear** - Professional business attire
3. **Sportswear** - Athletic and gym clothing
4. **Ethnic Wear** - Traditional Indian wear
5. **Streetwear** - Urban fashion styles

### Sub-Categories
- Shirts
- T-Shirts
- Jeans
- Trousers
- Shorts
- Jackets
- Hoodies
- Sweaters
- Suits
- Blazers
- Kurtas
- Track Suits
- Joggers

---

## 🔑 Default Admin Credentials

To create an admin user, register normally and then update the user role in MongoDB:

```javascript
db.users.updateOne(
  { email: "admin@example.com" },
  { $set: { role: "admin" } }
)
```

---

## 🧪 Testing

### Using Postman

1. Import the API endpoints into Postman
2. Set base URL: `http://localhost:5000/api`
3. For protected routes, add JWT token in Authorization header:
   ```
   Authorization: Bearer <your_token>
   ```

---

## 📦 Database Models

### User Schema
- name, email, password (hashed)
- phone, role (user/admin)
- addresses (multiple)
- avatar, isActive
- timestamps

### Product Schema
- name, description, price, discountPrice
- brand (reference), category, subCategory
- sizes (array with stock), colors (array)
- images (array), material, tags
- rating, numReviews, reviews (array)
- isFeatured, isActive
- timestamps

### Brand Schema
- name, logo, description
- isActive
- timestamps

### Cart Schema
- user (reference)
- items (array of products with quantity, size, color, price)
- totalPrice
- timestamps

### Order Schema
- user (reference)
- orderItems (array)
- shippingAddress
- paymentMethod, paymentResult
- itemsPrice, taxPrice, shippingPrice, totalPrice
- isPaid, paidAt
- orderStatus, isDelivered, deliveredAt
- timestamps

---

## 🌟 Key Features Implementation

### Authentication
- JWT-based authentication
- Password hashing with bcrypt
- Protected routes with middleware
- Role-based access control

### State Management
- Redux Toolkit for global state
- Separate slices for auth, products, cart, orders
- Async thunks for API calls
- LocalStorage for token persistence

### UI/UX
- Responsive design with Tailwind CSS
- Loading states with spinners
- Toast notifications for user feedback
- Intuitive navigation and filters

---

## 🚧 Future Enhancements

- [ ] Payment gateway integration (Stripe/Razorpay)
- [ ] Email notifications
- [ ] Product recommendations
- [ ] Wishlist functionality
- [ ] Social media login
- [ ] Advanced analytics dashboard
- [ ] Inventory management
- [ ] Coupon/Discount system
- [ ] Real-time order tracking
- [ ] Customer support chat

---

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

---

## 📄 License

This project is licensed under the MIT License.

---

## 👨‍💻 Author

Created with ❤️ for men's fashion e-commerce

---

## 📞 Support

For any queries or issues, please open an issue on GitHub.

---

## 🙏 Acknowledgments

- React.js Team
- MongoDB Team
- Express.js Team
- Tailwind CSS Team
- All open-source contributors

---

**Happy Coding! 🚀**
