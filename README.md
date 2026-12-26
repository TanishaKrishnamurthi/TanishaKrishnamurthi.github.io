# Tanisha Krishnamurthi — AI/ML Engineering Portfolio

A responsive dark-mode portfolio using the cream, peach, rose and plum palette, built using only **HTML, CSS and Vanilla JavaScript**. No React, Next.js, Tailwind, npm, build step or backend is necessary. The subtle 3D effect is a rotating projected neural field drawn with the browser's Canvas API in the hero and selected-projects sections only. The hero visual blends into the section rather than using a rectangular card.

## Start the website (Windows or macOS)

1. Extract the ZIP file.
2. Open the folder **Tanisha_Portfolio**.
3. Double-click **index.html** to open it in your browser.
4. To edit the website, open that folder in VS Code.

For a local server, open a terminal in this folder and run:

```powershell
python -m http.server 8000
```

Then open `http://localhost:8000` in your browser. You can also use VS Code's Live Server extension if it is installed.

## Main files

| File or folder | What it does |
|---|---|
| index.html | Homepage and section structure |
| style.css | Theme, responsive layout, CSS 3D depth, project pages |
| data.js | Name, introduction, skills, internships, certificates, projects, links |
| script.js | Navigation, filters, project views, video playback, animated neural field |
| projects/ | Eight real HTML project pages (no router dependency) |
| assets/logos/ | Bundled local brand logos and their source licenses |
| assets/thumbnails/ | Project illustration covers and a real Bank FAQ demo frame |
| assets/videos/ | Bundled Bank FAQ project demo (from your public repository) |
| assets/images/ | Place your photograph and company logo images here |
| assets/certificates/ | Place your certificate image or PDF here (use an image for the preview) |
| assets/resume.pdf | Public-safe copy of the supplied resume (phone and personal email removed) |

## Change your profile picture

1. Add a picture named `profile.jpg` to `assets/images/`.
2. Open `data.js`.
3. Change the existing `photo` path to `"assets/images/profile.jpg"`.

Your supplied photo is already included as `assets/images/profile.webp`. The circle uses a small CSS brightness adjustment; the original image is unchanged.

## Add internship logos

Place each logo image in `assets/images/`. In `data.js`, find the corresponding company under `experience` and set its `logo` value to a path such as `"assets/images/cerulean.png"`.

The website uses icon placeholders until you add them. Use approved logos and avoid confidential company details.

## Add your certificates

Place an image such as `certificate.jpg` into `assets/certificates/`. Set `certificate.image` to `"assets/certificates/certificate.jpg"` in `data.js`. If you have an approved verification URL, put it in `certificate.verification`.

The Zetheta project-completion certificate is verified through its official verification URL and included in `additionalCertificates`. The supplied SAP certificate is included as `assets/certificates/sap-emerging-technologies.webp`, and `certificate.image` points to it. Do not publish a certificate with private identifiers unless you have reviewed it.

## Change a project video or thumbnail

Find the project in the `projects` array in `data.js`.

- A local MP4: add the video into `assets/videos/` and use `video: {type:"mp4", path:"assets/videos/example.mp4", url:"https://your-public-video-or-repository-url"}`.
- Google Drive: use `video: {type:"drive", id:"YOUR_FILE_ID", url:"YOUR_SHARE_LINK"}`. Grant view access only if you are comfortable making the content public.
- No video: set `video: null`.
- Change `poster` to a new thumbnail path (16:9 recommended).

The original video is opened only on a visitor's click. The Google Drive videos will load only if their original share settings and embedding permit it; the source-link fallback is provided. The Bank FAQ video is included locally. The other covers are custom illustrations, not fabricated screenshots.

## Update contact details and resume

The supplied email addresses and phone number are included for your private preview. Edit `contactEmail`, `contactEmailAlternate`, and `contactPhone` in `data.js` as needed. Before public hosting, remove your personal phone number and use a dedicated professional email rather than personal contact details. The existing local resume download works; a reviewed public Google Drive resume link can be provided in `resumeDrive`.

## Add a project

1. Copy an existing project object in `data.js` and edit the content, giving it a unique `slug`.
2. Copy one of the project folders in `projects/`, rename the folder to match the slug, then edit the `data-project` attribute in its index.html to match the slug.
3. Add its thumbnail and video (if available).

The homepage and filters update from data.js automatically. Each case study is a separate HTML page. All links use relative paths so this works from a subdirectory too.

## Deploy publicly

The portfolio is a static website. You can upload the contents of **Tanisha_Portfolio** (not the outer ZIP) to a new GitHub repository, then import the repository into a static hosting platform such as Vercel or GitHub Pages. No framework preset or build command is required. The public files should be the folder containing index.html.

Before publishing, review the content and recordings, confirm you want your education, professional links and project materials publicly visible, and review all demo access permissions. The downloadable resume intentionally excludes your phone number and personal email; retain the original resume separately for private applications.

## Content sources and limitations

Project descriptions are based on your supplied resume and the public GitHub repository documentation inspected while building this portfolio. The multi-agent project is labelled in development, and StoryBuddy is labelled a team project; its README was not accessible. No invented model performance metrics or live AI functionality are included. The load classification metrics are the figures reported in the repository's test documentation. Project demos are recordings, not live deployed AI models. No website has been publicly deployed yet.

A local browser executable was unavailable during the build, so JavaScript syntax, file and route integrity, and data-rendering logic were checked programmatically. Please open index.html in your browser to review the final visual presentation before deployment.
