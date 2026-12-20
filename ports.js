// =====================================================
//  HOW TO ADD A GAME
//
//  1. Put the game folder inside the  games/  folder of your repo:
//        games/opendoctrine/index.html
//        games/opendoctrine/...rest of the game files
//     The site detects every folder in games/ automatically and
//     runs games/NAME/index.html inside an iframe.
//
//  2. Add a block below (copy one { ... } and change it):
//
//  title     - game name
//  folder    - folder name inside games/ (must match exactly)
//  entry     - start file if it is not index.html
//  porter    - who made the port (shown as "port by ...")
//  image     - cover image (default: games/FOLDER/cover.png/.jpg/.webp)
//  url       - external link (for entries without a folder)
//  featured  - true = shown in the "featured" filter and sorted higher
//  info      - text for the "click for more info" popup
//  added     - date YYYY-MM-DD (used by the "newest" sort)
// =====================================================

// Folder detection works automatically on *.github.io addresses.
// If you use a custom domain, uncomment and fill this in:
// window.SITE = { owner: "YOUR-USERNAME", repo: "YOUR-REPO", branch: "main" };

window.PORTS = [
  {
    title: "Five Nights at Freddy's",
    folder: "fnaf1",
    porter: "",
    featured: true,
    added: "2026-12-20"
  },
  {
    title: "Five Nights at Freddy's 2",
    folder: "fnaf2",
    porter: "",
    featured: true,
    added: "2026-12-19"
  },
  {
    title: "Five Nights at Freddy's 3",
    folder: "fnaf3",
    porter: "",
    featured: true,
    added: "2026-12-18"
  },
  {
    title: "Five Nights at Freddy's 4",
    folder: "fnaf4",
    porter: "",
    featured: true,
    added: "2026-12-17"
  },
  {
    title: "Forager",
    folder: "forager",
    porter: "",
    featured: true,
    added: "2026-12-16"
  },
  {
    title: "Genomeia",
    folder: "genomeia",
    porter: "",
    featured: true,
    added: "2026-12-15"
  },
  {
    title: "Open Doctrine",
    folder: "opendoctrine",
    porter: "",
    featured: true,
    added: "2026-12-14"
  }
];