# Maison Care Co. Premium Website

A world-class, premium residential cleaning service landing page for Maison Care Co., serving Houston, Katy, and Cypress, Texas.

This project is built purely with HTML5, CSS3, and Vanilla JavaScript, ensuring lightning-fast performance, a premium aesthetic, and simple maintainability without the overhead of heavy frameworks.

## Features

- **Modern Luxury Design:** Tailored color palette, glassmorphism elements, and soft shadows.
- **Scroll Animations:** Fluid reveal animations powered by `IntersectionObserver`.
- **Interactive Before & After Slider:** Custom-built draggable comparison slider.
- **Masonry Gallery:** Responsive image grid with a custom lightbox.
- **Testimonial Carousel:** Smooth swipeable/clickable review slider.
- **Responsive Architecture:** Mobile-first design perfectly adapted for all screen sizes.
- **SEO Optimized:** Semantic HTML, Meta tags, OpenGraph data, and LocalBusiness JSON-LD schema included.

## Technologies Used

- **HTML5:** Semantic structure.
- **CSS3:** Custom variables, Flexbox/Grid layouts, Keyframe animations.
- **Vanilla JavaScript (ES6+):** Component logic and interactive elements.
- **Fonts:** Playfair Display (Headings) & Manrope (Body) via Google Fonts.

## Deployment Instructions

This website is production-ready and can be deployed instantly to hosting platforms like Vercel, Netlify, or GitHub Pages.

### Deploying to Vercel

1. Push this repository to GitHub.
2. Log in to [Vercel](https://vercel.com/) and click **Add New Project**.
3. Import your GitHub repository.
4. Leave the Build Command and Output Directory fields **empty** (or default), as this is a static HTML site.
5. Click **Deploy**.

### Deploying to GitHub Pages

1. Push the code to a GitHub repository.
2. Navigate to your repository's **Settings** > **Pages**.
3. Under "Build and deployment", select **Deploy from a branch**.
4. Select the `main` branch and the `/ (root)` folder.
5. Click **Save**. Your site will be live shortly.

## Local Development

To run the site locally, simply open the `index.html` file in any modern web browser, or use a local development server like VS Code's Live Server extension for hot-reloading.

```bash
# Example using Python's built-in HTTP server
python -m http.server 8000
# Then visit http://localhost:8000 in your browser
```

## Folder Structure

```text
.
├── index.html          # Main HTML structure and content
├── README.md           # Documentation
└── assets/
    ├── css/
    │   └── style.css   # All custom styles and animations
    ├── js/
    │   └── script.js   # Interactive logic and DOM manipulation
    └── images/         # Local image directory (currently using Unsplash CDN)
```

## Credits

- Photography provided via Unsplash.
- Icons are inline SVG paths for maximum performance.
