# Campaura @ KSU — Campus-Resident MVP Plan

Practical engineering and product plan to pivot AuraWheel from a general Emotion Wheel wellness prototype into **Campaura**, a campus-resident app, launching first at **Kennesaw State University** (Kennesaw & Marietta campuses).

This document is grounded in the current React/Vite UI in `src/` (23 screens, client-only state, no backend). It does **not** prescribe calendar timelines; phases are sequenced by dependency and risk.

---

## 0. Current codebase snapshot

| Layer | Reality today |
| --- | --- |
| Stack | React 18 + Vite + TypeScript; screen-state navigation in `src/App.tsx` |
| Persistence | In-memory `userData` / `currentScreen` only — refresh loses everything |
| Auth | `SignUpScreen` stores name/email in React state; “Log in” is a no-op; logout navigates to `signup` |
| Backend | None (no Supabase/API client, no env-based secrets) |
| Branding in UI | Still **AuraWheel** on signup/welcome/profile; product name for go-to-market is **Campaura** |

### Screen inventory (23) → MVP fate

| Screen | File | Role today | MVP fate |
| --- | --- | --- | --- |
| Sign Up | `SignUpScreen.tsx` | Fake signup | **Keep + harden** — real auth (Phase 1) |
| Welcome | `WelcomeScreen.tsx` | Wellness-first pitch | **Pivot copy** — resident community + light wellness |
| School Selection | `SchoolSelectionScreen.tsx` | Multi-school list; KSU → resident path | **Narrow to KSU** for pilot; defer GSU/UGA/Clayton |
| Resident Verification | `ResidentVerificationScreen.tsx` | Campus + hall + `abc-123` referral | **Keep + replace verification** (Phase 1–2) |
| Mood Preferences | `MoodLoggingPreferencesScreen.tsx` | Frequency / reminders | **Keep** (wire to real prefs later) |
| Goals | `GoalsScreen.tsx` | Wellness goals | **Keep lightly**; add community-oriented goals |
| Privacy & Data | `PrivacyDataControlScreen.tsx` | AI / anonymized toggles + disclaimer | **Keep + enforce** against real storage |
| Class Schedule Setup | `ClassScheduleSetupScreen.tsx` | Classes → Insights stress UI | **Keep** (Phase 3 insights) |
| Home | `HomeScreen.tsx` | Check-in + fake wellness wheel | **Pivot** — hall pulse + check-in + shortcuts |
| Emotion Wheel | `EmotionWheelScreen.tsx` | Primary/secondary + reflection; no persist | **Keep** core feature (Phase 3 persist) |
| AI Chat | `AIAssistantChatScreen.tsx` | `setTimeout` canned reply | **Defer real AI** (Phase 4); label as guided companion until then |
| Insights | `InsightsScreen.tsx` | Hardcoded `moodData` + fake stress/social cards | **Keep shell**; drive from real logs (Phase 3) |
| Resources | `ResourcesScreen.tsx` | Sounds / articles / KSU campus / community tabs | **Keep campus + community**; trim or demote sounds/articles |
| Campus Map | `CampusResourcesMapScreen.tsx` | KSU pins + crisis block (988 / KSU lines) | **Keep**; split Kennesaw vs Marietta content |
| Unwind | `UnwindScreen.tsx` | Activity hub | **Keep** as lightweight wellness |
| Breathing / Focus Sort / Mindful Taps / Soothing Colors | `*Activity*.tsx` etc. | Client-only games | **Keep** as-is for pilot |
| Study Buddies | `StudyBuddiesScreen.tsx` | Hardcoded major groups | **Pivot** — hall/floor + major study matching |
| Group Chat | `GroupChatScreen.tsx` | Sample messages; send no-ops | **Pivot** — verified hall/floor chats (Phase 2) |
| Request Group | `RequestGroupScreen.tsx` | Fake submit + `setTimeout` | **Keep** for study groups; add hall event requests later |
| Profile | `ProfileScreen.tsx` | Fake stats; non-working settings rows | **Keep + wire** to real profile/logout |
| Bottom Nav | `BottomNav.tsx` | Home / Insights / Wheel / Resources / Unwind | **Rebalance** — surface Community (hall) over pure wellness |

---

## 1. Product positioning & KSU pilot scope

### Value proposition (one line)

**Campaura helps KSU residents feel at home on their floor** — hall/floor community, study buddies, campus resources/map, and a lightweight Emotion Wheel / Unwind toolkit — without pretending to be clinical care.

### Competitive whitespace (why this MVP)

