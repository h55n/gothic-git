# Gothic World Cards

Cards for the top of a README, drawn in the ink and watercolor of [Gothic World](https://github.com/kevintngo/gothic-world): the same cream paper, the same pen, the same rooms of the gothic city, and a title written with a broad nib, its first letter in red as a scribe would rubricate it.

Every line, wash and letter is drawn by code written in [Blood](https://github.com/anomalyco/blood). No picture, font file or image generator is used.

![A banner card with the cathedral](examples/banner-cathedral.png)

## On your GitHub profile

A profile README is the README of the repository named after you: `YOU/YOU`. GitHub shows it at the top of your profile page. The cards work there the same way as in any other repository:

1. Make the repository `YOU/YOU` if you don't have it yet, and tick "Add a README file".
2. Add `.github/gothic-card.conf` with your cards, and `.github/workflows/gothic-card.yml` with the workflow below. The [builder page](#make-a-whole-readme) writes both for you.
3. Run the workflow once from the repository's Actions tab. It draws every card onto a branch of that repository named `gothic-cards`, and redraws them every day so your figures stay fresh.
4. Put the cards in your `README.md`, each as an image from that branch:

   ```markdown
   <p align="center">
     <img src="https://raw.githubusercontent.com/YOU/YOU/gothic-cards/header.png" width="1000" alt="YOU">
   </p>
   ```

On a profile, `auto` and the `{slots}` fill in from you: your followers, your public repositories, the stars across them, your languages, and your last year of contributions.

## Make a whole README

Open the site at **[h55n.github.io/gothic-cards](https://h55n.github.io/gothic-cards/)** (its source is in [`docs/`](docs/)), type your GitHub name, and it lays out a whole profile README for you: a header with your name, your figures, your languages, a year of contributions in stained glass, your best repositories pinned, and a list of your tools. Turn any card off, move it, change its words or its picture, or add more. Every preview is drawn by the same Blood code, compiled to WebAssembly and run in your browser. Then copy three files: the README, the cards' config, and the workflow that draws them with your real figures every day.

The site reads your public profile, repositories and recent events, finds the persona in your work (the Archivist, the Cartographer, the Artificer, the Mason, the Scribe, the Merchant, the Gardener or the Bard), and picks pictures, glass and words to suit it, with medallions for your honours and the usual counters set in parchment and red ink. To run it yourself, build it with `./builder/build.sh` and serve the `docs` folder with any static web server.

## Moving cards

Every card moves, as animated PNG, which GitHub shows moving in a README. First the card **writes itself in**: the pen lays down the title and the words stroke by stroke while the picture comes up out of its sketch. Then each picture moves in the way that suits it:

- **The minster**, made for these cards, with twin spires, a crossing spire and a close decked for a feast day: every pennant and every string of bunting blows in the wind.
- **A room of the city** moves the way the site does: its flags fly, its water runs, its wheels turn, and the people who stay in their place go about their business, in a loop.
- **The rose window** draws itself, the finished glass spreading round over its own sketch like a clock's hand, as the site does while it loads.
- **The pointed window and the portal** begin as pen sketches, and their washes bloom up from the ground, as the site's washes do.
- **The chapel and the spire** fly their pennants in the wind.

| | |
| --- | --- |
| ![The minster writing itself in, its bunting blowing](examples/moving/banner-minster.png) | ![Rose window drawing itself](examples/moving/banner-rose.png) |
| ![Moving stats card with the library](examples/moving/stats-library.png) | ![Chapel with its pennants in the wind](examples/moving/banner-chapel.png) |

A moving room of the city takes the Action three to four minutes to draw, because every one of its 24 drawings models, lights and inks the whole room. The chapel takes about 25 seconds, the rose, window and portal a few. Set `motion = none` for a still card, `motion = write` for a card that only writes itself in, or fewer `frames` for a smaller file.

## The cards

| Kind | What it is for | Shown at |
| --- | --- | --- |
| `banner` | The top of a project's README: a room of the city, the name, a line on what it does | 840 × 260 |
| `header` | The top of a profile README: your name in the middle, pictures at both sides | 1000 × 220 |
| `stats` | Figures for a repository or a profile, beside a picture | 495 × 195 |
| `pin` | One repository as GitHub pins it: name, description, language, stars, forks | 495 × 150 |
| `langs` | The languages of a repository, as a band of watercolor washes | 495 × 170 |
| `activity` | Your last year of contributions as a stained glass window | 840 × 200 |
| `list` | Tools, skills or links, in columns | 495 × 170 |
| `quote` | A quotation with a red mark and who said it | 840 × 200 |
| `divider` | A ruled band with a red flower, to set between sections | 840 × 44 |
| `badge` | A small label and value, like a shields badge | as wide as its words × 36 |
| `medallion` | A square picture with a title, for an avatar or a logo | 300 × 300 |

![Header card](examples/header.png)

![Divider card](examples/divider.png)

![Activity card](examples/activity.png)

| | |
| --- | --- |
| ![Stats card with the library](examples/stats-library.png) | ![Stats card with a pointed window](examples/stats-window.png) |
| ![Pinned repository card](examples/pin.png) | ![Languages card](examples/langs.png) |
| ![List card](examples/list.png) | ![Medallion with the observatory](examples/medallion-observatory.png) |

![Quote card](examples/quote.png)

![License badge](examples/badge-license.png) ![Build badge](examples/badge-build.png)

## Put a card in your README

The card is drawn by a GitHub Action and committed to a branch of its own, `gothic-cards`, the same way contribution-snake and metrics cards work. Your main branch stays clean, and the card refreshes on a schedule.

1. Add `.github/workflows/gothic-card.yml` (a full copy is in [`.github/workflows/gothic-card.yml.example`](.github/workflows/gothic-card.yml.example)):

   ```yaml
   name: Gothic card
   on:
     workflow_dispatch:
     schedule:
       - cron: "0 3 * * *"
   permissions:
     contents: write
   jobs:
     draw:
       runs-on: ubuntu-latest
       steps:
         - uses: actions/checkout@v4
         - uses: h55n/gothic-cards@main
           with:
             kind: stats
             scene: library
             stats: auto
   ```

2. Run it once from the Actions tab.

3. Put the card in your README. Show it at half its drawn size so it stays sharp:

   ```markdown
   <img src="https://raw.githubusercontent.com/YOU/YOUR-REPO/gothic-cards/gothic-card.png" width="840" alt="My project">
   ```

   Every card is drawn at twice the size it is shown, so set `width` to the "Shown at" size in the table above.

### Many cards from one file

Put `[name.png]` lines in `.github/gothic-card.conf`, and the Action draws one card for each and commits them all. Lines above the first `[name.png]` are shared by every card. [`examples/all-cards.conf`](examples/all-cards.conf) draws a whole set.

```ini
seed = 6

[banner.png]
kind = banner
scene = cathedral
text = auto

[stats.png]
kind = stats
stats = auto

[activity.png]
kind = activity
days = auto
```

Then each card is at `https://raw.githubusercontent.com/YOU/YOUR-REPO/gothic-cards/NAME.png`.

### Facts from GitHub

In the Action, `auto` fills a setting with the usual facts, and `{slot}` puts one fact anywhere in your words, as in `text = {stars} people starred this`.

| Slot | What it holds |
| --- | --- |
| `{name}`, `{description}`, `{repo}` | The repository's name, description, and owner/name |
| `{stars}`, `{forks}`, `{issues}`, `{watchers}`, `{language}` | The repository's figures and main language |
| `{languages}` | Every language with its size, for a `langs` card |
| `{user}`, `{followers}`, `{repos}`, `{total_stars}` | The owner, their followers, public repositories, and stars across them |
| `{contributions}` | Contributions for each day of the last year, for an `activity` card |

`stats = auto` gives stars, forks, issues and language. `langs`, `pin` and `activity` cards fill themselves if you leave them empty.

### Settings

Give them as inputs of the Action, or as `key = value` lines in `.github/gothic-card.conf`. Inputs win over the file.

| Setting | What it does | Default |
| --- | --- | --- |
| `kind` | One of the kinds in the table above | `banner` |
| `title` | The title. Its first letter is written in red. | the repository's name |
| `text` | Words under the title. A `\|` starts a new line. | the repository's description |
| `note` | A red line at the foot | `owner/repo` |
| `scene` | A room of the city: `cathedral`, `garden`, `library`, `court`, `harbor`, `market`, `glasshouse`, `opera`, `observatory`; gothic buildings made for the cards: `chapel`, `spire`, `portal`; glass: `rose`, `window`; or `none` | `rose` |
| `side` | Where the picture stands: `left` or `right` | `left` |
| `stats` (or `items`, `langs`) | Figures for `stats`, items for `list`, languages and sizes for `langs`, the foot of a `pin`: `Stars=12;Forks=3;Language=Blood`. `auto` reads them from GitHub | none |
| `scene2` | The picture at the right of a `header` | same as `scene` |
| `days` | For `activity`: contributions per day, oldest first, separated by commas, or `auto` | none |
| `glass` | `ruby`, `cobalt`, `emerald`, `amber` or `violet`: the glass of an activity window, the glaze of a badge | `ruby` |
| `columns` | Columns of a `list`; 0 chooses by itself | 0 |
| `width`, `height` | Size as shown on the page; drawn at twice this | by kind |
| `spokes` | Petals of the rose window, 4 to 16 | 8 |
| `lights` | Panes of the pointed window, 1 to 5 | 3 |
| `beat` | Which moment of the room's day its people are at | the room's best moment |
| `frame` | `rule` for a hand-ruled double line, `none` for bare paper | `rule` |
| `seed` | Any number; changes the small wobbles of the pen | 7 |
| `motion` | `auto`: rooms move and the rose draws itself; `none`: a still picture | `auto` |
| `frames`, `step` | Drawings in one loop of a moving card, and how many twelfths of a second of the city each one moves on | 24, 2 |
| `initial` | `illuminated`: a capital first letter in red on gold, with pen flourishes; `none`: a plain red letter | `illuminated` |
| `repo` | For a `pin`: which repository, as `owner/name`. The Action reads its facts | the current one |
| `out` | File name, when the config draws one card | `gothic-card.png` |
| `dir` | Folder for the cards in the workspace, when the config draws several | `gothic-cards` |
| `branch` | Output branch. Empty draws the card into the workspace only, for your own steps to use. | `gothic-cards` |

The letters cover English, the accented letters of most Western European languages, digits and common marks. Anything else is written as a small diamond, so it is easy to spot.

## Draw a card on your own computer

You need Blood 0.0.26 and Clang 16 or newer.

    ./action/run.sh                                   # installs Blood if needed, builds, draws gothic-card.png
    .tools/card my-card.png title="My Project" scene=harbor "text=What it does, in a line."
    .tools/card my-card.png --from my-card.conf       # settings from a file, as in examples/
    .tools/card cards/ --from examples/all-cards.conf --data facts.conf   # many cards; facts fill {slots}

Cards without a room take a fraction of a second, and a card with the rose or the pointed window a second or two. A card with a room of the city takes ten to fifteen seconds, because the whole room is modeled, lit and inked.

## Why an Action, and not a link that draws on request

Cards like github-readme-stats are drawn by a server each time the README is opened. GitHub's image proxy gives up after a few seconds, and a room of Gothic World takes ten seconds or more to draw. Drawing once in an Action, then serving the finished picture from the repository, is fast for every reader and needs no server.

## How it is made

- `src/card/letters.blood`: the lettering. Each letter is a few pen moves on a small grid. A broad nib held at a slant is dragged along them, so lines are thick or thin by the direction the pen moves, as in a gothic manuscript. Letters lean and sit a little unevenly, and the pen skips where the paper's grain stands high.
- `src/card/card.blood`: the settings, the banner, stats and medallion cards, the hand-ruled frame, the gold rule under the title, and the scenes.
- `src/card/kinds.blood`: the other kinds, and the watercolor glaze that fills language bands, glass panes and badges.
- `src/card/apng.blood`: animated PNG, keeping only what changed from one drawing to the next.
- `src/card/web.blood`: what the builder page calls, compiled to WebAssembly.
- `builder/`: the builder page. Its script only fetches your public GitHub figures, keeps the form and writes the files; the drawing is Blood.
- `src/card/main.blood`: the `card` command.
- Everything else in `src/` is Gothic World itself, unchanged: the paper, the inks, the washes and the rooms.

## Credit and license

The rooms, paper, inks and washes are [Gothic World](https://github.com/kevintngo/gothic-world) by Kevin Ngo, under the MIT License, kept unchanged in `src/`. Its license and copyright notice are in [`LICENSE`](LICENSE). The card code in `src/card/` and `action/` is added under the same license.
