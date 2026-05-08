# 🌸 Mother's Day Surprise Website

A complete, production-ready celebration website for your mother.
Open `index.html` in any browser — no server required.

---

## 📁 Folder Structure

```
mothers-day-surprise/
├── index.html          ← Main page
├── style.css           ← All styles & theme
├── script.js           ← All interactivity
├── README.md           ← This file
└── assets/
    ├── images/         ← Add your photos here
    ├── music/          ← Add your song here
    └── videos/         ← Add your video here (optional)
```

---

## 🌸 Customization Checklist

Search for `🌸 CUSTOMIZE` in `index.html` and `script.js` to find every placeholder.

### 1. Mother's Name
- In `script.js` → `initTyped()` → edit the `strings` array
  ```js
  strings: ["Mom ❤️", "Her Real Name ❤️", "Our Queen ❤️"]
  ```

### 2. Photos (Gallery)
- Copy photos to `assets/images/`
- In `index.html`, update each gallery item:
  ```html
  <a href="assets/images/your-photo.jpg" ...>
    <img src="assets/images/your-photo.jpg" alt="Caption">
  ```
- Remove the `<div class="gallery-placeholder">` elements when you add real images.

### 3. Family Messages
- In `index.html` → `#messages` section
- Edit each `<div class="message-card">`:
  - Replace the avatar placeholder emoji (or add a real photo)
  - Replace the `message-text` content
  - Replace `[Family Member Name]` and `[Relation]`

### 4. The Letter
- In `index.html` → `#letter` section → inside `.letter-content`
- Replace every `<p>` paragraph with your actual letter
- Update the `letter-heading` date
- Update `.letter-signatures` with real names

### 5. Timeline Events
- In `index.html` → `#timeline` section
- Update each `.timeline-year`, `.timeline-title`, and `.timeline-desc`
- Add or remove `timeline-item` blocks as needed

### 6. Reasons We Love You
- In `index.html` → `#reasons` section
- Edit each `.reason-card`: icon, title, and description

### 7. Music
- Copy your `.mp3` file to `assets/music/`
- In `index.html`, find the `<audio>` tag and set `src`:
  ```html
  <audio id="audio-player" src="assets/music/your-song.mp3" preload="auto"></audio>
  ```
- In `script.js` → `initMusicPlayer()` → update the `playlist` array:
  ```js
  { title: "Song Name", artist: "Artist", src: "assets/music/your-song.mp3" }
  ```

### 8. Video (Optional)
- In `index.html` → `#video` section
- Uncomment either the YouTube embed or local video option
- Replace `YOUR_VIDEO_ID` or add local video file to `assets/videos/`
- Delete the placeholder div

### 9. Mother's Birth Year (Counter)
- In `index.html`, find:
  ```html
  <div id="birth-year-data" data-birth-year="1960">
  ```
- Change `1960` to your mother's actual birth year

### 10. Family Name & Signatures
- In `index.html`:
  - Footer: Replace `[Your Family Name]`
  - Finale: Replace each `[Name]` in `.sig-names`
  - Letter: Replace each `[Name]` in `.letter-signatures`

---

## 🎨 Color Customization

Open `style.css` and find the `:root` block at the top.
Change any CSS variable to adjust the color palette:

```css
:root {
  --color-rose:      #e8637a;   /* Main pink */
  --color-gold:      #d4a44c;   /* Gold accents */
  --color-lavender:  #b89fd4;   /* Purple accents */
}
```

---

## 🚀 How to Open

1. Double-click `index.html` in your file browser, OR
2. Drag `index.html` into any browser window

No internet connection required after first load (all CDN assets cache automatically).

---

## 📦 CDN Libraries Used (auto-loaded)

| Library | Purpose |
|---------|---------|
| AOS | Scroll animations |
| GLightbox | Photo lightbox |
| Typed.js | Typewriter effect |
| Canvas Confetti | Confetti celebration |
| Google Fonts | Playfair Display, Poppins, Dancing Script, Cormorant Garamond |

---

*Made with ❤️ — Happy Mother's Day!*