// =====================================================
//  JAK DODAĆ GRĘ
//
//  1. Wrzuć folder gry do folderu  games/  w repo, np.
//        games/opendoctrine/index.html
//        games/opendoctrine/...reszta plików gry
//     Strona sama wykryje każdy folder w games/ i uruchomi
//     games/NAZWA/index.html w ramce (iframe).
//
//  2. (opcjonalnie) Dodaj do folderu gry plik game.json z danymi:
//        { "title": "Open Doctrine", "porter": "ty", "featured": true }
//     oraz obrazek cover.png (okładka kafelka).
//
//  3. (opcjonalnie) Albo opisz grę tutaj, w ports.js:
//
//  title     - nazwa gry
//  folder    - nazwa folderu w games/ (gra odpala się w iframe)
//  entry     - plik startowy, jeśli inny niż index.html
//  porter    - kto zrobił port
//  image     - okładka (domyślnie games/FOLDER/cover.png)
//  url       - zewnętrzny link (gdy gra nie ma folderu)
//  featured  - true = filtr "featured" i wyższa pozycja
//  info      - opis w okienku "click for more info"
//  added     - data RRRR-MM-DD (sortowanie "newest")
// =====================================================

// Wykrywanie folderów działa samo na adresach *.github.io.
// Jeśli używasz własnej domeny, odkomentuj i uzupełnij:
// window.SITE = { owner: "TWOJ-LOGIN", repo: "NAZWA-REPO", branch: "main" };

window.PORTS = [
  {
    title: "Open Doctrine",
    folder: "opendoctrine",
    porter: "",
    featured: false,
    added: "2026-12-20"
  },
    {
    title: "Genomeia",
    folder: "genomeia",
    porter: "",
    featured: false,
    added: "2026-12-20"
  }
];
