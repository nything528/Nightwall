NIGHTWALL — STARTER WEBSITE
===========================

This is a simple, responsive, static wallpaper website for a free-download launch.

FILES
- index.html       Main website
- style.css        Design and responsive layout
- wallpapers.js    Your wallpaper catalogue
- app.js           Search, category filters and download links
- images/          Put your own wallpaper image files here

HOW TO ADD A WALLPAPER
1. Copy your image into the images folder.
2. Open wallpapers.js.
3. Add an object inside the wallpapers array, for example:

{
  title: "Midnight Ridge",
  category: "Nature",
  image: "images/midnight-ridge.jpg",
  alt: "Mountain ridge under a starry sky",
  downloadName: "nightwall-midnight-ridge.jpg"
}

4. Save and refresh the website.

IMPORTANT SECURITY NOTES
- This starter has no public upload form or admin login. That is intentional:
  client-side-only admin passwords are not secure.
- Only publish images you own or are licensed to distribute.
- Before public launch, serve the site over HTTPS and configure hosting access
  controls. Keep an offline backup of original photos and website files.
- Replace hello@nightwall.example with an email address you control.
- Add your actual Privacy Policy, Terms of Use and Copyright Policy before launch.
- Google Fonts are loaded from Google Fonts; remove the @import in style.css
  if you prefer not to make that third-party request.
- This is a front-end starter, not a deployed website and not a security audit.

LOCAL PREVIEW
Open index.html in a modern browser. For hosting, upload the contents of this
folder to a static website host that supports HTTPS.
