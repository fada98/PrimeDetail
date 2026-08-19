# PrimeDetail

Premium automotive detailing landing page created as a frontend and UI/UX portfolio project. The concept presents a fictional detailing studio in Gdańsk, Poland through an editorial dark interface, believable before/after comparisons and a conversion-focused booking journey.

![PrimeDetail hero](screenshots/01-hero-desktop.png)

## Highlights

- Responsive desktop and mobile layouts
- Interactive before/after sliders with mouse, touch and keyboard support
- Service, process, pricing, testimonials, FAQ and booking sections
- Accessible navigation, form validation and semantic page structure
- Local optimized imagery with explicit dimensions to reduce layout shift
- SEO metadata, Open Graph image and legal pages
- Motion design powered by Framer Motion with reduced-motion support

## Portfolio views

| Services | Results |
| --- | --- |
| ![Services section](screenshots/02-services-desktop.png) | ![Results section](screenshots/03-results-desktop.png) |

| Pricing | Booking |
| --- | --- |
| ![Pricing section](screenshots/04-pricing-desktop.png) | ![Booking section](screenshots/05-booking-desktop.png) |

<p align="center">
  <img src="screenshots/06-mobile.png" alt="PrimeDetail mobile homepage" width="320" />
</p>

## Stack

- React 19 and TypeScript
- Vinext and Vite
- Tailwind CSS 4
- Framer Motion
- Lucide React
- ESLint and Node test runner

## Run locally

Requires Node.js 22.13 or newer.

```bash
npm install
npm run dev
```

Open the local URL printed in the terminal.

## Available scripts

```bash
npm run dev      # start the development server
npm run lint     # run ESLint
npm run build    # create a production build
npm test         # build and run rendered HTML checks
npm run start    # serve the production build
```

## Project structure

```text
app/          routes, metadata and global styles
components/   page sections, interactions and content data
public/       local images, icons and social preview
screenshots/  portfolio-ready desktop and mobile views
tests/        rendered HTML and accessibility contracts
```

## Notes

PrimeDetail is a fictional brand created for portfolio demonstration. Names, testimonials, contact details and pricing shown in the interface are sample content.
