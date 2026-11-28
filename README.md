# Ajit Kumar Singh — Graphic Designer & Video Editor | 3D Portfolio

An award-level 3D personal creative portfolio website featuring real-time WebGL floating geometric shapes, particles, camera glide on scroll, dual lighting (cyan & amber), an interactive 3D orbiting skill sphere, 3D hover tilt gallery with fullscreen lightbox, and lightweight YouTube video facades.

---

## Folder Structure

```
Ajit graphic design portfolio/
├── index.html                   # Semantic HTML5 markup, meta tags & dialog modals
├── package.json                 # Optional dev server script (`npm start`)
├── netlify.toml                 # 1-click Netlify deployment configuration
├── vercel.json                  # 1-click Vercel deployment configuration
├── css/
│   └── style.css                # Dark theme (#070A14), glassmorphism, glowing borders & responsive typography
├── js/
│   ├── config.js                # SINGLE CONFIG FILE: all personal content, categories, video IDs & asset paths
│   ├── scene3d.js               # Three.js r160 3D scene (floating shapes, particles, camera scroll glide, mouse parallax)
│   ├── skills3d.js              # Interactive 3D orbiting ring of skill chips around glowing core sphere
│   ├── gallery.js               # Category filter tabs, 3D tilt cards, fullscreen lightbox modal with keyboard & swipe
│   ├── video.js                 # Lightweight YouTube facade with auto-play embed modal (16:9 & 9:16 Shorts)
│   └── main.js                  # Preloader counter, custom cursor, 3D hero portrait tilt, typing role cycler
└── assets/
    ├── portrait.png             # Transparent sticker portrait illustration
    ├── certificate.jpg          # Authentic internship certificate of completion
    ├── Ajit_Kumar_Singh_Resume_with_Portfolio.pdf # Resume & Portfolio PDF
    ├── three.min.js             # Local offline Three.js r160 bundle
    └── work/                    # Organized design galleries (10 categories)
        ├── social-media/        # 01.jpg .. 08.jpg
        ├── posters/             # 01.jpg .. 18.jpg
        ├── banners/             # 01.jpg .. 03.jpg
        ├── brochures-menus/     # 01.jpg .. 08.jpg
        ├── logos-illustrations/ # 01.jpg .. 16.jpg
        ├── mockups/             # 01.jpg .. 09.jpg
        ├── billboards/          # 01.jpg .. 03.jpg
        ├── presentation-maac/   # 01.jpg .. 05.jpg
        ├── profile-magazine/    # 01.jpg .. 06.jpg
        └── youtube-thumbnails/  # 01.jpg .. 05.jpg
```

---

## Exact Steps to Run & Deploy Free

1. **Run Locally**: Double-click `index.html` in your browser, or run `npx serve .` in this folder in terminal.
2. **Add New Assets**: Put images into `assets/work/<category-slug>/01.jpg`, `02.jpg`, etc.
3. **Edit Everything**: Update all your text, categories, YouTube video IDs, or links in `js/config.js`.
4. **Deploy Free on Netlify**: Drag & drop this entire folder directly into [app.netlify.com/drop](https://app.netlify.com/drop).
5. **Deploy Free on Vercel**: Push this folder to a GitHub repo and import it on [vercel.com](https://vercel.com) (zero build settings needed).
