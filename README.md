# Think Before You Click

A responsive educational website about AI, social media, digital safety, and healthy digital habits. Built with HTML, CSS, and vanilla JavaScript.

## Open the website

Open `index.html` in Chrome, Edge, Firefox, or another modern browser. For a local server, open this folder in VS Code and use Live Server, or run `python -m http.server 8080` and visit `http://localhost:8080`.

## Files

- `index.html` is the home page.
- `preview.html` introduces the guide and links to all activities.
- `ai.html`, `social.html`, and `safety.html` are the learning pages in the Learn dropdown.
- `habits.html` contains the daily checklist, self-assessment, and seven-day challenge.
- `quiz.html` contains the six-question quiz; `about.html` explains the project.
- `inquiry.html` contains the inquiry form and WhatsApp handoff.
- `css/style.css` contains styling and responsive layouts.
- `css/pages.css` adds shared navigation, page layouts, and form styling.
- `js/script.js` handles navigation, the simulated feed, daily checklist, self-assessment, quiz, and challenge.
- `js/inquiry.js` validates the form and prepares a WhatsApp message addressed to the entered Indian mobile number.
- `assets/images/students.jpg` is the locally stored hero photograph.
- `ASSETS.md` records the photograph and font sources.

Checklist and challenge progress use browser localStorage. The daily checklist can be cleared with “Start a new day”. The challenge persists until reset. Private browsing or blocked storage may prevent persistence. Quiz and assessment answers last for the current page visit.

Every page includes a fixed bottom navigation bar with Home, Explore, Quiz, and Inquiry. The active section is highlighted, and the layout reserves space below the content for the bar.

## WhatsApp inquiry

Enter a name, an Indian mobile number, a reason from the five choices, and inquiry details. Email and organisation are optional. A personalised welcome message containing the form details is prepared when continuing to WhatsApp. It accepts a 10-digit Indian mobile number starting with 6–9, with or without the +91 country code.

“Continue to WhatsApp” opens a chat addressed to the number entered in the form, with the message prefilled. The person using the site must review it and press Send in WhatsApp. This is a browser-only handoff, not an automatic reply or delivery service; the website cannot verify whether the number has WhatsApp or whether the message was delivered. A copy button and a fallback link are available.

No database, server, API key, or fixed receiving number is required. Inquiry details are not stored by this website. They are included in the WhatsApp URL when the visitor chooses to continue.

The website works without a build process. Google Fonts requires an internet connection. System fallback fonts work offline. The photo and all interactive code are local.

## Publish with GitHub Pages

1. Create a GitHub repository.
2. Upload the contents of this project folder so `index.html` is in the repository root. Include the `css`, `js`, and `assets` folders.
3. Open the repository Settings, then Pages.
4. Choose “Deploy from a branch”, select your main branch and the root folder, and save.
5. Wait for GitHub to finish deployment, then open the URL shown in Pages.

All local asset paths are relative and support a GitHub Pages project URL. This delivered project has not been deployed.
