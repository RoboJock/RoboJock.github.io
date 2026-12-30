// Apps included on the portfolio, newest first.
// Add one only when asked. The home page shows the first three.
// projects.html shows this whole list.
var projects = [
  {
    name: "Terraview",
    live: "https://world-map.jaden-eure.workers.dev",
    source: "https://github.com/RoboJock/world-map",
    image: "images/terraview.png?v=2",
    alt: "Terraview world map, with search on the left and the continents labeled.",
    stack: "Next.js · React · TypeScript · Cloudflare",
    summary: "An interactive map. From a global view, down to a street view.",
    detail: "Includes Weather and News information for any location. Pick a location on the map, find your own location, or even have a random one picked for you.",
    extra: "It even includes a topographical view toggle, and a location guessing minigame."
  },
  {
    name: "Atlys",
    live: "https://harbor-1ac.pages.dev",
    source: "https://github.com/RoboJock/harbor",
    image: "images/atlys.png?v=5",
    alt: "Atlys home page, with a search box for an API and the line that it is a one-stop shop for publicly available APIs.",
    stack: "Next.js · React · TypeScript · Cloudflare Pages",
    summary: "Your one-stop shop for all publicly available APIs. Search by name or category, or try your luck for a random one. You can even filter the listed APIs by your price range.",
    detail: "The APIs listed range from Free, Free+, or Paid tiers. Sign-in is filtered by No key, API key, or OAuth. Connection type is sorted by HTTPS or CORS.",
    extra: "Not sure what to look for? Click on the die for a random API. If you are just learning about APIs and aren't sure how to use them, there is also a Tutorial and FAQ page."
  },
  {
    name: "Round",
    live: "https://shared-table-b46f.web.app",
    source: "https://github.com/RoboJock/table",
    image: "images/table.png?v=4",
    alt: "Round home page, with a round table and a sign-in button.",
    stack: "Next.js · React · TypeScript · Firebase",
    summary: "Host a table for you and your group. Host it to anyone, or keep it private with a join code or an invitation email.",
    detail: "For security reasons an account must be created to host or join a table. All table actions are kept synced for everyone.",
    extra: "You choose the seat count, and whether the table is invite only or first come, first serve. After that the room keeps up with everyone. Chat is right there, along with who is here and a short history of joins and leaves. Anyone at the table can also send a quick email reminder."
  },
  {
    name: "Armarium",
    live: "https://reading-shelf-2617.web.app",
    source: "https://github.com/RoboJock/shelf",
    image: "images/shelf.png?v=3",
    alt: "Armarium home page, with a bookshelf illustration and a search box for a title or author.",
    stack: "Next.js · React · TypeScript · Firebase",
    summary: "A bookshelf in the browser. Search for a title or an author, then add the book to a shelf. Opening a book shows its summary and whether it belongs to a series.",
    detail: "You can start a shelf as a guest. Signing in keeps your shelves, and public shelves are there for anyone to read."
  },
  {
    name: "Puzzle Cube",
    live: "https://faceturn-b3b7.web.app",
    source: "https://github.com/RoboJock/face-turn",
    image: "images/cube.png?v=2",
    alt: "Puzzle Cube, with a solved 3×3, a timer at 0.00, and turn buttons for each face.",
    stack: "Next.js · React · TypeScript · Firebase",
    summary: "Solve a 2×2, 3×3, 4×4, or 5×5 cube in the browser. Drag a sticker to turn that layer, use the keyboard for a turn, and open the lessons when a solve stalls. A timer and a leaderboard are there when you want them.",
    detail: "A guest session keeps solves on this device. Signing in saves them. GitHub is one of the sign-in methods."
  },
  {
    name: "Study Deck",
    live: "https://flashcard-project-2ca2e.web.app",
    source: "https://github.com/RoboJock/deck",
    image: "images/deck.png?v=2",
    alt: "Study Deck home page, with a sample card that asks what a deck is and answers that it is a stack of cards you can flip.",
    stack: "React · TypeScript · Vite · Firebase",
    summary: "Make a deck, flip through the cards, and come back to the ones that have not stuck. A deck can be a few words or a set you return to.",
    detail: "The deck stays in the browser until an account saves it. Saved decks use Firebase Authentication and Cloud Firestore, and the security rules have their own tests."
  }
];
