# Intuitive Statistics for Biologists: the app

Interactive experiments that go with the course *Intuitive Statistics for Biologists*, for the web and for Android. The website is at https://geertpotters.github.io/intuitive-statistics-app/. Change a setting, watch what happens, and find out why. Each experiment also shows the matching R code (tidyverse).

The edition for mariners, *Intuitive Statistics for Mariners*, tells the same statistics with stories for bridge officers, captains, pilots, and marine engineers: https://geertpotters.github.io/intuitive-statistics-app/mariners/. It has the same 19 modules, exercises, test guide, and calculator, in the same five languages.

The edition for biologists has 89 experiments, spread over the 19 modules of the course, exercises for every module, a guide to the right test, and a power calculator for eleven designs. The data are simulated, except for a few classical data sets that come with R (`PlantGrowth`, `iris`, `anscombe` and, for mariners, `MASS::ships`). The app asks for no permissions, works offline and records nothing.

## Installing on Android

1. On the phone, go to the [latest release](https://github.com/geertpotters/intuitive-statistics-app/releases/latest), tap `Statistics-….apk` (biologists) or `Mariners-….apk` under "Assets" (Android 8 or later) and open it.
2. Android asks whether your browser may install apps. Allow it.
3. If Play Protect warns that it does not know the developer, choose to install anyway. The app does not come from the Play Store.

## Building

- **App and website:** `node build.mjs` (no packages needed). This writes `dist/statistics-app.html`, the whole app in one file, and `dist/site/`, the website that also works offline.
- **Android (8 or later):** see the comments at the top of `android/build-apk.sh`. The signing key is not in this repository. Without it you can build and sign your own version, but not an update of an installed one.

## Releasing a version

1. Open a pull request to `main` and raise both numbers in `android/version.txt` (name and version code). GitHub then runs the checks below and builds the app with a throwaway key.
2. Merge it. GitHub builds the app, signs it with the real key, publishes it as a release and updates the website (GitHub Pages). A direct push to `main` publishes nothing.

The key is stored as two repository secrets, `SIGNING_KEY_BASE64` and `SIGNING_KEY_PASSWORD`. The workflow is `.github/workflows/release.yml`.

## Changing the app

- **Texts:** `src/lang/` holds the texts per language: `en.js` (the experiments) and `en-tools.js` (test guide, own data, power calculator, exercises, teaching mode), and the same two files for Dutch (`nl`), French (`fr`), German (`de`), and Ukrainian (`uk`). Every reader chooses a language with the button at the top. To correct a translation, change the text in these files. For another language, copy both English files, translate them, and add the code to `LANGS` in `build.mjs`. Texts that are missing appear in English. The R code stays in English.
- **Editions:** `src/story.js` holds the numbers, units, and drawings that belong to a story and not to the statistics. An edition is a folder in `src/editions/` with its name and package (`edition.json`), its own values (`story.js`), its texts (`texts.js` and `text/<language>/`: only what differs), its R code and extra experiments (`experiments.js`), and its icon. So a repair in the calculations reaches every edition. `modules` and `pages` in `story.js` say which modules and pages have their stories ready.
- **Test guide:** `src/guide.js` holds the questions and methods, with the R code. **Own data:** `src/data.js` reads the CSV file on the device and shows it in views such as "compare" and "repeat". **Exercises:** `src/exercises.js` makes the numbers and knows the usual mistakes. The stories are in the language files. **Power calculator:** `src/plans.js` holds the calculations per design and `src/planner.js` the page. **Clusters:** `src/cluster.js`. **Teaching mode, links, QR codes:** `src/teach.js` and `src/qr.js`.
- **Experiments:** `src/modules/`, one file per module with one entry per experiment. `src/experiments.js` explains the parts of an entry and holds what the modules share.
- **Calculations:** `src/stats.js` and `src/models.js`. Drawing: `src/plot.js`.

## Checks

With `EDITION=mariners` in front, `dump`, `clicks`, `shots`, `tools`, and `site` check that edition.

| Command | What it checks |
|---|---|
| `node test/dump.cjs out && Rscript test/check.R out` | Model fits against `glm()` and `MASS::glm.nb()`, and random settings. It also writes the R code that the app shows, so that you can run it. |
| `node test/models.cjs m.R && Rscript m.R` | Tests, regression, ANOVA, PCA, clusters, sample sizes, mixed models, and survival against R (needs the packages lme4 and survival). |
| `node test/clicks.cjs` | Presses every button of every experiment on a phone screen (needs Playwright). |
| `node test/shots.cjs` | Script errors and overflow, on a wide and a narrow screen (needs Playwright). Screenshots go to `/tmp/shots`. |
| `node test/site.cjs` | The website version: shared settings, back button, offline use (needs Playwright). |
| `node test/tools.cjs en out` | Exercises (every text, right answer and known mistake), test guide, own data, and teaching mode (needs Playwright). It writes the example data and the R code to the folder `out`, so that you can run them. |

## Where the app departs from the book

- The lake in 1.1 holds 300 perch instead of 20 000, so that you can see each of them.
- In 1.3, the net prefers heavy fish gradually. In the book, the mesh lets everything under a kilogram through.
- In 13.3 the nutrient has three levels instead of two, because Tukey has nothing to correct with one comparison per watering.
- 16.3 shows the median next to the mean of the book. The bootstrap interval for the median of 5 values hardly falls short.
- The app draws other random numbers than R, so the estimates differ from the printed ones while the settings are the same.

## Licence

© 2026 Geert Potters. The code, texts and drawings of this app are shared under [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/) (full text in `LICENSE`). You may use, share and adapt them if you name the source (Geert Potters, "Intuitive Statistics for Biologists: the app", with a link to this repository) and say what you changed, if your use is not commercial, and if you share your version under the same licence.

The fonts are not covered by this: Literata and Commissioner keep their own licence, the SIL Open Font License (see `src/fonts/`). The book itself is not part of this repository or of this licence.
