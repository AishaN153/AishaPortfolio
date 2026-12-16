# Aisha Isaacs: portfolio website
Plain HTML, CSS and JavaScript. No build step, no account needed. **Almost everything you will ever change is in `js/content.js`.**

## Preview (item 9)
Easiest: install the free [VS Code](https://code.visualstudio.com), add its free **Live Server** extension, open this folder and click "Go Live". Changes show as you save. (Opening `index.html` by double-click also works.)

## Editing
1. **Replace images:** put the file in the matching folder inside `assets/images/` (the grey placeholder tells you the exact path and name), then add its path to the project's `images:[...]` in `js/content.js`.
2. **Add a graphic design project:** in `content.js`, find `id:"graphic-design"`, copy one `slot("Title")` line, paste it below and change the title. Add `images:["assets/images/graphic-design/poster.jpg","assets/images/graphic-design/poster-2.jpg"]` (multiple images are fine) (a project with no images or video stays hidden from visitors until you add some).
3. **Add a brand identity project:** same, in `"brand-identity"`. Fill `palette:["#32152F","#602242"]`, `fonts:"Font A, Font B"` and `images:[logo, mockup1, mockup2]`.
4. **Add videos:** in `"motion-video"`, set `video:"assets/videos/my-edit.mp4"` (keep files small), `embed:"https://www.youtube.com/embed/VIDEO_ID"`, or a Google Drive file shared as "Anyone with the link": `embed:vid("FILE_ID")`. Drive images work the same way with `images:[img("FILE_ID")]`. FILE_ID is the part of the Drive link between `/d/` and `/view`. A Google Slides deck shared as "Anyone with the link" works too: `embed:slides("FILE_ID")`.
5. **Phone mockups:** in `"social-media"`, set `images:["assets/images/social-media/my-screenshot.jpg"]`. `device` can be `instagram-profile`, `instagram-post`, `reel`, `facebook-post`, `linkedin-post` or `campaign`. Email and browser mockups work the same way.
6. **Project details:** fill `client`, `objective`, `role`, `tools`, `process`, `outcome` and they appear when a visitor clicks the project. Empty fields stay hidden.
7. **About page:** edit `about.paragraphs`, `about.offers` (what you do for clients) and `about.journey`.
8. **Contact details:** edit `contact` (email, phone, `phoneIntl` for the tap-to-call link, LinkedIn). To update the CV download, replace `assets/Aisha_Isaacs_CV.pdf` with your new file, keeping the same name.
9. **Skills and platforms:** edit `skills` and `tools`. Set `level:"hands-on"` or `"developing"` honestly. Logos live in `assets/logos/`. For a new platform, save its logo there (from the brand's press kit) and set `logo:"assets/logos/name.svg"`; without one a monogram shows.
10. **New category:** copy a whole `{id:..., label:..., frame:..., projects:[...]}` block in `portfolio`. `frame` is `plain`, `brand`, `video`, `phone`, `browser` or `email`.

## Contact form
By default it opens the visitor's email app addressed to you. For a form that sends straight to your inbox, create a free [Formspree](https://formspree.io) form and paste its URL into `contact.formEndpoint`.

## Publish (item 10)
Free options, no lock-in: **Netlify Drop** (drag this whole folder onto app.netlify.com/drop), **GitHub Pages** or **Cloudflare Pages**. Re-upload the folder after each change.

## Tips
Resize photos to about 1600px wide and save as JPG or WebP before adding them. Use descriptive file names. Check `content.js` for typos, since a missing comma or quote will stop the page loading.
