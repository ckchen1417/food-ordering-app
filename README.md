# Food Ordering Application

A modern, professional Next.js food ordering web application built with TypeScript and Tailwind CSS.

## Features

- **Browse Menu**: View all available food items organized by category
- **Category Filtering**: Filter items by Starters, Main Courses, Side Dishes, and Beverages
- **Shopping Cart**: Add items to cart, adjust quantities, remove items
- **Checkout Process**: Complete order form with delivery information
- **Order Confirmation**: Visual feedback when orders are placed

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **State Management**: React Context API
- **Icons**: Emoji-based food icons for simplicity

## Project Structure

```
food-ordering-app/
├── app/
│   ├── globals.css       # Global styles with Tailwind
│   ├── layout.tsx        # Root layout with CartProvider
│   ├── page.tsx          # Home page (menu)
│   └── checkout/
│       └── page.tsx      # Checkout page
├── components/
│   ├── FoodCard.tsx      # Individual food item card
│   ├── CategoryFilter.tsx# Category filter buttons
│   └── CartSidebar.tsx   # Slide-out cart sidebar
├── context/
│   └── CartContext.tsx   # Cart state management
├── data/
│   └── foodData.ts       # Sample menu items
├── types/
│   └── index.ts          # TypeScript type definitions
├── public/               # Static assets
├── package.json
├── tsconfig.json
├── tailwind.config.js
├── next.config.js
└── postcss.config.js
```

## Getting Started

### Prerequisites

- Node.js 18+ installed
- npm or yarn package manager

### Installation

1. Navigate to the project directory:
   ```bash
   cd food-ordering-app
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```

4. Open your browser and visit:
   ```
   http://localhost:3000
   ```

## Testing Features

### 1. Browse Menu
- Visit `http://localhost:3000` to see the main menu
- All food items are displayed in a responsive grid

### 2. Filter by Category
- Click on category buttons (Starters, Main Courses, Side Dishes, Beverages)
- The menu will filter to show only items from that category
- Select "All" to view all items again

### 3. Add Items to Cart
- Click the "Add to Cart" button on any food item
- A cart icon in the header shows the number of items
- Click the cart button or icon to open the cart sidebar

### 4. Manage Cart
- **Adjust Quantity**: Use + and - buttons to change quantities
- **Remove Item**: Click the trash icon to remove an item
- **Clear Cart**: Click "Clear Cart" to empty all items
- View subtotal for each item and total price

### 5. Checkout Process
1. Click "Proceed to Checkout" in the cart sidebar
2. Fill in delivery information:
   - Full Name (required)
   - Email Address (required)
   - Phone Number (required)
   - Delivery Address (required)
   - Special Instructions (optional)
3. Review order summary with subtotal, tax, and delivery fee
4. Click "Confirm Order" to submit

### 6. Order Confirmation
- After submission, you'll see a success message
- Your cart will be cleared automatically
- Click "Back to Menu" to continue ordering

## Sample Menu Items

The app includes the following sample items:

**Starters:**
- Crispy Calamari - $12.99
- Bruschetta Pomodoro - $9.99
- Chicken Wings - $11.99
- Soup of the Day - $7.99

**Main Courses:**
- Grilled Salmon - $24.99
- Ribeye Steak - $32.99
- Margherita Pizza - $16.99
- Chicken Parmesan - $19.99
- Vegetable Stir Fry - $17.99
- Pasta Carbonara - $18.99

**Side Dishes:**
- French Fries - $4.99
- Garlic Mashed Potatoes - $5.99
- Grilled Vegetables - $6.99
- Coleslaw - $3.99

**Beverages:**
- Fresh Lemonade - $4.99
- Iced Coffee - $5.49
- Fresh Orange Juice - $4.49
- Sparkling Water - $3.99
- Chocolate Milkshake - $6.99

## Customization

### Adding More Menu Items

Edit `data/foodData.ts` to add new items:

```typescript
{
  id: 'unique-id',
  name: 'Item Name',
  description: 'Description of the item',
  price: 15.99,
  category: 'main', // starter | main | side | beverage
  image: '🍕', // emoji icon
  popular?: true,
  vegetarian?: true,
}
```

### Changing Colors

Edit `tailwind.config.js` to customize the color scheme:

```javascript
colors: {
  primary: { /* your colors */ },
  secondary: { /* your colors */ },
  accent: { /* your colors */ },
}
```

## Production Build

To create a production build:

```bash
npm run build
npm start
```

This will optimize the app for production deployment.

## License

MIT - Feel free to use this project for learning or commercial purposes.