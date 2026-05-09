// LannaLens — LINE chatbot prototype (interactive)
// Renders inside an iOS or Android frame. Drives off props:
//   { brand, lang, mode, pm25, verifyState, scenario }
// Exposes <ChatPrototype/> on window.

(function () {
  const { useState, useEffect, useRef, useMemo } = React;
  const { PLACES, T, PROMPTS, ITIN, VERIFY } = window.LL;

  // ── helpers ──────────────────────────────────────────────────────────────
  const tx = (key, lang) => {
    const path = key.split('.');
    let cur = T;
    for (const p of path) cur = cur?.[p];
    return cur?.[lang] ?? cur?.en ?? '';
  };
  const placeBy = (id) => PLACES.find((p) => p.id === id);

  // monospace explainers as image placeholders
  const PhotoSlot = ({ tag, h = 110, brand, mono = true }) => (
    <div style={{
      height: h, borderRadius: 10, overflow: 'hidden', position: 'relative',
      background: `repeating-linear-gradient(135deg, ${brand.line} 0 8px, ${brand.surf} 8px 16px)`,
      border: `0.5px solid ${brand.line}`,
    }}>
      <div style={{
        position: 'absolute', inset: 0, display: 'flex', alignItems: 'flex-end', padding: 8,
      }}>
        <span style={{
          fontFamily: mono ? 'IBM Plex Mono, ui-monospace, monospace' : 'inherit',
          fontSize: 9, lineHeight: 1.2, color: brand.muted, letterSpacing: '.02em',
          background: brand.surf + 'cc', padding: '2px 6px', borderRadius: 4,
        }}>{tag}</span>
      </div>
    </div>
  );

  // tiny pictograph for rich menu (no real icons; geometric shapes only)
  const Glyph = ({ kind, color }) => {
    const s = { width: 22, height: 22, color };
    if (kind === 'plan') return (
      <svg viewBox="0 0 24 24" style={s} fill="none" stroke="currentColor" strokeWidth="1.6">
        <path d="M4 6h16M4 12h10M4 18h16" strokeLinecap="round" />
        <circle cx="18" cy="12" r="2.4" />
      </svg>);
    if (kind === 'verify') return (
      <svg viewBox="0 0 24 24" style={s} fill="none" stroke="currentColor" strokeWidth="1.6">
        <rect x="3.5" y="6" width="17" height="13" rx="2" />
        <circle cx="12" cy="12.5" r="3.4" />
        <path d="M9 6l1.5-2.2h3L15 6" />
      </svg>);
    if (kind === 'breathe') return (
      <svg viewBox="0 0 24 24" style={s} fill="none" stroke="currentColor" strokeWidth="1.6">
        <path d="M12 20c4 0 7-2.5 7-6 0-2-1.5-3-3-3-1 0-1.6.4-2 1-.4-3-2-5-4-5s-4 2-4 5c-.4-.6-1-1-2-1-1.5 0-3 1-3 3 0 3.5 3 6 7 6h4z" strokeLinejoin="round" />
      </svg>);
    if (kind === 'discover') return (
      <svg viewBox="0 0 24 24" style={s} fill="none" stroke="currentColor" strokeWidth="1.6">
        <circle cx="12" cy="12" r="8.5" />
        <path d="M9 15l1.6-4.4L15 9l-1.6 4.4L9 15z" fill="currentColor" stroke="none" />
      </svg>);
    return null;
  };

  // ── flex message components ─────────────────────────────────────────────
  function PlaceCarousel({ ids, lang, brand, header }) {
    return (
      <div style={{ display: 'flex', gap: 6, overflowX: 'auto', padding: '0 12px 6px', margin: '0 -12px',
                    scrollSnapType: 'x mandatory', scrollbarWidth: 'none' }}
           data-noncommentable="">
        <style>{`.ll-carousel::-webkit-scrollbar{display:none}`}</style>
        {ids.map((id, i) => {
          const p = placeBy(id);
          if (!p) return null;
          return (
            <div key={id} style={{
              flex: '0 0 195px', scrollSnapAlign: 'start',
              background: brand.chat.bot, color: brand.chat.botInk,
              borderRadius: 14, overflow: 'hidden',
              border: `0.5px solid ${brand.line}`,
              boxShadow: '0 1px 2px rgba(0,0,0,0.05)',
            }}>
              <div style={{ padding: 8, paddingBottom: 0 }}>
                <PhotoSlot tag={p.photoTag} h={92} brand={brand} />
              </div>
              <div style={{ padding: '8px 10px 10px' }}>
                {header && <div style={{ fontSize: 9, fontWeight: 600, letterSpacing: '.08em',
                                          textTransform: 'uppercase', color: brand.brand,
                                          marginBottom: 4 }}>{header}</div>}
                <div style={{ fontSize: 12.5, fontWeight: 600, lineHeight: 1.25, marginBottom: 3 }}>
                  {p.name[lang] || p.name.en}
                </div>
                <div style={{ fontSize: 10, color: brand.muted, marginBottom: 6 }}>{p.time}</div>
                <div style={{ fontSize: 10.5, lineHeight: 1.35, color: brand.ink, marginBottom: 8,
                              textWrap: 'pretty' }}>
                  {p.bullet[lang] || p.bullet.en}
                </div>
                <div style={{ display: 'flex', gap: 4, flexWrap: 'wrap', marginBottom: 8 }}>
                  {p.tags.slice(0, 2).map((tg) => (
                    <span key={tg} style={{
                      fontSize: 9, padding: '2px 6px', borderRadius: 99,
                      background: brand.line + '99', color: brand.muted, fontWeight: 500,
                    }}>{tg}</span>
                  ))}
                </div>
                <button style={{
                  width: '100%', height: 26, border: 0, borderRadius: 7,
                  background: brand.brand, color: '#fff', fontSize: 10.5, fontWeight: 600,
                  letterSpacing: '.02em', cursor: 'pointer',
                }}>{tx('actions.map', lang)} ↗</button>
              </div>
            </div>
          );
        })}
      </div>
    );
  }

  function VerifyCard({ state, lang, brand }) {
    const data = VERIFY[state];
    return (
      <div style={{
        background: brand.chat.bot, color: brand.chat.botInk,
        borderRadius: 14, overflow: 'hidden', maxWidth: 240,
        border: `0.5px solid ${brand.line}`,
      }}>
        <div style={{ padding: 8, paddingBottom: 0 }}>
          <PhotoSlot tag={state === 'fair' ? 'pad thai cart · chalkboard menu' : 'tourist menu · laminated · english only'} h={88} brand={brand} />
        </div>
        <div style={{ padding: '10px 12px 12px' }}>
          <div style={{ fontSize: 10, color: brand.muted, marginBottom: 2 }}>
            {data.stall[lang] || data.stall.en}
          </div>
          <div style={{ fontSize: 12, fontWeight: 600, marginBottom: 8,
                        color: state === 'fair' ? brand.ok : brand.bad,
                        display: 'flex', alignItems: 'center', gap: 4 }}>
            <Dot color={state === 'fair' ? brand.ok : brand.bad} />
            {state === 'fair' ? tx('verify.verdict.fair', lang) : tx('verify.verdict.trap', lang)}
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 7 }}>
            {data.items.map((it, i) => {
              const c = it.verdict === 'fair' ? brand.ok : it.verdict === 'high' ? brand.warn : brand.bad;
              return (
                <div key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: 6 }}>
                  <div style={{ width: 4, alignSelf: 'stretch', minHeight: 28, background: c, borderRadius: 2, marginTop: 2 }} />
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ fontSize: 10.5, fontWeight: 600, lineHeight: 1.2 }}>
                      {it.name[lang] || it.name.en}
                    </div>
                    <div style={{ fontSize: 10, color: brand.muted, marginTop: 1, fontFamily: 'IBM Plex Mono, ui-monospace, monospace' }}>
                      ฿{it.price} · {tx('verify.fairRange', lang)} ฿{it.range[0]}–{it.range[1]}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
          <div style={{ marginTop: 10, padding: 8, borderRadius: 8, background: brand.bg,
                        fontSize: 10.5, lineHeight: 1.35, color: brand.ink, textWrap: 'pretty' }}>
            {data.summary[lang] || data.summary.en}
          </div>
        </div>
      </div>
    );
  }

  function Dot({ color }) {
    return <span style={{ display: 'inline-block', width: 8, height: 8, borderRadius: 99, background: color }} />;
  }

  function AqiCard({ pm25, lang, brand }) {
    const bad = pm25 > 50;
    const ids = bad ? ['maiiam', 'kalm-village', 'akha-ama'] : ['wat-pha-lat', 'bua-thong', 'wat-phra-singh'];
    const aqi = pm25 < 12 ? Math.round(pm25 * 4.16)
              : pm25 < 35 ? 50 + Math.round((pm25 - 12) * 2.17)
              : pm25 < 55 ? 100 + Math.round((pm25 - 35) * 2.45)
              :             150 + Math.round((pm25 - 55) * 1.0);
    const tier = pm25 <= 12 ? { en: 'Good', th: 'ดี', ko: '좋음', zh: '良好' }
              : pm25 <= 35 ? { en: 'Moderate', th: 'ปานกลาง', ko: '보통', zh: '一般' }
              : pm25 <= 55 ? { en: 'Unhealthy (sensitive)', th: 'ไม่ดีต่อกลุ่มเสี่ยง', ko: '민감군 주의', zh: '敏感人群不利' }
              :              { en: 'Unhealthy', th: 'ไม่ปลอดภัย', ko: '건강에 해로움', zh: '不健康' };
    const color = pm25 <= 12 ? brand.ok : pm25 <= 35 ? brand.gold : pm25 <= 55 ? brand.warn : brand.bad;
    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: 6, maxWidth: 260 }}>
        <div style={{ background: brand.chat.bot, color: brand.chat.botInk,
                      borderRadius: 14, padding: '12px 14px',
                      border: `0.5px solid ${brand.line}` }}>
          <div style={{ fontSize: 10, color: brand.muted, fontWeight: 500, marginBottom: 2 }}>
            {tx('breathe.station', lang)}
          </div>
          <div style={{ fontSize: 12, fontWeight: 600, marginBottom: 10,
                        color: bad ? brand.bad : brand.ok,
                        display: 'flex', alignItems: 'center', gap: 6 }}>
            <Dot color={color} />
            {bad ? tx('breathe.badHeader', lang) : tx('breathe.goodHeader', lang)}
          </div>
          <div style={{ display: 'flex', alignItems: 'flex-end', gap: 14, marginBottom: 8 }}>
            <div>
              <div style={{ fontSize: 9, fontWeight: 600, letterSpacing: '.1em',
                            textTransform: 'uppercase', color: brand.muted }}>PM2.5</div>
              <div style={{ fontFamily: 'IBM Plex Mono, ui-monospace, monospace',
                            fontSize: 28, fontWeight: 600, lineHeight: 1, color, letterSpacing: '-.02em' }}>
                {pm25}<span style={{ fontSize: 12, color: brand.muted, marginLeft: 3, fontWeight: 500 }}>μg/m³</span>
              </div>
            </div>
            <div>
              <div style={{ fontSize: 9, fontWeight: 600, letterSpacing: '.1em',
                            textTransform: 'uppercase', color: brand.muted }}>AQI</div>
              <div style={{ fontFamily: 'IBM Plex Mono, ui-monospace, monospace',
                            fontSize: 22, fontWeight: 600, lineHeight: 1, color }}>
                {aqi}
              </div>
            </div>
          </div>
          <div style={{ fontSize: 10.5, color: brand.ink, marginBottom: 8 }}>
            {tier[lang] || tier.en}
          </div>
          {/* AQI gradient bar */}
          <div style={{ position: 'relative', height: 6, borderRadius: 99, overflow: 'hidden',
                        background: `linear-gradient(to right, ${brand.ok} 0%, ${brand.ok} 12%, ${brand.gold} 30%, ${brand.warn} 55%, ${brand.bad} 100%)` }}>
            <div style={{ position: 'absolute', top: -3, bottom: -3, left: `${Math.min(100, pm25 / 1.5)}%`,
                          width: 2, background: brand.chat.botInk,
                          boxShadow: '0 0 0 2px ' + brand.chat.bot }} />
          </div>
          <div style={{ marginTop: 10, fontSize: 10.5, lineHeight: 1.4 }}>
            {bad ? tx('breathe.indoorAlt', lang) : tx('breathe.outdoorOk', lang)}
          </div>
        </div>
        <PlaceCarousel ids={ids} lang={lang} brand={brand}
          header={bad ? 'INDOOR' : 'OUTDOOR'} />
      </div>
    );
  }

  // ── chat shell ─────────────────────────────────────────────────────────
  function Bubble({ from, brand, children, last = true }) {
    const isBot = from === 'bot';
    return (
      <div style={{ display: 'flex', justifyContent: isBot ? 'flex-start' : 'flex-end', alignItems: 'flex-end', gap: 6 }}>
        {isBot && (
          <div style={{ width: 26, height: 26, borderRadius: '50%',
                        background: brand.brand, color: '#fff', flexShrink: 0,
                        display: last ? 'flex' : 'none', alignItems: 'center', justifyContent: 'center',
                        fontFamily: brand.fonts.display, fontSize: 12, fontWeight: 700 }}>L</div>
        )}
        {!isBot && !last && <div style={{ width: 0 }} />}
        {isBot && !last && <div style={{ width: 26, flexShrink: 0 }} />}
        <div style={{ maxWidth: '78%' }}>{children}</div>
      </div>
    );
  }

  function TextBubble({ from, brand, children }) {
    const isBot = from === 'bot';
    return (
      <div style={{
        background: isBot ? brand.chat.bot : brand.chat.user,
        color: isBot ? brand.chat.botInk : brand.chat.userInk,
        padding: '8px 12px', borderRadius: 16,
        borderBottomLeftRadius: isBot ? 4 : 16,
        borderBottomRightRadius: isBot ? 16 : 4,
        fontSize: 12.5, lineHeight: 1.4, textWrap: 'pretty',
        boxShadow: '0 1px 1px rgba(0,0,0,0.05)',
      }}>{children}</div>
    );
  }

  function FlexBubble({ from = 'bot', brand, children, padded = false }) {
    return (
      <div style={{
        background: 'transparent',
        ...(padded ? {} : { background: brand.chat.bot, borderRadius: 16, overflow: 'hidden' }),
      }}>{children}</div>
    );
  }

  function QuickReplies({ items, lang, brand, onTap }) {
    return (
      <div style={{ display: 'flex', gap: 6, overflowX: 'auto', padding: '4px 12px 0', margin: '0 -12px',
                    scrollbarWidth: 'none' }}>
        {items.map((q) => (
          <button key={q.key} onClick={() => onTap(q)} style={{
            flex: '0 0 auto', height: 28, padding: '0 12px', borderRadius: 99,
            background: brand.chat.bot, color: brand.brand,
            border: `1px solid ${brand.brand}`,
            fontSize: 11.5, fontWeight: 500, cursor: 'pointer', whiteSpace: 'nowrap',
            fontFamily: 'inherit',
          }}>{q.label}</button>
        ))}
      </div>
    );
  }

  function TypingBubble({ brand, lang }) {
    return (
      <Bubble from="bot" brand={brand}>
        <div style={{
          background: brand.chat.bot, color: brand.muted,
          padding: '8px 12px', borderRadius: 16, borderBottomLeftRadius: 4,
          fontSize: 12, display: 'flex', alignItems: 'center', gap: 6,
        }}>
          <span className="ll-dot" style={dotStyle(brand)} />
          <span className="ll-dot" style={{ ...dotStyle(brand), animationDelay: '.15s' }} />
          <span className="ll-dot" style={{ ...dotStyle(brand), animationDelay: '.3s' }} />
          <span style={{ marginLeft: 4 }}>{tx('typing', lang)}</span>
        </div>
      </Bubble>
    );
  }
  const dotStyle = (b) => ({
    display: 'inline-block', width: 5, height: 5, borderRadius: 99,
    background: b.muted, animation: 'll-bounce 1s infinite',
  });

  // ── header / chat top bar (LINE-style, generic) ─────────────────────────
  function ChatHeader({ brand, lang, platform }) {
    return (
      <div style={{
        display: 'flex', alignItems: 'center', gap: 10,
        padding: platform === 'ios' ? '8px 14px' : '10px 14px',
        background: brand.surf, color: brand.ink,
        borderBottom: `0.5px solid ${brand.line}`,
        fontFamily: brand.fonts.ui,
      }}>
        <button style={{ background: 'transparent', border: 0, color: brand.muted, padding: 0, fontSize: 18, cursor: 'pointer' }}>‹</button>
        <div style={{
          width: 32, height: 32, borderRadius: '50%',
          background: brand.brand, color: '#fff',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontFamily: brand.fonts.display, fontSize: 14, fontWeight: 700,
        }}>L</div>
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ fontSize: 13, fontWeight: 700, lineHeight: 1.1 }}>{tx('botName', lang)}</div>
          <div style={{ fontSize: 10.5, color: brand.muted, lineHeight: 1.1, marginTop: 1 }}>
            {tx('botSub', lang)}
          </div>
        </div>
        <div style={{ display: 'flex', gap: 12, color: brand.muted, fontSize: 14 }}>
          <span style={{ fontSize: 18 }}>⌕</span>
          <span style={{ fontSize: 18 }}>☰</span>
        </div>
      </div>
    );
  }

  // ── rich menu (4 zones, persistent at bottom) ───────────────────────────
  function RichMenu({ brand, lang, active, onTap }) {
    const tabs = [
      { key: 'plan', glyph: 'plan' },
      { key: 'verify', glyph: 'verify' },
      { key: 'breathe', glyph: 'breathe' },
      { key: 'discover', glyph: 'discover' },
    ];
    return (
      <div style={{
        display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)',
        background: brand.surf,
        borderTop: `0.5px solid ${brand.line}`,
      }}>
        {tabs.map((tb, i) => {
          const isOn = active === tb.key;
          return (
            <button key={tb.key} onClick={() => onTap(tb.key)} style={{
              padding: '10px 4px 12px', display: 'flex', flexDirection: 'column',
              alignItems: 'center', gap: 4, border: 0,
              background: isOn ? brand.brand + '14' : 'transparent',
              color: isOn ? brand.brand : brand.ink,
              borderRight: i < 3 ? `0.5px solid ${brand.line}` : 'none',
              cursor: 'pointer', position: 'relative',
            }}>
              {isOn && (
                <div style={{
                  position: 'absolute', top: 0, left: '20%', right: '20%', height: 2,
                  background: brand.brand, borderRadius: '0 0 2px 2px',
                }} />
              )}
              <Glyph kind={tb.glyph} color={isOn ? brand.brand : brand.ink} />
              <div style={{ fontSize: 10, fontWeight: 600, letterSpacing: '.01em' }}>
                {tx(`rich.${tb.key}`, lang)}
              </div>
              <div style={{ fontSize: 8.5, color: brand.muted, lineHeight: 1.1, textAlign: 'center', maxWidth: '95%' }}>
                {tx(`richSub.${tb.key}`, lang)}
              </div>
            </button>
          );
        })}
      </div>
    );
  }

  // ── input dock ─────────────────────────────────────────────────────────
  function InputDock({ brand, lang, platform }) {
    const ph = { en: 'Message', th: 'ข้อความ', ko: '메시지', zh: '消息' };
    return (
      <div style={{
        display: 'flex', alignItems: 'center', gap: 8,
        padding: '8px 12px', background: brand.surf,
        borderTop: `0.5px solid ${brand.line}`,
      }}>
        <span style={{ fontSize: 18, color: brand.muted }}>+</span>
        <span style={{ fontSize: 16, color: brand.muted }}>📷</span>
        <div style={{
          flex: 1, height: 30, borderRadius: 99, padding: '0 14px',
          background: brand.bg, color: brand.muted,
          display: 'flex', alignItems: 'center', fontSize: 12,
        }}>{ph[lang] || ph.en}</div>
        <span style={{ fontSize: 16, color: brand.muted }}>😊</span>
        <span style={{ fontSize: 16, color: brand.muted }}>🎤</span>
      </div>
    );
  }

  // ── conversation builder per scenario ──────────────────────────────────
  function buildConversation({ mode, scenario, lang, brand, pm25, verifyState }) {
    // Returns array of message items
    const msgs = [];
    msgs.push({ kind: 'text', from: 'bot', text: tx('welcome', lang) });

    if (mode === 'plan') {
      msgs.push({ kind: 'text', from: 'user', text: PROMPTS[scenario][lang] || PROMPTS[scenario].en });
      msgs.push({ kind: 'typing' });
      const it = ITIN[scenario];
      msgs.push({ kind: 'flex-itinerary', it });
      msgs.push({ kind: 'quick', items: [
        { key: 'more',     label: tx('quick.more', lang) },
        { key: 'tomorrow', label: tx('quick.tomorrow', lang) },
        { key: 'foodie',   label: tx('quick.foodie', lang) },
      ]});
    } else if (mode === 'verify') {
      msgs.push({ kind: 'postback', label: tx('rich.verify', lang) });
      msgs.push({ kind: 'text', from: 'bot', text: tx('verify.ask', lang) });
      msgs.push({ kind: 'photo-up', state: verifyState });
      msgs.push({ kind: 'typing' });
      msgs.push({ kind: 'flex-verify', state: verifyState });
    } else if (mode === 'breathe') {
      msgs.push({ kind: 'postback', label: tx('rich.breathe', lang) });
      msgs.push({ kind: 'text', from: 'bot', text: tx('breathe.askLoc', lang) });
      msgs.push({ kind: 'location-share' });
      msgs.push({ kind: 'typing' });
      msgs.push({ kind: 'flex-aqi' });
    } else if (mode === 'discover') {
      msgs.push({ kind: 'postback', label: tx('rich.discover', lang) });
      msgs.push({ kind: 'text', from: 'bot', text: tx('discover.intro', lang) });
      msgs.push({ kind: 'flex-itinerary', it: { hidden: ['mae-kampong', 'wat-pha-lat', 'bua-thong'] } });
    }
    return msgs;
  }

  // ── main component ─────────────────────────────────────────────────────
  function ChatPrototype({ brand, lang, mode, scenario, pm25, verifyState, platform, onModeTap }) {
    const scrollRef = useRef(null);
    const messages = useMemo(() => buildConversation({ mode, scenario, lang, brand, pm25, verifyState }),
                              [mode, scenario, lang, brand.id, pm25, verifyState]);
    useEffect(() => {
      if (scrollRef.current) scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }, [messages]);

    return (
      <div style={{
        display: 'flex', flexDirection: 'column', height: '100%',
        background: brand.chat.wallpaper, color: brand.ink,
        fontFamily: brand.fonts.ui,
      }}>
        <ChatHeader brand={brand} lang={lang} platform={platform} />
        <div ref={scrollRef} style={{ flex: 1, overflowY: 'auto', padding: '12px 12px 8px',
                                       display: 'flex', flexDirection: 'column', gap: 8 }}>
          {/* Date pill */}
          <div style={{ alignSelf: 'center', fontSize: 10, color: brand.muted,
                        background: brand.line + '88', padding: '3px 10px', borderRadius: 99,
                        marginBottom: 4 }}>
            Today
          </div>

          {messages.map((m, idx) => {
            if (m.kind === 'text') {
              return (
                <Bubble key={idx} from={m.from} brand={brand}>
                  <TextBubble from={m.from} brand={brand}>{m.text}</TextBubble>
                </Bubble>
              );
            }
            if (m.kind === 'postback') {
              return (
                <Bubble key={idx} from="user" brand={brand}>
                  <div style={{
                    background: brand.brand, color: '#fff',
                    padding: '6px 12px', borderRadius: 16, borderBottomRightRadius: 4,
                    fontSize: 12, fontWeight: 500, display: 'inline-flex', alignItems: 'center', gap: 6,
                  }}>
                    {m.label}
                  </div>
                </Bubble>
              );
            }
            if (m.kind === 'typing') return <TypingBubble key={idx} brand={brand} lang={lang} />;
            if (m.kind === 'photo-up') {
              return (
                <Bubble key={idx} from="user" brand={brand}>
                  <div style={{ width: 130, borderRadius: 12, overflow: 'hidden',
                                border: `0.5px solid ${brand.line}` }}>
                    <PhotoSlot tag={m.state === 'fair' ? 'pad thai cart · chalkboard menu' : 'tourist menu · laminated · english only'} h={88} brand={brand} />
                  </div>
                </Bubble>
              );
            }
            if (m.kind === 'location-share') {
              return (
                <Bubble key={idx} from="user" brand={brand}>
                  <div style={{
                    background: brand.chat.user, color: brand.chat.userInk,
                    padding: '8px 10px', borderRadius: 12, fontSize: 11.5,
                    display: 'flex', alignItems: 'center', gap: 8, minWidth: 160,
                  }}>
                    <div style={{ width: 32, height: 32, borderRadius: 8, background: brand.bg,
                                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                                  color: brand.brand, fontSize: 16 }}>◉</div>
                    <div>
                      <div style={{ fontWeight: 600 }}>Nimmanhaemin</div>
                      <div style={{ fontSize: 10, color: brand.muted, fontFamily: 'IBM Plex Mono, monospace' }}>18.798°N · 98.967°E</div>
                    </div>
                  </div>
                </Bubble>
              );
            }
            if (m.kind === 'flex-itinerary') {
              const it = m.it;
              const blocks = it.hidden
                ? [{ label: tx('discover.intro', lang), ids: it.hidden, header: 'HIDDEN' }]
                : [
                    { label: tx('sched.morning', lang), ids: it.morning, header: '08:00' },
                    { label: tx('sched.afternoon', lang), ids: it.afternoon, header: '13:00' },
                    { label: tx('sched.evening', lang), ids: it.evening, header: '18:30' },
                  ].filter((b) => b.ids && b.ids.length);
              return (
                <Bubble key={idx} from="bot" brand={brand}>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 8, maxWidth: 280 }}>
                    {blocks.map((b, j) => (
                      <div key={j}>
                        {!it.hidden && (
                          <div style={{ display: 'flex', alignItems: 'baseline', gap: 8, marginBottom: 4, paddingLeft: 2 }}>
                            <span style={{ fontFamily: 'IBM Plex Mono, monospace', fontSize: 10, color: brand.brand, fontWeight: 600 }}>{b.header}</span>
                            <span style={{ fontSize: 11, fontWeight: 600, color: brand.ink }}>{b.label}</span>
                          </div>
                        )}
                        <PlaceCarousel ids={b.ids} lang={lang} brand={brand}
                          header={it.hidden ? b.header : undefined} />
                      </div>
                    ))}
                  </div>
                </Bubble>
              );
            }
            if (m.kind === 'flex-verify') {
              return (
                <Bubble key={idx} from="bot" brand={brand}>
                  <VerifyCard state={m.state} lang={lang} brand={brand} />
                </Bubble>
              );
            }
            if (m.kind === 'flex-aqi') {
              return (
                <Bubble key={idx} from="bot" brand={brand}>
                  <AqiCard pm25={pm25} lang={lang} brand={brand} />
                </Bubble>
              );
            }
            if (m.kind === 'quick') {
              return (
                <div key={idx} style={{ marginTop: -2 }}>
                  <QuickReplies items={m.items} lang={lang} brand={brand} onTap={() => {}} />
                </div>
              );
            }
            return null;
          })}
        </div>
        <InputDock brand={brand} lang={lang} platform={platform} />
        <RichMenu brand={brand} lang={lang} active={mode} onTap={onModeTap} />
        <style>{`
          @keyframes ll-bounce { 0%,80%,100%{transform:translateY(0);opacity:.4} 40%{transform:translateY(-3px);opacity:1} }
        `}</style>
      </div>
    );
  }

  window.ChatPrototype = ChatPrototype;
})();
