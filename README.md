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
- Formspree integration for real enquiry delivery after configuration.
- Submission loading, success, and error states, plus a honeypot spam-trap field.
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

## Contact form setup

1. Create a form in [Formspree](https://formspree.io/) and set its recipient to your intended inbox in the Formspree dashboard.
2. Complete any recipient verification required by Formspree.
3. Copy the form ID from the Formspree endpoint (the part after `/f/`).
4. In Vercel, open **Project → Settings → Environment Variables** and add `VITE_FORMSPREE_FORM_ID` with that form ID for Production, Preview, and Development as appropriate.
5. For local testing, create an untracked `.env.local` file containing `VITE_FORMSPREE_FORM_ID=your_form_id`.
6. Redeploy the Vercel project after changing environment variables. Send a real test enquiry and confirm it arrives in the configured inbox before treating the form as production-ready.

The `.env.local` file is ignored by Git. Do not commit it or share account credentials.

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
- The contact form uses Formspree to deliver enquiries after the Formspree form ID is configured in the Vercel environment variables. Until that setup is complete, the form displays a configuration message and does not claim that an enquiry was sent.
- The public Vite variable `VITE_FORMSPREE_FORM_ID` is a Formspree form identifier, not an API secret. Configure the recipient email privately in the Formspree dashboard; never put an email password or private API key in frontend code.
- Replace sample clinic information and obtain permission for any real staff photos or testimonials before using this as a real clinic website.

## License

This repository is provided as a portfolio/learning project. Add a license if you plan to distribute or reuse the code under specific terms.