| Category | Players | Gap Campaura fills |
| --- | --- | --- |
| Housing ops | StarRez, Roompact, eRezLife, Entrata | Admin-first; weak daily student social layer |
| Campus social | Fizz, Raftr, Ready Education | School/club grain; little hall/floor community |
| Wellness / clinical | TimelyCare, Togetherall, Uwill | Clinical / telehealth, not dorm daily life |
| Emerging overlap | Hangtight Echo (beta) | Closest; validate faster with KSU-specific resident UX |

### Core pillars for the KSU pilot

1. **Hall / floor community** — verified residents in the same hall (and ideally floor) can chat, see announcements/events, and feel a living community.
2. **Study Buddies** — match by major *and* residence context (same campus / nearby halls).
3. **KSU campus resources & map** — counseling, pantry, library, rec, multicultural center; crisis routing already sketched in `CampusResourcesMapScreen` / `ResourcesScreen`.
4. **Lightweight wellness** — Emotion Wheel check-ins + Unwind activities; insights only when data is real.

### Explicit non-goals for MVP

- Multi-university expansion (beyond KSU pilot data model)
- Full clinical / therapy product or crisis chatbot that replaces professionals
- Deep housing-ops admin suite (StarRez replacement)
- Polished multi-school branding in `SchoolSelectionScreen`

### What stays vs. pivots vs. defers

| Stay (ship with polish) | Pivot (reshape for residents) | Defer |
| --- | --- | --- |
| Emotion Wheel UI | Home → hall-first daily surface | Real LLM assistant (Phase 4) |
| Unwind activities | Study Buddies → hall-aware | Multi-school onboarding |
| KSU resources + crisis numbers | Group chat → hall/floor rooms | Sounds/articles as primary Resources tabs |
| Privacy disclaimer copy | Welcome / signup brand → Campaura | Fake Insights charts without data |
| Class schedule capture | Resident verification → `.edu` / real codes | Admin RA dashboard (post-pilot B2B signal) |

---

## 2. KSU-specific tailoring

### Onboarding flow (target)

```
Sign up / Log in  →  Welcome (Campaura)  →  Confirm KSU
    →  Campus (Kennesaw | Marietta) + Residence community
    →  Resident verification (.edu + optional RA/hall code)
    →  Mood prefs → Goals → Privacy → Class schedule (skippable)
    →  Home (hall pulse)
```

Mapped to existing screens: `signup` → `welcome` → `school-selection` (KSU-only or auto-selected) → `resident-verification` → `mood-preferences` → `goals` → `privacy` → `class-schedule-setup` → `home`.

### Campuses & halls (already in code)

From `ResidentVerificationScreen.tsx`:

- **Marietta:** Commons 100–600, Hornet Village, Howell Hall, Courtyard 1000–3000  
- **Kennesaw:** University Village, UV Suites, KSU Place, The Summit, ARC  

**Pilot recommendation:** pick **1–2 halls** (e.g. one Kennesaw + one Marietta, or two on the same campus) so community density is high enough for chat/events to feel alive. Keep the full hall list in the picker for realism; soft-gate non-pilot halls (“waitlist / coming soon”) if needed.

**Floor granularity:** UI does not capture floor today. Add optional `floor` (or room range) on resident verification / profile so Phase 2 can create floor channels without a schema break.

### Verification (replace `abc-123`)

Today: demo accepts only `"abc-123"` in `validateReferralCode`.

Pilot options (prefer stacking):

1. **`.edu` email** — require `@students.kennesaw.edu` (or current KSU student domain) via Supabase Auth magic link / OTP.  
2. **RA / hall invite codes** — real codes stored server-side (per hall or per floor), issued by pilot RAs; retire hardcoded `abc-123`.  
3. **Self-attest + review queue** (fallback) — student selects hall; RA/admin approves before joining chat (matches existing “Your RA will review your request” copy).

Skip-for-now on verification should **not** grant hall chat write access.

### Campus resources & crisis routing

Already present (keep accurate; dual-campus aware):

- Counseling Center · Food Pantry · Sturgis Library · Student Recreation Center · Multicultural Center  
- **KSU Crisis Line:** (470) 578-6600  
- **988** National Lifeline  
- **Campus Police:** (470) 578-6666  

MVP work:

- Tag resources by **Kennesaw vs Marietta** where locations differ.  
- Surface crisis block on Home and AI companion (not only map).  
- Keep non-therapy disclaimer from `PrivacyDataControlScreen` (“AI suggestions are not diagnostic…”) on chat and insights.

---

## 3. Phased engineering roadmap (mapped to repo files)

### Architecture target

