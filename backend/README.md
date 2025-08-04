# Spectacles E-commerce Backend API

A comprehensive Node.js backend API for the Spectacles e-commerce platform, providing authentication, product management, shopping cart, orders, appointment booking, and store location services.

## 🚀 Features

- **User Authentication & Authorization** (JWT-based)
- **Product Management** (CRUD, filtering, search)
- **Shopping Cart** (Add, update, remove items)
- **Order Management** (Checkout, tracking, admin dashboard)
- **Appointment Booking** (Home eye tests)
- **Store Location Services** (Find nearby stores)
- **User Management** (Admin features)
- **File Upload Support** (Cloudinary integration)
- **Payment Integration** (Stripe ready)
- **Email Notifications** (Nodemailer)
- **Rate Limiting & Security**
- **Data Validation & Error Handling**

## 🛠️ Tech Stack

- **Runtime**: Node.js
- **Framework**: Express.js
- **Database**: MongoDB with Mongoose ODM
- **Authentication**: JWT (JSON Web Tokens)
- **Validation**: Express Validator
- **Security**: Helmet, CORS, bcryptjs
- **File Upload**: Multer + Cloudinary
- **Email**: Nodemailer
- **Payments**: Stripe
- **Development**: Nodemon

## 📋 Prerequisites

- Node.js (v16 or higher)
- MongoDB (v4.4 or higher)
- npm or yarn package manager

## ⚡ Quick Start

### 1. Installation

```bash
# Navigate to backend directory
cd backend

# Install dependencies
npm install
```

### 2. Environment Setup

Create a `.env` file in the backend directory:

```bash
cp .env.example .env
```

Update the `.env` file with your configuration:

```env
# Server Configuration
PORT=5000
NODE_ENV=development

# Database
MONGODB_URI=mongodb://localhost:27017/spectacles

# JWT Configuration
JWT_SECRET=your_super_secret_jwt_key_here
JWT_EXPIRE=7d

# Email Configuration
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USER=your_email@gmail.com
EMAIL_PASS=your_app_password

# Payment Gateway (Stripe)
STRIPE_SECRET_KEY=sk_test_your_stripe_secret_key
STRIPE_PUBLISHABLE_KEY=pk_test_your_stripe_publishable_key

# Cloudinary (for image uploads)
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret

# Frontend URL
FRONTEND_URL=http://localhost:5173

# Admin Configuration
ADMIN_EMAIL=admin@spectacles.com
ADMIN_PASSWORD=admin123
```

### 3. Database Setup

```bash
# Start MongoDB service
# On macOS with Homebrew:
brew services start mongodb-community

# On Ubuntu:
sudo systemctl start mongod

# On Windows:
net start MongoDB
```

### 4. Seed Database (Optional)

```bash
# Seed with sample data
npm run seed

# Import products from frontend JSON
npm run seed -- --import-frontend

# Clear all data
npm run seed -- --destroy
```

### 5. Start Development Server

```bash
# Development mode with auto-reload
npm run dev

# Production mode
npm start
```

The API will be available at `http://localhost:5000`

## 📚 API Documentation

### Base URL
```
http://localhost:5000/api
```

### Authentication Endpoints

#### Register User
```http
POST /api/auth/register
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123"
}
```

#### Login User
```http
POST /api/auth/login
Content-Type: application/json

{
  "email": "john@example.com",
  "password": "password123"
}
```

#### Get User Profile
```http
GET /api/auth/me
Authorization: Bearer <token>
```

### Product Endpoints

#### Get All Products
```http
GET /api/products?page=1&limit=12&category=eyeglasses&frameType=Full%20Rim
```

#### Get Single Product
```http
GET /api/products/:id
```

#### Search Products
```http
GET /api/products?search=ray-ban&sort=price_low
```

### Cart Endpoints

#### Get User Cart
```http
GET /api/cart
Authorization: Bearer <token>
```

#### Add Item to Cart
```http
POST /api/cart/items
Authorization: Bearer <token>
Content-Type: application/json

{
  "productId": "product_id_here",
  "quantity": 1,
  "customizations": {
    "lensType": "Progressive",
    "coating": "Anti-Glare"
  }
}
```

### Order Endpoints

#### Create Order
```http
POST /api/orders
Authorization: Bearer <token>
Content-Type: application/json

{
  "shippingAddress": {
    "name": "John Doe",
    "phone": "+91-9876543210",
    "street": "123 Main St",
    "city": "Mumbai",
    "state": "Maharashtra",
    "zipCode": "400001"
  },
  "paymentInfo": {
    "method": "card"
  }
}
```

