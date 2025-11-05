## Netflix Clone (React + Vite)

A Netflix-inspired UI built with React and Vite. Browse hero banners, title rows, and a simple player page with a clean, responsive layout and reusable components.

### Preview
- Navbar with profile and search icons
- Hero section with background and title image
- Rows of title cards (static data)
- Player page mockup
- Firebase database for onboarding users

### Tech Stack
- React 18
- Vite
- CSS (component-scoped styles)

### Getting Started
1) Install dependencies
```
npm install
```
2) Start the development server
```
npm run dev
```
3) Open the app
```
http://localhost:5173
```

### Available Scripts
- `npm run dev`: Start Vite dev server with HMR
- `npm run build`: Production build
- `npm run preview`: Preview the production build locally
- `npm run lint`: Run ESLint

### Project Structure
```
netflix/
  public/
    background_banner.jpg
    netflix_favicon.ico
  src/
    assets/
      cards/              # Card images and Cards_data.js
      *.png/*.svg/*.jpg   # Icons and artwork
    components/
      Navbar/             # Top navigation bar
      TitleCards/         # Horizontal scroll row of cards
      Footer/             # Footer with links/socials
    pages/
      Home/               # Landing page sections
      Login/              # Login screen UI
      Player/             # Simple player mock UI
    App.jsx               # Routes and layout
    main.jsx              # App bootstrap
    index.css             # Global styles
```

### Data & Media
- Static card data: `src/assets/cards/Cards_data.js`
- Images and icons live under `src/assets` and `public`.

### Notes
- This is a UI clone. No real authentication or streaming.
- If you change asset paths or filenames, update references in components accordingly.

### License
MIT
