# How to Deploy WVLNGTH

The easiest way to publish your website is using **Vercel** or **Netlify**. Both are free for personal projects and work perfectly with Vite + React.

## Option 1: Deploy with Vercel (Recommended)

1.  **Create a GitHub Account** (if you don't have one) at [github.com](https://github.com).
2.  **Push your code to GitHub**:
    *   Initialize a git repository in this folder (if you haven't already).
    *   Commit your changes.
    *   Create a new repository on GitHub.
    *   Push your code to the new repository.
3.  **Go to [vercel.com](https://vercel.com)** and sign up/login with GitHub.
4.  Click **"Add New..."** -> **"Project"**.
5.  Import your `wvlngth-audio-visualizer` repository.
6.  Vercel will automatically detect that it's a Vite project.
7.  Click **"Deploy"**.

Your site will be live in less than a minute!

## Option 2: Deploy with Netlify

1.  **Go to [netlify.com](https://netlify.com)** and sign up.
2.  **Drag and Drop**:
    *   Run `npm run build` in your terminal. This creates a `dist` folder.
    *   Drag the `dist` folder onto the Netlify dashboard "Sites" area.
    *   *Note: This is a manual upload. For automatic updates, connect Netlify to your GitHub repo similar to Vercel.*

## Option 3: Manual Build (for other hosting)

If you have your own web hosting (like Hostinger, GoDaddy, etc.):

1.  Run the build command:
    ```bash
    npm run build
    ```
2.  This creates a `dist` folder in your project.
3.  Upload the **contents** of the `dist` folder (index.html, assets folder, etc.) to your hosting server's `public_html` folder.
