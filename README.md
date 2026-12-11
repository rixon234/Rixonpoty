# Elsewhere

A lightweight, responsive web-search portal. Choose DuckDuckGo or Google, enter a query, and open web, image, news, or video results in a new tab. The three discovery cards also launch example searches.

Searches are sent directly to the selected provider; this site does not proxy or store them. No API key or build step is required. The site includes a web app manifest and offline app shell for Chromebook installation.

## Run locally

Serve this directory with any static file server, for example:

```sh
python3 -m http.server 8000
```

Then visit `http://localhost:8000`.

For Chromebook installation, publish the site over HTTPS, open it in Chrome, then select **Install app** in the address bar or Chrome menu. On localhost, Chrome also treats the site as a secure origin for local testing.
