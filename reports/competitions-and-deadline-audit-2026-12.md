# Competitions expansion and deadline audit, December 2026

Report for Madan Kumar PC, covering `PRD-FuturePathways-Competitions.md` (PRD 1) and `PRD-FuturePathways-Competitions-Addon.md` (PRD 2). Work done 7 and 8 December 2026. Every date on the site was checked on the organiser's own page; the row-by-row evidence is in `verification-log.md` in this folder.

## What changed on the live site

| Area | Before | After |
|---|---|---|
| Competitions table rows | 41 | 95 (19 from PRD 1 Phase 2 and the add-on's urgent rows, 35 from the grade-B lists) |
| Where a competition's date is stored | Table row and a hand-copied list in the post | Table row only; the post's Key dates box, the Deadlines page and the home strip read it from there |
| Per-row checked date | None (one date for the whole table) | Shown in every row |
| India route | Mentioned in prose for three rows | Named and linked in every "Through a national round" row |
| Post title | "41 Competitions and Programmes..." | "Competitions and Programmes for School Students in India, 2026-27" (URL unchanged) |
| New posts | | Summer Programmes Abroad 2027 (15 programmes: 8 described, 7 shared with the table); UniPrep 101 Summer School 2027 (Singapore) |
| Deadlines page | 105 upcoming, 55 past | 145 upcoming, 52 past (duplicates merged) |

## F8 fixes

- Yale Young Global Scholars: 7 Jan 2027 (IST) everywhere; Animayo moved to 1 Jan 2027 (IST) by the same rule.
- JEE Main 2027 Session 1 shows once on the Deadlines page; the same rule merges TNEA and JEE Advanced duplicates.
- The home "Closing soon" strip leads with the competition name and shows each deadline once.
- Key-date badges on cards, post pages and the Deadlines page now read "Coming up / Soon / Today / Past" instead of "Open / Closing soon"; the HKU card no longer says "Open 25 Aug 2027".
- Title count removed (see above).

## Dates changed

| Entry | Old | New | Why |
|---|---|---|---|
| Yale Young Global Scholars deadline | 6 Jan 2027 | 7 Jan 2027 | 11:59 PM US Eastern on 6 Jan is 10:29 AM IST on 7 Jan |
| Animayo poster contest deadline | 31 Dec 2026 | 1 Jan 2027 | 23:59 Canary time on 31 Dec is 5:29 AM IST on 1 Jan |
| Caltech and MIT test dates | "scores due" | "last chance to sit the SAT or ACT" | The pages say the test must be taken before 31 Dec |
| Non-Trivial row | priority deadline 15 Dec | final deadline 4 Jan 2027 (priority kept as a key date) | So the row stays open until the final date |

## Removed from the Deadlines page (estimates, month-only or unsourced dates)

IISc "JEE Advanced 2027 brochure expected", PES "February 2027" merit list and "June 2027" registration, CMI "applications expected to open 1 Mar 2027", Amrita "AEEE window 15 Apr to 7 May (tentative)", JGU "late phase LNAT 28 Feb 2027" (source was a news site; JGU publishes no phase dates). Each stays in the post's body text with the word "expected" or "tentative".

## Added

Non-Trivial final deadline (4 Jan), Earth Prize submissions (31 Jan), Wolfram regular decision (15 Mar), JEE Main Session 2 form (3 Feb) and exam (2 to 7 Apr 2027), JEE Advanced 2027 exam day (23 May), Technovation submission date (6 May IST), plus every date carried by the 54 new rows and the two new posts.

## Could not be verified (sites block automated readers)

UCL (LNAT by 31 Dec; January tests), Imperial (own page; the UCAS 13 Jan date is confirmed on ucas.com), McGill (15 Jan), NUS (application window and the two Zoom webinars), UWC Dilijan (25 Jan), SRM (SRMJEEE phases), University of Melbourne (31 May), Conrad Challenge, NASA Space Apps, HKU Academy for the Talented. These entries were left as they were. Please open them yourself when you can.

## Rows left out, and why

PRD 1 and PRD 2 named 107 competitions to add. 54 are on the site. The rest fall into five groups (full list in the verification log):

1. **No organiser page could be read** (blocked, JavaScript-only or unreachable): iGEM, AMC 10/12, World Mathematics Team Championship, International Research Olympiad, VEX, RoboCupJunior, FIRST Robotics India, Marshall Society, Cambridge Re:think, Pulitzer Center, PLURAL+, FAI Young Artists, Poster for Tomorrow, Oxford Said Climate Tech, World of 8 Billion, HIR Academic Writing Contest, MATE ROV, International Biology Bowl, TOPSS, New York Times contests.
2. **No official page found at all**: OCAR Oxford Essay Prize, YRIS Essay Prize, Harvard Crimson Global Essay Competition, Think Essay Prize, Lumiere Scholars Essay Award, International Youth Environmental Contest, Global Youth Entrepreneurship Challenge, International Neuroscience Olympiad, NASA Rover Challenge and NASA art contest.
3. **No current cycle open or announced**: Georgetown Journal, Princeton Legal Journal, Columbia Undergraduate Law Review, Columbia Political Review, Biomimicry Youth Design Challenge, Doodle for Google India.
4. **No route for India**: Destination Imagination, SAGE Global, STEM Racing India, Brain Bee India (dead link), WSDC (society named, no site or dates), IYNT.
5. **Not for school students or not a competition**: Microsoft Imagine Cup (adults), Red Dot Junior (eligibility not stated), Hult Prize (no school track), Harvard Model Congress Asia (no dates on the page).

## US-only competitions

The 20 (PRD 1) and 15 (PRD 2) US-only competitions were not rechecked; none was added. PRD 2 row 41, the European DNA Day Essay Contest (ESHG), was not checked either.

## Things for you to decide

1. **JGU late-phase LNAT date.** Removed because no JGU page publishes it. If you have the official notice, send the link and it goes back.
2. **Blocked sites.** The eleven sites above need a human reader each month.
3. **One Teen Story, Marshall Society and Cambridge Re:think** may be temporary outages; they can be retried next month.
4. **Zero Robotics** closes 16 Dec 2026 and **Patricia Grodd** on 16 Dec 2026 (IST). Both are on the site now; worth a mention to any student who fits.
5. **Monthly audit.** Agreed on 8 Dec: on or about the 1st of each month, recheck every date in the next three months. The rule is in CLAUDE.md, but nothing runs it on its own: it happens when you ask Claude to run it. The first run is due 1 January 2027.

## Still to do from the PRDs

- The verification pass used 7 and 8 Dec 2026 as the checked date for every row; the table shows it.
- The Summer Schools in India post still carries its five dates by hand (its table has no deadline field). That can move to the derived model later.
- The PRD 2 count target of 148 rows is not met because 53 rows failed the check; the live count is 95.
- Decisions 48 to 51 are recorded in CLAUDE.md; the two PRDs themselves are unchanged.
