# BNCC CU — Fact Audit Log (`AUDIT.md`)

This audit document records every factual claim across the BNCC CU website codebase that has been flagged with `[TODO: verify before publishing]`.

Before launching the website publicly as the official portal, each item below must be verified against official BNCC documentation, Ministry of Defence gazettes, University of Chittagong administrative records, or confirmed directly with the respective Platoon Under Officer (PUO) / Commanding Officer (CO).

---

## Summary of Flagged Claims

| Category | Count | Status |
| :--- | :---: | :--- |
| **Dates & Foundation Milestones** | 5 | Flagged with `[TODO: verify before publishing]` |
| **Locations, Addresses & Territories** | 6 | Flagged with `[TODO: verify before publishing]` |
| **Numeric & Statistical Claims** | 5 | Flagged with `[TODO: verify before publishing]` |
| **Curriculum & Program Specifics** | 7 | Flagged with `[TODO: verify before publishing]` |
| **Photo Action Captions (`cuWings.ts` & `about.astro`)** | 22 | Flagged with `[TODO: verify before publishing]` |
| **Photo Descriptions in Media Archive (`cuMedia.ts`)** | 27 | Flagged with `[TODO: verify before publishing]` |
| **Total Flagged Claims** | **72** | **Pending Verification** |

---

## 1. Dates & Foundation Milestones

| # | File & Location | Original Claim Text | Verification Source / Action Required |
| :-: | :--- | :--- | :--- |
| **D-1** | `src/pages/about.astro` (Line 27) | `"Established on March 31, 1976"` | Confirm exact establishment date of BNCC CU Platoon with CU Registrar / BNCC HQ archives. |
| **D-2** | `src/pages/about.astro` (Line 88) | `"Est. 1976"` (Army Wing structure card) | Confirm Army Platoon founding year at University of Chittagong. |
| **D-3** | `src/pages/about.astro` (Line 413) | `"BNCC Heritage & CU Foundation (1976)"` | Confirm founding timeline heading. |
| **D-4** | `src/pages/about.astro` (Line 418) | `"unified under the Ministry of Defence on March 23, 1979"` | Verify national BNCC unification date under BNCC Act / MoD gazette. |
| **D-5** | `src/pages/about.astro` (Line 419) | `"formally established on March 31, 1976"` | Cross-reference with University of Chittagong foundational orders. |

---

## 2. Locations, Addresses & Territorial Jurisdictions

| # | File & Location | Original Claim Text | Verification Source / Action Required |
| :-: | :--- | :--- | :--- |
| **L-1** | `src/pages/about.astro` (Line 95) | `"Greater Chittagong & Hill Tracts"` | Confirm official geographical jurisdiction of Karnaphuli Regiment. |
| **L-2** | `src/pages/about.astro` (Line 163) | `"Maritime & Coastal Territory"` | Confirm 52 BNCC Flotilla territorial assignment. |
| **L-3** | `src/pages/about.astro` (Line 230) | `"Chattogram Aviation Domain"` | Confirm 57 BNCC Squadron territorial assignment. |
| **L-4** | `src/pages/about.astro` (Line 492) | `"National HQ: Sector 6, Uttara, Dhaka-1230"` | Verify national BNCC Directorate headquarters postal address. |
| **L-5** | `src/pages/about.astro` (Line 504) | `"Dhaka Division & Greater Metropolitan Area."` (Ramna Regiment) | Verify Ramna Regiment regional jurisdiction. |
| **L-6** | `src/pages/about.astro` (Line 508, 512, 516) | Moinamati, Sundarban, Mohasthan Regiments coverage descriptions | Verify all national regiment territorial boundaries. |

---

## 3. Numeric & Statistical Claims

| # | File & Location | Original Claim Text | Verification Source / Action Required |
| :-: | :--- | :--- | :--- |
| **N-1** | `src/pages/index.astro` (Line 311) | `"15+ partner countries annually"` | Verify exact number of international Youth Exchange Programme partner nations. |
| **N-2** | `src/pages/about.astro` (Line 123) | `"~4,164"` (Army Wing Facebook page followers) | Verify / refresh follower statistics or remove hardcoded numbers. |
| **N-3** | `src/pages/about.astro` (Line 191) | `"~1,369"` (Navy Wing Facebook page followers) | Verify / refresh follower statistics. |
| **N-4** | `src/pages/about.astro` (Line 421) | `"Over nearly five decades"` | Check against confirmed 1976 founding date. |
| **N-5** | `src/pages/about.astro` (Line 451) | `"Age between 16 and 26 years at the time of recruitment enrolment."` | Verify official BNCC cadet enrolment age bracket in cadet standing orders. |

---

## 4. Curriculum & Program Specifics

