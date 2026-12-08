<div align="center">

# 🚌 bhara · Dhaka bus fare

**Type any two bus stops in Dhaka and instantly see the official BRTA fare, the student fare, the distance and which buses go there.**

[**Live site · boostnixmedia.com/bus**](https://boostnixmedia.com/bus/) &nbsp;·&nbsp; [**Demo on GitHub Pages**](https://abid2929.github.io/DHAKA-BUS-FARE/)

<img src="screenshots/preview.jpg" alt="bhara on PC and phone" width="100%">

</div>

## Pages

| Page | Link | What's on it |
|---|---|---|
| 🎫 Fare finder | [index.html](https://abid2929.github.io/DHAKA-BUS-FARE/) | Pick two stops, get the fare, student fare, distance and stops |
| 🛣️ All routes | [routes.html](https://abid2929.github.io/DHAKA-BUS-FARE/routes.html) | 113 routes with every stop, km and fare |
| 📍 All stops | [stops.html](https://abid2929.github.io/DHAKA-BUS-FARE/stops.html) | 300+ stops and the buses that stop there |
| 🚌 Bus companies | [buses.html](https://abid2929.github.io/DHAKA-BUS-FARE/buses.html) | 82 bus companies and where they go |
| 🏷️ Fare rules | [offers.html](https://abid2929.github.io/DHAKA-BUS-FARE/offers.html) | Student fare, minimum fare and BRTA chart rules |
| 🧾 My trips | [activity.html](https://abid2929.github.io/DHAKA-BUS-FARE/activity.html) | Your past fare searches with return and search-again |
| 📬 Inbox | [inbox.html](https://abid2929.github.io/DHAKA-BUS-FARE/inbox.html) | What's new on the site and travel tips |

The helper bot opens on every page. It understands English, Bangla and Banglish.

## What it does

- **All in English:** every stop, route, bus name, note and answer is in English. Typing in Bangla or Banglish still works (`মিরপুর ১০ থেকে মতিঝিল`, `uttara theke farmgate`).

- **Works like a ride app on phone:** home with service cards (fare, routes, nearest stop, buses, stops, helper), quick actions, spotlight and info carousels; a bottom bar with Home, Fare rules, My trips and Inbox; a full-screen "where to?" screen with recent and saved places; and a trip screen with the map on top, bus options below and a big "choose" button.
- **Fare finder:** pick where you get on and where you get off. It shows the cheapest direct route, the normal fare, the student fare, the distance in km and every stop on the way.
- **Smart search:** works in Bangla, Banglish and with typos (for example `gazipur cowrat` finds গাজীপুর চৌরাস্তা).
- **No direct bus?** It suggests a nearby stop with a direct bus, or a route with one bus change.
- **Real map like a ride app:** the trip is drawn on a street map with the route line, direction arrows, where to get on and where to get off. On phone it opens full screen.
- **Both directions + next stops:** every route can be flipped (A → B or B → A). From any stop you see the next stops, km, fare and approximate travel minutes.
- **Nearest stop (GPS):** one tap finds the 3 closest bus stops with walking time, and you can start your trip from there.
- **Saved trips:** save Home and Office, go Home → Office in one tap, and see your recent trips.
- **Install as an app:** works like an app on Android/iPhone (Add to Home screen) and opens even with a weak connection.
- **All routes:** 113 routes with every stop, km and fare. Pick any boarding stop to see fares from there.
- **All stops:** 300+ stops with the routes and bus companies that serve each one.
- **Which bus goes where:** 82 bus companies with their stop lists.
- **Bangla helper bot:** ask in Bangla or Banglish, for example "mirpur 10 theke motijheel koto".
- **Share a trip link**, dark mode, and a phone layout that works like an app with a bottom tab bar.

## Screenshots

| Home | Trip screen | Where to? | My trips |
|---|---|---|---|
| <img src="screenshots/phone-home.jpg" width="200"> | <img src="screenshots/phone-map.jpg" width="200"> | <img src="screenshots/phone-search.jpg" width="200"> | <img src="screenshots/phone-activity.jpg" width="200"> |

| PC: fare + map | PC: bus companies (dark) |
|---|---|
| <img src="screenshots/pc-map.jpg" width="100%"> | <img src="screenshots/pc-dark.jpg" width="100%"> |

## Data

- Fares follow the BRTA Dhaka divisional office chart of 22 September 2026: 2.70 taka per km, minimum 10 taka (diesel buses).
- Student fare follows the Dhaka rule: 10, 20 or at most 30 taka.
- Stop positions on the map are approximate (the order of stops is real). Travel minutes are estimates; Dhaka traffic changes a lot.
- There is no live bus GPS yet: no bus positions are shown or invented.
- Bus company routes come from the owner's own notes and public bus directories. They are not part of the official chart and can change.

## Tech

Seven static pages (`index.html`, `offers.html`, `activity.html`, `inbox.html`, `routes.html`, `stops.html`, `buses.html`) sharing `bus.css` and `bus.js`: HTML, CSS and plain JavaScript, plus [Leaflet](https://leafletjs.com) for the map (map data © OpenStreetMap contributors, tiles © CARTO) and a small service worker so it installs like an app. No framework, no server, no database. Upload it to any host (it runs in `public_html/bus` on cPanel) or open it from GitHub Pages.

---

Designed & developed by [Abid Islam](https://www.linkedin.com/in/abid-islam-a926ab2b5/)
