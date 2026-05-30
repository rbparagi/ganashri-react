# 🌿 Ganashri Oil Merchant — React Website

---

## ✅ What You Need to Install (One Time Only)

### 1. Install Node.js
Node.js is the engine that runs React on your computer.

- Go to 👉 **https://nodejs.org**
- Click the big green **"LTS"** button (recommended version)
- Download and install it like any normal app
- Once installed, **restart your computer**

**To confirm Node.js is installed correctly**, open Terminal (Mac) or Command Prompt (Windows) and type:
```
node --version
```
You should see something like `v20.11.0` ✅

Also check npm is ready:
```
npm --version
```
You should see something like `10.2.0` ✅

---

## 🚀 How to Start the Website

---

### 🍎 Mac Instructions

#### Step 1 — Open Terminal
Press `Command + Space`, type **Terminal**, press Enter.

#### Step 2 — Go to the project folder
```
cd "Oil merchant/ganashri-react"
```
> 💡 Tip: Drag the `ganashri-react` folder directly into the Terminal window — it will fill in the full path automatically.

#### Step 3 — Install packages (First time only)
```
npm install
```
Takes about 30–60 seconds. You only need to do this **once**.

#### Step 4 — Start the website
```
npm run dev
```

#### Step 5 — Open in browser
Go to 👉 **http://localhost:5173**

Your website is now running! 🎉

#### Stop the website
Press `Ctrl + C` in the Terminal.

---

### 🪟 Windows Instructions

#### Step 1 — Open Command Prompt or PowerShell
Two options:
- Press `Windows key + R`, type `cmd`, press Enter
- **OR** press `Windows key`, search for **PowerShell**, press Enter

> 💡 Tip: You can also right-click the `ganashri-react` folder in File Explorer and choose **"Open in Terminal"** (Windows 11) — this skips Step 2 entirely.

#### Step 2 — Go to the project folder

First, find where your folder is saved. For example if it's on your Desktop:
```
cd "C:\Users\YourName\Desktop\Oil merchant\ganashri-react"
```
Replace `YourName` with your actual Windows username.

> 💡 Tip: Open File Explorer, navigate into the `ganashri-react` folder, click the address bar at the top — it shows the full path. Copy and paste it into the command with `cd` in front.

#### Step 3 — Install packages (First time only)
```
npm install
```
Takes about 30–60 seconds. You only need to do this **once**.

#### Step 4 — Start the website
```
npm run dev
```

#### Step 5 — Open in browser
Go to 👉 **http://localhost:5173**

Your website is now running! 🎉

#### Stop the website
Press `Ctrl + C` in the Command Prompt / PowerShell window.

---

### 💡 Shortcut for Both Mac & Windows — Use VS Code

If you have **Visual Studio Code** installed (free at https://code.visualstudio.com):

1. Open VS Code
2. Go to **File → Open Folder** → select the `ganashri-react` folder
3. Press `` Ctrl + ` `` (backtick) to open the built-in terminal
4. Run `npm install` (first time only), then `npm run dev`

This is the easiest method on both Mac and Windows. ✅

---

## 📁 Project Structure (What Each File Does)

```
ganashri-react/
│
├── src/
│   │
│   ├── data/
│   │   └── content.js        ⭐ EDIT ALL YOUR CONTENT HERE
│   │                            (phone numbers, prices, products, text)
│   │
│   ├── components/
│   │   ├── TopBar.jsx         → Phone numbers bar at the very top
│   │   ├── Navbar.jsx         → Navigation menu
│   │   ├── Hero.jsx           → Big video section at the top
│   │   ├── TrustStrip.jsx     → Scrolling text belt
│   │   ├── About.jsx          → "Our Story" section
│   │   ├── Products.jsx       → Oil products grid
│   │   ├── Process.jsx        → How we make the oil
│   │   ├── Quality.jsx        → Nutrition info
│   │   ├── WhyUs.jsx          → Why choose us cards
│   │   ├── Gallery.jsx        → Photo gallery
│   │   ├── Contact.jsx        → Contact form + info
│   │   ├── Footer.jsx         → Bottom footer
│   │   └── FloatingCTA.jsx    → Fixed Call / Order buttons
│   │
│   ├── styles/
│   │   └── globals.css        → All colours, fonts, animations
│   │
│   └── App.jsx                → Controls which sections appear
│
├── public/
│   └── images/                → All your photos and videos go here
│
├── package.json               → Project settings
└── vite.config.js             → Build settings
```

---

## ✏️ How to Edit Your Website

### Change phone numbers, address, prices, products
Open this one file:
```
src/data/content.js
```
Everything is labelled clearly. Save the file — the website updates instantly in the browser.

### Change colours or fonts
Open:
```
src/styles/globals.css
```
Edit the values inside `:root { }` at the top of the file.

### Add a new photo to the gallery
1. Drop the new photo into the `public/images/` folder
2. Open `src/data/content.js`
3. Add a new entry to the `galleryItems` array

### Add a new product
Open `src/data/content.js` and add a new item to the `products` array — copy the format of an existing one.

---

## 🌐 How to Put the Website Online

### Step 1 — Build the website
```
npm run build
```
This creates a `dist/` folder with the final website files.

### Step 2 — Upload to the internet
Upload the contents of the `dist/` folder to any web hosting service:

| Hosting | Cost | Link |
|---|---|---|
| **Netlify** | Free | https://netlify.com — drag & drop the `dist/` folder |
| **Vercel** | Free | https://vercel.com |
| **Hostinger** | Paid (~₹99/mo) | https://hostinger.in |
| **GoDaddy** | Paid | https://godaddy.com |

---

## ❓ Common Problems

| Problem | Mac Fix | Windows Fix |
|---|---|---|
| `npm: command not found` | Node.js not installed — visit nodejs.org | Same — install Node.js from nodejs.org |
| `Cannot find module` | Run `npm install` first | Same — run `npm install` first |
| Website not updating | Save the file — it auto-refreshes | Same |
| Port 5173 already in use | `npm run dev -- --port 3000` | Same command |
| `cd` command not working | Drag folder into Terminal | Copy path from File Explorer address bar |
| Build fails with `.DS_Store` error | Already fixed in `vite.config.js` | Not a Windows issue — won't happen |
| Permission denied error | `sudo npm install` | Run Command Prompt as Administrator |

---

## 📞 Need Help?
Call us: **+91 77953 85040**

---

*Built with React + Vite · Ganashri Oil Merchant, Banhatti, Karnataka*
