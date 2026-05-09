// LannaLens — Rich menu + flex message gallery
// A static showcase showing the chat building blocks at desktop scale,
// not the live phone prototype. Useful for handoff/judges to see all variants.

(function () {
  const { PLACES, T } = window.LL;

  const tx = (key, lang) => {
    const path = key.split('.');
    let cur = T;
    for (const p of path) cur = cur?.[p];
    return cur?.[lang] ?? cur?.en ?? '';
  };

  // Big preview rich-menu artwork — what the actual 2500×1686 PNG looks like at scale
  function RichMenuArtwork({ brand, lang }) {
    const tabs = [
      { key: 'plan',     glyph: 'M3 5h14M3 10h9M3 15h14', extra: '<circle cx="15" cy="10" r="2"/>' },
      { key: 'verify',   glyph: 'M3 6h14v10H3z', extra: '<circle cx="10" cy="11" r="3"/>' },
      { key: 'breathe',  glyph: 'M10 16c3 0 6-2 6-5 0-2-1-3-3-3-1 0-2 0-2 1', extra: '' },
      { key: 'discover', glyph: 'M10 2a8 8 0 100 16 8 8 0 000-16z', extra: '<path d="M7 13l1.5-4 4-1.5-1.5 4z" fill="currentColor"/>' },
    ];

    return (
      <div style={{
        background: brand.surf, borderRadius: 12, overflow: 'hidden',
        border: `0.5px solid ${brand.line}`,
        aspectRatio: '2500 / 1686',
        display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)',
        position: 'relative',
      }}>
        {tabs.map((tb, i) => (
          <div key={tb.key} style={{
            background: i % 2 === 0 ? brand.surf : brand.bg,
            display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
            gap: 12, padding: 24,
            borderRight: i < 3 ? `0.5px solid ${brand.line}` : 'none',
            position: 'relative',
          }}>
            {/* corner index for handoff */}
            <span style={{
              position: 'absolute', top: 10, left: 12,
              fontFamily: brand.fonts.mono, fontSize: 10, color: brand.muted,
            }}>{String(i + 1).padStart(2, '0')}</span>
            <div style={{
              width: 56, height: 56, borderRadius: 14,
              background: brand.brand, color: '#fff',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}>
              <svg width="32" height="32" viewBox="0 0 20 20" fill="none"
                   stroke="currentColor" strokeWidth="1.4" strokeLinecap="round">
                <path d={tb.glyph} dangerouslySetInnerHTML={undefined} />
                <g dangerouslySetInnerHTML={{ __html: tb.extra }} />
              </svg>
            </div>
            <div style={{ textAlign: 'center' }}>
              <div style={{ fontFamily: brand.fonts.display, fontSize: 22, fontWeight: 600,
                            color: brand.ink, lineHeight: 1.1, marginBottom: 4 }}>
                {tx(`rich.${tb.key}`, lang)}
              </div>
              <div style={{ fontSize: 12, color: brand.muted, fontFamily: brand.fonts.ui }}>
                {tx(`richSub.${tb.key}`, lang)}
              </div>
            </div>
          </div>
        ))}

        {/* footer brand bar */}
        <div style={{
          position: 'absolute', bottom: 0, left: 0, right: 0,
          padding: '6px 16px', background: brand.brand, color: '#fff',
          display: 'flex', justifyContent: 'space-between', alignItems: 'center',
          fontFamily: brand.fonts.ui,
        }}>
          <span style={{ fontFamily: brand.fonts.display, fontSize: 14, fontWeight: 700, letterSpacing: '.04em' }}>
            LannaLens
          </span>
          <span style={{ fontSize: 10, opacity: .8, fontFamily: brand.fonts.mono }}>
            2500 × 1686 px · postback router
          </span>
        </div>
      </div>
    );
  }

  // ── flex card library ────────────────────────────────────────────────
  function FlexCard({ brand, lang, kind }) {
    const placeBy = (id) => PLACES.find((p) => p.id === id);
    const Photo = ({ tag, h = 110 }) => (
      <div style={{
        height: h, borderRadius: 8, overflow: 'hidden', position: 'relative',
        background: `repeating-linear-gradient(135deg, ${brand.line} 0 8px, ${brand.surf} 8px 16px)`,
        border: `0.5px solid ${brand.line}`,
      }}>
        <span style={{
          position: 'absolute', bottom: 6, left: 6,
          fontFamily: brand.fonts.mono, fontSize: 9, color: brand.muted,
          background: brand.surf + 'cc', padding: '2px 6px', borderRadius: 4,
        }}>{tag}</span>
      </div>
    );

    const wrap = (children) => (
      <div style={{
        background: brand.chat.bot, color: brand.chat.botInk,
        borderRadius: 14, overflow: 'hidden',
        border: `0.5px solid ${brand.line}`,
        boxShadow: '0 1px 3px rgba(0,0,0,.06)',
        width: 240,
      }}>{children}</div>
    );

    if (kind === 'place') {
      const p = placeBy('mae-kampong');
      return wrap(
        <>
          <div style={{ padding: 10, paddingBottom: 0 }}><Photo tag={p.photoTag} h={120} /></div>
          <div style={{ padding: '10px 12px 12px' }}>
            <div style={{ fontSize: 9, fontWeight: 600, letterSpacing: '.08em',
                          textTransform: 'uppercase', color: brand.brand, marginBottom: 4 }}>HIDDEN GEM · CBT</div>
            <div style={{ fontSize: 14, fontWeight: 700, lineHeight: 1.2 }}>{p.name[lang] || p.name.en}</div>
            <div style={{ fontSize: 11, color: brand.muted, marginTop: 2 }}>{p.time}</div>
            <div style={{ fontSize: 12, lineHeight: 1.4, marginTop: 8, color: brand.ink, textWrap: 'pretty' }}>
              {p.bullet[lang] || p.bullet.en}
            </div>
            <div style={{ display: 'flex', gap: 4, flexWrap: 'wrap', marginTop: 8 }}>
              {p.tags.slice(0, 3).map((t) => (
                <span key={t} style={{ fontSize: 10, padding: '2px 8px', borderRadius: 99,
                                       background: brand.line + '99', color: brand.muted }}>{t}</span>
              ))}
            </div>
            <div style={{ display: 'flex', gap: 6, marginTop: 10 }}>
              <button style={{ flex: 1, height: 28, border: 0, borderRadius: 7,
                                background: brand.brand, color: '#fff', fontSize: 11, fontWeight: 600 }}>
                {tx('actions.map', lang)} ↗
              </button>
              <button style={{ width: 28, height: 28, border: `1px solid ${brand.line}`, borderRadius: 7,
                                background: 'transparent', color: brand.brand, fontSize: 14 }}>♡</button>
            </div>
          </div>
        </>
      );
    }

    if (kind === 'verify-fair') {
      return wrap(
        <>
          <div style={{ padding: 10, paddingBottom: 0 }}><Photo tag="pad thai cart · chalkboard menu" h={100} /></div>
          <div style={{ padding: '10px 12px 12px' }}>
            <div style={{ fontSize: 9, fontWeight: 600, color: brand.muted, marginBottom: 2 }}>
              Pad Thai cart · Saturday Walking St
            </div>
            <div style={{ fontSize: 13, fontWeight: 700, color: brand.ok, marginBottom: 8,
                          display: 'flex', alignItems: 'center', gap: 6 }}>
              <span style={{ display: 'inline-block', width: 8, height: 8, borderRadius: 99, background: brand.ok }} />
              Fair price
            </div>
            {[['Pad Thai (chicken)', 60, '40–80', 'fair'],
              ['Mango sticky rice', 70, '50–100', 'fair'],
              ['Iced Thai tea', 30, '25–40', 'fair']].map((r, i) => (
              <div key={i} style={{ display: 'flex', gap: 6, marginBottom: 6 }}>
                <div style={{ width: 3, alignSelf: 'stretch', background: brand.ok, borderRadius: 2 }} />
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 11, fontWeight: 600 }}>{r[0]}</div>
                  <div style={{ fontSize: 10, color: brand.muted, fontFamily: brand.fonts.mono }}>
                    ฿{r[1]} · fair ฿{r[2]}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </>
      );
    }

    if (kind === 'verify-trap') {
      return wrap(
        <>
          <div style={{ padding: 10, paddingBottom: 0 }}><Photo tag="tourist menu · laminated · english only" h={100} /></div>
          <div style={{ padding: '10px 12px 12px' }}>
            <div style={{ fontSize: 9, fontWeight: 600, color: brand.muted, marginBottom: 2 }}>
              Tourist menu · Tha Phae Gate
            </div>
            <div style={{ fontSize: 13, fontWeight: 700, color: brand.bad, marginBottom: 8,
                          display: 'flex', alignItems: 'center', gap: 6 }}>
              <span style={{ display: 'inline-block', width: 8, height: 8, borderRadius: 99, background: brand.bad }} />
              Tourist trap
            </div>
            {[['Pad Thai (chicken)', 220, '40–80', brand.bad],
              ['Tom Yum Goong', 380, '120–200', brand.bad],
              ['Singha large', 180, '90–130', brand.warn]].map((r, i) => (
              <div key={i} style={{ display: 'flex', gap: 6, marginBottom: 6 }}>
                <div style={{ width: 3, alignSelf: 'stretch', background: r[3], borderRadius: 2 }} />
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 11, fontWeight: 600 }}>{r[0]}</div>
                  <div style={{ fontSize: 10, color: brand.muted, fontFamily: brand.fonts.mono }}>
                    <span style={{ color: r[3], fontWeight: 600 }}>฿{r[1]}</span> · fair ฿{r[2]}
                  </div>
                </div>
              </div>
            ))}
            <div style={{ marginTop: 8, padding: 8, borderRadius: 7, background: brand.bad + '14',
                          fontSize: 11, color: brand.ink, lineHeight: 1.4 }}>
              Walk 2 blocks west — better food, half the price.
            </div>
          </div>
        </>
      );
    }

    if (kind === 'aqi-bad') {
      return wrap(
        <div style={{ padding: '12px 14px' }}>
          <div style={{ fontSize: 9, color: brand.muted, marginBottom: 4 }}>Air4Thai · Yupparaj station</div>
          <div style={{ fontSize: 13, fontWeight: 700, color: brand.bad, marginBottom: 10,
                        display: 'flex', alignItems: 'center', gap: 6 }}>
            <span style={{ display: 'inline-block', width: 8, height: 8, borderRadius: 99, background: brand.bad }} />
            Air is unhealthy today
          </div>
          <div style={{ display: 'flex', alignItems: 'flex-end', gap: 18, marginBottom: 10 }}>
            <div>
              <div style={{ fontSize: 9, fontWeight: 700, letterSpacing: '.1em', color: brand.muted }}>PM2.5</div>
              <div style={{ fontFamily: brand.fonts.mono, fontSize: 32, fontWeight: 600, lineHeight: 1, color: brand.bad }}>
                87<span style={{ fontSize: 13, color: brand.muted, marginLeft: 3 }}>μg/m³</span>
              </div>
            </div>
            <div>
              <div style={{ fontSize: 9, fontWeight: 700, letterSpacing: '.1em', color: brand.muted }}>AQI</div>
              <div style={{ fontFamily: brand.fonts.mono, fontSize: 22, fontWeight: 600, color: brand.bad }}>
                166
              </div>
            </div>
          </div>
          <div style={{ height: 6, borderRadius: 99, position: 'relative',
                        background: `linear-gradient(to right, ${brand.ok}, ${brand.gold}, ${brand.warn}, ${brand.bad})` }}>
            <div style={{ position: 'absolute', top: -3, bottom: -3, left: '58%',
                          width: 2, background: brand.ink, boxShadow: `0 0 0 2px ${brand.chat.bot}` }} />
          </div>
          <div style={{ fontSize: 11, lineHeight: 1.4, marginTop: 10, color: brand.ink }}>
            Try MAIIAM, Kalm Village, or Akha Ama — all indoor, air-purified.
          </div>
        </div>
      );
    }

    if (kind === 'welcome') {
      return wrap(
        <div style={{ padding: '14px 16px' }}>
          <div style={{
            width: 40, height: 40, borderRadius: '50%', background: brand.brand, color: '#fff',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontFamily: brand.fonts.display, fontSize: 18, fontWeight: 700, marginBottom: 10,
          }}>L</div>
          <div style={{ fontFamily: brand.fonts.display, fontSize: 18, fontWeight: 700,
                        lineHeight: 1.15, marginBottom: 6 }}>
            Sawasdee, traveler.
          </div>
          <div style={{ fontSize: 12, color: brand.ink, lineHeight: 1.45, marginBottom: 12 }}>
            I&rsquo;m LannaLens — your Lanna local on LINE. I help you plan, verify prices, find clean air, and discover hidden gems.
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 6 }}>
            {['ไทย', 'English', '한국어', '中文'].map((l) => (
              <button key={l} style={{
                height: 28, borderRadius: 7, border: `1px solid ${brand.line}`,
                background: 'transparent', color: brand.ink, fontSize: 11.5, fontWeight: 500,
              }}>{l}</button>
            ))}
          </div>
        </div>
      );
    }
    return null;
  }

  // Section showing all key flex variants
  function FlexGallery({ brand, lang }) {
    const items = [
      { kind: 'welcome', label: '01 · Welcome / language picker' },
      { kind: 'place', label: '02 · Plan & Discover · place card' },
      { kind: 'verify-fair', label: '03 · Verify · fair price' },
      { kind: 'verify-trap', label: '04 · Verify · tourist trap' },
      { kind: 'aqi-bad', label: '05 · BreatheSafe · unhealthy' },
    ];
    return (
      <div style={{ display: 'flex', gap: 32, flexWrap: 'wrap',
                    fontFamily: brand.fonts.ui, color: brand.ink }}>
        {items.map((it) => (
          <div key={it.kind} style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            <div style={{ fontFamily: brand.fonts.mono, fontSize: 10, color: brand.muted,
                          letterSpacing: '.04em', textTransform: 'uppercase' }}>{it.label}</div>
            <FlexCard brand={brand} lang={lang} kind={it.kind} />
          </div>
        ))}
      </div>
    );
  }

  window.RichMenuArtwork = RichMenuArtwork;
  window.FlexGallery = FlexGallery;
  window.FlexCard = FlexCard;
})();
