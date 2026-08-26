# 🥛 Amul Kool Interactive Experience & 3D Fluid Scroll Website

An Apple-grade interactive 3D fluid scroll animation experience for **Amul Kool**, featuring 240 high-definition frames, smooth scroll scrubbing, transparent navigation bar, flavor spectrum, nutrition matrix, live store locator, and shopping cart.

![Amul Kool](public/frames/ezgif-frame-240.jpg)

---

## 🚀 Features

- **240-Frame Fluid Scroll Animation**: High-DPI canvas renderer with velocity-interpolated 60fps frame scrubbing.
- **Dynamic Brand Hero Overlay**: Centered/Top brand heading and *"THE TASTE OF INDIA"* badge that smoothly fades away at 30% scroll progress.
- **Frosted Glass Navigation Bar**: Pinned transparent navigation bar with smooth section scrolling and active section tracking.
- **Flavors Spectrum Showcase**: Interactive flavor cards (*Royal Rose*, *Kashmiri Kesar*, *Green Elaichi*, *Rich Badam*, *Kool Cafe*) with direct *"Add to Cart"* triggers.
- **Nutritional Excellence**: Macro nutrients overview (8.2g Protein, 280mg Calcium, Vit B12 & A) + milk vs. carbonated soda comparison table.
- **Amul Quality Standards**: Farmer cooperative foundation, continuous cold-chain assurance, and natural aroma extracts.
- **Live Store Locator**: City Hub selector (Mumbai, Delhi, Ahmedabad, Bengaluru, Kolkata, Chennai, Hyderabad, Pune) with live delivery ETA.
- **Variety & Party Packs**: Assorted 6-pack, 12-pack, and duo packs.
- **Slide-Over Cart Drawer**: Live item count, price calculations, and celebration confetti on checkout.

---

## 🛠️ Tech Stack

- **Framework**: HTML5, Vanilla JavaScript (ES Modules), Modern CSS3
- **Bundler**: Vite
- **FX**: Canvas Confetti, FontAwesome 6 Icons, Google Fonts (`Outfit`, `Plus Jakarta Sans`, `Syne`)
- **Deployment**: Vercel Ready (`vercel.json`)

---

## 💻 Local Development

1. **Clone the repository**:
   ```bash
   git clone https://github.com/upadhyayshivam303722/Amul-Kool-Website-.git
   cd Amul-Kool-Website-
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Start local dev server**:
   ```bash
   npm run dev
   ```
   Open [http://localhost:5173](http://localhost:5173) in your browser.

4. **Build for production**:
   ```bash
   npm run build
   ```

---

## ☁️ Deploy to Vercel

### Option A: Via Vercel Dashboard (Easiest)
1. Go to [vercel.com](https://vercel.com) and log in.
2. Click **"Add New Project"** and import the GitHub repository: `upadhyayshivam303722/Amul-Kool-Website-`.
3. Vercel will automatically detect **Vite** with the following presets:
   - **Framework Preset**: `Vite`
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
4. Click **Deploy**. Your site will be live in seconds!

### Option B: Via Vercel CLI
```bash
npm install -g vercel
vercel
```

---

## 📄 License

© 2026 Amul India. Gujarat Cooperative Milk Marketing Federation Ltd. (GCMMF), Anand, Gujarat, India.
