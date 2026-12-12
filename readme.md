# Mokus

**Mokus** is a web-based homepage and application marketplace.

Explore a collection of web content, browse applications, and discover different projects through a simple website.

## Features

- **Homepage** – A custom homepage with a Metro-inspired hero section.
- **DuckDuckGo Search** – Built-in search powered by DuckDuckGo.
- **Mokus Market** – Browse and download applications from the marketplace.
- **Dynamic App Listings** – Applications are loaded from a JSON repository.
- **Customizable Layouts** – Includes layout examples and styling resources.
- **Static Rips** – A collection of CDN Rips.
- **Additional Tools** – Includes extractors and other project utilities.

## Project Structure

```text
Mokus/
├── docs/
├── layout-examples/
├── staticrips/
├── tools/
├── xboxcrap/
├── index.html
├── homepage.js
├── market.html
├── market.js
├── repo.json
├── style.css
├── style-market.css
├── bg.css
├── hero-data.json
└── README.md
```

## Mokus Market

The marketplace uses `repo.json` to retrieve application information.

Each application can contain the following properties:

| Property | Description |
|---|---|
| `appName` | Application name |
| `appIcon` | Application icon URL |
| `appDev` | Application developer |
| `downloadUrl` | Application download URL |

Example:

```json
[
  {
    "appName": "Example App",
    "appIcon": "https://example.com/icon.png",
    "appDev": "Example Developer",
    "downloadUrl": "https://example.com/app.apk"
  }
]
```

## Running Locally

Mokus is a web project.

1. Clone the repository:

   ```bash
   git clone https://github.com/halohash/Mokus.git
   ```

2. Open the project directory:

   ```bash
   cd Mokus
   ```

3. Start a local HTTP server or open `index.html` in your browser.

Some functionality may require an HTTP server to load external JSON resources correctly.

## Hero Data
Edit the Hero Data from /hero-data.json, css is ripped from the early 2012 Xbox Website.

```json
{
  "leftColumn": [
    {
      "href": "#",
      "imgSrc": "/staticrips/Retention-BDE-466x264-v2.JPG",
      "imgAlt": "Renew Now",
      "title": "Renew Now",
      "description": "Don't Lose Gold – Renew Now for $5/Month"
    },
    {
      "href": "tools/extractors/PNGandJPG.html",
      "imgSrc": "/staticrips/slot-Welcome-Controller-231x130-v1.JPG",
      "imgAlt": "Get Started with Mokus",
      "title": "Get Started with Mokus",
      "description": "Get Started with Mokus"
    }
  ],
  "mainColumn": {
    "href": "else.html",
    "imgSrc": "tmx.jpg",
    "imgAlt": "Welcome!",
    "title": "Welcome to Mokus!",
    "description": "We are here!"
  },
  "rightColumn": [
    {
      "href": "https://timewarnercable.com",
      "imgSrc": "/staticrips/slot-TWC-01-174x130.JPG",
      "imgAlt": "TWC TV",
      "title": "TWC TV",
      "description": "TIME WARNER CABLE"
    },
    {
      "href": "/market.html",
      "imgSrc": "market-banner.png",
      "imgAlt": "Mokus Market",
      "title": "Mokus Market",
      "description": "We got your favorite classic apps here!"
    }
  ]
}
```

## Contributing

Contributions, improvements, and suggestions are welcome!

1. Fork the repository.
2. Create a new branch.
3. Make your changes.
4. Submit a pull request.

---

**Mokus**  
A little corner of the web.

[GitHub Repository](https://github.com/halohash/Mokus)
