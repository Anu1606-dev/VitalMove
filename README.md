# VitalMove

A responsive physiotherapy and rehabilitation website built with React, Vite, JavaScript, and CSS. This frontend portfolio project presents a sample rehabilitation center, its services, care approach, team, and appointment enquiry experience.

**Live demo:** https://vitalmove-web.vercel.app  
**GitHub repository:** https://github.com/Anu1606-dev/VitalMove

## Pages

- **Home** — hero section, service categories, care approach, sample team profiles, testimonial carousel, and appointment call-to-action.
- **About Us** — sample clinic story, mission, vision, values, and rehabilitation approach.
- **Contact** — sample contact information and a client-side validated appointment enquiry form.

## Features

- Responsive layouts for desktop, tablet, and mobile.
- Client-side navigation using React Router.
- Interactive service category filters.
- Previous/next testimonial carousel.
- Contact form validation with field-level feedback.
- Accessible navigation labels and form status messaging.
- Font Awesome icons and Unsplash image assets.
- Vercel rewrite configuration for direct route visits and page refreshes.

## Tech stack

- React 18
- JavaScript (ES6+)
- Vite
- React Router
- CSS3
- Font Awesome

## Run locally

**Requirements:** Node.js and npm.

1. Clone the repository:

   ```bash
   git clone https://github.com/Anu1606-dev/VitalMove.git
   cd VitalMove
   ```

2. Install dependencies:

   ```bash
   npm install
   ```

3. Start the development server:

   ```bash
   npm run dev
   ```

4. Open the local URL shown in the terminal (Vite normally uses http://localhost:5173).

## Production build

Create an optimized production build:

```bash
npm run build
```

Preview the production build locally:

```bash
npm run preview
```

The generated static files are placed in the `dist` directory.

## Deployment

The project is deployed on Vercel and connected to this GitHub repository.

- **Build command:** `npm run build`
- **Output directory:** `dist`
- **Production branch:** `main`

Push changes to `main` to trigger a new production deployment. The `vercel.json` file configures rewrites so React Router routes such as `/about` and `/contact` also work when opened directly or refreshed.

## Demo content and limitations

This is a frontend demonstration project, not a real clinic website.

- Clinic address, phone number, email address, staff names, and profiles are fictional sample content.
- Testimonials are illustrative sample text, not verified patient reviews.
- The contact form validates entries in the browser and displays a confirmation message; it does **not** send, store, or process enquiries.
- Replace sample clinic information and obtain permission for any real staff photos or testimonials before using this as a real clinic website.

## License

This repository is provided as a portfolio/learning project. Add a license if you plan to distribute or reuse the code under specific terms.
