# 🚀 Quick Start Guide

## 🎯 What You Have

A complete Valentine's Day website featuring:
- ✨ Animated floating hearts
- 📸 Scattered polaroid photos throughout the page (easy to customize!)
- 💌 Romantic love letter section
- 🍨 6 authentic Ninja Creami recipes for couples
- 📱 Fully mobile responsive
- 🎨 Vintage film romance aesthetic

## ⚡ 3-Minute Setup

### 1. Preview Locally

Double-click `index.html` to open it in your browser and see the website!

### 2. Customize (Optional)

- **Add photos**: See `CUSTOMIZE.md` → "Adding Your Own Photos"
- **Change message**: Edit the love letter text in `index.html`
- **Adjust colors**: Modify CSS variables in `styles.css`

### 3. Deploy to Web

Follow the simple steps in `DEPLOY.md` to publish on GitHub Pages for free!

```bash
# Quick deploy commands:
git init
git add .
git commit -m "My Valentine's Day website"
git remote add origin https://github.com/YOUR-USERNAME/YOUR-REPO.git
git push -u origin main

# Then enable GitHub Pages in repository settings
```

## 📁 File Overview

```
creami-recipes/
├── index.html          # Main website (edit message & photos here)
├── styles.css          # All styling & animations
├── script.js           # Interactive features
├── README.md           # Full documentation
├── DEPLOY.md           # Deployment instructions
├── CUSTOMIZE.md        # Customization guide
├── QUICKSTART.md       # This file!
└── .gitignore          # Git configuration
```

## 🎨 Quick Customizations

### Change the Main Title

In `index.html`, find:
```html
<h1 class="hero-title">
    <span class="title-line">Happy</span>
    <span class="title-line delay-1">Valentine's</span>
    <span class="title-line delay-2">Day</span>
</h1>
```

### Add Photos

1. Drop photos in the `images/` folder
2. Open `script.js` and update the `PHOTOS` array:

```javascript
const PHOTOS = [
    { src: 'images/beach.jpg', caption: 'Beach day' },
    { src: 'images/dinner.jpg', caption: 'Date night' },
    // Add more!
];
```

Photos will automatically scatter across the page!

### Edit the Message

Find `.letter-body` in `index.html` and write your own message!

## 🍨 Recipe Sources

All recipes link to authentic sources:
1. **Strawberry** - [A Taste of Madness](https://www.atasteofmadness.com/3-ingredient-ninja-creami-strawberry-ice-cream/)
2. **Chocolate** - [Ninja Test Kitchen](https://www.sharkninja.com/death-by-chocolate-ice-cream/REC3781.html)
3. **Raspberry Cheesecake** - [Lara Clevenger](https://laraclevenger.com/ninja-creami-recipes/)
4. **Peanut Butter Cup** - [Happi Homemade](https://happihomemade.com/peanut-butter-cup-ninja-creami-recipe/)
5. **Tiramisu** - [The Big Man's World](https://thebigmansworld.com/ninja-creami-recipes/)
6. **Cookies & Cream** - [Ninja Test Kitchen](https://www.sharkninja.com/cookies-cream-ice-cream/REC3603.html)

## 🎁 Interactive Features

- **Click the heart** between title and subtitle for a surprise
- **Click polaroids** to enlarge them
- **Hover over recipe cards** for animations
- **Scroll** to see smooth reveal animations

## 💡 Pro Tips

1. **Use high-quality photos** (800x600px recommended)
2. **Keep file sizes small** (<2MB per image)
3. **Test on mobile** before deploying
4. **Share the link** with your Valentine!

## 🆘 Need Help?

- **Customization**: Read `CUSTOMIZE.md`
- **Deployment**: Read `DEPLOY.md`
- **Full docs**: Read `README.md`

## ✅ Checklist

- [ ] Preview website locally
- [ ] Add your own photos
- [ ] Customize the love letter message
- [ ] Test on mobile (browser dev tools)
- [ ] Deploy to GitHub Pages
- [ ] Share with your Valentine! 💕

---

**Made with love** for Valentine's Day 2026
