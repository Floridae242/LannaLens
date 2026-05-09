// LannaLens — main app: wires brand directions, phone prototype, rich-menu/flex
// gallery, operator + B2G dashboards into a single design canvas.

const { useState, useMemo, useEffect } = React;

// EDITMODE block — host rewrites this when the user persists tweak values.
const TWEAK_DEFAULTS = /*EDITMODE-BEGIN*/{
  "brand": "heritage",
  "lang": "en",
  "scenario": "freshArrival",
  "mode": "discover",
  "pm25": 87,
  "verifyState": "trap",
  "platform": "ios",
  "dark": false
}/*EDITMODE-END*/;

// Languages we support — Thai, English, Korean, Simplified Chinese
const LANG_OPTIONS = [
  { value: 'th', label: 'ไทย' },
  { value: 'en', label: 'EN' },
  { value: 'ko', label: '한국어' },
  { value: 'zh', label: '中文' },
];

// Brand modes the user can demo — must match buildConversation in chat.jsx
const MODE_OPTIONS = [
  { value: 'discover', label: 'Discover' },
  { value: 'plan',     label: 'Plan' },
  { value: 'verify',   label: 'Verify' },
  { value: 'breathe',  label: 'BreatheSafe' },
];

const SCENARIO_OPTIONS = [
  { value: 'freshArrival', label: 'Fresh arrival' },
  { value: 'rainyEvening', label: 'Rainy evening' },
  { value: 'burningDay',   label: 'Burning-season day' },
  { value: 'cbtTrip',      label: 'Hidden village trip' },
];

const VERIFY_OPTIONS = [
  { value: 'fair', label: 'Fair price' },
  { value: 'trap', label: 'Tourist trap' },
];

// Flatten brand.color into the brand object so every renderer can reach
// `brand.bg` etc. directly. Keep `brand.color` for the showcase swatches.
function applyBrand(brandId) {
  const raw = window.LL_BRANDS[brandId];
  return { ...raw, ...raw.color };
}

