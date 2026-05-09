// LannaLens — B2G Government Dashboard
// Hero: Chiang Mai district map with tourist density heatmap.
// KPIs for crowd dispersal, CBT routing, PM2.5 economic impact.

(function () {

  // Hand-built abstract polygons of Chiang Mai districts (NOT real geo —
  // simplified shapes for visual demo). Coordinates in 0–100 SVG units.
  const DISTRICTS = [
    { id: 'old-city', name: 'Old City', d: 'M42,40 L52,38 L56,46 L52,56 L42,56 L38,48 Z',
      density: 0.95, dispersal: -8, label: { x: 47, y: 47 } },
    { id: 'nimman', name: 'Nimmanhaemin', d: 'M28,38 L40,38 L42,46 L38,52 L28,52 L24,44 Z',
      density: 0.88, dispersal: -3, label: { x: 33, y: 45 } },
    { id: 'tha-phae', name: 'Tha Phae', d: 'M52,40 L62,42 L64,52 L58,58 L52,56 L52,46 Z',
      density: 0.82, dispersal: -12, label: { x: 58, y: 49 } },
    { id: 'doi-suthep', name: 'Doi Suthep', d: 'M10,28 L24,30 L26,42 L20,48 L10,42 L8,34 Z',
      density: 0.62, dispersal: 4, label: { x: 17, y: 38 } },
    { id: 'sankampaeng', name: 'San Kamphaeng', d: 'M64,42 L82,40 L86,52 L78,60 L64,58 L62,50 Z',
      density: 0.32, dispersal: 18, label: { x: 74, y: 51 } },
    { id: 'mae-rim', name: 'Mae Rim', d: 'M28,18 L48,20 L52,30 L46,36 L34,38 L26,32 Z',
      density: 0.28, dispersal: 22, label: { x: 38, y: 28 } },
    { id: 'mae-on', name: 'Mae On (Mae Kampong)', d: 'M70,22 L86,24 L92,34 L88,42 L74,40 L66,32 Z',
      density: 0.18, dispersal: 47, label: { x: 79, y: 32 } },
    { id: 'hang-dong', name: 'Hang Dong', d: 'M30,58 L46,58 L52,66 L46,76 L30,74 L24,66 Z',
      density: 0.46, dispersal: 12, label: { x: 38, y: 67 } },
    { id: 'mae-taeng', name: 'Mae Taeng', d: 'M48,8 L66,10 L70,20 L62,24 L48,22 L42,14 Z',
      density: 0.22, dispersal: 31, label: { x: 56, y: 16 } },
    { id: 'samoeng', name: 'Samoeng', d: 'M6,8 L24,12 L26,22 L20,26 L8,24 L4,16 Z',
      density: 0.15, dispersal: 38, label: { x: 14, y: 17 } },
  ];

  function colorForDensity(d, brand) {
    if (d > 0.8) return brand.bad;
    if (d > 0.5) return brand.warn;
    if (d > 0.3) return brand.gold;
    return brand.ok;
  }

  function MapHero({ brand, lang }) {
    return (
      <div style={{ position: 'relative', width: '100%', height: '100%' }}>
        <svg viewBox="0 0 100 80" preserveAspectRatio="xMidYMid meet"
              style={{ width: '100%', height: '100%', display: 'block' }}>
          {/* gridlines for "map feel" */}
          <defs>
            <pattern id="bg-grid" width="5" height="5" patternUnits="userSpaceOnUse">
              <path d="M5 0L0 0 0 5" fill="none" stroke={brand.line} strokeWidth="0.15" />
            </pattern>
            <radialGradient id="city-glow" cx="0.5" cy="0.5" r="0.5">
              <stop offset="0%" stopColor={brand.bad} stopOpacity="0.3" />
              <stop offset="100%" stopColor={brand.bad} stopOpacity="0" />
            </radialGradient>
          </defs>
          <rect width="100" height="80" fill="url(#bg-grid)" opacity="0.5" />

          {/* river — abstract */}
          <path d="M48,4 Q44,20 48,38 Q52,56 50,76" fill="none"
                stroke={brand.brand2} strokeWidth="0.8" opacity="0.5" />

          {/* glow under city center */}
          <ellipse cx="48" cy="48" rx="22" ry="14" fill="url(#city-glow)" />

          {/* districts */}
          {DISTRICTS.map((d) => {
            const c = colorForDensity(d.density, brand);
            return (
              <g key={d.id}>
                <path d={d.d} fill={c} fillOpacity={0.25 + d.density * 0.55}
                      stroke={c} strokeWidth="0.3" strokeOpacity="0.8" />
                {/* density dot */}
                <circle cx={d.label.x} cy={d.label.y} r={1.2 + d.density * 1.6}
                        fill={c} opacity="0.85" />
              </g>
            );
          })}

          {/* district labels */}
          {DISTRICTS.map((d) => {
            const isCity = d.density > 0.6;
            return (
              <g key={d.id + '-l'}>
                <text x={d.label.x} y={d.label.y + 5} fontSize="2.2"
                      fill={brand.ink} fontWeight="600" textAnchor="middle"
                      style={{ paintOrder: 'stroke', stroke: brand.surf, strokeWidth: 0.4 }}>
                  {d.name}
                </text>
                {d.dispersal > 20 && (
                  <text x={d.label.x} y={d.label.y + 7.5} fontSize="1.5"
                        fill={brand.ok} fontWeight="700" textAnchor="middle"
                        style={{ paintOrder: 'stroke', stroke: brand.surf, strokeWidth: 0.3 }}>
                    +{d.dispersal}% routed
                  </text>
                )}
                {d.dispersal < -5 && (
                  <text x={d.label.x} y={d.label.y + 7.5} fontSize="1.5"
                        fill={brand.bad} fontWeight="700" textAnchor="middle"
                        style={{ paintOrder: 'stroke', stroke: brand.surf, strokeWidth: 0.3 }}>
                    {d.dispersal}% load
                  </text>
                )}
              </g>
            );
          })}

          {/* compass */}
          <g transform="translate(92, 8)">
            <circle r="3" fill={brand.surf} stroke={brand.line} strokeWidth="0.3" />
            <path d="M0,-2.5 L0.7,0 L0,0 L-0.7,0 Z" fill={brand.bad} />
            <path d="M0,2.5 L0.7,0 L0,0 L-0.7,0 Z" fill={brand.muted} />
            <text y="-3.4" fontSize="1.4" fill={brand.muted} textAnchor="middle">N</text>
          </g>

          {/* scale bar */}
          <g transform="translate(6, 76)">
            <line x1="0" y1="0" x2="10" y2="0" stroke={brand.ink} strokeWidth="0.3" />
            <line x1="0" y1="-0.7" x2="0" y2="0.7" stroke={brand.ink} strokeWidth="0.3" />
            <line x1="10" y1="-0.7" x2="10" y2="0.7" stroke={brand.ink} strokeWidth="0.3" />
            <text x="5" y="-1.2" fontSize="1.4" fill={brand.muted} textAnchor="middle"
                  fontFamily="ui-monospace, monospace">10 km</text>
          </g>
        </svg>

        {/* legend overlay */}
        <div style={{
          position: 'absolute', bottom: 14, right: 14,
          background: brand.surf + 'f0',
          border: `0.5px solid ${brand.line}`, borderRadius: 10,
          padding: '12px 14px', minWidth: 180,
          fontFamily: brand.fonts.ui, color: brand.ink,
        }}>
          <div style={{ fontSize: 9.5, color: brand.muted, fontWeight: 600, letterSpacing: '.08em',
                        textTransform: 'uppercase', marginBottom: 8 }}>
            Tourist density
          </div>
          {[
            { c: brand.bad,  l: 'Overloaded', sub: '> 80%' },
            { c: brand.warn, l: 'High',       sub: '50–80%' },
            { c: brand.gold, l: 'Moderate',   sub: '30–50%' },
            { c: brand.ok,   l: 'Underused',  sub: '< 30%' },
          ].map((r, i) => (
            <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 4 }}>
              <span style={{ width: 14, height: 8, background: r.c, opacity: .7, borderRadius: 2 }} />
              <span style={{ fontSize: 11, fontWeight: 500 }}>{r.l}</span>
              <span style={{ fontSize: 10, color: brand.muted, marginLeft: 'auto',
                              fontFamily: brand.fonts.mono }}>{r.sub}</span>
            </div>
          ))}
        </div>

        {/* layer toggle overlay */}
        <div style={{
          position: 'absolute', top: 14, right: 14,
          display: 'flex', flexDirection: 'column',
          background: brand.surf, border: `0.5px solid ${brand.line}`, borderRadius: 10,
          overflow: 'hidden',
        }}>
          {['Density', 'Dispersal', 'PM2.5'].map((l, i) => (
            <button key={l} style={{
              height: 30, padding: '0 14px', border: 0,
              background: i === 1 ? brand.brand : 'transparent',
              color: i === 1 ? '#fff' : brand.ink,
              fontSize: 11, fontWeight: i === 1 ? 600 : 500, cursor: 'pointer',
              fontFamily: brand.fonts.ui, textAlign: 'left',
              borderTop: i ? `0.5px solid ${brand.line}` : 'none',
            }}>{l}</button>
          ))}
        </div>
      </div>
    );
  }

  // Stacked bar — "where tourists went" before vs after
  function DispersalChart({ brand }) {
    const before = [{ l: 'Old City', v: 38, c: brand.bad },
                    { l: 'Tha Phae', v: 24, c: brand.bad },
                    { l: 'Nimman', v: 18, c: brand.warn },
                    { l: 'Doi Suthep', v: 11, c: brand.gold },
                    { l: 'CBT/hidden', v: 9, c: brand.ok }];
    const after = [{ l: 'Old City', v: 28, c: brand.bad },
                    { l: 'Tha Phae', v: 17, c: brand.bad },
                    { l: 'Nimman', v: 16, c: brand.warn },
                    { l: 'Doi Suthep', v: 16, c: brand.gold },
                    { l: 'CBT/hidden', v: 23, c: brand.ok }];

    const renderBar = (data, label) => (
      <div>
        <div style={{ fontSize: 10.5, color: brand.muted, marginBottom: 6, letterSpacing: '.04em',
                      textTransform: 'uppercase', fontWeight: 600 }}>{label}</div>
        <div style={{ display: 'flex', height: 24, borderRadius: 6, overflow: 'hidden',
                      border: `0.5px solid ${brand.line}` }}>
          {data.map((d, i) => (
            <div key={i} style={{
              width: `${d.v}%`, background: d.c, position: 'relative',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}>
              <span style={{ fontSize: 10, color: '#fff', fontWeight: 700,
                              fontFamily: brand.fonts.mono,
                              textShadow: '0 1px 2px rgba(0,0,0,.3)' }}>
                {d.v >= 10 ? d.v + '%' : ''}
              </span>
            </div>
          ))}
        </div>
      </div>
    );

    return (
      <div>
        {renderBar(before, 'Before LannaLens · Q1 2025')}
        <div style={{ height: 12 }} />
        {renderBar(after, 'After LannaLens · Q1 2026')}
        <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', marginTop: 14 }}>
          {after.map((d, i) => (
            <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 5, fontSize: 10.5 }}>
              <span style={{ width: 9, height: 9, background: d.c, borderRadius: 2 }} />
              <span style={{ color: brand.ink }}>{d.l}</span>
            </div>
          ))}
        </div>
      </div>
    );
  }

  function PmImpactBars({ brand }) {
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    const pm = [42, 88, 132, 95, 38, 22, 18, 22, 28, 36, 48, 52];
    const visit = [620, 410, 280, 360, 540, 480, 520, 510, 470, 590, 680, 720];
    const max = Math.max(...visit);
    return (
      <svg viewBox="0 0 380 120" width="100%" height="120">
        {months.map((m, i) => {
          const x = 20 + i * 30;
          const h = (visit[i] / max) * 80;
          const pmH = (pm[i] / 150) * 80;
          const burning = pm[i] > 80;
          return (
            <g key={m}>
              {/* bar */}
              <rect x={x - 9} y={100 - h} width="18" height={h}
                    fill={burning ? brand.bad : brand.brand}
                    opacity={burning ? .9 : .7} rx="2" />
              {/* PM line dot */}
              <circle cx={x} cy={100 - pmH} r="2.5" fill={brand.bad} />
              <text x={x} y="116" fontSize="8" fill={brand.muted} textAnchor="middle">{m}</text>
            </g>
          );
        })}
        {/* PM line */}
        <path d={`M${months.map((_, i) => `${20 + i * 30},${100 - (pm[i] / 150) * 80}`).join(' L')}`}
              fill="none" stroke={brand.bad} strokeWidth="1.2" strokeLinejoin="round" opacity=".6" />
        {/* baseline */}
        <line x1="10" y1="100" x2="370" y2="100" stroke={brand.line} strokeWidth="0.5" />
      </svg>
    );
  }

  function GovKPI({ brand, label, sub, value, unit, delta, deltaDir = 'up', tone = 'default' }) {
    const dColor = tone === 'bad' ? brand.bad : brand.ok;
    return (
      <div style={{
        background: brand.surf, border: `0.5px solid ${brand.line}`, borderRadius: 14,
        padding: '16px 18px',
      }}>
        <div style={{ fontSize: 11, color: brand.muted, fontWeight: 500 }}>{label}</div>
        {sub && <div style={{ fontSize: 9.5, color: brand.muted, marginTop: 1, letterSpacing: '.04em' }}>{sub}</div>}
        <div style={{ display: 'flex', alignItems: 'baseline', gap: 6, marginTop: 8 }}>
          <span style={{ fontFamily: brand.fonts.mono, fontSize: 30, fontWeight: 600,
                          letterSpacing: '-.02em', lineHeight: 1, color: brand.ink }}>{value}</span>
          {unit && <span style={{ fontSize: 11, color: brand.muted }}>{unit}</span>}
        </div>
        <div style={{ marginTop: 6, fontSize: 11, fontFamily: brand.fonts.mono, color: dColor, fontWeight: 600 }}>
          {deltaDir === 'up' ? '↑' : '↓'} {delta}
        </div>
      </div>
    );
  }

  function B2GDashboard({ brand, lang = 'en' }) {
    return (
      <div style={{
        background: brand.bg, color: brand.ink, fontFamily: brand.fonts.ui,
        minHeight: '100%',
      }}>
        {/* Top bar */}
        <div style={{
          background: brand.surf,
          borderBottom: `0.5px solid ${brand.line}`,
          padding: '12px 28px',
          display: 'flex', alignItems: 'center', gap: 16,
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <div style={{
              width: 30, height: 30, borderRadius: 8, background: brand.brand, color: '#fff',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontFamily: brand.fonts.display, fontSize: 14, fontWeight: 700,
            }}>L</div>
            <div>
              <div style={{ fontSize: 13, fontWeight: 700, lineHeight: 1.1 }}>LannaLens</div>
              <div style={{ fontSize: 9.5, color: brand.muted, letterSpacing: '.06em',
                            textTransform: 'uppercase' }}>B2G · Provincial</div>
            </div>
          </div>
          <div style={{ height: 22, width: 1, background: brand.line, margin: '0 8px' }} />
          <div style={{ fontSize: 12, fontWeight: 500, color: brand.ink }}>
            Chiang Mai Provincial Industrial Office · TAT Region 1
          </div>
          <div style={{ marginLeft: 'auto', display: 'flex', gap: 8, alignItems: 'center' }}>
            <button style={{
              height: 30, padding: '0 12px', borderRadius: 7,
              border: `1px solid ${brand.line}`, background: brand.bg, color: brand.ink,
              fontSize: 11.5, fontWeight: 500, cursor: 'pointer', fontFamily: brand.fonts.ui,
            }}>Q1 2026 ▾</button>
            <button style={{
              height: 30, padding: '0 12px', borderRadius: 7,
              border: `1px solid ${brand.line}`, background: brand.bg, color: brand.ink,
              fontSize: 11.5, fontWeight: 500, cursor: 'pointer', fontFamily: brand.fonts.ui,
            }}>All districts ▾</button>
            <button style={{
              height: 30, padding: '0 14px', borderRadius: 7, border: 0,
              background: brand.brand, color: '#fff', fontSize: 11.5, fontWeight: 600,
              cursor: 'pointer', fontFamily: brand.fonts.ui,
            }}>Generate report</button>
          </div>
        </div>

        {/* Header */}
        <div style={{ padding: '20px 28px 0' }}>
          <div style={{ fontSize: 11, color: brand.muted, fontWeight: 500, letterSpacing: '.06em',
                        textTransform: 'uppercase', marginBottom: 4 }}>
            Tourism Intelligence · Live data + 30-day projection
          </div>
          <div style={{ fontFamily: brand.fonts.display, fontSize: 30, fontWeight: 700, lineHeight: 1.1 }}>
            Chiang Mai dispersal & air-quality impact
          </div>
        </div>

        {/* KPI strip */}
        <div style={{ padding: '20px 28px 0',
                      display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 12 }}>
          <GovKPI brand={brand} label="Crowd Dispersal Index"
                  sub="Higher = more even district spread"
                  value="0.62" unit="/1.0" delta="+0.14" deltaDir="up" />
          <GovKPI brand={brand} label="Routed to CBT villages"
                  sub="Of all LannaLens itineraries"
                  value="23" unit="%" delta="+11 pts" deltaDir="up" />
          <GovKPI brand={brand} label="PM2.5 economic impact"
                  sub="Q1 visitor revenue lost"
                  value="฿1.2" unit="B" delta="−18% vs Q1 '25" deltaDir="up" />
          <GovKPI brand={brand} label="Active LINE users"
                  sub="Tourists in last 30 days"
                  value="84.7" unit="K" delta="+22%" deltaDir="up" />
        </div>

        {/* Map + sidebar */}
        <div style={{
          padding: '16px 28px', display: 'grid', gridTemplateColumns: '1.7fr 1fr', gap: 12,
        }}>
          <div style={{
            background: brand.surf, border: `0.5px solid ${brand.line}`, borderRadius: 14,
            padding: 16, height: 460, position: 'relative',
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
              <div>
                <div style={{ fontFamily: brand.fonts.display, fontSize: 16, fontWeight: 700 }}>
                  District density · live
                </div>
                <div style={{ fontSize: 11, color: brand.muted, marginTop: 2 }}>
                  Pulled from LannaLens session locations · 30-day moving average
                </div>
              </div>
              <div style={{ fontSize: 10.5, color: brand.muted, fontFamily: brand.fonts.mono }}>
                Updated 14:32 ICT
              </div>
            </div>
            <div style={{ position: 'absolute', inset: '52px 16px 16px' }}>
              <MapHero brand={brand} lang={lang} />
            </div>
          </div>

          {/* Side: alerts + dispersal table */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            {/* alert panel */}
            <div style={{
              background: brand.surf, border: `0.5px solid ${brand.line}`, borderRadius: 14,
              padding: 16, borderLeft: `3px solid ${brand.bad}`,
            }}>
              <div style={{ fontSize: 10, color: brand.bad, fontWeight: 700, letterSpacing: '.08em',
                            textTransform: 'uppercase', marginBottom: 6 }}>
                ⚠ Active alert · burning season
              </div>
              <div style={{ fontFamily: brand.fonts.display, fontSize: 14, fontWeight: 700, lineHeight: 1.2, marginBottom: 6 }}>
                PM2.5 forecast 95 μg/m³ Wed–Thu
              </div>
              <div style={{ fontSize: 11.5, lineHeight: 1.45, color: brand.ink, marginBottom: 10, textWrap: 'pretty' }}>
                Bot will route ~9,400 active tourists toward indoor venues.
                MAIIAM, Kalm Village, One Nimman expected at 140 % capacity.
              </div>
              <button style={{
                height: 28, padding: '0 12px', borderRadius: 7, border: 0,
                background: brand.bad, color: '#fff', fontSize: 11, fontWeight: 600,
                cursor: 'pointer', fontFamily: brand.fonts.ui,
              }}>Review mitigation plan</button>
            </div>

            {/* district list */}
            <div style={{
              background: brand.surf, border: `0.5px solid ${brand.line}`, borderRadius: 14,
              padding: 16, flex: 1, overflow: 'hidden',
            }}>
              <div style={{ fontFamily: brand.fonts.display, fontSize: 14, fontWeight: 700, marginBottom: 4 }}>
                District load
              </div>
              <div style={{ fontSize: 10.5, color: brand.muted, marginBottom: 10 }}>
                Sorted by density · click for breakdown
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 0 }}>
                {DISTRICTS.slice().sort((a, b) => b.density - a.density).slice(0, 7).map((d, i) => {
                  const pct = Math.round(d.density * 100);
                  const c = colorForDensity(d.density, brand);
                  return (
                    <div key={d.id} style={{
                      display: 'grid', gridTemplateColumns: '110px 1fr 50px 50px',
                      gap: 8, alignItems: 'center', padding: '7px 0',
                      borderTop: i ? `0.5px solid ${brand.line}` : 'none',
                    }}>
                      <div style={{ fontSize: 11.5, fontWeight: 500, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{d.name}</div>
                      <div style={{ height: 4, background: brand.line, borderRadius: 99, position: 'relative' }}>
                        <div style={{ position: 'absolute', left: 0, top: 0, bottom: 0,
                                      width: `${pct}%`, background: c, borderRadius: 99 }} />
                      </div>
                      <div style={{ fontFamily: brand.fonts.mono, fontSize: 10.5, color: brand.muted, textAlign: 'right' }}>
                        {pct}%
                      </div>
                      <div style={{ fontFamily: brand.fonts.mono, fontSize: 10.5, fontWeight: 600,
                                     textAlign: 'right',
                                     color: d.dispersal > 0 ? brand.ok : brand.bad }}>
                        {d.dispersal > 0 ? '+' : ''}{d.dispersal}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        {/* Bottom row: dispersal + PM impact */}
        <div style={{
          padding: '0 28px 28px', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12,
        }}>
          <div style={{
            background: brand.surf, border: `0.5px solid ${brand.line}`, borderRadius: 14, padding: 18,
          }}>
            <div style={{ fontFamily: brand.fonts.display, fontSize: 16, fontWeight: 700 }}>
              Tourist dispersal · before vs after
            </div>
            <div style={{ fontSize: 11, color: brand.muted, marginTop: 2, marginBottom: 18 }}>
              CBT/hidden share rose from 9 % → 23 % · over-touristed Old City + Tha Phae fell 17 pts
            </div>
            <DispersalChart brand={brand} />
          </div>

          <div style={{
            background: brand.surf, border: `0.5px solid ${brand.line}`, borderRadius: 14, padding: 18,
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
              <div>
                <div style={{ fontFamily: brand.fonts.display, fontSize: 16, fontWeight: 700 }}>
                  PM2.5 vs visitor revenue · 12 months
                </div>
                <div style={{ fontSize: 11, color: brand.muted, marginTop: 2 }}>
                  Burning months Feb–Apr · revenue −34 %
                </div>
              </div>
              <div style={{ display: 'flex', gap: 12, fontSize: 10.5 }}>
                <span style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
                  <span style={{ width: 10, height: 8, background: brand.brand, borderRadius: 2, opacity: .8 }} /> Revenue
                </span>
                <span style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
                  <span style={{ width: 10, height: 2, background: brand.bad, borderRadius: 2 }} /> PM2.5
                </span>
              </div>
            </div>
            <div style={{ marginTop: 18 }}>
              <PmImpactBars brand={brand} />
            </div>
            <div style={{ fontSize: 11.5, lineHeight: 1.45, color: brand.ink, padding: 10,
                          background: brand.bg, borderRadius: 8, borderLeft: `3px solid ${brand.brand2}`,
                          marginTop: 10 }}>
              <span style={{ fontWeight: 700 }}>Policy lever ·&nbsp;</span>
              Each 10 μg/m³ rise correlates with ฿94 M weekly revenue loss.
              LannaLens indoor routing recovers an estimated 27 % of that on burning days.
            </div>
          </div>
        </div>
      </div>
    );
  }

  window.B2GDashboard = B2GDashboard;
})();
