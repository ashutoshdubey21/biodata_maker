# Biodata Maker

A simple browser-based biodata generator for creating printable marriage biodata profiles with multiple visual templates, editable fields, and PDF export.

## Features

- Multiple biodata templates and color themes
- Add, edit, and delete profile entries
- Gender filter to organize people
- Live preview of the biodata card
- Upload profile photo
- Download as PDF
- Local browser storage to persist data

## Project structure

- `index.html` — app layout
- `styles.css` — styling and template themes
- `app.js` — application logic, form handling, templates, and PDF export

## Start the project locally

You can run this as a static site with any local web server.

### Option 1: Python

```bash
cd /home/ashutosh/projects/Tools/biodata_maker
python3 -m http.server 8000
```

Then open:

```text
http://localhost:8000
```

### Option 2: Node.js / npx

```bash
cd /home/ashutosh/projects/Tools/biodata_maker
npx http-server -p 8080
```

Then open:

```text
http://localhost:8080
```

### Option 3: VS Code Live Server

- Open the folder in VS Code
- Install the Live Server extension
- Right-click `index.html` and choose "Open with Live Server"

## How it works

1. Open the app in a browser.
2. Use the "Add" button to create a biodata entry.
3. Fill in the form fields and select a template.
4. Upload a photo if needed.
5. Preview the generated biodata card.
6. Click "Download PDF" to export the document.

## Notes

- This is a front-end-only project; no backend or database is required.
- Data is stored in the browser local storage for convenience.
- If you want to add a custom template or fields, update `app.js` and `styles.css`.
