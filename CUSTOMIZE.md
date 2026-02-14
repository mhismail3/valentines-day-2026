# 🎨 Customization Guide

## Adding Your Own Photos

Photos are scattered throughout the page as interactive polaroids! Super simple setup:

### Step 1: Prepare Your Photos

- **Recommended size**: 800x600 pixels (4:3 aspect ratio)
- **Format**: JPG, PNG, WebP, or GIF
- **File size**: Keep under 2MB each for fast loading

### Step 2: Add Photos to the images/ Folder

The `images/` folder already exists! Just drop your photos there:

```
creami-recipes/
├── images/
│   ├── beach-vacation.jpg
│   ├── anniversary-dinner.jpg
│   ├── hiking-trip.png
│   ├── cute-selfie.jpg
│   └── date-night.jpg
```

### Step 3: Update the PHOTOS Array

Open `script.js` and find the `PHOTOS` array at the very top (around line 7):

```javascript
const PHOTOS = [
    { src: 'images/photo1.jpg', caption: 'Our first adventure' },
    { src: 'images/photo2.jpg', caption: 'That special day' },
    // Add your photos here!
];
```

Replace with your own photos:

```javascript
const PHOTOS = [
    { src: 'images/beach-vacation.jpg', caption: 'Malibu beach day ☀️' },
    { src: 'images/anniversary-dinner.jpg', caption: 'One year together' },
    { src: 'images/hiking-trip.png', caption: 'Mountain adventure' },
    { src: 'images/cute-selfie.jpg', caption: 'Silly us 😊' },
    { src: 'images/date-night.jpg', caption: 'Downtown dinner' },
    // Add as many as you want - they'll auto-scatter!
];
```

That's it! Photos will automatically:
- Scatter across the page at different positions
- Rotate at different angles for a natural look
- Be clickable to enlarge
- Show hover animations

### Tips

- **Add 6-10 photos** for the best scattered effect
- **Captions are optional** - use empty quotes `''` if you don't want one
- **Mix photo types** - landscape, portrait, both work great!
- Photos automatically show placeholders if files aren't found yet

## Customizing the Message

### Edit the Love Letter

Find the `.letter-content` section in `index.html`:

```html
<div class="letter-body">
    <p>Write your first paragraph here...</p>
    <p>Add a second paragraph...</p>
    <p>And a third if you like!</p>
</div>
```

### Change the Signature

```html
<p class="letter-signature">
    Forever yours,<br/>
    <span class="signature-name">Sarah</span>
</p>
```

## Changing Colors

### Quick Color Swap

Edit the CSS variables in `styles.css` (line 1-8):

```css
:root {
    --cream: #faf6f1;      /* Main background */
    --burgundy: #8b2635;   /* Headers and accents */
    --rose: #d88b8e;       /* Hearts and highlights */
    --dark-brown: #3d2616; /* Text color */
    --soft-pink: #f4e4e6;  /* Section backgrounds */
    --gold: #d4af37;       /* Decorative accents */
}
```

### Popular Color Schemes

**Classic Red & White:**
```css
--burgundy: #c41e3a;
--rose: #ff6b9d;
--soft-pink: #ffe4e1;
```

**Purple Romance:**
```css
--burgundy: #6b2d5c;
--rose: #b565a7;
--soft-pink: #f5e6ff;
```

**Soft Pastels:**
```css
--burgundy: #a8577f;
--rose: #ffb6d9;
--soft-pink: #fff0f5;
```

## Customizing Recipes

### Add Your Own Recipe

Copy one of the existing recipe cards and modify:

```html
<div class="recipe-card" data-recipe="6">
    <div class="recipe-image" style="background: linear-gradient(135deg, #your-color-1 0%, #your-color-2 100%);">
        <div class="recipe-icon">🍦</div>
    </div>
    <div class="recipe-content">
        <h3 class="recipe-title">Your Recipe Name</h3>
        <p class="recipe-description">Your description here...</p>
        <div class="recipe-details">
            <div class="detail-item">
                <span class="detail-icon">⏱️</span>
                <span>Prep time</span>
            </div>
            <div class="detail-item">
                <span class="detail-icon">👥</span>
                <span>Servings</span>
            </div>
        </div>
        <div class="recipe-ingredients">
            <h4>Ingredients:</h4>
            <ul>
                <li>Ingredient 1</li>
                <li>Ingredient 2</li>
                <li>Ingredient 3</li>
            </ul>
        </div>
        <div class="recipe-source">
            <a href="https://your-recipe-source.com" target="_blank" rel="noopener">View Full Recipe →</a>
        </div>
    </div>
</div>
```

### Remove a Recipe

Simply delete the entire `<div class="recipe-card">...</div>` section you don't want.

## Advanced Customizations

### Change Fonts

In `index.html`, replace the Google Fonts link:

```html
<link href="https://fonts.googleapis.com/css2?family=YOUR-FONT-HERE&display=swap" rel="stylesheet">
```

Then update `styles.css`:

```css
body {
    font-family: 'Your-New-Font', serif;
}
```

### Add Background Music (Optional)

Add this before the closing `</body>` tag in `index.html`:

```html
<audio id="bgMusic" loop>
    <source src="music/romantic-song.mp3" type="audio/mpeg">
</audio>

<button onclick="toggleMusic()" style="position: fixed; bottom: 20px; right: 20px; z-index: 1000;">
    🔊 Music
</button>

<script>
const music = document.getElementById('bgMusic');
let isPlaying = false;

function toggleMusic() {
    if (isPlaying) {
        music.pause();
    } else {
        music.play();
    }
    isPlaying = !isPlaying;
}
</script>
```

### Adjust Animation Speed

In `styles.css`, find the animation durations and adjust:

```css
@keyframes floatHeart {
    /* Change from 8s to your preferred speed */
    animation: floatHeart 8s ease-in-out infinite;
}
```

## Testing Your Changes

After making changes:

1. **Local testing**: Open `index.html` in your browser
2. **Check mobile**: Use browser dev tools (F12 → Device Toolbar)
3. **Commit and push**: See `DEPLOY.md` for instructions

## Need Inspiration?

- [Coolors](https://coolors.co) - Color palette generator
- [Google Fonts](https://fonts.google.com) - Free fonts
- [Unsplash](https://unsplash.com) - Free stock photos (if you need placeholders)

---

Have fun making this website uniquely yours! 💕
