# Writing more federal questions from real test experiences

The goal: questions that **real people say they were actually asked** in Swiss naturalisation tests and interviews, about Switzerland as a whole (not one canton). People will study with them for their citizenship, so every answer must be correct.

Read `src/data/cantons/README.md` too: format, four languages, Swiss conventions and the "never include" list apply here as well.

## Step 1: find questions people report

Search widely, in all three languages and English. Good places:
- Reddit (r/Switzerland, r/askswitzerland, r/zurich, r/geneva, r/basel), English Forum Switzerland (englishforum.ch), expat forums and Facebook-group write-ups that show up in search
- Blogs and experience reports: "my naturalisation interview", "Einbürgerungsgespräch Fragen Erfahrung", "Einbürgerungstest Fragen gestellt", "entretien de naturalisation questions posées témoignage", "naturalizzazione colloquio domande esperienza"
- YouTube video descriptions and comments found through search
- Practice question catalogues published by cantons and communes (for example the Zurich Grundkenntnistest material, Aargau, Bern, St. Gallen, Thurgau, Lucerne, Vaud, Geneva and Neuchâtel questionnaires): use only their **federal-level** questions

Many reports repeat the same classics. Prefer questions reported by several people, but include rarer ones too.

## Step 2: verify the answer from a reliable source

A blog or forum shows that a question **is asked**; it does not prove the answer. Confirm every answer on a reliable page: admin.ch and its offices (bk, sem, bfs, eda, bj, bsv…), ch.ch, parlament.ch, fedlex.admin.ch, hls-dhs-dss.ch, swissinfo, SRF/RTS/RSI. If you cannot confirm it, leave it out.

## Format

```js
{id:"fi1",c:"pol",src:"https://www.admin.ch/...",seen:"https://www.reddit.com/r/askswitzerland/...",
 de:["Frage?","Richtig","Falsch","Falsch","Falsch","Erklärung."],
 fr:[...], it:[...], en:[...]},
```

- `src`: where you **confirmed** the answer (required).
- `seen`: where a real person reported being asked this, or the practice catalogue it comes from. Add it whenever you have one; the app may show these as "asked in real tests".
- `c`: "pol" (politics, institutions, rights, duties, law), "geo" (country, society, everyday life, economy, culture) or "hist" (history).
- `id`: your file's prefix plus a number (fi = institutions, fl = life, fc = country, fh = history).

## Don't duplicate

Read `src/data/federal.js` and `src/data/federal-extra.js` (96 existing questions) and don't repeat their topics. Stay inside your own topic area so you don't overlap with the other three writers. A question that asks the same fact from a different angle counts as a duplicate.

## Current office holders

Don't name current office holders (Federal Councillors, Federal President, party leaders). Interviews do ask about them, but they change; the app tells users to learn them from the news.

## Working

- Add entries in batches of 10–15 (insert before the final `];`) and save after every batch, so nothing is lost if the session is interrupted.
- Search economically: one search often reveals several reported questions, and one official page often confirms several answers.
- After each batch run `node scripts/check-questions.mjs FED-<yourfile>` (for example `FED-history`). It must end with "No errors found".
- Only edit your own file. Don't run git or build the app.
