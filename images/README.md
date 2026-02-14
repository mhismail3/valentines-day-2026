# 📸 Photo Instructions

## How to Add Your Photos

1. **Add your photos to this folder** - Just drag and drop them here!
2. **Name them anything you want**: `beach-day.jpg`, `our-anniversary.png`, `cute-selfie.jpg`, etc.
3. **Update the photo list** in `script.js` (see below)

## Supported Formats

- JPG/JPEG
- PNG
- WebP
- GIF (animated GIFs work too!)

## Recommended Settings

- **Aspect ratio**: 4:3 or 3:2 works best
- **Size**: 800-1200px wide
- **File size**: Keep under 2MB for fast loading

## Quick Setup

Open `script.js` and find the `PHOTOS` array near the top:

```javascript
const PHOTOS = [
    { src: 'images/photo1.jpg', caption: 'Our first adventure' },
    { src: 'images/photo2.jpg', caption: 'That special day' },
    // Add more here!
];
```

Replace with your own:

```javascript
const PHOTOS = [
    { src: 'images/beach-vacation.jpg', caption: 'Beach day in Malibu' },
    { src: 'images/birthday-2025.jpg', caption: 'Your 25th birthday!' },
    { src: 'images/hiking-trip.jpg', caption: 'Mountain adventure' },
    { src: 'images/date-night.jpg', caption: 'Fancy dinner downtown' },
    // Add as many as you want!
];
```

## Tips

- **More photos = better!** Add 6-10 photos for a nice scattered effect
- **Captions are optional** - Leave them empty with `caption: ''` if you prefer
- **Mix orientations** - Both landscape and portrait photos work great
- Photos will automatically scatter throughout the page with random rotations

That's it! Just drop photos here and update the array. Refresh the page to see them! ✨