| # | File & Location | Original Claim Text | Verification Source / Action Required |
| :-: | :--- | :--- | :--- |
| **C-1** | `src/pages/index.astro` (Line 273) | `"Foundation training covering basic military drill, weapon fundamentals, discipline, physical stamina, and corps tradition."` (A Certificate) | Verify syllabus against official BNCC Training Manual / Directorate syllabus. |
| **C-2** | `src/pages/index.astro` (Line 285) | `"Field craft, tactical map reading, leadership development, emergency first aid, and disaster management operations."` (B Certificate) | Verify intermediate training curriculum. |
| **C-3** | `src/pages/index.astro` (Line 297) | `"Highest BNCC cadet certification. Senior platoon command, specialized exercises, and priority in government/defense examinations."` (C Certificate) | Verify C-Certificate syllabus and official statutory benefits in defense recruitments. |
| **C-4** | `src/pages/index.astro` (Line 311) | `"Selected outstanding cadets represent Bangladesh in foreign delegation visits to 15+ partner countries annually."` (YEP) | Verify YEP selection criteria and foreign exchange protocols. |
| **C-5** | `src/pages/about.astro` (Line 105) | `"Tactical field craft, weapon handling, obstacle training, and parade drills on CU Central Field."` (Army Wing Role) | Confirm with Army Wing PUO. |
| **C-6** | `src/pages/about.astro` (Line 172) | `"Naval drill, seamanship, semaphore signaling, marine search & rescue operations."` (Navy Wing Role) | Confirm with Navy Wing PUO. |
| **C-7** | `src/pages/about.astro` (Line 239) | `"Aeronautical theory, aeromodelling, radar fundamentals, and aviation leadership."` (Air Wing Role) | Confirm with Air Wing PUO ("radar fundamentals" etc.). |

---

## 5. Photo Captions (`cuWings.ts` & `about.astro`)

The following captions describe specific activities in photographs that were written prior to photo verification:

| # | File & Item | Caption Text |
| :-: | :--- | :--- |
| **P-1** | `src/data/cuWings.ts` (Army 1) | `Karnaphuli Regiment CU cadets lined up for morning parade inspection.` |
| **P-2** | `src/data/cuWings.ts` (Army 2) | `Cadets practicing close-order drill and marching discipline.` |
| **P-3** | `src/data/cuWings.ts` (Army 3) | `Ceremonial Guard of Honour preparation on the Central Field.` |
| **P-4** | `src/data/cuWings.ts` (Army 4) | `Cadets conducting hill route marching and physical conditioning in Hathazari.` |
| **P-5** | `src/data/cuWings.ts` (Army 5) | `Cadet platoon executing precision drill maneuvers.` |
| **P-6** | `src/data/cuWings.ts` (Army 6) | `Morning drill assembly at the University of Chittagong Central Playground.` |
| **P-7** | `src/data/cuWings.ts` (Navy 1) | `CU Naval Wing cadets in white naval uniform during ceremonial assembly.` |
| **P-8** | `src/data/cuWings.ts` (Navy 2) | `Cadets executing precision naval drill commands with corps discipline.` |
| **P-9** | `src/data/cuWings.ts` (Navy 3) | `Formal naval guard presentation during contingent review.` |
| **P-10** | `src/data/cuWings.ts` (Navy 4) | `Naval cadets participating in seamanship and signaling workshops.` |
| **P-11** | `src/data/cuWings.ts` (Navy 5) | `Naval contingent gathering for campus protocol and ceremony.` |
| **P-12** | `src/data/cuWings.ts` (Navy 6) | `Cadets representing 52 Flotilla in university and national events.` |
| **P-13** | `src/data/cuWings.ts` (Air 1) | `CU Air Wing contingent standing proud in sky-blue uniform.` |
| **P-14** | `src/data/cuWings.ts` (Air 2) | `Cadets conducting flight formation drills on CU Central Ground.` |
| **P-15** | `src/data/cuWings.ts` (Air 3) | `57 Squadron cadets participating in ceremonial parade review.` |
| **P-16** | `src/data/cuWings.ts` (Air 4) | `Air cadets undergoing aviation orientation and aircraft modeling drills.` |
| **P-17** | `src/data/cuWings.ts` (Air 5) | `Air Wing unit presentation during annual contingent celebrations.` |
| **P-18** | `src/data/cuWings.ts` (Air 6) | `Cadets executing squad drills with high standard of aerial discipline.` |
| **P-19** | `src/pages/about.astro` (Line 287) | `Tri-Wing Parade` |
| **P-20** | `src/pages/about.astro` (Line 293) | `Guard of Honour` |
| **P-21** | `src/pages/about.astro` (Line 299) | `Naval Seamanship` |
| **P-22** | `src/pages/about.astro` (Line 305) | `Field Route March` |

---

## 6. Photo Descriptions in Media Archive (`cuMedia.ts`)

All 27 items in `src/data/cuMedia.ts` have been prefixed with `[TODO: verify before publishing]` pending verification with respective wing leaders and image owners.

---

## How to Clear an Audited Fact

1. Verify the specific detail with the appropriate PUO / CO or official document.
2. Update the code or D1 database row with the confirmed factual text.
3. Remove the `<TodoBadge inline label="[TODO: verify before publishing]" />` tag or `[TODO: ...]` prefix.
4. Mark the item as verified in this `AUDIT.md` log with the reference date and confirming authority.
