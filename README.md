# Tambay Kopi - React SPA

A modern Single Page Application (SPA) for Tambay Kopi coffee shop built with **React** and **React Router DOM**.

## 🎯 Project Requirements Met

This project demonstrates:
1. ✅ **Single Page Application (SPA)** with React Router DOM
2. ✅ **5 Main Sections**: Home, About, Menu, Contact, Orders
3. ✅ **Header Component** with navigation links
4. ✅ **Dynamic Routing** - Menu item details (`/menu/:itemId`)
5. ✅ **Nested Routes** - Menu with detail pages
6. ✅ **Protected Routes** - Orders page requires authentication
7. ✅ **Programmatic Navigation** - Navigate between pages using hooks
8. ✅ **404 Not Found Page** - Custom error page for invalid routes
9. ✅ **Responsive Design** - Works on mobile and desktop
10. ✅ **Modern Styling** - CSS with smooth transitions and animations

## 📁 Project Structure

```
tambay-kopi-react-spa/
├── src/
│   ├── components/
│   │   ├── Header.jsx          # Navigation header with NavLink
│   │   ├── Footer.jsx          # Footer with social media links
│   │   ├── ProtectedRoute.jsx  # Protected route wrapper
│   │   ├── ScrollToTop.jsx     # Scroll to top on route change
│   │   └── MenuModal.jsx       # Modal component
│   ├── pages/
│   │   ├── Home.jsx            # Home page
│   │   ├── About.jsx           # About page
│   │   ├── Menu.jsx            # Menu listing page
│   │   ├── MenuDetail.jsx      # Dynamic menu item detail page
│   │   ├── Contact.jsx         # Contact form page
│   │   ├── Orders.jsx          # Protected orders page
│   │   └── NotFound.jsx        # 404 error page
│   ├── App.jsx                 # Main app with routes configuration
│   ├── App.css                 # Global styles
│   └── main.jsx                # Entry point
├── index-react.html            # HTML template
├── package.json                # Dependencies
├── vite.config.js              # Vite configuration
└── README.md                   # This file
```

## 🚀 Getting Started

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Installation

1. **Install dependencies**
   ```bash
   npm install
   ```

2. **Run the development server**
   ```bash
   npm run dev
   ```

3. **Open your browser**
   - Navigate to `http://localhost:3000`
   - The app will automatically open in your default browser

### Build for Production

```bash
npm run build
```

This will create an optimized production build in the `dist/` folder.

### Preview Production Build

```bash
npm run preview
```

## 🎨 Features

### 1. **Navigation**
- Header component with active link highlighting
- Smooth navigation without page reloads
- Mobile-responsive hamburger menu

### 2. **Home Page**
- Hero section with call-to-action
- Featured menu items preview
- Customer reviews section
- Social media links

### 3. **Menu Page**
- Grid display of all coffee items
- Order functionality
- "View Details" button for each item
- Dynamic routing to individual item pages

### 4. **Menu Detail Page (Dynamic Route)**
- URL pattern: `/menu/:itemId`
- Individual item information
- Ingredients list
- Order functionality
- Programmatic navigation back to menu

### 5. **About Page**
- Company story and values
- Mission statement
- Responsive design

### 6. **Contact Page**
- Contact form with validation
- Contact information
- Form submission with feedback

### 7. **Orders Page (Protected Route)**
- Requires authentication to access
- Demo login system (stored in localStorage)
- View all placed orders
- Delete individual orders
- Clear all orders
- Order total calculation
- Logout functionality

### 8. **404 Not Found Page**
- Custom error page for invalid routes
- Shows the invalid URL path
- Navigation options to go back home or browse menu
- Animated coffee emoji

## 🔐 React Router Features

### Routes Configuration
```jsx
<Routes>
  {/* Static Routes */}
  <Route path="/" element={<Home />} />
  <Route path="/about" element={<About />} />
  <Route path="/menu" element={<Menu />} />
  <Route path="/contact" element={<Contact />} />
  
  {/* Dynamic Route */}
  <Route path="/menu/:itemId" element={<MenuDetail />} />
  
  {/* Protected Route */}
  <Route path="/orders" element={
    <ProtectedRoute>
      <Orders />
    </ProtectedRoute>
  } />
  
  {/* 404 Route */}
  <Route path="*" element={<NotFound />} />
</Routes>
```

### Navigation Methods Used

1. **Link & NavLink** - Declarative navigation
   ```jsx
   <NavLink to="/menu">Menu</NavLink>
   ```

2. **useNavigate Hook** - Programmatic navigation
   ```jsx
   const navigate = useNavigate()
   navigate('/menu')
   ```

3. **useParams Hook** - Access URL parameters
   ```jsx
   const { itemId } = useParams()
   ```

4. **useLocation Hook** - Access current location
   ```jsx
   const location = useLocation()
   ```

## 🎓 Learning Objectives Achieved

✅ Build a Single Page Application (SPA) using React Router DOM  
✅ Navigate between pages without reloading the browser  
✅ Implement dynamic routing with URL parameters  
✅ Create nested routes structure  
✅ Implement protected routes with authentication check  
✅ Handle programmatic navigation using hooks  
✅ Create custom 404 error pages  
✅ Use NavLink for active link styling  
✅ Implement scroll restoration on route change  

## 📱 Responsive Design

The application is fully responsive and works on:
- 📱 Mobile devices (320px+)
- 📱 Tablets (768px+)
- 💻 Desktops (1024px+)

## 🎨 Styling

- Custom CSS with modern design
- Smooth transitions and animations
- Mobile-first responsive design
- Coffee shop color palette (browns, creams, oranges)

## 🔗 Navigation Flow

```
Home (/) 
  ↓
  ├─→ Menu (/menu)
  │     ↓
  │     └─→ Menu Detail (/menu/:itemId) [Dynamic]
  │
  ├─→ About (/about)
  │
  ├─→ Contact (/contact)
  │
  └─→ Orders (/orders) [Protected - Requires Login]

Any invalid route → 404 Not Found (*)
```

## 💡 Testing Protected Routes

1. Navigate to `/orders`
2. You'll see an authentication prompt
3. Click "Login (Demo)" to access the page
4. Orders will be stored in localStorage
5. Click "Logout" to require authentication again

## 🛠️ Technologies Used

- **React 18** - UI library
- **React Router DOM 6** - Client-side routing
- **Vite** - Build tool and development server
- **CSS3** - Styling with modern features
- **LocalStorage** - Demo data persistence

## 📝 Notes

- This is a demo application for learning React Router
- Authentication is simulated using localStorage
- Order data is stored locally in the browser
- No backend server is required

## 🎉 Success Criteria

✅ Functional SPA with 5 sections  
✅ Header component with navigation  
✅ Styling applied throughout  
✅ Dynamic routing implemented  
✅ Protected routes working  
✅ 404 error handling  
✅ Programmatic navigation  
✅ No page reloads on navigation  

---

**Developed as a React Router DOM learning project**  
© 2024 Tambay Kopi. All rights reserved.

