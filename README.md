# Open Source Matcher

A dependency-free open-source project matchmaker personalized around Archisa's ML research, Python/PyTorch experience, information retrieval work, and interest in efficient and interpretable AI. Choose a language, an area of interest, and the time you have available; the app ranks a curated shortlist and links directly to each project's repository and issue tracker.

## Run it

Open `index.html` in a browser, or serve the folder with any static server:

```bash
python3 -m http.server 8000
```

Then visit <http://localhost:8000>.

## Customize

The project catalog lives in `app.js`. Each project has a language, interest, time estimate, description, star count, repository URL, and issue URL. Add or edit entries there; the UI and ranking update automatically.

## Next useful upgrades

- Pull live repositories from GitHub's API and cache results.
- Add contributor profile import from GitHub to infer languages and activity.
- Add filters for license, issue freshness, maintainer responsiveness, and accessibility.
- Store favorites in local storage.
