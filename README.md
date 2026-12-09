# NeoTube

## Overview

NeoTube is a multi-page front-end concept for a next-generation video platform inspired by modern streaming services. It reproduces the core browsing experience of a video site, including a home feed, trending videos, music, gaming, sports, news, watch history, liked videos, and a "watch later" list, with a polished, animated interface. The content is written in French and the project is built with HTML, CSS, JavaScript, and Bootstrap.

## Project Objectives

- Design a complete, navigable video-platform interface across multiple themed pages.
- Practice layout, component reuse, and interaction design on a content-heavy product.
- Provide category-based browsing and client-side filtering of video cards.
- Deliver a responsive experience from wide desktop screens to mobile phones.

## Features

| Page | Description |
|------|-------------|
| `index.html` | Home feed with a mix of featured videos across technology, music, and education. |
| `tendances.html` | Trending videos. |
| `musique.html` | Music videos and live performances. |
| `gaming.html` | Gaming selection and top live games. |
| `sport.html` | Sports highlights and live events. |
| `actualites.html` | News videos by topic (politics, economy, technology, health, climate, and more). |
| `historique.html` | Viewing history. |
| `liked.html` | Liked videos. |
| `watchlater.html` | "Watch later" list with discovery suggestions. |

Interactive behavior implemented in `js/main.js` includes:

- Sidebar navigation and filtering of videos by sidebar category (`filterVideosBySidebar`).
- Tag chips that filter videos by tag (`filterVideosByTag`).
- Header actions: menu, search, create, notifications, and user menu handlers.
- A demonstration modal (`showDemoModal`) for actions that are not wired to a back end.
- Animated background particles (`createParticles`) and 3D tilt effects on cards that react to the mouse.

## Technologies Used

| Technology | Usage |
|------------|-------|
| HTML5 | Nine content pages |
| CSS3 | Custom theme, animations, and responsive rules (`css/styles.css`) |
| JavaScript (ES6) | Filtering, header actions, particles, card effects (`js/main.js`) |
| Bootstrap 5.3 (CDN) | Layout utilities and components |
| Font Awesome 6.4 (CDN) | Icons |

## UI/UX Design

- A familiar video-platform layout: top header, collapsible sidebar, and a grid of video cards.
- Category chips for quick content filtering without page reloads.
- Subtle motion (particles, tilt on hover) to give the interface depth.
- Consistent navigation shared across all pages.

## Project Architecture

NeoTube is a static multi-page website. Every page shares the same stylesheet and script:

```
*.html          ->  one page per section of the platform
css/styles.css  ->  shared theme and responsive layout
js/main.js      ->  shared interactions for all pages
```

There is no back end; video data is written directly in the HTML, and thumbnails are loaded from remote URLs.

## Installation

```bash
git clone https://github.com/dhiasaied/NeoTube.git
cd NeoTube
```

No dependencies need to be installed.

## Getting Started

Open `index.html` in a modern browser, or start a local server:

```bash
python -m http.server 8000
```

Then visit `http://localhost:8000`.

## Project Structure

```
NeoTube/
├── index.html
├── tendances.html
├── musique.html
├── gaming.html
├── sport.html
├── actualites.html
├── historique.html
├── liked.html
├── watchlater.html
├── css/
│   └── styles.css
└── js/
    └── main.js
```

## Configuration

No configuration is required. An internet connection is needed for Bootstrap, Font Awesome, and the remotely hosted thumbnails.

## Screenshots & Preview

No screenshots are currently included in the repository. Run the project locally as described in [Getting Started](#getting-started) to preview it.

## Video Presentation

No video presentation is currently available for this project.

## Performance & Optimization

- Static pages with no framework runtime or build step.
- A single shared stylesheet and script, cached by the browser across pages.
- Client-side filtering that updates the grid without reloading the page.

## Responsive Design

The stylesheet defines breakpoints at `1100px`, `768px`, `700px`, and `500px`, and every page declares a responsive viewport, so the grid and sidebar adapt from large desktops to mobile phones.

## Security

- The project is static and does not collect, store, or transmit user data.
- Buttons that would require an account (create, notifications, user menu) open a demonstration modal instead of performing real actions.

## Future Improvements

- Add a video player page and real video playback.
- Load video data from a JSON file or an API instead of hard-coded HTML.
- Implement authentication and persistent history, likes, and watch-later lists.
- Add screenshots and a demo video to the repository.

## Author

**Dhia Eddine Saied**

- GitHub: [@dhiasaied](https://github.com/dhiasaied)
- LinkedIn: [saied-dhia](https://www.linkedin.com/in/saied-dhia/)

## License

No license file is currently included in this repository. All rights are reserved by the author unless a license is added.
