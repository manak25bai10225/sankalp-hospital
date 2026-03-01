# 🏥 Sankalp Hospital — 3D Anti-Gravity Medical Website

An immersive, zero-gravity 3D web experience for **Sankalp Hospital, Agra** — featuring a live Three.js animated background, holographic UI sections, and a full hospital showcase.

## 🌐 Live Demo
> Deploy on GitHub Pages or any static host — see instructions below.

---

## ✨ Features

- **3D Background** — Starfield, DNA helix, orbiting rings, nanoparticles via Three.js
- **Home Hero** — Orbiting ring animation with floating HUD chips ("Vitals: Normal", "Nanotech: Active")
- **About** — 4 glassmorphism holographic cards + clinic interior panorama
- **Doctors** — Holographic side-by-side cards for Dr. Reetesh Bansal & Dr. Anshu Agarwal with portrait photos, stats, and tags
- **Services** — "Constellation of Care" — 6 colored sphere cards (hover/click to explore)
- **Reviews** — Floating speech-bubble patient testimonials
- **Contact** — Futuristic dark grid map of Sikandra, Agra with glowing pin + contact panel + ₹200 fee card

## 🏥 About the Hospital

**Sankalp Hospital**  
V.S. Tower, Sector-3A, Sikandra, Agra — UP  
📞 +91 97601 60555 | ✉️ reeteshbansal@yahoo.com

**Doctors:**
- **Dr. Reetesh Bansal** — MBBS, MD — General Physician & Diabetologist (13+ years)
- **Dr. Anshu Agarwal** — MBBS, MS — Gynaecologist & Obstetrician (7+ years)

---

## 🚀 Running Locally

```bash
# Clone the repo
git clone https://github.com/YOUR_USERNAME/sankalp-hospital.git
cd sankalp-hospital

# Serve locally (Python)
python3 -m http.server 8899
# Open: http://localhost:8899
```

No build step needed — pure HTML + CSS + Three.js (via CDN) + Tailwind (via CDN).

## 📦 Tech Stack

| Layer | Technology |
|---|---|
| 3D Engine | [Three.js](https://threejs.org/) (CDN) |
| Styling | Vanilla CSS + [Tailwind CSS](https://tailwindcss.com/) (CDN) |
| Fonts | Google Fonts — Space Grotesk, Outfit |
| Icons | Material Symbols Outlined |
| No build tool | Pure HTML/CSS/JS |

## 🌍 Deploy on GitHub Pages

1. Go to your repo **Settings → Pages**
2. Set **Source → Deploy from a branch**
3. Select `main` branch and `/ (root)` folder
4. Click **Save** — your site will be live at `https://YOUR_USERNAME.github.io/sankalp-hospital`

---

© 2024 Sankalp Hospital, Agra
