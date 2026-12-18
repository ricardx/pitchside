# Pitchside devlog

One entry per session: what I built, what I learned, what's next.

---
## 2026-11-05 — Milestone 0: Setup
- Built: created the Pitchside Expo project (TypeScript + Expo Router), reset it to a blank app, ran it on my phone with Expo Go, pushed it to GitHub.
- Learned: every file in src/app/ is a screen; package.json lists dependencies and node_modules is rebuilt with npm install; git status/add/commit/push.
- Next: Milestone 1, tab navigation with Leagues, Games and Profile screens.

## 2026-11-05 (part 2) — Milestone 1: tabs + fake data
- Built: bottom tab navigation (Games, Leagues, Profile) and src/data/fakeData.ts with a Game type and 3 fake games.
- Learned: _layout.tsx decides how screens show and every screen must be declared with Tabs.Screen; props and the {{ }} syntax; TypeScript types and union types; why ids must be unique; why prices are stored in cents and times in UTC.
- Debugging: read an Expo error as "what broke → which thing → suggested fix".
- Next: export the Game type, then show the games as a list on the Games screen (.map() and key).

## 2026-11-07 — Milestone 1: games list
- Built: Games screen lists the fake games; formatDate (UTC → local time) and formatPrice (cents → "Free"/"$10.00") helpers; refactored each game into a reusable GameCard component.
- Learned: .map() turns an array into JSX; key must be unique and goes where .map() is; export vs export default; === over ==; writing my own props with a type; naming things for what they are; a refactor changes structure, not behaviour.
- Next: tap a GameCard to open the Game detail screen (stack inside tabs, dynamic route game/[id].tsx).

## 2026-11-08 — Milestone 1: game detail
- Built: root Stack wrapping the tabs ((tabs) route group); tappable GameCard (Link + Pressable); dynamic route game/[id].tsx that finds the game by id and lists its confirmed players; Player and Signup types with fake data.
- Learned: dynamic routes ([id]) and route groups ((tabs)); the card sends the id, the screen reads it with useLocalSearchParams; hooks only go inside components; .map vs .find vs .filter; handling undefined with an early return and ?.; why signups are a separate join table (data belongs to "this player in this game").
- Git: git detects moved files as renames once staged.
- Next: waitlist (sorted by signup time) and "spots left" on game detail, then sign up / drop buttons with useState.

## 2026-11-10 — Milestone 1: spots left + waitlist
- Built: "X spots left" (capacity − confirmed) and a waitlist sorted by signup time with positions ("1. Olivia") on game detail.
- Learned: .length is a property, not a method; .sort() with a compare function and getTime(); .sort() changes the array it's called on, so sort a filtered copy; map's index; test a sort by swapping data; name variables for what they hold.
- Next: sign up / drop buttons with useState.

## 2026-11-12 — Milestone 1: state + sign up
- Built: signups now live in useState; a Sign up button adds me as confirmed (spots open) or waitlisted (full), and hides once I'm signed up.
- Learned: state = data a component remembers, change it with the setter and React redraws; never change state directly, copy it with [...arr, x]; onPress takes a function without (); event handlers aren't hooks so they can go after the early return; typing an object (: Signup) so status stays a valid value; read TS errors bottom-up; conditional rendering with &&.
- Insight: state resets when you leave the screen, which is why we need a database.
- Next: Drop button ({ ...s, status: "dropped" }) and auto-promoting the first waitlisted player.

## 2026-11-17 — Milestone 1: drop + auto-promotion
- Built: Drop button (Sign up / Drop ternary) and auto-promotion of the first waitlisted player when a confirmed player drops.
- Learned: change one item with .map + { ...s, status: "dropped" }; .map already returns a new array (no extra spread); set state ONCE with the final array, because the setter doesn't update the value immediately; arr[0] can be undefined; type a mid-chain map with (s): Signup =>; test by temporarily switching currentPlayerId.
- Next: fake leagues data → finish Milestone 1.

## 2026-12-09 — Back after a break: housekeeping
- Fixed: commit 2def1bf had a half-finished rename (idToPromote) that would crash Drop; committed the fix.
- Learned: run `npx tsc --noEmit` before every commit; check `git status` before `commit -am`.
- Next: League type + fake leagues on the Leagues tab, then Milestone 2.

## 2026-12-11 — Milestone 1 complete ✅
- Built: League type + fake leagues, listed on the Leagues tab. Milestone 1 done: navigation, game list/detail, waitlist, sign up/drop with all signup rules, all on fake data.
- Learned: a race condition — two phones can both see "1 spot left" and both confirm, because checking and saving are separate steps. The fix is making check + save ATOMIC inside the database (a SQL function), not in app code.
- Next: Milestone 2 — what a backend/database/auth is, Supabase setup, designing profiles/leagues/league_members.

## 2026-12-17 — Milestone 2: connected to Supabase
- Built: created the Supabase project; app now has a Supabase client (src/lib/supabase.ts) reading the URL + publishable key from .env (git-ignored). Connection verified.
- Learned: frontend vs backend; tables/rows/columns = my types/objects/fields; auth gives the phone a session "ticket"; the publishable key is public, so RLS rules in the database decide what each user can do; the secret key must never ship.
- Debugging: "Invalid API key" hid two problems (wrong variable name + a bad first copy of the key). Fix one thing, retest, repeat.
- Next: design the profiles table + RLS, then sign up / log in screens.

