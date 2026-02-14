# 💕 Valentine's Day Sweet Treats Website

A romantic, interactive Valentine's Day website featuring animated hearts, photo galleries, love messages, and 5 delicious Ninja Creami recipes perfect for couples!

## ✨ Features

- **Animated Floating Hearts** - Beautiful CSS animations with hearts floating across the screen
- **Vintage Film Romance Aesthetic** - Distinctive design inspired by love letters and vintage polaroids
- **Photo Gallery** - Polaroid-style photo frames that you can customize with your own images
- **Love Letter Section** - A romantic message area with vintage styling
- **6 Authentic Ninja Creami Recipes** - Real recipes sourced from top cooking sites:
  - Classic Strawberry Ice Cream
  - Death by Chocolate Ice Cream
  - Raspberry Cheesecake Ice Cream
  - Peanut Butter Cup Ice Cream
  - Tiramisu Ice Cream
  - Cookies & Cream Ice Cream
- **Smooth Scroll Animations** - Elements reveal beautifully as you scroll
- **Interactive Elements** - Hover effects, click interactions, and surprise easter eggs
- **Fully Responsive** - Beautiful on desktop, tablet, and mobile devices

## 🚀 Deploy to GitHub Pages

### Quick Setup

1. **Create a GitHub repository**
   ```bash
   git init
   git add .
   git commit -m "Initial commit: Valentine's Day website"
   ```

2. **Push to GitHub**
   ```bash
   git remote add origin https://github.com/YOUR-USERNAME/YOUR-REPO-NAME.git
   git branch -M main
   git push -u origin main
   ```

3. **Enable GitHub Pages**
   - Go to your repository on GitHub
   - Click **Settings** → **Pages**
   - Under "Source", select **main** branch
   - Click **Save**
   - Your site will be live at: `https://YOUR-USERNAME.github.io/YOUR-REPO-NAME/`

### Local Development

Simply open `index.html` in your browser to preview locally!

```bash
# Or use a simple HTTP server
python3 -m http.server 8000
# Then visit http://localhost:8000
```

## 🎨 Customization

### Adding Your Own Photos (Super Easy!)

Photos are scattered throughout the page as decorative polaroids! Just 2 steps:

**Step 1:** Drop your photos into the `images/` folder:
```
creami-recipes/
├── images/
│   ├── beach-day.jpg
│   ├── anniversary.jpg
│   ├── cute-selfie.jpg
│   └── date-night.jpg
├── index.html
├── styles.css
└── script.js
```

**Step 2:** Open `script.js` and update the `PHOTOS` array at the top:

```javascript
const PHOTOS = [
    { src: 'images/beach-day.jpg', caption: 'Beach day in Malibu' },
    { src: 'images/anniversary.jpg', caption: 'Our anniversary' },
    { src: 'images/cute-selfie.jpg', caption: 'Silly selfie' },
    { src: 'images/date-night.jpg', caption: 'Fancy dinner' },
    // Add as many as you want!
];
```

That's it! Photos will automatically scatter across the page with different rotations. Click them to enlarge!

### Customizing the Love Letter

Edit the message in `index.html` under the `.letter-content` section:

```html
<div class="letter-body">
  <p>Your custom message here...</p>
</div>
```

### Changing Colors

Edit the CSS variables in `styles.css`:

```css
:root {
    --cream: #faf6f1;      /* Background cream color */
    --burgundy: #8b2635;   /* Primary burgundy */
    --rose: #d88b8e;       /* Accent rose */
    --dark-brown: #3d2616; /* Text color */
    --soft-pink: #f4e4e6;  /* Section backgrounds */
    --gold: #d4af37;       /* Accent gold */
}
```

## 🍨 Recipe Sources

All recipes are sourced from authentic Ninja Creami cooking websites:

- [3-Ingredient Strawberry Ice Cream](https://www.atasteofmadness.com/3-ingredient-ninja-creami-strawberry-ice-cream/)
- [Death by Chocolate Ice Cream](https://www.sharkninja.com/death-by-chocolate-ice-cream/REC3781.html)
- [Raspberry Cheesecake Ice Cream](https://laraclevenger.com/ninja-creami-recipes/)
- [Peanut Butter Cup Ice Cream](https://happihomemade.com/peanut-butter-cup-ninja-creami-recipe/)
- [Tiramisu Ice Cream](https://thebigmansworld.com/ninja-creami-recipes/)
- [Cookies & Cream Ice Cream](https://www.sharkninja.com/cookies-cream-ice-cream/REC3603.html)

## 🎯 Interactive Features

- **Click the heart divider** on the hero section for a surprise!
- **Hover over polaroids** to see them straighten and enlarge
- **Click polaroids** to view them in fullscreen
- **Hover over recipe cards** for delightful animations
- **Scroll smoothly** through sections with reveal animations

## 📱 Mobile Responsive

The website is fully optimized for:
- Desktop (1920px and above)
- Laptop (1024px - 1920px)
- Tablet (768px - 1024px)
- Mobile (320px - 768px)

## 🛠 Technologies Used

- **HTML5** - Semantic structure
- **CSS3** - Custom animations, gradients, and effects
- **Vanilla JavaScript** - No frameworks, pure performance
- **Google Fonts** - Playfair Display & Crimson Text

## 📄 File Structure

```
creami-recipes/
├── index.html       # Main HTML file
├── styles.css       # All styling and animations
├── script.js        # Interactive JavaScript
└── README.md        # This file
```

## 💝 Made With Love

Created for Valentine's Day 2026 with care and attention to every detail. Perfect for sharing with someone special!

---

**Tip**: To make this even more special, consider adding background music with an HTML5 audio player, or create a custom domain name for your GitHub Pages site!
