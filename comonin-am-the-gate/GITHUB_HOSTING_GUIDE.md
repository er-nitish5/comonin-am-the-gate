# Hosting "Comonin am the GATE" on GitHub Pages (Step-by-Step Guide)

Your project folder (`comonin-am-the-gate`) is **100% static** (pure HTML, CSS, JavaScript, and SVG with zero build steps). Once hosted on **GitHub Pages**, you and your friend will get a permanent HTTPS link (for example, `https://yourusername.github.io/comonin-am-the-gate/`) that also installs as an **offline app (PWA)** on Android, iPhone, and desktop browsers!

---

## Option 1: Easiest Method — Upload Directly via GitHub Website (No Git Installation Needed)

Since you already have a GitHub account, this takes about **3 minutes**:

### Step 1: Create a New Repository on GitHub
1. Log in to **[github.com](https://github.com)** and click the **`+`** icon (top right) → **New repository**.
2. **Repository name:** `comonin-am-the-gate` *(or any clean name without spaces)*.
3. **Visibility:** Choose **Public** *(free GitHub accounts get free GitHub Pages hosting on Public repos; your personal notes/progress are still stored privately only on your own device's browser `localStorage`)*.
4. Leave "Add a README" unchecked (or checked—doesn't matter), then click **Create repository**.

### Step 2: Upload All Project Files (Keep the Exact Folder Structure!)
1. On your new empty repository page, click **uploading an existing file** (or **Add file → Upload files**).
2. Open File Explorer on your computer and go to:
   `Desktop\Anti gravity\comonin-am-the-gate\`
3. **Select ALL items inside** `comonin-am-the-gate` (`index.html`, `styles.css`, `app.js`, `sw.js`, `manifest.webmanifest`, `README`/`GITHUB_HOSTING_GUIDE.md`, and the `assets/` and `data/` folders) and **drag & drop them all together** into the GitHub upload area.
   > ⚠️ **Important:** Drag the **contents** of `comonin-am-the-gate` (so `index.html` is at the top root of your repository, along with `data/` and `assets/` folders intact). Do **not** upload individual files inside `data/` loose into the root!
4. Wait for all 12 files to finish uploading, enter a commit message like `Initial upload of Comonin am the GATE`, and click **Commit changes**.

### Step 3: Turn On GitHub Pages
1. In your GitHub repository, click **Settings** (top tab).
2. In the left sidebar, click **Pages** (under *Code and automation*).
3. Under **Build and deployment → Source**, select **Deploy from a branch**.
4. Under **Branch**, select **`main`** and folder **`/ (root)`**, then click **Save**.
5. Wait **1–2 minutes** and refresh the Settings → Pages screen. A banner will appear at the top:
   > **"Your site is live at `https://<your-github-username>.github.io/comonin-am-the-gate/`"**

---

## Option 2: Using GitHub Desktop (Best If You Plan to Update Often)
1. Download and sign in to **[GitHub Desktop](https://desktop.github.com/)**.
2. Click **File → Add local repository**, browse to `Desktop\Anti gravity\comonin-am-the-gate`, and click **Create a repository** if prompted.
3. Click **Publish repository** (keep Public checked), then enable **Settings → Pages → `main` / `/ (root)`** on GitHub.com as in Step 3 above.

---

## Using It While Travelling (Offline PWA Install)
Once you open your live `https://<username>.github.io/...` URL on your phone:
* **Android (Chrome / Edge):** Tap the **⋮ menu → Add to Home screen / Install app**.
* **iPhone / iPad (Safari):** Tap the **Share icon (↑) → Add to Home Screen**.
* After opening once online, the built-in Service Worker (`sw.js`) caches every syllabus module, mind map, PYQ, and mock test offline — so it works in **flights, metro tunnels, or low-network offices**!
* **Syncing Between Office PC & Phone:** Click **📊 Vault** in the top right → **Export Backup (.json)** to save your progress/notes, and **Import Backup (.json)** on your other device.
