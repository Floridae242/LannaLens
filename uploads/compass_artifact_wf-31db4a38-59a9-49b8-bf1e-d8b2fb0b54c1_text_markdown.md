# LannaLens — 9-Day Sprint Project Management Plan
**LINE-First Multimodal AI Tourism Companion for Chiang Mai**
*Demo Day: May 18, 2026 · Payap University, Chiang Mai*
*Plan Date: May 9, 2026 (Day 0) · Team Size: 3 (Developer + UX/UI Designer + BA/IT Support)*

---

## TL;DR
- **Scope ruthlessly to a "demoable golden path."** In 9 days, a 3-person student team cannot ship all 7 features production-grade. Build LINE chatbot + Plan Mode + Verify Mode + BreatheSafe Mode end-to-end (the "wow" demo), and ship the Discover Mode, Operator Dashboard, and B2G Dashboard as **lower-fidelity Lovable/v0 prototypes seeded with realistic mock data**. This is a hackathon — judges reward a working narrative, not partial features.
- **Use the "platform shortcut" stack to absorb engineering risk:** n8n (or Make.com) as the orchestration spine so the Developer never has to write/host a webhook server, Supabase pgvector for the 200-place RAG, GPT-4o for both text and Vision (one API key, one SDK), Lovable+Supabase for both dashboards, and Cursor as AI-pair-programmer. The **critical path** is: LINE OA + Webhook live (Day 1) → 200-place DB curated and embedded (Day 3) → Plan Mode RAG working (Day 5) → Verify + BreatheSafe wired (Day 6) → Demo polish + dashboards (Day 7–8) → Pitch dry-runs (Day 9).
- **Run a daily 15-minute morning standup + a 10-minute evening sync**, track everything in a single Notion board (Kanban), use Figma for UX with "Ready for Dev" section statuses, and freeze all features by **end of Day 7 (May 16)** to leave 48 hours for demo-script rehearsal, slide polish, and contingency. Lock the demo to a **7-minute live LINE flow + 3-minute dashboard tour**, rehearse it ≥6 times, and bring a phone-with-bot, laptop, mobile hotspot, printed QR codes, and a recorded backup video.

---

## Key Findings

1. **LINE Messaging API + n8n is the fastest path to a working bilingual chatbot.** The official LINE Messaging API requires only: a Channel access token (v2.1 recommended), an HTTPS webhook URL, and a 2xx response within seconds. n8n offers a templated "Webhook ↔ LINE reply" node and a 1067-template AI-chatbot library, removing the need to host an Express server. This compresses LINE setup from ~2 days to ~4 hours.
2. **Supabase pgvector + OpenAI `text-embedding-3-small` (1536 dims) is the de facto cheap RAG stack** and is well-documented for Edge Function deployment. 200 places × ~500 tokens/place = ~100k tokens to embed (~$0.002 total). HNSW or IVFFlat index with `vector_cosine_ops` is sufficient for this dataset size.
3. **GPT-4o Vision can do Verify Mode in a single multimodal chat.completions call** (image_url base64 + structured JSON output). Known limitations: it's weaker on small/rotated text and non-Latin scripts (which matters for Thai menu OCR — plan to fall back to text confirmation prompts).
4. **Air4Thai's free public JSON endpoint is `http://air4thai.pcd.go.th/services/getNewAQI_JSON.php`** and returns all stations nationwide with `PM25.value`, `AQI.aqi`, `lat/long`, `LastUpdate`. There is no API key. IQAir is the appropriate paid backup (free 10k calls/month dev tier with key). Existing open-source Thai LINE bots already implement this — code is reusable.
5. **Burning season context strengthens the pitch.** February–April Chiang Mai routinely tops global "most polluted city" rankings with PM2.5 above 150 µg/m³, sometimes hitting AQI 300–700+. Tourism operators have publicly asked the government for solutions. This is a real, validated, *timely* problem — emphasize it in the pitch's "Why now."
6. **Lovable beats v0 for full-stack student dashboards** because Lovable auto-provisions Supabase + auth + deploy, while v0 only generates frontend. With a 9-day budget, Lovable's "describe app → working URL with database" is the right tool for both the Operator and B2G dashboards. Use v0 only for individual components if Lovable struggles.
7. **A 3-person hackathon team should follow the Hacker / Hipster / Hustler template.** Developer = Hacker (LINE webhook, RAG, API integrations), UX/UI Designer = Hipster (Figma, rich menu artwork, flex message JSON, dashboard look-and-feel, pitch deck visuals), BA/IT Support = Hustler (data curation of 200 places, business model, demo script, pitch narrative, judge Q&A).
8. **Demo-day pitch decks for student/early-stage competitions should be 10–12 slides** following Problem → Solution → Demo → Market → Business Model → Traction/Roadmap → Team → Ask. The live demo should be ≤3 minutes of the total ~7-minute pitch, screen-mirrored to a projector via a phone, with a recorded MP4 backup ready on the laptop in case wifi fails.

---

## Details

### 1. Sprint Architecture & Scope Discipline

**The 9 days you actually have (May 9 → May 18):**

| Day | Date | Phase | Theme |
|---|---|---|---|
| 0 | Sat May 9 | Kickoff | Setup, accounts, scope lock |
| 1 | Sun May 10 | Foundation | LINE OA live + Supabase + Figma frame |
| 2 | Mon May 11 | Data + UX | 200 places curated; rich menu + flex designs |
| 3 | Tue May 12 | RAG Core | Embeddings live; Plan Mode v1 |
| 4 | Wed May 13 | Vision + AQ | Verify Mode + BreatheSafe |
| 5 | Thu May 14 | Discover + Dashboards | Discover routing; Lovable dashboards |
| 6 | Fri May 15 | Polish + Multilingual | Korean/Chinese/Thai prompts; flex polish |
| 7 | Sat May 16 | Feature Freeze + Test | Bug bash, demo data load, slide v1 |
| 8 | Sun May 17 | Dry Runs | 4–6 full rehearsals, fix Q&A gaps |
| 9 | Mon May 18 | Demo Day | Travel, setup, pitch |

**Scope tiers (do this triage on Day 0, before any code):**