function App() {
  const [tweaks, setTweak] = useTweaks(TWEAK_DEFAULTS);
  const brand = useMemo(() => applyBrand(tweaks.brand), [tweaks.brand]);

  // Apply the active brand's font stacks as global CSS vars so the canvas
  // chrome adopts them too.
  useEffect(() => {
    document.documentElement.style.setProperty('--ll-font-display', brand.fonts.display);
    document.documentElement.style.setProperty('--ll-font-ui',      brand.fonts.ui);
    document.documentElement.style.setProperty('--ll-font-mono',    brand.fonts.mono);
    document.documentElement.style.setProperty('--ll-bg',           brand.bg);
    document.documentElement.style.setProperty('--ll-ink',          brand.ink);
    document.documentElement.style.setProperty('--ll-muted',        brand.muted);
    document.documentElement.style.setProperty('--ll-line',         brand.line);
    document.documentElement.style.setProperty('--ll-brand',        brand.brand);
  }, [brand]);

  // ── Phone artboard: ChatPrototype inside iOS or Android frame ──────────
  const phone = (platform) => {
    const FrameComp = platform === 'android' ? window.AndroidDevice : window.IOSDevice;
    const w = platform === 'android' ? 412 : 402;
    const h = platform === 'android' ? 892 : 874;
    return (
      <FrameComp width={w} height={h} dark={tweaks.dark} title="LINE">
        <window.ChatPrototype
          brand={brand}
          lang={tweaks.lang}
          mode={tweaks.mode}
          scenario={tweaks.scenario}
          pm25={tweaks.pm25}
          verifyState={tweaks.verifyState}
          platform={platform}
          onModeTap={(m) => setTweak('mode', m)}
        />
      </FrameComp>
    );
  };

  return (
    <>
      <DesignCanvas>
        {/* ── 1 · Cover / context ───────────────────────────────────── */}
        <DCSection
          id="cover"
          title="LannaLens · your.lanna.local"
          subtitle="LINE-native cultural & food-safety bot for Chiang Mai. Three brand directions, four chat modes, two dashboards, two device frames, four languages.">
          <DCArtboard id="cover-card" label="Cover · the elevator pitch" width={1100} height={520}>
            <Cover brand={brand} />
          </DCArtboard>
        </DCSection>

        {/* ── 2 · Brand directions ──────────────────────────────────── */}
        <DCSection
          id="brand"
          title="Brand directions"
          subtitle="Pick one. The active direction propagates through every artboard below — bot bubbles, dashboards, rich menu, flex cards.">
          <DCArtboard id="brand-three" label="Three directions · pick one" width={1620} height={680}>
            <window.BrandShowcase
              activeBrandId={tweaks.brand}
              onPick={(id) => setTweak('brand', id)} />
          </DCArtboard>
        </DCSection>

        {/* ── 3 · LINE chatbot — interactive ────────────────────────── */}
        <DCSection
          id="chat"
          title="LINE chatbot · the rich-menu experience"
          subtitle="Side-by-side iOS + Android. Cycle scenarios with the Tweaks panel — fresh arrival, rainy evening, burning day, hidden village. Tap rich menu buttons inside the device.">
          <DCArtboard id="phone-ios" label="iOS · LINE" width={460} height={950}>
            <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center',
                          width: '100%', height: '100%' }}>
              {phone('ios')}
            </div>
          </DCArtboard>
          <DCArtboard id="phone-android" label="Android · LINE" width={470} height={950}>
            <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center',
                          width: '100%', height: '100%' }}>
              {phone('android')}
            </div>
          </DCArtboard>
        </DCSection>

        {/* ── 4 · Rich-menu artwork + flex card gallery ─────────────── */}
        <DCSection
          id="components"
          title="Rich menu + flex messages"
          subtitle="Component gallery for what LINE Official Account renders. The rich menu is the persistent 6-tab keyboard; flex cards are the structured message bubbles the bot returns.">
          <DCArtboard id="rich-menu" label="Rich menu · 2500 × 1686 artwork" width={620} height={520}>
            <div style={{ padding: 24, background: brand.bg, height: '100%' }}>
              <window.RichMenuArtwork brand={brand} lang={tweaks.lang} />
            </div>
          </DCArtboard>
          <DCArtboard id="flex-gallery" label="Flex message gallery" width={1140} height={1080}>
            <window.FlexGallery brand={brand} lang={tweaks.lang} />
          </DCArtboard>
        </DCSection>

        {/* ── 5 · Operator / SME dashboard ──────────────────────────── */}
        <DCSection
          id="operator"
          title="Operator / SME dashboard"
          subtitle="What a verified merchant sees: bookings, fair-price compliance, photo queue, ฿ payouts. Web app, single-page.">
          <DCArtboard id="operator-app" label="Operator dashboard · web" width={1320} height={920}>
            <window.OperatorDashboard brand={brand} lang={tweaks.lang} />
          </DCArtboard>
        </DCSection>

        {/* ── 6 · B2G government dashboard ──────────────────────────── */}
        <DCSection
          id="b2g"
          title="Government / TAT dashboard"
          subtitle="Tourism intelligence for Chiang Mai Provincial Industrial Office. District density heatmap, dispersal index, PM2.5 economic-impact panel.">
          <DCArtboard id="b2g-app" label="B2G dashboard · web" width={1400} height={1200}>
            <window.B2GDashboard brand={brand} lang={tweaks.lang} />
          </DCArtboard>
        </DCSection>
      </DesignCanvas>

      {/* ── Tweaks panel ─────────────────────────────────────────────── */}
      <TweaksPanel title="Tweaks">
        <TweakSection label="Brand">
          <TweakSelect
            label="Direction"
            value={tweaks.brand}
            options={[
              { value: 'heritage', label: 'Heritage · terracotta' },
              { value: 'mist',     label: 'Mountain Mist · jade' },
              { value: 'burning',  label: 'Burning Sky · ember' },
            ]}
            onChange={(v) => setTweak('brand', v)} />
        </TweakSection>

        <TweakSection label="Phone">
          <TweakSelect
            label="Language"
            value={tweaks.lang}
            options={LANG_OPTIONS}
            onChange={(v) => setTweak('lang', v)} />
          <TweakSelect
            label="Mode"
            value={tweaks.mode}
            options={MODE_OPTIONS}
            onChange={(v) => setTweak('mode', v)} />
          <TweakSelect
            label="Scenario"
            value={tweaks.scenario}
            options={SCENARIO_OPTIONS}
            onChange={(v) => setTweak('scenario', v)} />
          <TweakRadio
            label="Verify result"
            value={tweaks.verifyState}
            options={VERIFY_OPTIONS}
            onChange={(v) => setTweak('verifyState', v)} />
          <TweakSlider
            label="PM2.5 (μg/m³)"
            value={tweaks.pm25}
            min={5} max={300} step={1}
            onChange={(v) => setTweak('pm25', v)} />
          <TweakToggle
            label="Dark frame"
            value={tweaks.dark}
            onChange={(v) => setTweak('dark', v)} />
        </TweakSection>
      </TweaksPanel>
    </>
  );
}

