# Content map: Muezzin → IRO

| Muezzin | IRO | Notes |
|---|---|---|
| Top bar phone/location | Contact phone, short address | Settings → contact |
| Namaz Timings dropdown | Prayer times (optional) | Manual in admin; toggle `prayerTimes.visible` |
| Hero slider (3 slides) | Mission-led slides | Own copy and photos |
| About + Vision/Mission | About IRO + Vision/Mission | From prospectus |
| Services (4 cards) | Programs: research, education, outreach, social welfare | Replace with real programs |
| Stats strip | Real numbers only | No invented stats |
| Pillars of Islam | Foundations / Learn the basics (optional) | Prospectus content |
| Hajj & Umrah packages | Dropped | Unless IRO offers them |
| Latest articles | Articles and news | Collections `blog`, `news` |
| Instagram feed | Dropped / gallery later | |
| Scholars | Scholars and team | Collection `people` |
| Charity campaigns | Social activities (in Programs) | Progress bars only if donations |
| Events | Events | Collection `events` |
| Online classes | Courses (later) | |
| Audio sermons | Lecture library (later) | |
| Contact | Contact | Form + details |
| (new) | Publications, volunteer, Q&A | Only if the prospectus has them |

## Collections and who edits them
Posts (blog, news), events, people, programs: full CRUD in the admin. Pages: reorder, hide and edit sections. Settings: brand, contact, nav, social, prayer times, footer.

## Placeholders currently in mock data (replace from the prospectus)
Everything under `frontend/src/data/` is placeholder: organization blurbs, program names, people (`Name Surname`), contact details, event details, prayer times, statistics, and Bangla text (needs native review).