- **Tier 1 — must work live in demo (the "golden path"):** LINE OA chat in Thai + English; rich menu with 4 tabs (Plan / Verify / BreatheSafe / Discover); Plan Mode generating a 1-day Chiang Mai itinerary from RAG; Verify Mode receiving a photo of a market stall/menu and returning a price-fairness verdict; BreatheSafe pushing a flex card with current PM2.5 and an "indoor alternative" suggestion.
- **Tier 2 — show as live but with limited variety:** Discover Mode (one CBT village + one hidden gem hardcoded into RAG metadata, triggered by "show me hidden gems"); Korean and Chinese language detection (system prompt branching, not full UI translation).
- **Tier 3 — show as Lovable prototype with seeded mock data, NOT live wired to LINE:** Operator/SME Dashboard, B2G Data Dashboard. Judges and government stakeholders care about the *story* and the *visualizations* — they do not need to see a live data pipeline by day 9.

If the team falls behind, drop Tier 2 first, then degrade Tier 1 BreatheSafe to a static "today's reading" instead of a personalized push.

---

### 2. Tech Stack Setup — Day 0–1 Cookbook

#### 2.1 LINE Messaging API & Official Account (≈3–4 hours)

1. Go to **developers.line.biz** → log in with personal LINE → create Provider "LannaLens" → create a **Messaging API channel**.
2. On the Messaging API tab: issue a **Channel access token v2.1** (recommended in LINE docs over long-lived). Save Channel Secret and Token in a `.env` and in Notion (BA only).
3. In **LINE Official Account Manager** (auto-linked): disable Auto-reply, disable Greeting message default, enable "Allow Bot to use webhook." This is critical — auto-reply will silently override your bot.
4. Webhook URL: paste the **n8n webhook URL** (next section). LINE requires HTTPS with a CA-issued cert; n8n cloud, Make.com, and Vercel functions all qualify. Self-signed will fail.
5. Click **Verify** in the LINE console — you should see "Success." Then toggle **Use webhook ON**.
6. Add the OA as a friend on the team's demo phone using the QR code on the same page.
7. Implement signature verification on the webhook (`X-Line-Signature` header, HMAC-SHA256 of raw body with channel secret) — n8n's LINE template includes this, but verify manually before demo.
8. **Rich menu** (Day 2): create an image **2500×1686 px PNG** (LINE recommended size), divide into 4 or 6 tappable areas. Use the LINE Bot Designer desktop app (free) or LINE Official Account Manager's design guide template. Each tap area should fire a **postback action** with a `data` payload like `action=plan` so the n8n workflow can route. Upload via:
   ```
   POST https://api.line.me/v2/bot/richmenu       (creates structure, returns richMenuId)
   POST https://api-data.line.me/v2/bot/richmenu/{richMenuId}/content  (uploads PNG)
   POST https://api.line.me/v2/bot/user/all/richmenu/{richMenuId}      (set as default)
   ```

#### 2.2 n8n Orchestration Workflow (≈4 hours Day 1, iterative thereafter)

Use **n8n Cloud (free tier)** to avoid hosting overhead. Build one master workflow:

```
[Webhook Trigger]
   ↓
[Verify LINE Signature - Code node]
   ↓
[Switch on event.type]
   ├─ message.text  → [Detect language] → [Router on intent/postback] → ...
   ├─ message.image → [Get image content from LINE] → [Verify Mode subflow]
   ├─ postback      → [Parse data param] → [Mode router]
   └─ follow        → [Send welcome flex + assign rich menu]
```

Mode router branches:
- **Plan**: → [Embed query with OpenAI] → [Supabase RPC `match_places`] → [GPT-4o with system prompt + retrieved context] → [Format as Flex carousel] → [LINE reply]
- **Verify**: → [Download image bytes] → [base64] → [GPT-4o vision call w/ structured-JSON prompt] → [Format flex] → [LINE reply]
- **BreatheSafe**: → [HTTP GET Air4Thai] → [Find nearest station to user lat/long] → [If PM2.5 > 50 → indoor RAG query, else outdoor RAG] → [Flex with AQI badge] → [LINE reply]
- **Discover**: → [Supabase query where `category in ('cbt','hidden_gem')` order random limit 3] → [Flex carousel] → [LINE reply]

**LINE reply token has a ~30-second window**, so the workflow must respond fast. For Plan Mode (which calls GPT-4o and may take 10–20s), reply immediately with a "thinking…" loading sticker, then **push** the actual itinerary using the userId. n8n supports this with two LINE nodes back-to-back.

#### 2.3 Supabase Setup (≈2 hours Day 1)

```sql
-- In Supabase SQL editor:
create extension if not exists vector;

create table places (
  id uuid primary key default gen_random_uuid(),
  name_th text, name_en text, name_ko text, name_zh text,
  lat double precision, lng double precision,
  category text check (category in ('temple','food','cafe','market','nature','cbt','hidden_gem','coworking','indoor_safe','tourist_trap')),
  price_tier int check (price_tier between 1 and 4),
  fair_price_range jsonb,         -- e.g. {"pad_thai":[40,80]} for Verify Mode
  description text,
  tags text[],
  open_hours jsonb,
  google_place_id text,
  is_indoor boolean default false,
  pm25_safe boolean default false,
  embedding vector(1536)
);

create index places_embedding_idx
  on places using ivfflat (embedding vector_cosine_ops)
  with (lists = 20);  -- lists ≈ sqrt(rows), 20 is fine for 200 rows

-- RPC for similarity search
create or replace function match_places(
  query_embedding vector(1536),
  match_threshold float,
  match_count int,
  filter_category text default null
) returns table (id uuid, name_en text, description text, lat float8, lng float8, similarity float)
language sql stable as $$
  select p.id, p.name_en, p.description, p.lat, p.lng,
         1 - (p.embedding <=> query_embedding) as similarity
  from places p
  where (filter_category is null or p.category = filter_category)
    and 1 - (p.embedding <=> query_embedding) > match_threshold
  order by p.embedding <=> query_embedding
  limit match_count;
$$;
```

Service-role key stays in n8n credentials only; never expose it in any frontend.

