# Emerson Language Academy

English and French learning portal built with Next.js, TypeScript, Tailwind, FastAPI, SQLAlchemy and PostgreSQL.

Students sign in with an active email address registered by the teacher. Anyone who knows a registered student email can use that student account. There is no public registration. The administrator uses Google Sign-In and can add, list, disable, reactivate and remove student accounts. Disabling or removing a student revokes all of their sessions.

## Update the existing deployment

Set the production environment variables before merging this change so the connected GitHub deployments can use them.

| Service | Variable | Value |
| --- | --- | --- |
| Render | `ADMIN_EMAIL` | `emersonok52@gmail.com`, the selected Google administrator account |
| Render | `GOOGLE_CLIENT_ID` | `705720268182-20c2nh56t11mevtg1jlupm3h1v38lfmv.apps.googleusercontent.com` (also defined in the Blueprint) |
| Render | `DATABASE_URL`, `AUTH_SECRET`, `PROXY_SECRET` | Existing Neon connection string and secrets |
| Vercel | `NEXT_PUBLIC_GOOGLE_CLIENT_ID` | The same public Client ID, set for Production and available at build time |
| Vercel | `BACKEND_URL`, `PROXY_SECRET` | Existing Render HTTPS origin and matching proxy secret |

On Render, use **Save only** if available to stage configuration for the next deployment. After the new backend is live, remove `RESEND_API_KEY` and `EMAIL_FROM` from the existing service. Keep credentials in the hosting dashboards.

In Google Cloud, check that the OAuth web client lists `https://emerson-language-academy.vercel.app` under **Authorized JavaScript origins**. If the OAuth app is in testing mode, add the administrator account as a test user. For a preview or local Google sign-in test, explicitly authorize its exact origin and set the frontend Client ID for that environment. The popup uses Google Identity Services and the server verifies the signed ID token. This flow uses the public Client ID and does not need a Google client secret or a redirect URI.

The backend keeps the existing PostgreSQL accounts and session schema. On startup it removes the obsolete verification-code table and creates the configured administrator row if absent. If that email already belongs to a student, resolve the account conflict before cutover. Everyone signs in again after the change because the new session hashes are bound to their authentication role. Previous administrator rows have no administrator access. Sessions use Secure, HttpOnly, SameSite=Lax cookies and expire after seven days. Backend authorization checks the session and active account on protected requests, and the frontend proxy enforces same-origin requests for writes.

## Verify the rollout

1. Check the Render `/health` endpoint and open the production Vercel URL.
2. From the student landing page, select **Admin? Sign in here** to open `/admin`. Select **Sign in with Google**, choose the configured administrator account, and check that the dashboard loads. Sign out and verify another Google account is denied.
3. Add a test student. In a separate browser session, use the registered email to sign in, then verify that disabling the account signs the student out on their next protected request and prevents future sign-ins.
4. Reactivate the student, sign in again, then remove the test student and verify the session is revoked and the email is no longer registered.

For local development, use an isolated PostgreSQL database. Install `backend/requirements.txt`, supply the Render variables locally, and run `uvicorn main:app --app-dir backend --port 8000`. In `frontend`, run `npm install` and `npm run dev` with the Vercel variables and a `BACKEND_URL` pointing to the local backend. Run `npm run build` for the production build.

## Bright practice

Students can open Bright English or Bright French Test from Proficiency Tests after choosing their language. Each language has ten written and ten listening forms, with 60 questions per form. Written questions allow 45 seconds and listening questions allow 60 seconds. An expired question is scored as unanswered. Students can end an attempt at any time. Ending early saves the current selection if time remains and marks the remaining questions unanswered. Early attempts show the same results, full corrections, and PDF download.

Listening uses the browser's English or French speech synthesis. The spoken text appears in the correction after the attempt. The correction PDF is generated in the browser. This feature requires no new environment variables.

