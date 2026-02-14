# 🚀 GitHub Pages Deployment Guide

## Quick Deploy (5 minutes)

### Step 1: Initialize Git Repository

```bash
cd /Users/moose/Downloads/projects/creami-recipes
git init
git add .
git commit -m "Initial commit: Valentine's Day website with Ninja Creami recipes"
```

### Step 2: Create GitHub Repository

1. Go to [GitHub](https://github.com/new)
2. Create a new repository (name it something like `valentines-day-2026` or `sweet-treats`)
3. **Don't** initialize with README, .gitignore, or license (we already have files)

### Step 3: Push to GitHub

```bash
# Replace YOUR-USERNAME and YOUR-REPO with your actual GitHub username and repo name
git remote add origin https://github.com/YOUR-USERNAME/YOUR-REPO.git
git branch -M main
git push -u origin main
```

### Step 4: Enable GitHub Pages

1. Go to your repository on GitHub
2. Click **Settings** (top right)
3. Scroll down to **Pages** (left sidebar)
4. Under **Source**, select:
   - Branch: `main`
   - Folder: `/ (root)`
5. Click **Save**

🎉 Your site will be live at: `https://YOUR-USERNAME.github.io/YOUR-REPO/`

It usually takes 1-2 minutes to deploy. You'll see a green checkmark when it's ready!

## Updating Your Site

After making changes:

```bash
git add .
git commit -m "Update photos and message"
git push
```

GitHub Pages will automatically redeploy within a minute or two.

## Adding Your Own Photos

### Option 1: Direct Image URLs

If you have images hosted online, use the URL directly:

```html
<div class="photo-placeholder">
  <img src="https://your-image-url.com/photo.jpg"
       alt="Our special moment"
       style="width: 100%; height: 100%; object-fit: cover;">
</div>
```

### Option 2: Upload to Repository

1. Create an `images` folder in your repository
2. Add your photos to this folder
3. Update `index.html`:

```html
<div class="photo-placeholder">
  <img src="images/our-photo.jpg"
       alt="Our special moment"
       style="width: 100%; height: 100%; object-fit: cover;">
</div>
```

4. Commit and push:

```bash
git add images/
git add index.html
git commit -m "Add personal photos"
git push
```

## Custom Domain (Optional)

Want to use your own domain like `sweetmoments.com`?

1. Buy a domain from a registrar (Namecheap, Google Domains, etc.)
2. In your repository settings → Pages → Custom domain
3. Enter your domain and click Save
4. Add a `CNAME` file to your repository with your domain
5. Update your DNS settings (follow GitHub's guide)

## Troubleshooting

**Site not loading?**
- Wait 2-3 minutes after enabling Pages
- Check that the branch is set to `main` in Settings → Pages
- Verify all files are in the root directory

**Images not showing?**
- Check file paths are correct (case-sensitive!)
- Ensure images are committed to the repository
- Try using absolute paths: `/images/photo.jpg`

**Animations not working?**
- Clear browser cache (Cmd+Shift+R on Mac, Ctrl+Shift+R on Windows)
- Check browser console for JavaScript errors

## Need Help?

- [GitHub Pages Documentation](https://docs.github.com/en/pages)
- [Contact GitHub Support](https://support.github.com)

---

Made with ❤️ for Valentine's Day 2026