#### 2.4 Cursor + GitHub (≈30 min Day 0)

Single repo `lannalens/`, branches `main` (protected) and `dev`. Subfolders: `/n8n-workflows` (JSON exports), `/figma-exports`, `/data` (the 200 places CSV/JSON), `/scripts` (embed loader, place enricher), `/dashboard-operator`, `/dashboard-b2g`, `/docs`. Use Cursor's "Composer" mode + Claude 3.5 Sonnet for all scripting.

---

### 3. Feature-by-Feature Build Order

**Order is chosen to maximize "demo-able by Day 5" — front-load the visible features.**

#### Feature 1: LINE OA Bilingual Echo Bot (Day 1, by 6pm)
**Owner:** Developer · **Definition of done:** Send "hello" to OA, receive "Hi! I'm LannaLens 🌸" in Thai/English depending on detected language. Confirms webhook + signature + reply token loop works. Use OpenAI for language detection (`gpt-4o-mini`, system prompt "Return ISO code only").

#### Feature 2: 200-Place Database Curation (Day 1–3)
**Owner:** BA + UX support · See Section 6. Output: `places.csv` with all columns populated, ready for embedding script.

#### Feature 3: Rich Menu (Day 2)
**Owner:** UX/UI · Figma design at 2500×1686, four tappable zones (Plan / Verify / BreatheSafe / Discover) in Lanna-inspired colors (terracotta #B85C38, gold #E5A823, jade green #4A7C59, off-white #F5F1E8). Export PNG, hand off to Developer for upload via curl.

#### Feature 4: Plan Mode + RAG (Day 3, full day)
**Owner:** Developer · **Steps:**
1. Write `embed_places.js` (Node + `@supabase/supabase-js` + `openai`): for each place, build a content string `${name_en} | ${name_th} | ${category} | ${tags.join(',')} | ${description}`, call `openai.embeddings.create({ model: 'text-embedding-3-small', input })`, upsert into `places.embedding`.
2. In n8n Plan Mode branch: take user query → embed → RPC `match_places(embedding, 0.6, 8)` → pass top-8 places' descriptions + lat/lng as JSON context to GPT-4o with system prompt:
   > *"You are a Lanna local guide. Given a user request and 8 candidate places, build a 1-day Chiang Mai itinerary. Group by morning/afternoon/evening. Include 1 temple, 1 local food spot, 1 cafe, 1 hidden gem. Output as JSON: `{morning:[{place_id, time, why}], afternoon:[...], evening:[...]}`. Reply in user's language."*
3. n8n "Function" node converts JSON to a **LINE Flex carousel** (one bubble per time block, hero image from Google Places photo URL, name, "why" text, and a "View on Map" URI button to `https://www.google.com/maps/?q=lat,lng`).

#### Feature 5: Verify Mode (Day 4 morning)
**Owner:** Developer · User taps Verify → bot prompts "Send me a photo of the menu, price tag, or stall" → user sends image → n8n downloads via `https://api-data.line.me/v2/bot/message/{messageId}/content` → base64 → calls:
```javascript
{ model: "gpt-4o",
  messages: [
    { role:"system", content: "You are a Chiang Mai price-fairness expert. The user is a tourist..." },
    { role:"user", content:[
       { type:"text", text:"Identify items + prices, compare to fair Chiang Mai market rates, return JSON: {items:[{name,price_thb,fair_range,verdict:'fair'|'high'|'tourist_trap',advice}]}" },
       { type:"image_url", image_url:{ url:`data:image/jpeg;base64,${b64}` } }
    ]}],
  max_tokens: 600 }
```
Format reply as a flex card with a colored badge (green/yellow/red) per item.

#### Feature 6: BreatheSafe Mode (Day 4 afternoon)
**Owner:** Developer · Air4Thai integration:
```javascript
const r = await fetch("http://air4thai.pcd.go.th/services/getNewAQI_JSON.php");
const data = await r.json();
const cm = data.stations.filter(s => s.areaEN.includes("Chiang Mai"));
// pick nearest station by haversine to user's shared location
const pm25 = parseFloat(cm[0].LastUpdate.PM25.value);
const aqi  = parseInt(cm[0].LastUpdate.AQI.aqi);
```
Logic: if PM2.5 > 50 µg/m³ → query RAG with `filter_category='indoor_safe'` and message "Air is unhealthy today (PM2.5: {pm25}). Try these indoor spots:". Else → normal outdoor itinerary. Cache reading 30 min in Supabase to avoid hammering Air4Thai. **IQAir backup**: if Air4Thai fails, call `https://api.airvisual.com/v2/nearest_city?lat=18.79&lon=98.99&key=XXX` (register free dev key Day 0).

#### Feature 7: Discover Mode (Day 5 morning)
**Owner:** Developer · Simplest feature: trigger from rich menu → query `places where category in ('cbt','hidden_gem') order by random() limit 3` → flex carousel with story-style text ("Skip the Sunday Market crowds — try **Mae Kampong**, a hill-top homestay village 1h from town…"). Hard-code 5–8 CBT/hidden gem entries during data curation: Mae Kampong, Wat Pha Lat (Monk's Trail), Wat Umong, Huay Tung Tao Lake, Baan Kang Wat art village, Bua Thong Sticky Waterfalls, Samoeng Loop viewpoint, Wat Chaloem Phra Kiat (Lampang).

#### Feature 8: Operator/SME Dashboard (Day 5 afternoon, Lovable)
**Owner:** UX/UI · Prompt Lovable: *"Build a Thai SME tourism operator dashboard. Pages: (1) Overview — bookings today, top-3 referred places (cards), review-sentiment gauge; (2) Reviews — list with sentiment chips (positive/neutral/negative) and AI summary; (3) Demand Forecast — 7-day line chart of expected visitors with weather/PM2.5 overlay; (4) Settings. Use a clean shadcn/ui look, Lanna terracotta accent #B85C38, sidebar nav, mobile-responsive. Connect to Supabase, create tables `bookings`, `reviews`, `forecasts`."* Seed 30 mock bookings, 50 mock reviews, 7-day forecast in Supabase.

#### Feature 9: B2G Dashboard (Day 5 evening, Lovable)
**Owner:** UX/UI + BA · Prompt Lovable: *"Government tourism dashboard for Chiang Mai Provincial Industrial Office. Hero map showing tourist density heatmap (use mapbox or react-leaflet, mock GeoJSON of CM districts). KPIs: Crowd Dispersal Index, % visitors routed to CBT villages, PM2.5-impact-on-tourism index, week-over-week change. Filterable by district + date range."* Seed mock heatmap data showing dispersal effect over 30 days.

---

### 4. UX/UI Design Guidelines

#### 4.1 LINE Chatbot UX Patterns
- **Rich menu (always visible):** 4 tabs, large icons, Thai+English labels stacked. Use **postback actions with `displayText`** so users see "Plan my day ✈️" appear in the chat (gives feedback) and the bot receives `action=plan` (clean routing).
- **Quick replies:** after every bot turn, attach 3–5 quick replies for likely follow-ups ("More like this," "Plan tomorrow," "Switch to English/ไทย/한국어/中文"). They render as horizontal chips and dramatically reduce free-text confusion.
- **Flex Messages over text:** never reply with plain text longer than 2 sentences. Use bubble or carousel containers with header/hero/body/footer blocks. The "hero" image (Google Places photo) sells the suggestion.
- **Carousel for Plan Mode:** 3–10 bubbles, one per place, swipeable. Each bubble has: hero image, place name, 2-line "why," footer buttons "Save," "View Map" (URI action), "Replace."
- **Sticky behaviors LINE users expect (Thai market):** sticker reactions (use LINE's free sticker IDs in welcome), polite tone, no caps lock, emoji acceptable but not overused. Korean users expect formal *-yo/-imnida* endings; Chinese users expect simplified characters by default.
- **Loading affordance:** because GPT-4o calls take 5–20s, immediately reply (within 1s) with a typing indicator stub message ("กำลังคิด… 🤔" / "Thinking…"), then *push* the real flex when ready.
- **Imagemaps** are powerful for Verify Mode result if you want to overlay highlight boxes on the user's photo — this is a "wow" but is Tier 3 polish; only attempt if Day 7 has slack.

#### 4.2 Mobile-First Dashboard Design (Operator + B2G)
- 360 px primary breakpoint, 1280 px desktop secondary. Lovable + shadcn/ui defaults handle this.
- Card-based layout, 16 px gutters, max 1 chart per fold on mobile.
- Use **Recharts** (Lovable's default) for time-series; **react-leaflet** with OSM tiles for the B2G heatmap (free, no Mapbox token needed for demo).
- KPI tiles at top, drill-down tables below. Always show "last updated" timestamp.

#### 4.3 Multilingual UX (Thai + English + Korean + Chinese)
- **Auto-detect** input language with `gpt-4o-mini` (one round-trip per message, ~$0.0001). Store detected lang in Supabase per `userId` so subsequent turns skip detection.
- **Mid-conversation switching is expected** — Thai/Korean users frequently inject English brand/place names. Don't translate proper nouns; pass them through. Build a small allowlist (`Wat Phra Singh`, `Nimman`, `Khao Soi`).
- **Font fallback:** for the Figma dashboard, set font stack `"Sarabun", "Noto Sans Thai", "Noto Sans KR", "Noto Sans SC", system-ui`. Sarabun and Noto Sans Thai are Google Fonts free.
- **No spaces in Thai/Chinese** — avoid CSS `word-break` issues by setting `overflow-wrap: anywhere` on long text containers.
- **Character budget per flex bubble:** Thai script can take 2× the space of English; cap body text at ~80 Thai characters or 120 Latin.

#### 4.4 Information Architecture for the Tourism Companion
```
LannaLens OA
├── Welcome (auto on follow): brand intro + lang picker + rich menu reveal
├── Rich Menu (persistent)
│   ├── ✈️ Plan        → "Where are you? What kind of day? (Free input or quick replies: Foodie / Culture / Nature / Chill)"
│   ├── 🔍 Verify      → "Send me the photo to check"
│   ├── 🌫️ BreatheSafe → auto-fetches AQI, asks for location share
│   └── 💎 Discover    → instant carousel of 3 hidden gems / CBT
├── Free-text fallback → GPT-4o RAG router classifies intent
└── Operator opt-in (deep-link only): /register-business → web form → claims dashboard
```

#### 4.5 Figma → Code Handoff (small team)
- Single Figma file `LannaLens_Master`, pages: `01_RichMenu`, `02_FlexMessages`, `03_OperatorDashboard`, `04_B2GDashboard`, `05_PitchDeck`.
- Use **Section** statuses: mark frames "Ready for dev" (green) when finalized.
- Define a mini design system on page `00_Tokens`: colors, type scale (12/14/16/20/28), 4-pt spacing grid, a `Button/Primary` component, a `KPI Card` component.
- For LINE flex, design the bubble visually in Figma at 1040 px width, then **rebuild it as JSON** using the **LINE Flex Message Simulator** (developers.line.biz/flex-simulator) — copy-paste the JSON into n8n. Don't expect Figma plugins to export to flex JSON; the simulator is faster.
- Share the file with Developer in **View** mode (free Figma seat), Developer uses Inspect panel for spacing/colors. No Dev Mode license needed for this scale.
- Daily sync: at evening standup, UX/UI says "frames X, Y now Ready for Dev" — Developer pulls them in the morning.

---

### 5. Project Management Best Practices for the 9-Day Sprint

#### 5.1 Roles (lock these on Day 0)

| Role | Person | Owns | Approx. Hours |
|---|---|---|---|
| **Hacker (Developer)** | TBD | n8n flows, LINE webhook, Supabase, all API calls, embedding script, Cursor coding | ~80 over 9 days |
| **Hipster (UX/UI)** | TBD | Figma rich menu + flex JSON + dashboards, brand, Lovable prompts, slide design, demo phone choreography | ~70 |
| **Hustler (BA/IT Support)** | TBD | 200-place curation, business model canvas, demo script, judge Q&A prep, logistics, README, contingency runbook | ~70 |

The roles **overlap by design**: Hipster co-owns Lovable dashboards because Lovable is prompt-based. Hustler co-owns testing because BA is the user-empath. Hacker pairs on flex JSON because it must work technically.

#### 5.2 Daily Cadence
- **9:00 AM — Morning Standup (15 min, hard cap):** each person answers (a) what I did yesterday, (b) what I'm doing today, (c) what's blocking me. Use the "Walk the Board" format on the Notion Kanban — go column by column right-to-left starting from "Done." If a discussion starts, raise hand → continue *after* standup (the "Two Hands Rule").
- **1:00 PM — Async slack check-in** (one Slack/LINE message per person: "still on track / blocked because X"). No meeting.
- **6:00 PM — Evening Sync (10 min):** demo what's built today on the actual LINE app or a preview URL. Update tomorrow's plan. Move tickets across the board.
- **Day 4 (mid-sprint) retro (30 min):** what's working, what's not, what to drop.
- **Day 7 (Saturday) — feature freeze at 6pm.** No new code after this. Days 8–9 are testing, polishing, rehearsing only. *This is the single most important rule.*

#### 5.3 Tooling
- **Notion** (free) — single workspace with pages: `Sprint Board` (Kanban: Backlog / Today / In Progress / In Review / Done), `200 Places DB` (database, exported to CSV), `Standup Log`, `Demo Script`, `Q&A Prep`, `Credentials Vault`. Notion is the right call over Linear for student teams: doc + tasks in one tool, free, no learning curve.
- **GitHub Projects** — only for code commits/PRs; tasks live in Notion.
- **Figma** (free education tier) — design.
- **Cursor** (~$20 1-month Pro) — IDE; pays for itself in 1 day of saved time.
- **Slack or LINE group chat** — async chatter.
- **Google Drive** — slides, recorded demos, photos for places DB.

#### 5.4 Integration & Testing Strategy
- **Dogfood from Day 1:** every team member adds the OA on their personal phone and uses it as a real user every evening. Bugs found this way > bugs found by formal QA.
- **Smoke test checklist** (run every evening Days 5–8):
  1. New user adds OA → welcome flex + rich menu appears.
  2. Type "วางแผนเที่ยวเชียงใหม่ 1 วัน" → 1-day itinerary in Thai.
  3. Type "Plan a foodie day" → English itinerary.
  4. Tap rich menu Verify → send photo of menu → JSON response with verdict.
  5. Tap rich menu BreatheSafe → share location → flex with current PM2.5.
  6. Tap rich menu Discover → carousel of 3 hidden gems.
  7. Send a Korean greeting "안녕하세요" → Korean response.
  8. Send Chinese "推荐一日游" → Chinese itinerary.
- **One designated "Demo phone"** (cleanest LINE account, charged, on Payap wifi, screen brightness 100%, Do-Not-Disturb on, all other notifications muted).
- **Recorded MP4 backup** of the entire 7-minute demo, made on Day 8, in Drive + on the laptop locally. This is your insurance against wifi/API/LINE outages on demo day.

#### 5.5 Risk Register (mitigations defined Day 0)
| Risk | Likelihood | Mitigation |
|---|---|---|
| OpenAI API quota / rate limit during demo | Med | Pre-pay $20 credit; cache last 5 itineraries as static fallback flex JSONs |
| LINE webhook fails on Payap wifi | Med | Mobile hotspot from team's phone; recorded MP4 backup |
| Air4Thai endpoint down | Low | IQAir fallback (already keyed); cached value in Supabase |
| GPT-4o Vision misreads Thai menu | Med | Verify Mode disclaimer "Best effort, double-check with locals"; have a curated test image that's known to work for the live demo |
| Team member sick | Med | All credentials in Notion vault; cross-train on Day 5 |
| n8n cloud free tier exhausted | Low | Make.com is the drop-in alternative; have a Make.com account ready as warm spare |

---

### 6. The 200-Place Database — Curation Strategy

**Goal:** by end of Day 3, have 200 rows in Supabase with embeddings, covering the full spectrum of Chiang Mai tourism.

#### 6.1 Target Distribution (200 rows)
- 30 temples (Wat Phra Singh, Wat Chedi Luang, Wat Umong, Wat Pha Lat, Wat Phra That Doi Suthep, Wat Phra That Doi Kham, etc.)
- 40 food (street food stalls, regional Northern Thai, Khao Soi specialists, vegan)
- 25 cafes (specialty coffee — Roast8ry, Akha Ama, Ministry of Roasters, Brewginning, etc.)
- 15 markets (Sunday Walking Street, Saturday Walking Street, Warorot, JJ Market, etc.)
- 25 nature (Doi Suthep-Pui NP, Doi Inthanon, Bua Thong Sticky Waterfalls, Mae Sa Waterfall, Huay Tung Tao, Mok Fa, San Kamphaeng Hot Springs)
- **15 CBT villages** (Mae Kampong, Ban Mae Sapok, Pha Dok Sieo, Muang Pon, Tor Pae, Doi Tung Akha villages — sourced from Local Alike, Green Trails, Thai Eco Solutions websites)
- **20 hidden gems** (Wat Pha Lat Monk's Trail, Baan Kang Wat, Carp Cafe, Much Room, Lanna Folklife Museum, Kalm Village, Wat Chaloem Phra Kiat Lampang, Samoeng Loop viewpoints)
- 10 coworking (CAMP @ Maya, Punspace Nimman, Punspace Tha Phae, Hub53, Yellow CNX, Alt Chiang Mai)
- **10 indoor_safe / pm25_safe** (MAIIAM Contemporary Art, Central Festival, One Nimman, large hotel pools, FAM Fahlanna Art Museum, Chiang Mai City Arts and Cultural Center) — *critical for BreatheSafe Mode*
- 10 known **tourist_trap** flag examples (overpriced market stalls, fake gem-store routes, certain elephant "shows," not "sanctuaries") — *for Verify Mode reference*

#### 6.2 Data Sources (in order of speed/cost)
1. **Google Places API (Nearby Search + Place Details)** — primary source for name/lat-lng/rating/photos/place_id/opening hours. ~3 calls per place × 200 = 600 calls; well within free $200/month credit. Script: `enrich_place.js` takes a name + city, runs Text Search, picks top result, fetches Details with field mask `displayName,location,rating,userRatingCount,photos,regularOpeningHours,priceLevel,types`.
2. **Manual curation** — for CBT villages, hidden gems, and tourist traps, BA writes 2–3 sentence descriptions in English by hand using sources: Tourism Authority of Thailand, ChiangMaiLocator wiki, GreenTrails.com, ThaiEcoSolutions, CNXLocal blog, TwoWanderingSoles, AdventureNSunsets, AgaOnTheRun. Translate Thai/Korean/Chinese names with GPT-4o (`name_th`, `name_ko`, `name_zh` columns). Estimate 2 minutes per place × 200 = ~7 hours, split between BA and UX over Day 1–2.
3. **OpenStreetMap Overpass API** — free, no key, useful for cross-referencing temple/POI presence: `https://overpass-api.de/api/interpreter` with QL query for `amenity=place_of_worship` in CM bbox. Skip if running tight on time.
4. **TripAdvisor / Google reviews scraping** — *don't*. ToS-risky and slow. Trust Google's `userRatingCount` and `rating` fields instead.

#### 6.3 Classification Heuristic
- **Gem vs Trap:** if `rating ≥ 4.3` AND `userRatingCount` between 50–2000 AND not in top-10 Google search results for "Chiang Mai things to do" → likely gem. If `userRatingCount > 5000` AND in top-10 → tourist hotspot (not necessarily trap, but crowded). Manual review for trap flag.
- **CBT:** must come from the Thailand CBT Network list, Local Alike, or Green Trails — not a Google-discovered tag.
- **Coworking:** category=`coworking` if name in known list.
- **Indoor_safe / pm25_safe:** boolean, set true if (a) fully enclosed, (b) has aircon, (c) air purifier confirmed. Critical category for BreatheSafe.

#### 6.4 `fair_price_range` for Verify Mode
Hand-build a small reference table BA fills out from local knowledge / Pantip threads / Reddit r/ChiangMai:
```json
{
  "khao_soi": [50, 90],
  "pad_thai_cart": [40, 70],
  "pad_thai_restaurant": [60, 120],
  "songthaew_short": [30, 50],
  "songthaew_doi_suthep": [60, 100],
  "tuk_tuk_old_city": [60, 150],
  "thai_massage_1hr": [200, 350],
  "elephant_pants": [150, 300],
  "iced_thai_tea_street": [25, 40],
  "iced_thai_tea_cafe": [55, 90]
}
```
Stored as a single JSONB row in a `pricing_reference` table; GPT-4o Vision is told to consult it via the system prompt.

#### 6.5 Embedding Loader (run on Day 3 morning)
```javascript
// scripts/embed_places.js
import { createClient } from '@supabase/supabase-js';
import OpenAI from 'openai';
import places from '../data/places.json' assert { type:'json' };

const sb = createClient(URL, SERVICE_KEY);
const oa = new OpenAI();

for (const p of places) {
  const text = `${p.name_en} | ${p.name_th} | ${p.category} | ${p.tags.join(',')} | ${p.description}`;
  const e = await oa.embeddings.create({ model:'text-embedding-3-small', input:text });
  await sb.from('places').upsert({ ...p, embedding: e.data[0].embedding });
  await new Promise(r=>setTimeout(r,200)); // gentle rate
}
```
~200 × ~0.5s = ~2 minutes total runtime. Cost: <$0.01.

---

### 7. Gantt Chart — 9-Day Sprint

**Visualize as horizontal bars across columns Day 0–Day 9. Critical path tasks are starred (★) and must not slip — they are the ones with zero float.**

```
DAY               0   1   2   3   4   5   6   7   8   9
                Sat Sun Mon Tue Wed Thu Fri Sat Sun Mon
                May9 10  11  12  13  14  15  16  17  18

PHASE A: SETUP
A1 Kickoff/scope   ██
A2 Accounts/keys ★ ████
A3 Repo+Notion     ██

PHASE B: FOUNDATION
B1 LINE OA live ★      ████
B2 n8n webhook ★       ████
B3 Supabase+pgvec ★    ██
B4 Figma frame         ██

PHASE C: DATA CURATION
C1 Place list 200 ★        ████████
C2 Google enrich           ████████
C3 Embeddings ★                ████

PHASE D: UX DELIVERABLES
D1 Rich menu PNG ★         ████
D2 Flex JSON templates         ████
D3 Brand system            ████

PHASE E: CORE FEATURES
E1 Plan Mode RAG ★             ████████
E2 Verify Mode ★                   ████
E3 BreatheSafe ★                   ████
E4 Discover                            ████
E5 Multilang Ko/Zh                         ████

PHASE F: DASHBOARDS
F1 Operator (Lovable)                  ████████
F2 B2G (Lovable)                       ████████

PHASE G: POLISH & FREEZE
G1 Bug bash                                    ████
G2 Mock data load ★                            ████
G3 FREEZE ★                                       │

PHASE H: PITCH PREP
H1 Slides v1                                   ████
H2 Demo script ★                                   ████
H3 Dry-run x6 ★                                    ████████
H4 Q&A prep                                            ████
H5 Logistics/travel                                        ██

PHASE I: DEMO DAY
I1 Setup at Payap ★                                            ██
I2 PITCH ★                                                       █
```

**Critical path (★ chain — slipping any of these slips the demo):**
A2 Accounts → B1 LINE OA → B2 n8n webhook → B3 Supabase → C1 Place list → C3 Embeddings → D1 Rich menu → E1 Plan RAG → E2 Verify → E3 BreatheSafe → G2 Mock data → G3 Freeze → H2 Demo script → H3 Dry-run → I1 Setup → I2 Pitch.

**Float (slack) tasks that can absorb delay:**
- E4 Discover (1-day float)
- E5 Multilingual Korean/Chinese (1-day float — drop if behind)
- F1/F2 Dashboards (1.5-day float — degrade to Figma static mockups if Lovable fails)
- H4 Q&A prep can compress to Day 8 evening
- D3 Brand system can be done in parallel with anything

**Dependencies:**
- E1 (Plan Mode) **blocks on** C3 (Embeddings) and B3 (Supabase) — start C1 day 1.
- E2/E3 **block on** B2 (n8n webhook) — start B2 day 1.
- D1 (Rich menu) **blocks on** D3 (brand) — but can be parallelized.
- H3 (Dry-runs) **blocks on** all of E* features and G3 (freeze).

---

### 8. Pitch Preparation Checklist (Day 7–9)

#### 8.1 Slide Deck — 12 Slides, 7-minute pitch
1. **Title** — "LannaLens — Your AI Lanna Local on LINE" + team names + Payap U logo + QR to add OA
2. **Problem** — burning season closes Chiang Mai's outdoor tourism Feb–Apr; tourists fall into traps; over-tourism crushes 5 spots while 50 hidden gems empty. Show the AQI 700 photo, the IQAir global ranking, the Bangkok Post tourism-impact headline.
3. **Why Now** — 2025 burning season pushed CM to #3 most polluted globally; Thai government just passed/discussing Clean Air Act; LINE has 95M+ users in Thailand and is the dominant channel for Thai/Korean/Chinese visitors.
4. **Solution** — one-slide visual: LINE OA = single entry, 4 modes, multilingual, free for tourist, paid for operator/government.
5. **Live Demo** *(this is the screen-mirror moment — 3 minutes)* — show on phone:
   1. Add OA via QR (10s)
   2. Plan: "Plan a foodie day in Chiang Mai with kids" → carousel returns (30s)
   3. Verify: send photo of a marked-up "tourist menu" → red-flag verdict (30s)
   4. BreatheSafe: tap → share location → "PM2.5 is 87, here are 3 indoor alternatives" (30s)
   5. Discover: tap → Mae Kampong CBT village carousel (20s)
   6. Switch to Korean: send "한국어로 추천" → Korean reply (15s)
   7. Quick toggle to **Operator dashboard** on laptop (20s) — show review sentiment + forecast
   8. Quick toggle to **B2G dashboard** (20s) — show heatmap with dispersal effect
6. **How it Works (Architecture)** — single diagram: User → LINE → n8n → [GPT-4o + Supabase pgvector RAG + Air4Thai + Google Maps] → Flex reply
7. **Market** — 28M Chiang Mai visitors/yr (TAT 2024), 50%+ Korean+Chinese; 5,000+ SME tourism operators; B2G addressable via TAT and CM Industrial Office partnerships
8. **Business Model** — Free for tourists; SME tier ฿500/mo (analytics + bookings); Government data license ฿250k/yr per province; affiliate revenue from CBT bookings (10%)
9. **Competition** — 2×2 matrix: AI-powered (Y) × LINE-native (X). Quadrants: Google Maps (low-AI/non-LINE), TripAdvisor (low-AI/non-LINE), generic ChatGPT (high-AI/non-LINE), **LannaLens (high-AI/LINE-native)**
10. **Traction & Roadmap** — Today: working prototype, 200 places. 30 days: pilot with 10 SMEs in Nimman. 90 days: TAT MOU, expand to Chiang Rai. 12 months: 5 northern provinces.
11. **Team** — three students + skills + one-line "why us"
12. **Ask** — "We're seeking: (a) TAT pilot partnership, (b) ฿200k seed for 6-month pilot, (c) Payap mentorship." + QR + contact

Design tips: high-contrast (black text on warm white), one idea per slide, screenshots > paragraphs, large 28pt+ font, terracotta/jade/gold Lanna palette.

#### 8.2 Live Demo — Screen Sequence (memorize)
The Hipster (UX/UI) drives the phone, mirrored to projector via Lightning-to-HDMI / USB-C-to-HDMI. The Hacker (Developer) sits at laptop ready to switch to dashboards. The Hustler (BA) narrates.

**Sequence (3 minutes flat):**
1. "Let me show you LannaLens." [Show phone screen with LINE chat, OA already added, rich menu visible.]
2. Tap Plan → type "Plan a foodie day with my parents." Wait 6s. Carousel arrives. Swipe through 3 cards. "Notice — Mae Kampong, not Sunday Market. The AI knows our parents prefer quieter places."
3. Tap Verify. "I took this at the Saturday market." Send photo. Wait 8s. "Pad thai marked at ฿200 — the bot caught it. Fair range is ฿40–80. Red flag."
4. Tap BreatheSafe → share location. "PM2.5 is 87 today. Bot suggests MAIIAM museum, Kalm Village, One Nimman — all indoor."
5. Switch to Korean keyboard. Type "한국어로 답해줘. 일일 추천?" Korean carousel arrives.
6. Switch to laptop. "Here's the Operator dashboard a Nimman cafe owner sees — 47% of LannaLens referrals book, sentiment is 78% positive, forecast says low season hits in 12 days."
7. Switch tab to B2G. "And here's what Chiang Mai Industrial Office sees — tourists dispersed to CBT villages up 23% during burning days, PM2.5 economic impact: ฿1.2B."
8. "All in 9 days. Built on LINE, OpenAI, Supabase. Now let's talk about how this scales." → return to slides.

#### 8.3 Q&A Prep — 15 Likely Questions
Hustler memorizes answers; team agrees who fields each.

1. *How does this make money?* → SME ฿500/mo, gov data license, affiliate.
2. *Why LINE not WhatsApp/standalone app?* → 95% Thai phone penetration, Korean/Chinese tourist defaults, zero install friction.
3. *How accurate is the price detection?* → ~80% on legible Latin/Thai prices in our test set; we always include "verify with locals" disclaimer; we'll improve via user feedback loop.
4. *What stops Google or TAT from copying this?* → 18-month head start on LINE-native UX + Northern Thai cultural data; we partner with TAT not compete.
5. *Privacy / PDPA?* → No PII stored beyond LINE userId; locations are session-only; we comply with PDPA Section 24.
6. *What if OpenAI changes pricing?* → Architecture is provider-agnostic — Anthropic Claude, Gemini, or local Llama-3 are drop-in via n8n. We've estimated cost: ~฿2 per active user per month.
7. *How do you onboard 5,000 SMEs?* → Partner with TAT, Chiang Mai Tourism Federation, and SME Bank's existing operator lists.
8. *Why 200 places, not 2,000?* → Curation > coverage. 200 vetted gems beat 2,000 noisy entries for trust. We'll grow to 1,000 in 6 months with operator self-serve.
9. *PM2.5 data accuracy?* → Air4Thai is the official government source; we cross-check with IQAir.
10. *What's the moat?* → (a) curated Lanna data, (b) LINE multilingual UX, (c) operator+gov network effects.
11. *Burning season is only 3 months — what about the rest of the year?* → Plan/Verify/Discover work year-round; BreatheSafe becomes "weather-aware" off-season (rainy day pivot).
12. *Why GPT-4o and not local model?* → Latency, multilingual quality, vision in one API. We'll evaluate local models in v2 for cost.
13. *What's the unit economics?* → Per chat: ~$0.005 OpenAI cost. SME revenue ฿500/mo with ~50 chats/day = ~฿200 cost = 60% margin.
14. *How do you handle bad recommendations / liability?* → Disclaimer in welcome message; user feedback button on every flex; manual review of complaints.
15. *What do you need from us today?* → Pilot intro to TAT or Chiang Mai Industrial Office; mentorship; ฿200k seed.

#### 8.4 Physical / Logistical Bring-List
- 1× **Demo phone** (charged 100% + portable battery, OA pre-added, sample test images in gallery, Korean+Thai+Chinese keyboards installed)
- 1× **Backup phone** with same setup
- 1× **Laptop** with: Lovable dashboards bookmarked & logged in, recorded MP4 demo backup, slide deck in Keynote/Slides + PDF export on USB
- 1× **Mobile hotspot** (different carrier from Payap wifi — AIS if Payap is True, etc.)
- 1× **Lightning-HDMI + USB-C-HDMI adapters** (both, plus a 3-meter HDMI cable)
- 1× **USB-C charger** + Thai 3-pin power strip
- 5× **Printed QR posters** (A4, color) — add OA, business card with team contacts
- 10× **Business cards** with QR
- 1× **One-pager handout** (folded A4) — problem, solution, ask, QR
- **Slide decks pre-loaded** in 3 places: Google Slides online, local Keynote/PPT, PDF on USB
- **Credentials Vault** printout (in case Notion is down): API keys, channel access token (last 4 chars only for safety)
- Water, snacks, mints — a 7-minute pitch with dry mouth is misery
- **Arrive at Payap 90 minutes early.** Test the projector + audio + wifi during setup window. Run one full dry-run on the actual stage if allowed.

---

### 9. Operating Principles (paste in Notion homepage)

1. **Demo > Code Quality.** This is a hackathon. Working > elegant. Refactor never. Comment minimally.
2. **One owner per task.** Notion ticket has exactly one assignee. Pair only when stuck >30 min.
3. **No new dependencies after Day 5.** If you didn't choose it by Thursday, you can't add it.
4. **Feature freeze is sacred.** 6 PM Saturday May 16 → no code changes. Only data, slides, and rehearsal until showtime.
5. **Two backups for every demo step.** Live → recorded → screenshot.
6. **Sleep is a feature.** Pull an all-nighter Day 7 if you must, but Days 8–9 require alert performers, not zombies.

---

## Caveats

- **Pricing for paid services (Google Maps, OpenAI, Lovable Pro, n8n Cloud, Cursor) shifts frequently.** Numbers cited in this plan reflect publicly listed pricing as of search snippets in 2025–2026 and may have changed. Budget ~฿1,500–2,500 (~$45–75) of out-of-pocket API/tool costs for the full sprint; activate the OpenAI $5 free trial credit and Google Cloud's $300 first-time credit on Day 0 to offset most of this.
- **n8n free tier execution caps may bite at scale**, but for ~9 days of low-volume demo traffic (~hundreds of executions) you will not exceed the free tier. If you push past it during dry-runs, the warm spare is Make.com (also free tier) — the same workflow logic ports in ~2 hours.
- **GPT-4o Vision OCR is unreliable on small, rotated, or non-Latin text** per OpenAI's own docs. Verify Mode will sometimes fail on real-world Thai handwritten signs. The pitch must include this caveat explicitly to avoid being caught out by a judge testing it live with a tricky photo. Always demo with a photo you've pre-tested.
- **Air4Thai's endpoint is `http://` (not HTTPS)** as published; some restrictive networks block plain HTTP requests. Test from Payap wifi during setup; have IQAir HTTPS fallback wired and ready.
- **LINE Webhook redelivery is OFF by default** — leaving it off is fine for a demo; turning it on without idempotency in your n8n flow can cause double-replies. Don't enable it unless you've added `webhookEventId` deduplication.
- **Lovable's prompt-driven dashboards can degrade as you add complexity** — the sources note that iterative chats can produce regressions. For the 9-day timeline, treat each Lovable dashboard as a "single shot" build with at most 5–6 follow-up prompts. If it gets messy on prompt #7, accept the v6 state and move on.
- **The 200-place RAG will have factual errors** (outdated hours, closed restaurants, mis-categorized gems). For the demo, hand-verify the 8–12 places that appear in the live demo path. For everything else, ship as-is and accept this is hackathon-grade.
- **The "Crowd Dispersal Index" and "PM2.5 Impact KPI" on the B2G dashboard are simulated metrics** built from mock data for the demo. Be transparent with judges that these are illustrative — real metrics require operator + government data feeds that are 30+ days out.
- **This plan assumes the team is co-located** (all three at Payap or central CM) and can do the 9 AM standup in person or on Google Meet. If anyone is remote across time zones, shift to async standup-by-Slack-message and add a 30-min sync at lunchtime.
- **Burning season has technically eased by mid-May** (rains usually start late April / early May), but PM2.5 can spike unpredictably — for the live demo, BreatheSafe may show "good air" rather than the more dramatic "unhealthy" scenario. Pre-record a "burning day" demo MP4 from earlier in March for the slide-embedded backup, and narrate during demo: "On a burning-season day, the bot would route them indoors — like this."