# Slide-reveal Animation — Runnable Project

[![Live Demo](https://img.shields.io/badge/Live%20Demo-GitHub%20Pages-blue?style=for-the-badge&logo=github)](https://mrchandrayee.github.io/slide-reveal-animation-extracted-runnable/)
[![HTML](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)](https://developer.mozilla.org) [![CSS](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)](https://developer.mozilla.org) [![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)](https://developer.mozilla.org)
[![License: MIT](https://img.shields.io/badge/License-MIT-green?style=for-the-badge)](./LICENSE)

Recreated from the supplied 12.5-second, 720 × 1280 screen recording.

## What the recording shows
- Heading: **Slide-reveal Animation**
- Four vertical project cards: Project A, Project B, Project C and Project D
- Card colors: purple, blue, green and orange
- Project images reveal inside the cards with a smooth scale transition
- The visible CSS includes `.gallery-item` dimensions, rounded corners, overflow, pointer cursor, shadow, and the image sizing / `object-fit` / transition / `scale(1.2)` declarations.

## CSS transcribed from readable screen text

```css
.gallery-item {
  position: relative;
  width: 220px;
  height: 320px;
  border-radius: 15px;
  overflow: hidden;
  cursor: pointer;
  box-shadow: 0 8px 25px rgba(0,0,0,0.1);
}

/* The Image - Hidden behind or slightly scaled */
.gallery-item img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.6s cubic-bezier(0.23, 1, 0.32, 1);
  transform: scale(1.2);
}
```

The recording does not show the complete original HTML, all CSS rules, or JavaScript. The rest of the hover/reveal behavior and page structure has been reconstructed to make a working demo; the four local SVG artworks are illustrative replacements, not recovered original image files.

## Run
Unzip the folder and open `index.html` in a modern browser. No build step, server, package installation, or external dependency is required.

## Files
- `index.html` — gallery and CSS snippet panel
- `style.css` — card layout and slide/scale reveal effect
- `script.js` — click/tap selection and copy CSS interaction
- `assets/` — four local SVG illustrations

## 👨‍💻 Author

**mrchandrayee** · [GitHub](https://github.com/mrchandrayee)

## 📄 License

[MIT License](./LICENSE)
