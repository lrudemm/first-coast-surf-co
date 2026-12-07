# First Coast Surf Co.

First Coast Surf Co. is a responsive, multi-page website for a fictional surf shop in Jacksonville, Florida. It was built for the CGS2820 Website Design & Development capstone.

**Live site:** https://lrudemm.github.io/first-coast-surf-co/
**Source code:** https://github.com/lrudemm/first-coast-surf-co

## Who it is for

The site is for people in Jacksonville who want to learn to surf, rent boards and wetsuits, check local surf conditions, or join a WSL watch party or organized surf trip. Beginners are the main audience.

## Pages

- **Home** (`index.html`): introduction and main calls to action
- **About** (`about.html`): who the shop is and when it is open
- **Services** (`services.html`): private and group surf lessons
- **Gear** (`gear.html`): board and wetsuit rentals
- **Surf Report** (`report.html`): conditions at six local breaks
- **Events** (`events.html`): WSL watch parties and surf trips
- **Contact** (`contact.html`): contact and newsletter form
- **Thanks** (`thanks.html`): a page you can link to after a form submission

## Run it locally

1. Download or clone the repository:
   `git clone https://github.com/lrudemm/first-coast-surf-co.git`
2. Open the folder and double-click `index.html`, or start a local server from the folder:
   `python3 -m http.server 8000`
   Then open http://localhost:8000 in your browser.

All links and images use relative paths, so the site works the same locally and on GitHub Pages.

## Contact form

The contact form posts to [Basin](https://usebasin.com/f/09c373cd7008), a form service that forwards each submission to the shop's Gmail account. Basin's AJAX setting is turned on, so the form is submitted in the background.

- `js/contact-form.js` sends the form and shows a centered dialog with the result. The dialog can be closed with the × button or the Escape key.
- If JavaScript is turned off, the form still submits through Basin.
- Required fields are name, email, and the "What is this about?" dropdown. The email field checks the address format before submitting.

### Live character counter

- Script: `js/contact-counter.js` (loaded with `defer` in the head of `contact.html`)
- Markup hooks: the textarea with `id="message"` and the counter with `id="message-count"`
- The counter updates as the visitor types and stops at 500 characters. Without JavaScript, the text "Up to 500 characters." still shows.

## Accessibility and SEO

- Every page declares `lang="en"` and has a responsive viewport tag.
- Each page has a unique `<title>` and meta description.
- Each page has Open Graph tags (`og:title`, `og:description`, `og:image`, `og:url`, `og:type`) so links preview correctly when shared.
- Accessibility was checked with the WAVE tool, and the form fields have associated labels and visible keyboard focus.

## Project files

- `css/styles.css`: shared styles for all pages
- `js/`: `contact-form.js` and `contact-counter.js`
- `images/`: logo and hero photo (the hero photo was compressed to about 200 KB for faster loading)
- `robots.txt` and `sitemap.xml`: search engine files
- `SEO-CHANGES.md`: a log of the SEO changes made during the project