// ─────────────────────────────────────────────────────────────
// Cover — the "what is this?" artboard
// ─────────────────────────────────────────────────────────────
function Cover({ brand }) {
  const stat = (n, l) => (
    <div>
      <div style={{ fontFamily: brand.fonts.display, fontSize: 36, fontWeight: 700,
                    color: brand.brand, lineHeight: 1, letterSpacing: '-.02em' }}>{n}</div>
      <div style={{ fontSize: 11.5, color: brand.muted, marginTop: 6, lineHeight: 1.35 }}>{l}</div>
    </div>
  );
  return (
    <div style={{
      background: brand.bg, color: brand.ink, fontFamily: brand.fonts.ui,
      width: '100%', height: '100%', padding: 56,
      display: 'grid', gridTemplateColumns: '1.4fr 1fr', gap: 48, alignItems: 'center',
    }}>
      <div>
        <div style={{ fontFamily: brand.fonts.mono, fontSize: 11.5, color: brand.muted,
                      letterSpacing: '.1em', textTransform: 'uppercase', marginBottom: 18 }}>
          your.lanna.local · LINE Official Account · TH / EN / KO / ZH
        </div>
        <h1 style={{
          fontFamily: brand.fonts.display, fontSize: 64, fontWeight: 700, lineHeight: 1.02,
          letterSpacing: '-.025em', margin: 0,
        }}>
          The grandmother bowl,<br />
          the clean lung,<br />
          <span style={{ color: brand.brand }}>the fair price.</span>
        </h1>
        <p style={{ fontSize: 16, lineHeight: 1.55, color: brand.muted, maxWidth: 540, marginTop: 22, textWrap: 'pretty' }}>
          A LINE-native chatbot that turns Chiang Mai's overwhelm — overcrowded Old City,
          scam pricing, smoke season — into a single conversation in the visitor's
          language. Cultural concierge in front, dispersal + air-quality engine behind.
        </p>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 24,
                      marginTop: 40, paddingTop: 28, borderTop: `0.5px solid ${brand.line}` }}>
          {stat('4', 'modes · Plan, Verify, BreatheSafe, Discover')}
          {stat('4', 'languages · TH · EN · KO · ZH')}
          {stat('+11pt', 'CBT routing · vs Q1 2025')}
          {stat('฿1.2B', 'PM2.5 lost revenue · recoverable 27%')}
        </div>
      </div>
      <div style={{
        background: brand.surf, border: `0.5px solid ${brand.line}`, borderRadius: 20,
        padding: 28, position: 'relative', overflow: 'hidden',
      }}>
        <div style={{ fontSize: 11, color: brand.muted, fontWeight: 700,
                      letterSpacing: '.08em', textTransform: 'uppercase', marginBottom: 10 }}>
          The promise
        </div>
        <div style={{ fontFamily: brand.fonts.display, fontSize: 22, fontWeight: 600,
                      lineHeight: 1.25, marginBottom: 22 }}>
          Local knowledge,<br />without the local.
        </div>
        {[
          ['Plan',       'A 4-day itinerary that avoids tourist traps & matches today\'s air quality.'],
          ['Verify',     'Snap a menu or QR — see fair price + scam alerts in your language.'],
          ['BreatheSafe','PM2.5 forecast + indoor venues nearby when smoke hits.'],
          ['Discover',   'Hidden CBT villages, master artisans, the bowl Grandma actually eats.'],
        ].map(([t, d], i) => (
          <div key={i} style={{
            display: 'flex', gap: 12, padding: '10px 0',
            borderTop: i ? `0.5px solid ${brand.line}` : 'none',
          }}>
            <div style={{
              width: 28, height: 28, borderRadius: 8, flexShrink: 0,
              background: brand.brand, color: '#fff',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontFamily: brand.fonts.display, fontWeight: 700, fontSize: 13,
            }}>{i + 1}</div>
            <div>
              <div style={{ fontSize: 13.5, fontWeight: 700 }}>{t}</div>
              <div style={{ fontSize: 12, color: brand.muted, lineHeight: 1.4, marginTop: 2 }}>{d}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(<App />);
