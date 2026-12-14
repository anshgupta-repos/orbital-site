# Orbital 7046U Website

Official website for **Orbital 7046U**, an independent VEX Robotics team based in Collierville, Tennessee, under the Orbital STEM Foundation.

We design, build, and compete in VEX Robotics competitions with the goal of developing strong engineering skills and inspiring the next generation of STEM students.

## About the Team

Orbital 7046U is a student-led VEX team focused on high-level competition and continuous improvement. We compete in the VEX V5 Robotics Competition and document our robots, results, and season progress on this site.

## TO SEE OUR SITE
Go to https://anshgupta-repos.github.io/orbital-site/ to check out our site!

### Recent Highlights
- **2025–2026 (Pushback)** — Tennessee State Champions, Build Award, Worlds qualification
- **2026–2027 (Override)** — Active season with multiple robots and event awards

## Features
- **CONTACT SECTION CURRENTLY NOT WORKING** — Being fixed in next update!

- **Home page** — Team intro, mission & vision, season stats, interactive timeline, and sponsors
- **Robots page** — Season-by-season robot archive with expandable cards (About / Specs / Results), image galleries, and video embeds
- **Sponsors** — Tiered sponsor recognition (Platinum → Copper)
- **Responsive design** — Works on desktop and mobile with a collapsible navigation menu
- **Lightbox gallery** — Click robot images to view them full-size
- **Timeline selector** — Switch between current and past seasons

## Tech Stack

| Layer     | Technology             |
|-----------|------------------------|
| Markup    | HTML5                  |
| Styling   | CSS3 (custom)          |
| Scripting | Vanilla JavaScript     |
| Fonts     | Google Fonts (Inter)   |

Pure static site — no frameworks or build tools required.

## Project Structure

```
├── index.html              # Home page (About, Timeline, Sponsors, Contact)
├── robots.html             # Robot archive by season
├── sponsors.html           # Full sponsors page
├── style.css               # Main stylesheet
├── robots.css              # Robots page styles
├── robots.js               # Robots page interactivity
├── Orbital Logo/           # Team logo assets
├── Robot Images/           # Robot photos
├── Tournament Awards/      # Competition award photos
├── sponsors/               # Sponsor logo images
└── README.md
```

## Getting Started

1. Clone the repository:
   ```bash
   git clone https://github.com/YOUR_USERNAME/orbital-7046u.git
   cd orbital-7046u
   ```

2. Open `index.html` in a browser, or serve the folder with a local server:
   ```bash
   # Python
   python -m http.server 8000

   # Node
   npx serve .
   ```

3. Visit `http://localhost:8000`

Keep the folder structure intact so image paths resolve correctly.

## Customization

| What you want to change   | Where to edit                    |
|---------------------------|----------------------------------|
| Team name / branding      | `index.html`, `robots.html`, CSS |
| Timeline events           | Timeline sections in `index.html`|
| Robot cards               | `robots.html`                    |
| Sponsor logos / tiers     | `index.html` + `sponsors/` folder|
| Colors / typography       | `style.css` / `robots.css`       |

## Credits

Built and maintained by the students of **Orbital 7046U** / **Orbital STEM Foundation**.

© 2026 Orbital STEM Foundation

## License

This project is for the team’s official use. Feel free to use the structure as inspiration for your own team site. Please do not reuse team logos, sponsor logos, or competition photos without permission.
