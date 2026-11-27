# Nidhi & Kundan · Digital Wedding Invitation 💍✨

A digital wedding invitation web application celebrating the wedding of **Nidhi & Kundan** on **02 February 2027** in Belagavi, Karnataka.

Built with **React**, **Tailwind CSS**, and **Framer Motion**, featuring custom animations, interactive photo galleries, background shehnai/flute music, event schedules, map directions, and direct Google Form RSVP integration.

---

## ✨ Features

- **Interactive Curtain Reveal**: Classic royal navy curtain opening animation with couple's monogram and background music (*Jashn-E-Bahaaraa Flute*).
- **Auspicious Blessing Header**: Traditional Lord Ganesha emblem with sacred invocations and blessings from grandparents.
- **Hero & Countdown Timer**: Elegant typography with couple and parents' names, venue details, and a real-time countdown to February 2, 2027 (5:30 PM IST).
- **Our Love Story**: Editorial timeline tracing the couple's journey from schoolmates in 2011 to life partners.
- **"Frames from our world" Photo Carousel**: Interactive, swipeable bento gallery carousel featuring high-resolution photos.
- **Wedding Schedule & Events**:
  - *Arrival* · 01 Feb
  - *Sundowner Sangeet* · 01 Feb (5:30 PM)
  - *Carnival & Brunch Party* · 02 Feb (10:00 AM)
  - *Kundan ki Baraat* · 02 Feb (3:00 PM)
  - *Varmala & Vows* · 02 Feb (4:30 PM)
  - *Wedding / The Sacred Promise* · 02 Feb (5:30 PM)
  - *(Optional `/rituals` route for pre-wedding rituals: Ring Ceremony, Phool, Paath, Geet)*
- **Travel & Stay**: Direct Google Maps navigation link to *Fairfield by Marriott Belagavi*.
- **Family Invitations**: Traditional heartfelt welcome cards from both families.
- **Google Form RSVP Integration**: One-click RSVP button that directly opens the couple's dedicated Google Form in a new tab.

---

## 📁 Project Structure

```text
nidhikundaninvi/
├── frontend/
│   ├── public/
│   │   ├── audio/
│   │   │   └── jashn-e-bahaaraa-flute.mp3   # Background audio track
│   │   ├── images/
│   │   │   ├── ganesh.png                   # Auspicious Ganesha emblem
│   │   │   ├── hero-artwork.jpg             # Couple hero artwork
│   │   │   ├── logo.jpg                     # Monogram emblem
│   │   │   ├── first-photo.jpg              # Gallery photo 1
│   │   │   ├── proposal-era.jpg             # Gallery photo 2
│   │   │   ├── golden-hour.jpg              # Gallery photo 3
│   │   │   ├── dancing-into-forever.jpg     # Gallery photo 4
│   │   │   ├── favourite-memory.jpg         # Gallery photo 5
│   │   │   └── story-portrait.jpg           # Love story portrait
│   │   └── index.html                       # HTML entry shell with OpenGraph meta
│   ├── src/
│   │   ├── components/ui/                   # UI components (carousel, button, etc.)
│   │   ├── App.js                           # Main wedding invite application
│   │   ├── App.css                          # Royal invitation custom styles
│   │   ├── index.js                         # React DOM mount point
│   │   └── index.css                        # Tailwind & base styling
│   ├── package.json                         # Dependencies & scripts
│   ├── tailwind.config.js                   # Tailwind CSS styling configuration
│   └── craco.config.js                      # Craco build configuration
├── .gitignore                               # Git ignore configuration
└── README.md                                # Project documentation
```

---

## 🚀 Getting Started

### Prerequisites

- **Node.js** (v18 or higher recommended)
- **npm** or **Yarn**

### Installation

1. Clone or navigate to the repository:
   ```bash
   cd nidhikundaninvi/frontend
   ```

2. Install dependencies:
   ```bash
   npm install --legacy-peer-deps
   # or with yarn:
   corepack yarn install
   ```

### Development

To start the local development server:
```bash
npm start
# or:
yarn start
```
Open [http://localhost:3000](http://localhost:3000) to view the invitation in your browser.

### Production Build

To create an optimized production build:
```bash
npm run build
# or:
yarn build
```
The compiled, minified bundle will be in `frontend/build/`.

---

## 🌐 Deployment

Because this is a 100% client-side React application with zero backend dependencies, it can be deployed for free on:

- **Vercel**: Import the GitHub repo and set the Root Directory to `frontend`.
- **Netlify**: Connect the GitHub repo with Base directory `frontend`, Build command `npm run build`, and Publish directory `build`.
- **GitHub Pages**: Build the project and deploy the `frontend/build` folder to the `gh-pages` branch.

---

## 💖 Credits & Blessings

With love and blessings from both families:
- **Nidhi** (D/O Vinod Kumar J & Vanita Vinod Kumar)
- **Kundan** (S/O Dinesh Kumar Jain & Harsha Dinesh Kumar)
