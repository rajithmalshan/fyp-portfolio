# Intelligent Greenhouse Monitoring System: FYP portfolio, Semester 2

Plain HTML, CSS and JavaScript. Nothing to install or build.

## Put it on GitHub Pages

1. On GitHub, make a new **public** repository, for example `fyp-portfolio`.
2. Choose **Add file > Upload files**. Drag in everything from inside this folder (not the folder itself), then **Commit changes**.
3. Open **Settings > Pages**. Under *Branch* choose `main` and `/ (root)`, then **Save**.
4. After a minute or two the site is at `https://YOUR-USERNAME.github.io/fyp-portfolio/`.

## Add a week

1. Upload your pictures to `images/`.
2. Open `data/content.js`, copy the example week and paste it between the `[ ]` under `weeks`.
3. Change the text and commit. The mushroom for that week grows, and the week gets its own page with the address `#week-1`.

A week can have: objective, tasks (each with text, points and pictures), main numbers, extra sections
(circuit explanation, table, code), papers and files, a video and an outcome.
`data/week-example.js` shows every part. Copy only what you need.

Photos, results and the demo video are also in `content.js`.
If the weeks disappear, `content.js` probably has a missing comma or quote.

## Change the system design and circuits

Edit `data/system.js`. Add your block diagram and schematics by filling in `architecture` and `image`.

## Good to know

- `totalWeeks` in `content.js` sets how many weeks are drawn (15 now).
- Videos can be YouTube links, Google Drive links (share as "Anyone with the link") or files in `videos/`.
- The Photos section and the demo video stay hidden until you add them.
- To show a picture when you share the link, open `index.html`, find `images/social.png` and put your full site address in front of it.
- Colours are at the top of `css/style.css`.
- The small mushroom at the top takes 45 seconds to grow. Change `SECONDS` in `js/draw.js` to make it slower or faster.

Font: Mona Sans, SIL Open Font License (`fonts/LICENSE.txt`).
