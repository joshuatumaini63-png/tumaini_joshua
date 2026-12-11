# Joshua Tumaini — Personal Blog

A responsive personal blog and writing journal built with plain HTML, CSS and JavaScript. It is designed to run as a static website on GitHub Pages.

## Project structure

```
.
├── index.html          # Main page and page sections
├── css/
│   └── style.css       # Layout, typography and responsive styling
├── js/
│   └── app.js          # Post rendering, search, filters and editor
├── assets/
│   └── favicon.svg     # Site icon
└── README.md
```

## Publish with GitHub Pages

1. Open **Settings → Pages** in this repository.
2. Under **Build and deployment**, choose **Deploy from a branch**.
3. Select branch **main** and folder **/(root)**, then save.
4. Wait for the deployment to finish. The site address will be:
   https://joshuatumaini63-png.github.io/tumaini_joshua/

## Add and manage posts

Use **Write a post** on the website to create an article. The editor saves posts to the browser's local storage, so posts created there are visible in that browser on that device only. This demo does not have a server or database and does not automatically publish posts to GitHub.

To publish a permanent article for all visitors, add it to the `starterPosts` array in `js/app.js`, commit the change, and push it to the `main` branch. The post object uses these fields:

- `id`: unique identifier
- `title`: article title
- `category`: category label
- `reading`: estimated reading time
- `date`: date in YYYY-MM-DD format
- `excerpt`: short preview
- `body`: full article text

## Personalise the site

- Update the introduction and About section in `index.html`.
- Replace `hello@example.com` with your real contact email in `index.html`.
- Edit colours and typography in `css/style.css`.
- Edit the sample articles in `js/app.js`.

No build step or package installation is required.
