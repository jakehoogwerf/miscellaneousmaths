# Misc Maths

A times tables race for the whole class. Students get the same shuffled questions (new every day),
race the clock, and see a live leaderboard. Works on phones, tablets and Chromebooks.

## Set up (once)

1. **Supabase:** open your project, go to **SQL Editor**, paste everything from `supabase.sql`, press **Run**.
2. **Keys:** put your Project URL and publishable (or anon) key in `config.js`.
   Never use the secret / service_role key: this file is public.
3. **GitHub Pages:** push this folder to a GitHub repository, then go to **Settings > Pages**,
   choose **Deploy from a branch**, branch `main`, folder `/ (root)`. Your site appears at
   `https://<your-username>.github.io/<repo-name>/` after a minute.

## Each lesson

1. Open the site. Enter a class code, timer and tables, then press **Make my class link**.
2. Put the projector leaderboard link up on the board. It has a **waiting room**.
3. Send the student link to the class (the same link works every day; the questions change at midnight).
   Students type their name and press **Join the race**; their names pop up in your waiting room.
4. Press **Start race for everyone**. Every waiting student gets 3-2-1-Go at the same moment,
   and scores arrive on the leaderboard live. Latecomers wait for the next start: just press it again.
5. Want a second race today? Change **Round** to 2 for fresh questions and a fresh leaderboard.

Each student's best score counts. To remove a score (e.g. a silly name), delete the row in
Supabase > Table Editor > `mm_scores`.

## Files

- `index.html`: the whole site (teacher setup, race, results, projector board)
- `race.js`: question shuffling and settings; tested by `node race.test.mjs`
- `config.js`: your Supabase settings
- `supabase.sql`: creates the leaderboard and waiting-room tables and their safety rules
- `assets/`: the design system and hover/press layer (from tasteskill, MIT)

To try it on your own computer, run `python3 -m http.server` in this folder and open
http://localhost:8000 (opening index.html directly won't work, because browsers block `race.js` from file://).
