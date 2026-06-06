# Recomp Protocol — Deploy Instructions

## Deploy to Vercel (5 minutes, free)

### Step 1 — Create a free Vercel account
Go to https://vercel.com and sign up (use GitHub login if you have one, otherwise email is fine).

### Step 2 — Upload this project
1. On your Vercel dashboard, click **"Add New Project"**
2. Click **"Upload"** (you don't need GitHub)
3. Drag and drop the entire `recomp-app` folder into the upload area
4. Click **Deploy**

That's it. Vercel will build and deploy automatically. You'll get a live URL like:
`https://recomp-app-xxxx.vercel.app`

---

## Add to your iPhone Home Screen

Once you have your live URL:

1. Open the URL in **Safari** (must be Safari, not Chrome, for full PWA support on iPhone)
2. Tap the **Share button** (box with arrow pointing up) at the bottom
3. Scroll down and tap **"Add to Home Screen"**
4. Name it **"Recomp"** and tap **Add**

The app will now appear on your home screen with a dark icon and open full-screen with no browser chrome — just like a native app.

---

## Add to Android Home Screen

1. Open the URL in **Chrome**
2. Tap the three-dot menu (top right)
3. Tap **"Add to Home screen"**
4. Tap **Add**

---

## Important: API Key

The AI Coach tab calls the Anthropic API. For the app to work after deployment,
you need to add your Anthropic API key to Vercel:

1. In your Vercel project, go to **Settings → Environment Variables**
2. Add: `REACT_APP_ANTHROPIC_KEY` = your API key
3. Redeploy

Get your API key at: https://console.anthropic.com

The free tier includes enough credits to use the coach heavily for months.
