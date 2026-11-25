<div align="center">

# 🚌 Dhaka Bus Fare

**Type any two bus stops in Dhaka and instantly see the official BRTA fare, the student fare, the distance and which buses go there.**

[**Live site · boostnixmedia.com/bus**](https://boostnixmedia.com/bus/) &nbsp;·&nbsp; [**Demo on GitHub Pages**](https://abid2929.github.io/DHAKA-BUS-FARE/)

<img src="screenshots/preview.jpg" alt="Dhaka Bus Fare on PC and phone" width="100%">

</div>

## What it does

- **Fare finder:** pick where you get on and where you get off. It shows the cheapest direct route, the normal fare, the student fare, the distance in km and every stop on the way.
- **Smart search:** works in Bangla, Banglish and with typos (for example `gazipur cowrat` finds গাজীপুর চৌরাস্তা).
- **No direct bus?** It suggests a nearby stop with a direct bus, or a route with one bus change.
- **Map view on PC:** the trip is drawn on a schematic map with all stops in order.
- **All routes:** 113 routes with every stop, km and fare. Pick any boarding stop to see fares from there.
- **All stops:** 300+ stops with the routes and bus companies that serve each one.
- **Which bus goes where:** 82 bus companies with their stop lists.
- **Bangla helper bot:** ask in Bangla or Banglish, for example "mirpur 10 theke motijheel koto".
- **Share a trip link**, dark mode, and a phone layout that works like an app with a bottom tab bar.

## Screenshots

| Phone | Phone | Phone | Phone |
|---|---|---|---|
| <img src="screenshots/phone-result.jpg" width="200"> | <img src="screenshots/phone-routes.jpg" width="200"> | <img src="screenshots/phone-bot.jpg" width="200"> | <img src="screenshots/phone-dark.jpg" width="200"> |

| PC: all routes | PC: dark mode |
|---|---|
| <img src="screenshots/pc-routes.jpg" width="100%"> | <img src="screenshots/pc-dark.jpg" width="100%"> |

## Data

- Fares follow the BRTA Dhaka divisional office chart of 22 September 2026: 2.70 taka per km, minimum 10 taka (diesel buses).
- Student fare follows the Dhaka rule: 10, 20 or at most 30 taka.
- Bus company routes come from the owner's own notes and public bus directories. They are not part of the official chart and can change.

## Tech

One static `index.html`: HTML, CSS and plain JavaScript. No framework, no server, no database. Upload it to any host (it runs in `public_html/bus` on cPanel) or open it from GitHub Pages.

---

Designed & developed by [Abid Islam](https://www.linkedin.com/in/abid-islam-a926ab2b5/) · [Boostnix Media](https://boostnixmedia.com)
