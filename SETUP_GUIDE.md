# 🚀 Quick Setup Guide for Tambay Kopi React SPA

## Step-by-Step Installation

### 1. Install Node.js
If you don't have Node.js installed:
- Download from: https://nodejs.org/
- Install the LTS (Long Term Support) version
- Verify installation: Open terminal and run `node --version`

### 2. Open Terminal/Command Prompt
- Windows: Press `Win + R`, type `cmd`, press Enter
- Mac: Press `Cmd + Space`, type "Terminal", press Enter

### 3. Navigate to Project Directory
```bash
cd "C:\Users\Acer\OneDrive\Desktop\Neil Alegre Folders\kopi"
```

### 4. Install Dependencies
```bash
npm install
```
This will install:
- React 18
- React DOM 18
- React Router DOM 6
- Vite (build tool)

### 5. Start Development Server
```bash
npm run dev
```

### 6. Open in Browser
- The app will automatically open at `http://localhost:3000`
- Or manually open your browser and go to that address

## 🎯 What You'll See

### Home Page (/)
- Welcome hero section
- Featured menu items
- Customer reviews
- Navigation works without page reload!

### Menu Page (/menu)
- All coffee items with prices
- Click "ORDER" to add to orders
- Click "View Details" to see item details (Dynamic Route!)

### Menu Detail (/menu/espresso)
- Individual item page
- Shows ingredients and details
- Example of **Dynamic Routing** with URL parameters

### About Page (/about)
- Coffee shop information
- Story and values

### Contact Page (/contact)
- Contact form
- Validation on submit
- Contact information

### Orders Page (/orders) - PROTECTED ROUTE
- Requires authentication
- Click "Login (Demo)" to access
- View all your orders
- Delete orders or clear all
- Click "Logout" to test protection again

### Try Invalid URL
- Go to `/invalid-page`
- See custom 404 error page!

## 🔍 Testing React Router Features

### 1. Test Navigation (No Page Reload)
- Click any navigation link
- Notice: **NO page refresh!** ✨
- The header stays, only content changes
- This is Single Page Application in action!

### 2. Test Dynamic Routing
- Go to Menu page
- Click "View Details" on any item
- URL changes to `/menu/espresso` (or other item)
- Back button works!

### 3. Test Protected Route
- Click "Orders" in navigation
- See authentication required message
- Click "Login (Demo)"
- Now you can access the page
- Click "Logout" to protect it again

### 4. Test 404 Page
- Type a random URL: `http://localhost:3000/random-page`
- See custom 404 page
- Click "Go Home" or "Browse Menu"

### 5. Test Programmatic Navigation
- On Home page, click "View Menu" button
- JavaScript navigates you to Menu page
- No `<a>` tag used - programmatic navigation!

## 📱 Test Responsive Design

1. **Desktop**: Full width view
2. **Mobile**: 
   - Resize browser to mobile size
   - See hamburger menu (☰)
   - Click to open navigation
   - Links still work perfectly!

## 🎓 Features Demonstrated

✅ **SPA Navigation** - No page reloads  
✅ **5 Sections** - Home, Menu, About, Contact, Orders  
✅ **Header Component** - With NavLink active states  
✅ **Dynamic Routes** - `/menu/:itemId`  
✅ **Protected Routes** - Authentication required  
✅ **404 Handling** - Custom error page  
✅ **Programmatic Navigation** - useNavigate hook  
✅ **URL Parameters** - useParams hook  
✅ **Responsive Design** - Mobile + Desktop  
✅ **Modern Styling** - CSS animations  

## 🛠️ Available Commands

```bash
npm run dev      # Start development server
npm run build    # Create production build
npm run preview  # Preview production build
```

## 💡 Tips

- **Orders persist**: They're saved in browser localStorage
- **Clear orders**: Use "Clear All Orders" button
- **Reset auth**: Clear browser localStorage or click Logout
- **Hot reload**: Save any file to see changes instantly

## 🐛 Troubleshooting

### Issue: Port 3000 is already in use
**Solution**: Close other applications or change port in `vite.config.js`

### Issue: npm install fails
**Solution**: Delete `node_modules` folder and `package-lock.json`, then run `npm install` again

### Issue: Page not found on refresh
**Solution**: This is expected in development. In production, configure server for SPA routing.

## 🎉 You're Ready!

Your Tambay Kopi React SPA is now running with:
- React Router DOM for navigation
- Dynamic routing for menu items
- Protected routes for orders
- 404 error handling
- Programmatic navigation
- And more!

**Have fun exploring your React SPA! ☕️**

