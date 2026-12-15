# RknoxMedia Website

Static, zero-backend agency website for **RknoxMedia** (Influencer Marketing, Talent Management, Content Production & Brand Strategy), built with pure HTML, CSS, and JavaScript for **GitHub Pages**.

## Files
- `index.html` — Semantic page structure & integrated Brand / Creator / General inquiry form
- `styles.css` — Responsive dark agency theme
- `app.js` — Client-side form modes, validation, direct email delivery, silent Google Form submission & WhatsApp pre-fill
- `.nojekyll` — Ensures clean GitHub Pages static serving

## Deploying to GitHub Pages
1. Push all files to a GitHub repository (`main` branch).
2. Open **Settings → Pages** in your repository.
3. Under **Build and deployment**, choose **Deploy from a branch** → `main` → `/ (root)` and click **Save**.
4. Your site will go live at `https://<your-username>.github.io/<repo-name>/`.

## Activating Direct Email Delivery (`rknoxmedia@gmail.com`)
Direct email delivery works via FormSubmit AJAX in `app.js` (`https://formsubmit.co/ajax/rknoxmedia@gmail.com`) with zero backend:
1. Once deployed to GitHub Pages, submit one test inquiry using the form on your live site.
2. Check **rknoxmedia@gmail.com** for an activation email from FormSubmit and click **Activate Form** (one-time step).
3. Every future submission from your website UI will arrive straight in `rknoxmedia@gmail.com`.

## Connecting Google Forms Silently (Without Opening Google Forms)
Your website takes all user input directly inside its own UI and can silently send submissions into a Google Form + Google Sheet in the background:
1. Create a Google Form with short-answer/paragraph fields matching:
   - Inquiry Type
   - Full Name
   - Email
   - WhatsApp / Phone
   - Brand / Handle
   - Service / Topic
   - Budget / Followers
   - Message
2. In your Google Form, click **Responses → ⋮ (three dots) → Get email notifications for new responses** (or link a Google Sheet).
3. Click **⋮ → Get pre-filled link**, fill dummy values, click **Get link**, and copy the URL.
4. From that URL:
   - Replace `/viewform?...` with `/formResponse` for `actionUrl` (e.g., `https://docs.google.com/forms/d/e/YOUR_FORM_ID/formResponse`).
   - Copy each `entry.XXXXXXXXX` parameter ID into `RKNOX_CONFIG.googleForm.entries` in `app.js`.
   - Change `enabled: false` to `enabled: true` in `RKNOX_CONFIG.googleForm`.
