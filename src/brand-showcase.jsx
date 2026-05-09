// LannaLens — Brand direction showcase
// Three card-sized brand "system" panels exposing palette, type, and a few
// applied snippets so the user can pick a direction.

(function () {
  function Swatch({ color, label, hex, brand }) {
    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
        <div style={{
          width: '100%', height: 56, borderRadius: 10,
          background: color, border: `0.5px solid ${brand.line}`,
        }} />
        <div>
          <div style={{ fontSize: 11, fontWeight: 600, color: brand.ink }}>{label}</div>
          <div style={{ fontFamily: brand.fonts.mono, fontSize: 10, color: brand.muted, letterSpacing: '.02em' }}>
            {hex}
          </div>
        </div>
      </div>
    );
  }

  function BrandCard({ brand, isActive, onSelect }) {
    return (
      <div style={{
        background: brand.bg, color: brand.ink,
        fontFamily: brand.fonts.ui,
        borderRadius: 16, padding: 28,
        border: isActive ? `2px solid ${brand.brand}` : `0.5px solid ${brand.line}`,
        boxShadow: isActive ? `0 0 0 4px ${brand.brand}22` : 'none',
        display: 'flex', flexDirection: 'column', gap: 18,
        position: 'relative', minHeight: 580,
      }}>
        {/* header */}
        <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 12 }}>
          <div>
            <div style={{ fontFamily: brand.fonts.mono, fontSize: 11, color: brand.muted,
                          letterSpacing: '.06em', textTransform: 'uppercase' }}>
              Direction · {brand.id}
            </div>
            <div style={{ fontFamily: brand.fonts.display, fontSize: 28, fontWeight: 700, lineHeight: 1.1, marginTop: 4 }}>
              {brand.name}
            </div>
            <div style={{ fontSize: 12.5, color: brand.muted, marginTop: 4 }}>{brand.sub}</div>
          </div>
          <button
            onClick={onSelect}
            style={{
              height: 30, padding: '0 14px', borderRadius: 8, border: 0,
              background: isActive ? brand.brand : brand.surf,
              color: isActive ? '#fff' : brand.ink,
              border: isActive ? 0 : `1px solid ${brand.line}`,
              fontSize: 11.5, fontWeight: 600, cursor: 'pointer', whiteSpace: 'nowrap',
              fontFamily: brand.fonts.ui,
            }}>
            {isActive ? '✓ Active' : 'Apply'}
          </button>
        </div>

        {/* logomark + wordmark */}
        <div style={{
          background: brand.surf, border: `0.5px solid ${brand.line}`, borderRadius: 12,
          padding: '18px 18px',
          display: 'flex', alignItems: 'center', gap: 14,
        }}>
          <div style={{
            width: 56, height: 56, borderRadius: 14, background: brand.brand, color: '#fff',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontFamily: brand.fonts.display, fontSize: 28, fontWeight: 700,
            position: 'relative', overflow: 'hidden',
          }}>
            L
            <span style={{
              position: 'absolute', right: 5, bottom: 5, width: 10, height: 10,
              borderRadius: 99, background: brand.gold,
              border: `2px solid ${brand.brand}`,
            }} />
          </div>
          <div>
            <div style={{ fontFamily: brand.fonts.display, fontSize: 24, fontWeight: 700,
                          letterSpacing: '-.01em', lineHeight: 1 }}>
              LannaLens
            </div>
            <div style={{ fontSize: 11, color: brand.muted, fontFamily: brand.fonts.mono,
                          letterSpacing: '.04em', marginTop: 4 }}>
              your.lanna.local · LINE OA
            </div>
          </div>
        </div>

        {/* palette */}
        <div>
          <div style={{ fontSize: 10, color: brand.muted, fontWeight: 700, letterSpacing: '.08em',
                        textTransform: 'uppercase', marginBottom: 8 }}>Palette</div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 10 }}>
            <Swatch brand={brand} color={brand.color.brand}  label="Primary"   hex={brand.color.brand}  />
            <Swatch brand={brand} color={brand.color.brand2} label="Secondary" hex={brand.color.brand2} />
            <Swatch brand={brand} color={brand.color.gold}   label="Accent"    hex={brand.color.gold}   />
            <Swatch brand={brand} color={brand.color.ink}    label="Ink"       hex={brand.color.ink}    />
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 10, marginTop: 10 }}>
            <Swatch brand={brand} color={brand.color.bg}     label="Bg"        hex={brand.color.bg}     />
            <Swatch brand={brand} color={brand.color.surf}   label="Surface"   hex={brand.color.surf}   />
            <Swatch brand={brand} color={brand.color.ok}     label="OK"        hex={brand.color.ok}     />
            <Swatch brand={brand} color={brand.color.bad}    label="Alert"     hex={brand.color.bad}    />
          </div>
        </div>

        {/* type */}
        <div>
          <div style={{ fontSize: 10, color: brand.muted, fontWeight: 700, letterSpacing: '.08em',
                        textTransform: 'uppercase', marginBottom: 8 }}>Type</div>
          <div style={{
            background: brand.surf, border: `0.5px solid ${brand.line}`, borderRadius: 12, padding: 16,
          }}>
            <div style={{ fontFamily: brand.fonts.display, fontSize: 28, fontWeight: 700, lineHeight: 1.05, marginBottom: 6 }}>
              สวัสดี · 안녕 · 你好
            </div>
            <div style={{ fontFamily: brand.fonts.ui, fontSize: 13, lineHeight: 1.5, color: brand.ink, marginBottom: 8 }}>
              The grandmother bowl. Crispy chicken egg noodles in coconut curry, pickle, lime, shallot on the side. ฿60.
            </div>
            <div style={{ fontFamily: brand.fonts.mono, fontSize: 11, color: brand.muted }}>
              PM2.5 · 87 μg/m³ · AQI 166
            </div>
            <div style={{ display: 'flex', gap: 14, marginTop: 12, fontSize: 10, color: brand.muted, flexWrap: 'wrap' }}>
              <span><b style={{ color: brand.ink, fontFamily: brand.fonts.display }}>Display ·</b> {brand.fonts.display.split(',')[0].replace(/"/g, '')}</span>
              <span><b style={{ color: brand.ink }}>UI ·</b> Sarabun + Noto Sans</span>
              <span><b style={{ color: brand.ink, fontFamily: brand.fonts.mono }}>Mono ·</b> {brand.fonts.mono.split(',')[0].replace(/"/g, '')}</span>
            </div>
          </div>
        </div>

        {/* applied: button + chip + bubble */}
        <div>
          <div style={{ fontSize: 10, color: brand.muted, fontWeight: 700, letterSpacing: '.08em',
                        textTransform: 'uppercase', marginBottom: 8 }}>Applied</div>
          <div style={{ display: 'flex', gap: 10, alignItems: 'center', flexWrap: 'wrap' }}>
            <button style={{
              height: 34, padding: '0 16px', border: 0, borderRadius: 8,
              background: brand.brand, color: '#fff', fontSize: 12.5, fontWeight: 600, cursor: 'pointer',
              fontFamily: brand.fonts.ui,
            }}>View on map ↗</button>
            <button style={{
              height: 34, padding: '0 14px', border: `1px solid ${brand.brand}`,
              background: 'transparent', color: brand.brand,
              borderRadius: 99, fontSize: 12, fontWeight: 500, cursor: 'pointer',
              fontFamily: brand.fonts.ui,
            }}>More like this</button>
            <span style={{
              fontSize: 10.5, padding: '4px 10px', borderRadius: 99,
              background: brand.color.ok + '24', color: brand.color.ok, fontWeight: 600,
            }}>Fair price</span>
            <span style={{
              fontSize: 10.5, padding: '4px 10px', borderRadius: 99,
              background: brand.color.bad + '24', color: brand.color.bad, fontWeight: 600,
            }}>Tourist trap</span>
          </div>
          <div style={{ marginTop: 12, display: 'flex', gap: 6 }}>
            <div style={{ width: 26, height: 26, borderRadius: '50%',
                          background: brand.brand, color: '#fff',
                          display: 'flex', alignItems: 'center', justifyContent: 'center',
                          fontFamily: brand.fonts.display, fontSize: 12, fontWeight: 700, flexShrink: 0 }}>L</div>
            <div style={{
              background: brand.chat.bot, color: brand.chat.botInk,
              padding: '8px 12px', borderRadius: 16, borderBottomLeftRadius: 4,
              fontSize: 12.5, lineHeight: 1.4, maxWidth: 260,
              border: `0.5px solid ${brand.line}`,
            }}>
              Sawasdee! I'm LannaLens 🌸 Tap a button below to start.
            </div>
          </div>
        </div>

        {/* note */}
        <div style={{
          marginTop: 'auto',
          fontSize: 11, lineHeight: 1.45, color: brand.muted, fontStyle: 'italic',
          paddingTop: 12, borderTop: `0.5px dashed ${brand.line}`,
          textWrap: 'pretty',
        }}>
          {brand.note}
        </div>
      </div>
    );
  }

  function BrandShowcase({ activeBrandId, onPick }) {
    const order = ['heritage', 'mist', 'burning'];
    return (
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 20, padding: 24 }}>
        {order.map((id) => (
          <BrandCard key={id} brand={window.LL_BRANDS[id]}
                     isActive={id === activeBrandId}
                     onSelect={() => onPick(id)} />
        ))}
      </div>
    );
  }

  window.BrandShowcase = BrandShowcase;
})();
