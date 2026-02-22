# Fresh Market - Grocery Store (Vanilla HTML/CSS/JS)

A complete vanilla HTML/CSS/JS grocery store implementation, ported from the Next.js version with identical UI and flow.

## Project Structure

```
html/
├── index.html          # Home page with hero banner and product grid
├── product.html        # Product detail page
├── cart.html          # Shopping cart/bag page
├── checkout.html      # Order confirmation page
└── js/
    ├── constants.js   # Store configuration and product data
    ├── cart-store.js  # localStorage cart management
    └── app.js         # Shared components (header, footer, top bar)
```

## Features

- **Zero Console Output**: No console.log/console.error/console.warn anywhere
- **Persistent Cart**: Cart data stored in localStorage (key: "grocery-store-cart")
- **Page Refresh Support**: Cart survives page refreshes and loads properly
- **No Size Selection Required**: Products add to cart without size selection (uses "default")
- **Stripe Button Alert**: Shows "Stripe checkout requires a server" message
- **Tailwind CSS**: Via CDN (https://cdn.tailwindcss.com)
- **Pure Vanilla JS**: No frameworks or build steps required
- **Inline SVG Icons**: All icons are inline SVG (replicate lucide-react icons)

## Key Components

### TopBar
- Rotating deals carousel
- Mobile and desktop views
- Auto-rotation every 4 seconds

### StoreHeader
- Brand logo and search bar
- Shopping cart with badge (shows item count)
- Mobile responsive with hamburger menu
- User authentication placeholder

### StoreNavigation
- Category navigation links
- Sale items highlighted in brand color
- Horizontal scrollable on mobile

### StoreFooter
- Multi-column link sections
- Social media icons
- Newsletter signup

### HeroBanner
- Multi-slide carousel
- Auto-rotation every 6 seconds
- Slide indicators
- Gradient backgrounds

## Cart Management (CartStore)

The `CartStore` object provides all cart operations:

- `getItems()` - Get all cart items from localStorage
- `saveItems(items)` - Save cart items to localStorage
- `addToCart(item)` - Add item or increment quantity if exists
- `removeFromCart(id, size)` - Remove item from cart
- `updateQuantity(id, qty, size)` - Update item quantity (removes if qty <= 0)
- `getItemCount()` - Total number of items (sum of quantities)
- `getSubtotal()` - Total price of all items
- `updateBadge()` - Update cart badge in header

## Pages

### index.html
- Hero carousel with auto-rotation
- "Popular This Week" product grid
- "Shop by Aisle" category grid
- Promo banner for Fresh Rewards

### product.html
- Product images and details
- Star ratings (4.7/5)
- Quantity selector
- "Add to Cart" button (adds with "default" size)
- "Frequently bought together" section
- Product details and description

### cart.html
- Cart items with quantity controls
- Order summary with subtotal, delivery, and total
- Promo code input
- Checkout button (navigates to checkout.html)
- Stripe button (shows alert)
- PayPal and EBT payment buttons (placeholders)
- "Don't forget these items" recommendations
- Empty cart state

### checkout.html
- Animated success checkmark (CSS animations)
- Order summary with items
- Payment method display (Visa)
- Estimated delivery time
- Order status timeline
- "Continue Shopping" button

## Usage

Simply open any HTML file in a web browser. No build step or server required.

```bash
open index.html
# or
python -m http.server 8000
# then visit http://localhost:8000
```

## Browser Compatibility

Works in all modern browsers with localStorage support and ES6+ JavaScript.

## Notes

- All prices are in USD
- Default shipping cost: $4.99
- Order ID format: FM-XXXXXX
- Estimated delivery: "Today, 4:00 - 5:00 PM"
