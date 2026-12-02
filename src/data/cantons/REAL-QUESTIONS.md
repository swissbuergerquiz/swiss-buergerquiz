# Adding canton questions that real people were asked

The goal: for each canton, **25 new questions that real people report being asked** about that canton in their naturalisation test or interview. Answers must be correct: people study with them for their citizenship.

Also read `src/data/cantons/README.md` (format, four languages, Swiss conventions, "never include") and `src/data/FEDERAL.md` (how `src` and `seen` work).

## Step 1: find questions people were asked about this canton

Search in the canton's languages and English. Good places:
- **Official material:** many cantons and communes publish practice tests, question catalogues, sample interview questions or civics-course content (for example Zurich's Grundkenntnistest catalogue, Aargau's Einbürgerungstest, Bern's sample test, St. Gallen, Thurgau, Lucerne, Vaud's QCM, Geneva's and Neuchâtel's questionnaires, Fribourg's civic information). Communes in the canton often post their own question lists too.
- **Reports:** Reddit (r/Switzerland, r/askswitzerland and city subreddits), English Forum Switzerland, expat forums, blogs ("Einbürgerungsgespräch <Kanton> Fragen", "naturalisation <canton> questions posées", "naturalizzazione Ticino domande"), and news articles that quote questions from a canton's test (SRF, 20 Minuten, Watson, Blick, RTS, RSI, local papers).

Use only questions **about the canton** (its politics, geography, history, culture, economy, capital). Leave out questions about Switzerland as a whole (the federal set already has 431) and questions about one small commune.

## Step 2: verify the answer

The report shows the question is asked; it does not prove the answer. Confirm every answer on a reliable page (the canton's website and laws, the commune, hls-dhs-dss.ch, bfs.admin.ch, SRF/RTS/RSI). If you can't confirm it, leave it out.

## What to write

- **25 new questions per canton, each with a `seen` link** to the report or catalogue where it appears, and a `src` link where you confirmed the answer.
- **If a reported question is already in the canton file** (same fact), don't write it again: add the `seen` link to the existing question instead. These don't count toward the 25, but they are valuable: the app marks them "asked in real tests".
- If you truly cannot find 25 new reported questions for a small canton, stop at what you found and say so. Don't invent questions without a `seen` link to reach the number.
- New ids continue after the highest id in the file. Never change existing ids.
- Don't name current office holders. Date numbers that change ("Stand 2026").

## Working

- Add entries in batches and save after each batch, so nothing is lost if the session is interrupted.
- Search economically: a canton's catalogue often gives many questions at once.
- After each batch run `node scripts/check-questions.mjs XX`. It must end with "No errors found"; the count line shows how many questions are marked "asked in real tests".
- Only edit your assigned canton files. Don't run git or build the app.