The practice estimate uses six CEFR difficulty bands. It reports the highest consecutive band from A1 in which the student answered at least seven of ten questions correctly. Each topic is reported with its correct and total counts. [Bright Language describes its test as 120 randomized multiple-choice questions.](https://brightlanguage.com/fr/) The academy uses original questions and its own rubric, so results are practice estimates.

## TEF Canada practice

In the French student space, open **Tests de niveau → TEF Canada**. Expression orale and Expression écrite each have 20 original prompts in Section A and 20 in Section B. Writing drafts and the word count are available during the current practice session.

Compréhension orale has five forms with 40 questions each and a 40-minute section timer. Students can replay each excerpt using a French device voice. Compréhension écrite has five 40-question forms with a 60-minute section timer. Each question has four choices. Students can navigate between questions before finishing. The red **Terminer le test** button and timer expiry both open a raw practice score, a CEFR practice estimate, skill feedback, and a full correction with a PDF download. The raw score uses the published TEF rule of one point per correct response and zero otherwise. The academy estimate requires six out of eight correct in each consecutive practice band from A1 to C1. The academy questions do not produce an official score out of 699 or an NCLC equivalence. No new environment variables are required.

[See the TEF Canada task descriptions from Le français des affaires.](https://www.lefrancaisdesaffaires.fr/candidat/test-evaluation-francais/tef-canada/)

## DELF tout public practice

In the French student space, open **Tests de niveau → DELF** and pick A1, A2, B1, or B2. Each level has five 40-question listening tests and five 40-question reading tests. The timers follow the published durations for each level. The academy uses more practice questions than a standard DELF paper. The listening clips use the browser's French speech voice. Results include skill feedback, full corrections, and a PDF download.

Each level also has two sets of 20 speaking topics and two sets of 20 writing topics. Speaking prompts include illustrated documents. Writing practice includes A1 registration forms and level-specific text tasks with word counts. A teacher can use the linked official speaking and writing grids and enter marks in the session scorecard. The scorecard applies the official passing rule of at least 50/100 overall and at least 5/25 per skill. Comprehension practice scores are calculated with equally weighted academy questions and scaled to 25.

[Official DELF tout public guidance and samples](https://www.france-education-international.fr/diplome/delf-tout-public)

## DALF practice

Open **Français → Tests de niveau → DALF**, then choose C1 or C2.

- **C1** has five 40-question listening tests (40 minutes) and five 40-question reading tests (50 minutes). Multiple-choice questions score automatically. Students compare open responses against the model answers and mark them before saving the score. Corrections and topic feedback are downloadable as a PDF. C1 also has 40 speaking topics and 40 writing topics. Writing pairs a 200–240-word synthesis with an argument of at least 250 words.
- **C2** has 40 integrated listening/speaking topics and 40 integrated reading/writing topics. Oral tasks combine two listens, a summary, a personal presentation and a debate. Written tasks use a source dossier and a minimum of 700 words. The original teaching dossiers and audio are shorter than official full-length C2 materials.

The DALF scorecard applies 50/100 overall, with a minimum of 5/25 in each of four C1 skills or 10/50 in each of two C2 integrated exams. The comprehension scores use an equally weighted practice scale. Production marks are entered after assessment by a teacher. No new environment variables are needed.

[Official DALF C1](https://www.france-education-international.fr/article/dalf-c1) · [Official DALF C2](https://www.france-education-international.fr/article/dalf-c2)

## TCF Canada practice

Open **Français → Tests de niveau → TCF Canada**. Listening and reading each include five 39-question forms with four options per item. Listening uses one playback per question and a 35-minute timer. Reading has a 60-minute timer. The comprehension report contains a raw score, a CEFR practice estimate, skills feedback, and downloadable corrections. The practice estimate requires 70% correct in each consecutive academy difficulty band, starting at A1. Official TCF and NCLC scores require official testing.

Speaking and writing each have 20 simulations with the three official task types. Speaking includes a two-minute interview, a two-minute preparation period followed by a three-minute-thirty interaction, and a four-minute-thirty opinion task. Writing has a shared 60-minute timer and task-specific word counts. The practice app provides a self-review checklist for production tasks. A human assessment is needed for a production grade.

[France Éducation international TCF Canada format](https://www.france-education-international.fr/test/tcf-canada)

## IELTS Academic practice

Open **English → Proficiency Tests → IELTS**. There are five forms each for Listening and Academic Reading, with 40 questions per form. Listening uses four recordings, browser English voices, one play per recording and a 30-minute timer for direct on-screen answers. Reading uses three passages and a 60-minute timer. The practice passages and recordings are shorter than full-length IELTS materials. Results include item corrections, a PDF, skill feedback and a reference range based on IELTS's published average raw-score anchors.

Speaking and Academic Writing each have 20 practice sets. Speaking has an interview, a cue card with preparation time and a follow-up discussion. Writing uses a shared 60-minute timer for a data summary (at least 150 words) and an essay (at least 250 words). The app provides production review guidance and links to the official band descriptors for teacher assessment.

[IELTS Academic format](https://ielts.org/take-a-test/test-types/ielts-academic-test) · [IELTS scoring](https://ielts.org/take-a-test/your-results/ielts-scoring-in-detail)

## TOEFL iBT practice

Open **English → Proficiency Tests → TOEFL**. This module uses the ETS task types and approximate base timings introduced in 2026. There are five 50-item Reading tests, five 47-item Listening tests, 20 12-item Writing sets, and 20 11-item Speaking sets. Each timed test can be ended early and includes downloadable review. Listening and Speaking use an English device voice, with one playback per recording.

The Academy uses original fixed-form practice items. It grades Reading, Listening and sentence-building by raw marks and provides review guidance for open writing and speaking. Responses spoken aloud are assessed by a teacher or practice partner. Official TOEFL section and overall scores use ETS's 1–6 scale.

[ETS TOEFL iBT format](https://www.ets.org/toefl/test-takers/ibt/about/content.html) · [ETS score reporting](https://www.ets.org/toefl/test-takers/ibt/scores/understand-scores.html)
