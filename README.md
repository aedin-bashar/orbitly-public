# Orbitly

Orbitly is a responsive Angular web app that shows how old you are across the solar system. Enter a date of birth and the app calculates your age on the Moon, Mercury, Venus, Earth, Mars, Jupiter, Saturn, Uranus, Neptune, and Pluto, plus Earth-based life stats like total days lived, estimated heartbeats, lunar cycles, and zodiac sign.

Live demo: [https://bashar.se/projects/orbitly/](https://bashar.se/projects/orbitly/)

## Screenshots

![Orbitly home screen](docs/screenshots/home.png)

![Orbitly results screen](docs/screenshots/results.png)

## Features

- Planetary age calculations for the Moon, Mercury, Venus, Earth, Mars, Jupiter, Saturn, Uranus, Neptune, and Pluto
- Shareable result URLs using `/results/:dob`
- Earth summary with age, days lived, estimated heartbeats, lunar cycles, and zodiac sign
- Planet cards with images, orbital periods, next planetary birthday, and short facts
- Runtime language switching for English, Swedish, and Arabic
- Arabic right-to-left layout support
- Dark and light themes saved in the browser
- Responsive layout for desktop and mobile screens

## Tech Stack

- Angular 21
- TypeScript
- Angular Router
- Angular signals
- Bootstrap 5
- PrimeNG DatePicker
- Font Awesome
- SCSS
- Runtime JSON translations

## Run Locally

Clone the repository:

```bash
git clone https://github.com/aedin-bashar/orbitly-public.git
cd orbitly-public
```

Install dependencies:

```bash
npm ci
```

Start the development server:

```bash
npm start
```

Open [http://localhost:4200](http://localhost:4200) in your browser.

## Build

Create a production build:

```bash
npm run build -- --configuration production
```

The compiled app is written to:

```text
dist/orbitly/browser/
```

## Project Structure

```text
src/
  app/
    core/
      models/          Planet and result interfaces
      services/        Age calculation, theme, and translation logic
    features/
      home/            Date selection view
      results/         Cosmic age results view
      not-found/       Fallback page
    shared/
      components/      Navbar, footer, calendar, cards, toggles, switchers
      pipes/           Translation and number formatting pipes
  styles/              Global SCSS, themes, and planet colors
public/
  i18n/                Translation files
  images/planets/      Planet images
docs/
  screenshots/         README screenshots
```

## What I Built

The main logic lives in `AgeCalculatorService`, which converts a birth date into Earth days and then maps that value to each planet's orbital period. The result page combines those calculations with translated labels, themed planet cards, and a shareable route so a specific birth date can be reopened directly.

The app also includes a small custom translation service instead of a heavier i18n dependency. It loads JSON files at runtime, stores the selected language in `localStorage`, and updates the document direction for Arabic.

## License

See [LICENSE](LICENSE) for details.
