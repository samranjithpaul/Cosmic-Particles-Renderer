# 🌌 Cosmic-Particles-Renderer

<div align="center">

An immersive, cinematic 3D web experience that visualizes real astronomical data in an interactive environment.

<br/>

**[Live Demo](#)** • **[Documentation](#getting-started)** • **[Report Bug](#)** • **[Request Feature](#)**

</div>

---

## ✨ Overview

**Cosmic-Particles-Renderer** is a cinematic, interactive 3D starfield built using **React Three Fiber**, **Three.js**, and **Framer Motion**.

The project visualizes real astronomical data with custom rendering logic, dynamic lighting, and precise spatial mapping.

It demonstrates:

- High-performance **WebGL rendering**  
- **Coordinate transformation** pipelines  
- Real-time **particle + light animation**  
- Immersive **data-driven UX**  
- Optimized 3D performance on mobile and desktop  

---

## 🧭 Concept

This project converts real star catalog data into an **interactive scientific visualization**.

- **Rendering Layer:** Stars are positioned using astronomical coordinates.  
- **Interaction Layer:** Clicking a star reveals a data-driven description.  
- **Analytical Layer:** Stars are classified by luminosity, spectral class, and physical behavior.  
- **Cinematic Layer:** Particle systems, glow effects, and camera transitions improve clarity and immersion.

---

## 🌠 The Constellation

Each star is based on a real celestial object and includes a **technical, scientific summary** relevant to visualization.

| Star        | Astronomical Meaning | Scientific Purpose in Project |
|-------------|----------------------|-------------------------------|
| **Arcturus** | K1.5III red giant; high proper motion | Demonstrates giant-star rendering and warm-light calibration. |
| **Canopus**  | F0Ib supergiant; navigational reference | Highlights long-distance scaling and high-luminosity falloff. |
| **Sirius**   | A1V + white dwarf binary; brightest visible star | Tests max emissive intensity and binary behavior. |
| **Vega**     | A0V; photometric standard star | Ensures spectral-color accuracy and white-temperature calibration. |
| **Rigel**    | B8Ia blue supergiant | Shows high-energy bloom and cold-star coloration. |
| **Betelgeuse** | M2Iab red supergiant; variable | Implements variable brightness simulation. |
| **Altair**   | A7V; rapid rotator with equatorial bulge | Demonstrates rotation-based distortion. |
| **Aldebaran** | K5III giant | Depth-mapping and foreground warm-giant rendering. |
| **Procyon**  | F5IV–V binary system | Multi-object spatial mapping. |

---

## 🧩 Coordinate Mapping

Real RA/Dec coordinates are transformed into normalized 3D scene positions:

| Star         | Real RA / Dec     | Project Coordinates `(x, y, z)` |
|--------------|-------------------|----------------------------------|
| Arcturus     | 14h 15m / +19°    | (4.88, 1.24, -11.48)             |
| Canopus      | 06h 24m / -52°    | (1.8, -11.0, -7.28)              |
| Sirius       | 06h 45m / -16°    | (4.64, -1.16, -9.36)             |
| Vega         | 18h 37m / +38°    | (-5.12, 6.72, 10.6)              |
| Rigel        | 05h 14m / -8°     | (2.92, -0.68, -13.84)            |
| Betelgeuse   | 05h 55m / +7°     | (3.36, 0.52, -11.16)             |
| Altair       | 19h 51m / +8°     | (-11.16, 1.04, 5.48)             |
| Aldebaran    | 04h 36m / +16°    | (6.08, 1.12, -4.92)              |
| Procyon      | 07h 39m / +5°     | (6.72, 0.36, -5.8)               |

---

## 🧠 How Coordinates Were Created


1. **Collect Data:** Gather real RA (hours), Dec (degrees), and Distance (light years).
2. **Convert to Radians:**
   ```js
   RA_radians = (RA_hours / 24) * 2 * Math.PI;
   Dec_radians = (Dec_degrees * Math.PI) / 180;
   ```
3. **Convert to Cartesian:**
   ```js
   x = distance * Math.cos(Dec_radians) * Math.cos(RA_radians);
   y = distance * Math.sin(Dec_radians);
   z = distance * Math.cos(Dec_radians) * Math.sin(RA_radians);
   ```
4. **Normalize & Scale:** Scale so all stars fit nicely in a cube of ±15 units.
5. **Artistic Adjustments:** Rotate and tweak for cinematic composition, avoiding overlap.
6. **Review in 3D:** Ensure emotional “rightness” and balance.
7. **Save:** Results exported to `stars.json` for use in the app.

This pipeline preserves scientific accuracy while maintaining visual clarity.

---

## 💫 Visual Behavior (Technical)

| Star        | Visual Behavior       | Technical Purpose |
|-------------|------------------------|-------------------|
| Arcturus    | Soft warm glow         | Warm-spectrum calibration |
| Canopus     | High-luminosity flicker | Testing curve falloff |
| Sirius      | Maximum brightness pulse | Intensity modeling |
| Vega        | Stable shimmer         | Spectral baseline |
| Rigel       | Blue radiance          | Cold-star emissive rendering |
| Betelgeuse  | Orange-red pulsing     | Variable-star simulation |
| Altair      | Rotational shimmer     | Motion-based distortion |
| Aldebaran   | Constant warm light    | Foreground stability testing |
| Procyon     | Subtle pulse           | Binary-system baseline |

---

## ✨ Features

- 🎬 **Cinematic Intro Scene**  
- ⭐ **Interactive 3D Starfield**  
- 🔗 **Constellation Line Rendering**  
- 🎆 **Final Visualization Scene**  
- 📊 **Data-Driven Star Descriptions**  
- 📱 **Responsive & Mobile-Optimized**  
- 🎨 **Post-processing Effects (Bloom, Vignette)**  
- 🎧 **Spatial Audio Support**  
- 🎯 **Optimized Touch Controls**  

---


## 🚀 Quick Start

### Prerequisites

- **Node.js** 18.0+
- **npm** or **yarn**

### Installation

1. **Clone the repository:**
   ```bash
   git clone https://github.com/samranjithpaul/stellar-love.git
   cd stellar-love
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Add audio files** (optional but recommended):
   - Place `ambient.mp3` in `public/audio/`
   - Place `click.mp3` in `public/audio/`
   > App falls back to generated audio if files are missing.

4. **Run the development server:**
   ```bash
   npm run dev
   ```

5. **Open your browser:**  
   Visit [http://localhost:3000](http://localhost:3000)

---

## 🎨 Customization

### Personalize Star Data

Edit `data/stars.json`:

```json
{
  "id": 1,
  "name": "Your Memory Name",
  "message": "Your personalized message here...",
  "image": "/images/your-image.jpg",
  "position": { "x": -2, "y": 1, "z": -3 }
}
```

**Options:**

- ✏️ Change star names
- 💬 Write your own messages
- 📍 Adjust 3D position (x, y, z)
- 🖼️ Add custom image URLs

### Color Themes

- Main theme: `#a855f7` (purple) in `Starfield.tsx`
- Clicked star: `#ffd700` (gold)
- Text glow: Edit in `globals.css`

### Secret Constellation

- Default: stars 1, 3, 5 in order
- Change logic in `app/page.tsx`

---

## 📱 Mobile Support

- ✅ Touch controls
- ✅ Optimized particles
- ✅ Responsive layout
- ✅ Mobile rendering

---

## 🛠️ Tech Stack

| Technology                       | Purpose                          |
|-----------------------------------|----------------------------------|
| [Next.js 16](https://nextjs.org/) | React framework (SSR)            |
| [Three.js](https://threejs.org/)  | 3D rendering                     |
| [@react-three/fiber](https://docs.pmnd.rs/react-three-fiber) | React/Three.js bridge |
| [@react-three/drei](https://github.com/pmndrs/drei) | Helpers for react-three-fiber |
| [@react-three/postprocessing](https://github.com/pmndrs/postprocessing) | Effects |
| [Framer Motion](https://www.framer.com/motion/) | Animations                    |
| [TailwindCSS](https://tailwindcss.com/) | Utility CSS                   |
| [Howler.js](https://howlerjs.com/) | Audio management                |
| [TypeScript](https://www.typescriptlang.org/) | Type safety                  |

---

## 📂 Project Structure

```
stellar-love/
├── app/
│   ├── layout.tsx          # Root layout and metadata
│   ├── page.tsx            # Main page orchestration
│   └── globals.css         # Global styles
├── components/
│   ├── IntroScene.tsx      # Intro scene
│   ├── Starfield.tsx       # 3D starfield
│   ├── StarModal.tsx       # Star message modal
│   ├── FinaleScene.tsx     # Finale scene
│   └── ThankYouScene.tsx   # Thank you scene
├── data/
│   └── stars.json          # Star data
├── hooks/
│   └── useAudio.ts         # Audio hook
└── public/
    └── audio/              # Audio files
```

---

## 🎬 Scene Flow

### Intro Scene
- 6-second animated entry  
- Particle field + fade transition  

### Starfield Scene
- Interactive exploration  
- Star nodes with modal info  
- Auto-connecting constellation lines  

### Finale Scene
- Data visualization summary  
- Cinematic closing render  

### Thank You Scene
- Completion message  
- Restart option  

---

## 🚀 Deployment

### Production Build

```bash
npm run build
npm start
```

### Deploy to Vercel (Recommended)

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/samranjithpaul/stellar-love)

Or via CLI:
```bash
npm install -g vercel
vercel
```

### Other Platforms

- **Netlify** – Automatic CI/CD
- **Railway** – Simple deployment
- **AWS Amplify** – Cloud
- **Docker** – Containerized

---

## 💡 Usage Tips

- **Secret Constellation:** Click stars 1, 3, 5 in order (see console)
- **Custom Constellations:** Adjust positions for names or shapes
- **Performance:** Lower star count in `Starfield.tsx` for low-end devices
- **Animations:** Tune timings in components
- **Audio:** Add your own files for a unique touch

---

## 🐛 Troubleshooting

### Build Errors

- Ensure all dependencies are installed: `npm install`
- Clear cache: `rm -rf .next node_modules && npm install`

### Audio Issues

- Check browser console for errors
- Place files in `public/audio/`
- Fallback audio works if missing

### Stars Not Clickable

- Check console for Three.js errors
- Verify WebGL support
- Try another browser

### Performance

- Lower particle count in `Starfield.tsx` (see line 28)
- Disable post-processing if needed

For more, see [TROUBLESHOOTING.md](./TROUBLESHOOTING.md)

---

## 🤝 Contributing

Contributions welcome!

1. Fork the repository
2. `git checkout -b feature/AmazingFeature`
3. `git commit -m 'Add some AmazingFeature'`
4. `git push origin feature/AmazingFeature`
5. Open a Pull Request

---

## 📝 License

Personal gift — feel free to use or remix.

---

## 🙏 Acknowledgments

- Built using modern web technologies  
- Inspired by scientific visualization techniques  
- Thanks to the developers of Three.js, React, and the WebGL ecosystem  

---

## 📞 Contact & Support

- **GitHub:** https://github.com/samranjithpaul  
- **Issues:** https://github.com/samranjithpaul/stellar-love/issues  

---

<div align="center">

Made with precision, astronomy, and modern web technologies.  
<br/>  
⭐ If you find this project useful, consider starring the repository!

</div>