```
src/
  App.tsx                 # screen router + session-aware gate
  lib/supabase.ts         # client (new)
  hooks/useAuth.ts        # session (new)
  types/                  # Profile, MoodLog, HallChannel, etc. (new)
  components/             # existing screens, progressively wired
```

Prefer **Supabase** (Auth + Postgres + Realtime) — consistent with other YetronTech projects.

---

### Phase 1 — Real auth & backend/storage

**Goal:** Accounts, profiles, and privacy prefs that survive refresh.

| Work item | Touch points |
| --- | --- |
| Add Supabase client + env (`VITE_SUPABASE_URL`, `VITE_SUPABASE_ANON_KEY`) | new `src/lib/supabase.ts`, `.env.example` |
| Email/password or magic-link signup + login + logout | `SignUpScreen.tsx`, `ProfileScreen.tsx` (logout currently only `onNavigate('signup')`) |
| Persist profile: name, email, school, campus, hall, floor, goals, prefs | `App.tsx` `userData` → `profiles` table; wire onboarding `onUpdateData` paths |
| Enforce privacy toggles as real columns | `PrivacyDataControlScreen.tsx` → `ai_insights_enabled`, `anonymized_analysis` |
| Gate main app on session | `App.tsx` — unauthenticated users stay in onboarding auth screens |
| Branding pass (optional in same PR series) | “AuraWheel” → “Campaura” on signup/welcome/profile copy |

**Exit criteria:** Create account → complete onboarding → refresh → still logged in with profile; logout clears session.

---

### Phase 2 — KSU hall & floor community core

**Goal:** Verified residents get real hall/floor channels, study buddies, and announcements.

| Work item | Touch points |
| --- | --- |
| Verification: `.edu` domain + server-validated invite codes | `ResidentVerificationScreen.tsx` — remove `abc-123` demo |
| Tables: `halls`, `memberships`, `channels`, `messages`, `announcements` | Supabase + RLS (member of hall can read/write own channel) |
| Hall/floor group chat with Realtime | `GroupChatScreen.tsx` — replace `sampleMessages`; wire Send |
| Study Buddies backed by memberships + major | `StudyBuddiesScreen.tsx`, `RequestGroupScreen.tsx` |
| Resident events / announcements feed | New section on `HomeScreen.tsx` and/or Resources community tab |
| Bottom nav: elevate Community | `BottomNav.tsx` — e.g. Home / Community / Wheel / Resources / Unwind |

**Exit criteria:** Two verified users in the same pilot hall see each other’s messages after refresh; non-members cannot join via API.

---

### Phase 3 — Real mood persistence & insights

**Goal:** Emotion Wheel logs drive Insights (and schedule-aware stress hints).

| Work item | Touch points |
| --- | --- |
| Persist mood logs (primary, secondary, reflection, timestamp) | `EmotionWheelScreen.tsx` `handleConfirm` currently only navigates home |
| Insights from aggregate queries | `InsightsScreen.tsx` — replace hardcoded `moodData` / “7 check-ins” |
| Class schedule → stored + used for stress correlation (honest heuristics) | `ClassScheduleSetupScreen.tsx`, Insights “Academic Stress Detector” |
| Profile journey stats from real counts | `ProfileScreen.tsx` fake 47 / 14 / 12 / 23 |
| Home wellness wheel from recent logs (or hide until enough data) | `HomeScreen.tsx` hardcoded percentages |

**Exit criteria:** Log mood → appears in Insights chart next session; empty state when no logs.

---

### Phase 4 — AI assistant & safety

**Goal:** Replace simulated replies; never present as therapy.

| Work item | Touch points |
| --- | --- |
| Replace `setTimeout` canned response | `AIAssistantChatScreen.tsx` (~lines 38–51) |
| Option A: Edge Function + LLM with strict system prompt; Option B: clearly labeled **guided companion** (scripted flows + deep links) | Prefer B until safety review; A behind feature flag |
| Persistent disclaimers + crisis CTAs | Chat header + first message; buttons already deep-link to `unwind` / `campus-map` |
| Respect `aiInsights` privacy flag | Do not send mood text to model if opted out |
| Crisis detection lite | Keyword / intent → force crisis card (988 + KSU lines), no continued “therapy” chat |

**Exit criteria:** Every AI surface says non-clinical; crisis paths always one tap away; no silent simulated “I hear you” without labeling.

---

## 4. Pilot launch & validation metrics

### Launch shape

- **Scope:** 1–2 KSU residence halls; invite via RA / ResLife champion + `.edu` signup.  
- **Duration:** enough consecutive weeks to see week-2 retention (not a one-weekend demo).  
- **Build:** same Vite web app (mobile browser / home-screen PWA is enough for pilot); native wrappers later.