#### Get User Orders
```http
GET /api/orders
Authorization: Bearer <token>
```

### Booking Endpoints

#### Create Appointment
```http
POST /api/bookings
Content-Type: application/json

{
  "customerInfo": {
    "name": "John Doe",
    "phone": "+91-9876543210",
    "email": "john@example.com",
    "address": "123 Main St, Mumbai"
  },
  "appointmentDetails": {
    "date": "2024-01-15T00:00:00.000Z",
    "timeSlot": "2:00 PM - 3:00 PM",
    "serviceType": "Eye Test"
  }
}
```

#### Check Availability
```http
GET /api/bookings/availability/2024-01-15
```

### Store Endpoints

#### Find Nearby Stores
```http
GET /api/stores/nearby/19.0760/72.8777?radius=25
```

#### Get Stores by City
```http
GET /api/stores/city/Mumbai
```

## 🔐 Authentication

The API uses JWT (JSON Web Tokens) for authentication. Include the token in the Authorization header:

```
Authorization: Bearer <your-jwt-token>
```

### User Roles
- **user**: Regular customer (default)
- **admin**: Administrator with full access

## 📊 Data Models

### User Schema
```javascript
{
  name: String,
  email: String,
  password: String (hashed),
  role: String (user/admin),
  phone: String,
  address: Object,
  preferences: Object,
  isEmailVerified: Boolean
}
```

### Product Schema
```javascript
{
  name: String,
  description: String,
  price: Number,
  originalPrice: Number,
  discount: Number,
  category: String,
  frameType: String,
  frameShape: String,
  brand: String,
  images: [String],
  stock: Number,
  rating: Number,
  reviews: [ReviewSchema]
}
```

### Order Schema
```javascript
{
  user: ObjectId,
  orderNumber: String,
  items: [OrderItemSchema],
  shippingAddress: Object,
  paymentInfo: Object,
  totalPrice: Number,
  orderStatus: String,
  deliveredAt: Date
}
```

## 🚨 Error Handling

The API returns consistent error responses:

```json
{
  "success": false,
  "error": "Error message here",
  "stack": "Error stack (development only)"
}
```

### HTTP Status Codes
- `200` - Success
- `201` - Created
- `400` - Bad Request
- `401` - Unauthorized
- `403` - Forbidden
- `404` - Not Found
- `500` - Internal Server Error

## 🔧 Development Scripts

```bash
# Start development server
npm run dev

# Start production server
npm start

# Seed database with sample data
npm run seed

# Import from frontend JSON
npm run seed -- --import-frontend

# Run tests
npm test

# Clear database
npm run seed -- --destroy
```

## 📦 Deployment

### Environment Variables for Production

```env
NODE_ENV=production
PORT=5000
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/spectacles
JWT_SECRET=your_production_jwt_secret
FRONTEND_URL=https://yourdomain.com
```

### PM2 Deployment (Recommended)

```bash
# Install PM2 globally
npm install -g pm2

# Start application with PM2
pm2 start server.js --name "spectacles-api"

# Save PM2 configuration
pm2 save

# Setup startup script
pm2 startup
```

### Docker Deployment

```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci --only=production
COPY . .
EXPOSE 5000
CMD ["npm", "start"]
```

## 🧪 Testing

```bash
# Run all tests
npm test

# Run tests with coverage
npm run test:coverage

# Run tests in watch mode
npm run test:watch
```

## 📝 API Rate Limiting

- **General API**: 100 requests per 15 minutes per IP
- **Authentication**: Stricter limits on login attempts

## 🔒 Security Features

- **Helmet**: Security headers
- **CORS**: Cross-origin resource sharing
- **Rate Limiting**: Prevent abuse
- **Input Validation**: Sanitize all inputs
- **Password Hashing**: bcrypt with salt rounds
- **JWT**: Secure token-based authentication

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Create a Pull Request

## 📄 License

This project is licensed under the MIT License.

## 🆘 Support

For support and questions:
- Email: support@spectacles.com
- GitHub Issues: [Create an issue](https://github.com/yourrepo/spectacles-backend/issues)

## 🔄 API Versioning

Current API version: `v1`

Future versions will be available at:
- `/api/v2/...`
- `/api/v3/...`

---

**Happy Coding! 👓**