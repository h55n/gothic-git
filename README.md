<p align="center"><img src="examples/readme/hero.png" width="840" alt="Gothic Git: moving cards for your GitHub README, drawn in ink and watercolor by Blood code"></p>

<p align="center"><b><a href="https://h55n.github.io/gothic-git/">Make yours</a></b> · <a href="#put-a-card-in-your-readme">Put a card in</a> · <a href="#the-cards">The cards</a> · <a href="#all-in-one-world">All in one world</a> · <a href="#a-visitor-counter-of-our-own">Visitor counter</a> · <a href="#how-it-is-made">How it is made</a></p>

# Gothic Git

Gothic Git draws a whole GitHub README in one world: banners, stats, streaks, trophies, typing words, graphs, skill tiles and a visitor counter, on cream paper with a broad pen, among gothic buildings full of people. Each card writes itself in, stroke by stroke, while its picture blooms out of the sketch. Then the world comes to life: masons hammer at their blocks, a hauler draws stone up to the scaffold, monks and carters walk their rounds of the close, doves peck on the paving and wheel round the spires, and the flags and bunting blow.

Every line, wash and letter is drawn by code written in [Blood](https://github.com/anomalyco/blood). No picture, font file or image generator is used. This README's own cards are drawn by this repository, from [`examples/readme/cards.conf`](examples/readme/cards.conf).

### Yours in three steps

1. Open **[h55n.github.io/gothic-git](https://h55n.github.io/gothic-git/)** and type your GitHub name. It reads your real figures from GitHub: every repository, your contribution calendar, your streaks, stars and followers.
2. Pick one of four ready layouts, or drag, size and restyle the cards in the live README. A visitor counter is on already.
3. Press **Apply to my README**, then **Commit changes** on the page GitHub opens. Within a minute the cards are in your profile README, and they redraw themselves every day.

Nothing else to install or sign up for. Your own words in the README stay where they are, under the cards.

<p align="center">
  <img src="examples/readme/numbers.png" width="495" alt="In numbers: 16 kinds of card, 16 scenes, 8 personas, 0 pixels drawn by JavaScript">
  <img src="examples/readme/kinds.png" width="495" alt="Sixteen kinds of card">
</p>

<p align="center"><img src="examples/readme/d-profile.png" width="840" alt="On your profile"></p>

## On your GitHub profile

A profile README is the README of the repository named after you: `YOU/YOU`. GitHub shows it at the top of your profile page.

**One tap:** open the [site](https://h55n.github.io/gothic-git/), type your name, pick a layout, and press **Apply to my README**. GitHub opens a new file, `.github/workflows/gothic-git.yml`, already filled in; press **Commit changes**. That one file holds every card's settings. It draws the cards onto a branch named `gothic-cards`, lays them into your `README.md` between two hidden markers, and does it again every day so your figures stay fresh. Whatever you already wrote in your README stays, under the cards; move the markers and the cards move with them:

```markdown
<!-- gothic-git:start -->
<!-- gothic-git:end -->
```

**By hand**, the same workflow looks like this:

```yaml
name: Gothic Git
on:
  workflow_dispatch:
  schedule:
    - cron: "17 3 * * *"
  push:
    paths: [".github/workflows/gothic-git.yml"]
permissions:
  contents: write
jobs:
  draw:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: h55n/gothic-git@main
        with:
          readme: README.md          # leave out to draw the cards without touching the README
          settings: |
            [header.png]
            kind = header
            title = {name}
            text = {description}

            [streak.png]
            kind = streak

            [languages.png]
            kind = langs
            show = 495               # how wide it shows in the README; cards sit side by side while they fit in 1000
```

On a profile, `auto` and the `{slots}` fill in from you, from GitHub's own figures: your followers, your public repositories, the stars on your own repositories, your languages, and your last year of contributions with your current and longest streak.


<p align="center"><img src="examples/readme/d-site.png" width="840" alt="Make a whole README"></p>

## Make a whole README

Open the site at **[h55n.github.io/gothic-git](https://h55n.github.io/gothic-git/)** (its source is in [`docs/`](docs/)) and type your GitHub name. It reads your profile, every one of your repositories and your contribution calendar, and lays out a whole README in the first of four layouts:

| Layout | What it holds |
| --- | --- |
| The Cathedral | Everything, in order: your name, words that type, your ledger and streak, your year in glass, your figures and languages, what you are building, trophies, the last month, your tools, your honours and a quotation |
| The Chapel | Short and quiet: a header, words that type, your streak and languages, and two projects |
| The Scriptorium | For the numbers: ledger, figures, streak, languages, the year, the last month and trophies |
| The Workshop | For the work: what you are building now, what you are known for, your tools, streak and languages |

The README on the right of the page is the editor: drag a card to move it, pull its right edge to size it (it snaps to widths that pair and stack neatly), and click it to change its words or picture. Add any of the sixteen kinds of card, and set the glass, first letters, frames and motion for the whole page. Every preview is drawn by the same Blood code, compiled to WebAssembly and run in your browser. Then press **Apply to my README**.

The site finds the persona in your work (the Archivist, the Cartographer, the Artificer, the Mason, the Scribe, the Merchant, the Gardener or the Bard) and picks pictures, glass and words to suit it, with medallions for your honours. It reads the contribution calendar through the public service at github-contributions-api.jogruber.de, because a web page cannot read GitHub's calendar itself; on your profile, the Action reads GitHub's own figures. To run the site yourself, build it with `./builder/build.sh` and serve the `docs` folder with any static web server.


<p align="center"><img src="examples/readme/d-moving.png" width="840" alt="Moving cards"></p>

## Moving cards

Every card moves, as animated PNG, which GitHub shows moving in a README. First the card **writes itself in**: the pen lays down the title and the words stroke by stroke while the picture comes up out of its sketch. Then its world comes to life:

- **The minster**, made for these cards: masons hammer at their blocks in the yard by the aisle, a hauler draws a stone up to the scaffold and lets it down again, a monk with his books and a carter with his barrow walk their rounds of the close, somebody sweeps under the poles, doves peck on the paving and wheel round the three spires, and every pennant and string of bunting blows.
- **The chapel**: a monk with a lantern goes round the close, a gardener waters the beds, a mason mends the front step and somebody sweeps.
- **The spire**: a carter carries his sack round the tower while a mason works by the door, and doves circle the spire.
- **The portal**: pilgrims cross before the great doors with flowers and baskets, and one kneels at them.
- **A room of the city**: its flags fly, its water runs, its wheels turn, the people at work go about their business, and the walkers cross the room on their rounds.
- **The stat cards** each have a movement of their own once written in: the sun crosses the year's stained glass, a red lozenge rides the month's line and lights each day, light passes along the languages, the skill tiles catch the light in turn, light runs along the trophy shields, and the streak's flame flickers.
- **The rose window** draws itself, the finished glass spreading round over its sketch like a clock's hand, and **the pointed window** blooms up from the ground.

Only what moves is drawn again. The stone, the glass and the paving keep the strokes of the first drawing, so the buildings stand still while the people work, and a moving card stays a few megabytes at most.

| | |
| --- | --- |
| ![The minster writing itself in, then its masons, hauler, monk and carter at work](examples/moving/banner-minster.png) | ![Rose window drawing itself](examples/moving/banner-rose.png) |
| ![Moving stats card with the library](examples/moving/stats-library.png) | ![The chapel with its monk, gardener and mason](examples/moving/banner-chapel.png) |
| ![Pilgrims crossing before the portal](examples/moving/stats-portal.png) | ![A carter going round the spire while a mason works](examples/moving/medallion-spire.png) |

A moving room of the city takes the Action a few minutes to draw; the minster, chapel, spire and portal about two. Each card can have its own animation: set `motion` in its section, or pick it on the site under the card. Set `motion = none` for a still card, `motion = write` for a card that only writes itself in, or fewer `frames` for a smaller file. On the site every preview does the same: it writes itself in, then its people go about their work.


<p align="center"><img src="examples/readme/d-cards.png" width="840" alt="The cards"></p>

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
| `streak` | The year's contributions, the current streak in a ring of red ink under a flame, and the longest streak | 495 × 195 |
| `trophies` | A shelf of shields, one for each figure, glazed and lettered by rank: S, A, B or C | 840 × 190 |
| `typing` | Words that type themselves, one line after another, with a red caret | 840 × 70 |
| `graph` | The last month of contributions as a pen line over a wash | 840 × 240 |
| `tiles` | Skills as glazed tiles, two letters large on each and the name under it | 840 × 200 |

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

| | |
| --- | --- |
| ![Streak card](examples/streak.png) | ![Typing words](examples/typing.png) |

![Trophies](examples/trophies.png)

![Activity graph](examples/graph.png)

![Skill tiles](examples/tiles.png)


<p align="center"><img src="examples/readme/d-put.png" width="840" alt="Put a card in your README"></p>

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
         - uses: h55n/gothic-git@main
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
| `{contributions_total}`, `{active_days}` | Contributions in the last year, and the days that had any |
| `{streak}`, `{longest_streak}`, `{busiest_day}` | The current and longest run of days with contributions, and the most in one day |

`stats = auto` gives stars, forks, issues and language. `langs`, `pin` and `activity` cards fill themselves if you leave them empty.

### Settings

Give them as inputs of the Action, or as `key = value` lines in `.github/gothic-card.conf`. Inputs win over the file. Or write the same lines right in the workflow, under `settings: |`, as the site does. Two more inputs go with a profile: `readme: README.md` lays the cards into that README between its markers, and a card's `show = 495` sets how wide it shows there.

| Setting | What it does | Default |
| --- | --- | --- |
| `kind` | One of the kinds in the table above | `banner` |
| `title` | The title. Its first letter is written in red. | the repository's name |
| `text` | Words under the title. A `\|` starts a new line. | the repository's description |
| `note` | A red line at the foot | `owner/repo` |
| `scene` | A room of the city: `cathedral`, `garden`, `library`, `court`, `harbor`, `market`, `glasshouse`, `opera`, `observatory`; gothic buildings made for the cards: `minster`, `chapel`, `spire`, `portal`; glass: `rose`, `window`; or `none` | `rose` |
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
| `motion` | `auto`: the card writes itself in, then its picture moves; `write`: it only writes itself in; `none`: a still card | `auto` |
| `frames`, `step` | Drawings in one loop of a moving card, and how many twelfths of a second of the city each one moves on | 24, 2 |
| `initial` | `illuminated`: a capital first letter in red on gold, with pen flourishes; `none`: a plain red letter | `illuminated` |
| `repo` | For a `pin`: which repository, as `owner/name`. The Action reads its facts | the current one |
| `out` | File name, when the config draws one card | `gothic-card.png` |
| `dir` | Folder for the cards in the workspace, when the config draws several | `gothic-cards` |
| `branch` | Output branch. Empty draws the card into the workspace only, for your own steps to use. | `gothic-cards` |

The letters cover English, the accented letters of most Western European languages, digits and common marks. Anything else is written as a small diamond, so it is easy to spot.

<p align="center"><img src="examples/readme/d-blood.png" width="840" alt="All in one world"></p>

## All in one world

Most profile READMEs borrow pictures from outside services. Gothic Git draws its own, in the same ink and glass, from GitHub's own numbers, refreshed by the Action every day:

| What people usually add | The Gothic Git card |
| --- | --- |
| A stats card | `stats`, or `trophies` for a shelf of ranked shields |
| A streak card | `streak` |
| Typing words | `typing` |
| An activity graph | `graph` |
| Skill icons | `tiles` |
| Top languages | `langs` |
| The contribution calendar | `activity`, as stained glass |
| A visitor counter | The Gothic Git counter, below |

A README cannot run code, so "all in one world" means every picture in it is drawn by Blood. The motion follows the same rules as a film made in Blood: every drawing is a pure function of its moment, so any frame can be drawn alone and comes out the same every time. The pen eases in and settles, the strokes just laid come up from nothing so no stroke pops in whole, the washes bloom from the ground with a wet edge, and the people walk their own rounds through the loop.

<p align="center"><img src="examples/readme/d-counter.png" width="840" alt="A visitor counter of our own"></p>

## A visitor counter of our own

<p align="center"><img src="examples/counter-candle.svg" alt="pilgrims: 1,237, beside a candle in a pointed niche"> <img src="examples/counter-bell.svg" alt="pilgrims: 1,238, beside a bell in its belfry"></p>

A counter is the one piece that cannot be a picture made ahead of time: it has to add one each time someone opens your profile, so something has to answer every visit. A README image and GitHub Pages only serve files, so they cannot count by themselves.

[`counter/`](counter/) is a tiny Cloudflare Worker that does it. It keeps each count in a small database and answers with a parchment badge: the red word, a candle whose flame sways and whose glow breathes (or a bell that swings in its belfry), and the number inked in as the page opens, in the cards' own letters, written once by the Blood pen into [`counter/glyphs.json`](counter/glyphs.json).

To run one, with a free Cloudflare account, press the button and follow its steps. It copies the folder, makes the database and deploys the worker:

[![Deploy to Cloudflare](https://deploy.workers.cloudflare.com/button)](https://deploy.workers.cloudflare.com/?url=https://github.com/h55n/gothic-git/tree/main/counter)

Or from a terminal, with Wrangler 4.45 or newer, which makes the database by itself the first time:

```sh
cd counter
npx wrangler login
npx wrangler deploy      # prints your worker's address
```

Then put it in your README, with your GitHub name:

```markdown
<img src="https://gothic-git-counter.YOU.workers.dev/YOUR-NAME.svg?label=pilgrims" alt="Visitors">
```

| Setting | What it does |
| --- | --- |
| `look=candle` | A candle in a pointed niche. This is the default. |
| `look=bell` | A bell swinging in its belfry. |
| `look=plain` | The word and the number only. |
| `label=pilgrims` | The red word, up to 24 letters. The default is `visitors`. |
| `add=0` | Shows the count without adding to it. |

One worker can count for any number of people, each under their own name, so a single counter can serve a whole team or everyone who uses the site. The free plan answers 100,000 views a day. The worker tells GitHub's image proxy not to keep the picture, so each view counts and shows the new number. `node counter/test.mjs` runs it locally with a stand-in database.

## Draw a card on your own computer

You need Blood 0.0.26 and Clang 16 or newer.

    ./action/run.sh                                   # installs Blood if needed, builds, draws gothic-card.png
    .tools/card my-card.png title="My Project" scene=harbor "text=What it does, in a line."
    .tools/card my-card.png --from my-card.conf       # settings from a file, as in examples/
    .tools/card cards/ --from examples/all-cards.conf --data facts.conf   # many cards; facts fill {slots}

Cards without a room take a fraction of a second, and a card with the rose or the pointed window a second or two. A card with a room of the city takes ten to fifteen seconds, because the whole room is modeled, lit and inked.

## Why an Action, and not a link that draws on request

Cards like github-readme-stats are drawn by a server each time the README is opened. GitHub's image proxy gives up after a few seconds, and a room of the city takes ten seconds or more to draw. Drawing once in an Action, then serving the finished picture from the repository, is fast for every reader and needs no server.


<p align="center"><img src="examples/readme/d-made.png" width="840" alt="How it is made"></p>

## How it is made

- `src/card/letters.blood`: the lettering. Each letter is a few pen moves on a small grid. A broad nib held at a slant is dragged along them, so lines are thick or thin by the direction the pen moves, as in a gothic manuscript. Letters lean and sit a little unevenly, and the pen skips where the paper's grain stands high.
- `src/card/card.blood`: the settings, the banner, stats and medallion cards, the hand-ruled frame, the gold rule under the title, and the scenes.
- `src/card/kinds.blood`: the other kinds, and the watercolor glaze that fills language bands, glass panes and badges.
- `src/card/apng.blood`: animated PNG, keeping only what changed from one drawing to the next.
- `src/card/extras.blood`: the streak, trophies, typing words, activity graph and skill tiles.
- `counter/`: the visitor counter's worker, and the letters it writes with.
- `src/card/chapels.blood`: the gothic buildings made for the cards: the minster, the chapel, the spire and the portal.
- `src/card/web.blood`: what the site calls, compiled to WebAssembly, including the drawings of a card writing itself in.
- `docs/`: the site, served by GitHub Pages. Its script only fetches public GitHub figures, works out the persona, keeps the form and writes the files; every dot is drawn by Blood. `builder/` is the earlier, plainer page.
- `src/card/main.blood`: the `card` command.
- Everything else in `src/` is the paper, the inks, the washes and the rooms of the city, unchanged from the project credited below.

<p align="center"><img src="examples/readme/d-credit.png" width="840" alt="Credit"></p>

## Credit and license

The art style and the idea come from [Gothic World](https://github.com/kevintngo/gothic-world) by Kevin Ngo. Its paper, inks, washes and rooms are used in `src/` under the MIT License, and its copyright notice is kept in [`LICENSE`](LICENSE), as that license asks. Gothic Git's cards, the minster and the other buildings, the Action, the counter and the site are added under the same license.

<p align="center"><img src="examples/readme/closing.png" width="840" alt="Every line, wash and person is drawn by code."></p>