### Engagement metrics (instrument early)

| Metric | Why it matters |
| --- | --- |
| D1 / D7 / D14 retention | Habit vs. novelty |
| % residents who complete verification | Funnel health |
| Weekly active hall chat posters & readers | Community core working? |
| Study Buddy joins / requests | Academic social layer |
| Emotion Wheel logs / user / week | Wellness still used without dominating |
| Crisis resource taps (map / 988) | Safety discoverability (not “success” of distress) |
| Unwind session starts | Lightweight wellness usage |

### B2B vs B2C decision signals

| Signal leans **B2B** (Housing / ResLife) | Signal leans **B2C** (direct student) |
| --- | --- |
| RAs ask for announcement tools, roster sync, code issuance | Organic invite growth hall-to-hall without staff |
| Staff want moderation / analytics dashboards | Students share for study buddies / social, not RA workflow |
| Procurement / FERPA / SSO conversations open | Willingness to pay or tolerate ads/freemium as students |
| Hall density only works when codes are staff-distributed | `.edu`-only growth is enough without ResLife |

**Pilot design tip:** run with light RA involvement (codes + one announcement/week) so you can measure *both* staff pull and pure student pull.

---

## 5. Immediate next PRs (bite-sized tickets)

Execute in roughly this order; each should be a small, reviewable PR.

1. **`chore: docs already done`** — this plan + README link (current PR).  
2. **`chore: add Supabase client scaffold + .env.example`** — no UI behavior change; document required secrets.  
3. **`feat: real signup/login/logout with session gate`** — `SignUpScreen`, working Log in, `ProfileScreen` logout via Supabase Auth; persist minimal `profiles` row.  
4. **`feat: KSU-only onboarding + floor field`** — tighten `SchoolSelectionScreen`; extend `ResidentVerificationScreen` with floor; drop multi-school distraction for pilot.  
5. **`feat: replace abc-123 with server-validated invite codes + .edu check`** — RLS-friendly `invite_codes` table; keep UX copy about RA review.  
6. **`feat: hall channel messages (Realtime)`** — wire `GroupChatScreen` send/list; membership from verification.  
7. **`feat: persist Emotion Wheel logs`** — write on confirm; empty Insights until data exists.  
8. **`feat: Insights from real mood_logs + schedule join`** — remove hardcoded `moodData`; honest empty/partial states.  
9. **`feat: Home hall pulse + BottomNav Community`** — resident-first home; demote fake wellness percentages.  
10. **`feat: AI companion safety pass`** — label guided companion; crisis CTAs; remove misleading simulated empathy or route through backend with disclaimers.  
11. **`chore: Campaura branding pass`** — signup/welcome/profile strings + README product naming consistency.

### Suggested schema sketch (Phase 1–2)

```text
profiles          id, display_name, email, school, campus, hall_id, floor, goals[], prefs…
halls             id, campus, name
invite_codes      code, hall_id, floor?, expires_at, created_by
memberships       user_id, hall_id, floor?, role (resident|ra), status
channels          id, hall_id, floor?, type (hall|floor|study)
messages          id, channel_id, user_id, body, created_at
mood_logs         id, user_id, primary, secondary, reflection, created_at
class_sections    id, user_id, name, days[], start_time, end_time
announcements     id, hall_id, author_id, title, body, created_at
```

RLS baseline: users read/write own profile & mood logs; messages only if `memberships.status = active` for that hall/channel.

---

## 6. Risks & guardrails

- **Safety / liability:** Never market as therapy; keep crisis routing visible; Phase 4 AI must not improvise clinical advice.  
- **Empty community:** Hall chat with fewer than ~15 active residents dies — constrain pilot halls and seed RA announcements.  
- **Privacy:** Mood + chat are sensitive; anonymized analysis toggle must mean something once analytics exist.  
- **Scope creep:** Resist admin StarRez features until B2B signals appear.  
- **Brand drift:** AuraWheel vs Campaura — align UI strings before external KSU pilots.

---

## 7. Definition of “KSU MVP ready”

A KSU resident can:

1. Sign up with a KSU `.edu` email and join a **pilot hall** with a real invite code.  
2. See **hall announcements** and chat with verified hallmates (persisted).  
3. Find **Study Buddies** / request a group.  
4. Open **KSU resources/map** with working crisis contacts.  
5. Log moods on the **Emotion Wheel** and see them on **Insights**.  
6. Use **Unwind** activities offline of any AI claims.  
7. Understand the product is **community + light wellness**, not counseling.

When those seven hold in 1–2 halls, use Section 4 metrics to choose B2B vs B2C expansion — not before.
)