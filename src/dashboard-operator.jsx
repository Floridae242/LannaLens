// LannaLens — Operator / SME dashboard
// Static hi-fi dashboard for a Nimman cafe owner. Built to be screenshotted.

(function () {

  function Sparkline({ values, color, fill, width = 240, height = 40, mono }) {
    const max = Math.max(...values);
    const min = Math.min(...values);
    const range = max - min || 1;
    const step = width / (values.length - 1);
    const points = values.map((v, i) => `${i * step},${height - ((v - min) / range) * (height - 4) - 2}`);
    const path = `M${points.join(' L')}`;
    const area = `${path} L${width},${height} L0,${height} Z`;
    return (
      <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`}>
        <path d={area} fill={fill} opacity="0.3" />
        <path d={path} fill="none" stroke={color} strokeWidth="1.5" strokeLinejoin="round" />
        {points.map((p, i) => (
          <circle key={i} cx={p.split(',')[0]} cy={p.split(',')[1]} r={i === values.length - 1 ? 3 : 0}
                  fill={color} />
        ))}
      </svg>
    );
  }

  function KPITile({ brand, label, value, unit, delta, deltaDir = 'up', sparkValues, sparkColor }) {
    const dColor = deltaDir === 'up' ? brand.ok : brand.bad;
    return (
      <div style={{
        background: brand.surf, color: brand.ink,
        border: `0.5px solid ${brand.line}`, borderRadius: 14,
        padding: '16px 18px', display: 'flex', flexDirection: 'column', gap: 4,
      }}>
        <div style={{ fontSize: 11, color: brand.muted, fontWeight: 500, letterSpacing: '.02em' }}>{label}</div>
        <div style={{ display: 'flex', alignItems: 'baseline', gap: 6 }}>
          <span style={{ fontFamily: brand.fonts.mono, fontSize: 32, fontWeight: 600,
                          color: brand.ink, letterSpacing: '-.02em', lineHeight: 1 }}>{value}</span>
          {unit && <span style={{ fontSize: 12, color: brand.muted, fontWeight: 500 }}>{unit}</span>}
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginTop: 4 }}>
          <span style={{ fontSize: 11, color: dColor, fontWeight: 600,
                          fontFamily: brand.fonts.mono }}>
            {deltaDir === 'up' ? '↑' : '↓'} {delta}
          </span>
          <span style={{ fontSize: 10, color: brand.muted }}>vs last week</span>
        </div>
        {sparkValues && (
          <div style={{ marginTop: 8 }}>
            <Sparkline values={sparkValues} color={sparkColor || brand.brand}
                        fill={sparkColor || brand.brand} width={220} height={32} />
          </div>
        )}
      </div>
    );
  }

  function SidebarItem({ brand, label, glyph, active }) {
    return (
      <div style={{
        display: 'flex', alignItems: 'center', gap: 10,
        padding: '8px 12px', borderRadius: 8,
        background: active ? brand.brand + '14' : 'transparent',
        color: active ? brand.brand : brand.ink,
        fontSize: 13, fontWeight: active ? 600 : 500,
        cursor: 'pointer',
      }}>
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none"
             stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
          <g dangerouslySetInnerHTML={{ __html: glyph }} />
        </svg>
        {label}
      </div>
    );
  }

  function OperatorDashboard({ brand, lang = 'en' }) {
    // Mock data
    const bookingsToday = 47;
    const bookingsSpark = [22, 28, 31, 26, 34, 38, 47];
    const sentSpark    = [62, 65, 68, 70, 73, 76, 78];
    const fcst = [38, 44, 51, 48, 36, 28, 24];  // 7-day forecast
    const fcstPm = [42, 48, 88, 95, 67, 38, 22]; // PM2.5
    const reviews = [
      { from: 'Jin-ho', lang: 'KO', sent: 'positive', q: 'Akha Ama natural was incredible — barista explained the family farm. Will be back.', via: 'LINE', when: '2h' },
      { from: 'Anya M.', lang: 'EN', sent: 'positive', q: 'LannaLens routed us here on a hazy day. Air felt clean inside, espresso was outstanding.', via: 'LINE', when: '5h' },
      { from: '王芳', lang: 'ZH', sent: 'neutral', q: 'พนักงานน่ารัก แต่รอนาน 25 นาที vs 10 ที่บอกไว้', via: 'Walk-in', when: '8h' },
      { from: 'Pim', lang: 'TH', sent: 'positive', q: 'รสชาติคงเส้นคงวา เมล็ด natural จากดอยช้าง อร่อยไม่เปลี่ยน', via: 'LINE', when: '1d' },
      { from: 'Kanya', lang: 'EN', sent: 'negative', q: 'Wifi password not visible, had to ask twice. Coffee good though.', via: 'LINE', when: '1d' },
    ];
    const referredPlaces = [
      { name: 'Mae Kampong Village', cat: 'CBT', n: 18, conv: 0.61 },
      { name: 'Wat Pha Lat', cat: 'Temple', n: 14, conv: 0.43 },
      { name: 'Bua Thong Sticky Falls', cat: 'Nature', n: 9, conv: 0.55 },
    ];

    const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

    return (
      <div style={{
        background: brand.bg, color: brand.ink,
        fontFamily: brand.fonts.ui,
        display: 'grid', gridTemplateColumns: '220px 1fr', minHeight: '100%',
      }}>
        {/* sidebar */}
        <div style={{
          background: brand.surf, borderRight: `0.5px solid ${brand.line}`,
          padding: '20px 14px', display: 'flex', flexDirection: 'column', gap: 4,
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '4px 10px 18px' }}>
            <div style={{
              width: 30, height: 30, borderRadius: 8, background: brand.brand, color: '#fff',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontFamily: brand.fonts.display, fontSize: 14, fontWeight: 700,
            }}>L</div>
            <div>
              <div style={{ fontSize: 13, fontWeight: 700, lineHeight: 1.1 }}>LannaLens</div>
              <div style={{ fontSize: 9.5, color: brand.muted, letterSpacing: '.06em',
                            textTransform: 'uppercase' }}>Operator</div>
            </div>
          </div>
          <div style={{ fontSize: 9, color: brand.muted, padding: '8px 10px 4px', letterSpacing: '.08em',
                        textTransform: 'uppercase', fontWeight: 600 }}>Dashboard</div>
          <SidebarItem brand={brand} label="Overview" glyph='<rect x="2" y="2" width="5" height="5"/><rect x="9" y="2" width="5" height="5"/><rect x="2" y="9" width="5" height="5"/><rect x="9" y="9" width="5" height="5"/>' active />
          <SidebarItem brand={brand} label="Reviews" glyph='<path d="M2 4h12v7H6l-3 3v-3H2z"/>' />
          <SidebarItem brand={brand} label="Forecast" glyph='<path d="M2 12L6 7l3 3 5-7"/>' />
          <SidebarItem brand={brand} label="Referrals" glyph='<circle cx="5" cy="5" r="2.5"/><circle cx="11" cy="11" r="2.5"/><path d="M7 7l2 2"/>' />
          <SidebarItem brand={brand} label="Menu items" glyph='<rect x="2" y="3" width="12" height="2"/><rect x="2" y="7" width="12" height="2"/><rect x="2" y="11" width="12" height="2"/>' />

          <div style={{ fontSize: 9, color: brand.muted, padding: '20px 10px 4px', letterSpacing: '.08em',
                        textTransform: 'uppercase', fontWeight: 600 }}>Account</div>
          <SidebarItem brand={brand} label="Settings" glyph='<circle cx="8" cy="8" r="2.5"/><path d="M8 1.5v2M8 12.5v2M14.5 8h-2M3.5 8h-2M12.5 3.5l-1.4 1.4M4.9 11.1l-1.4 1.4M12.5 12.5l-1.4-1.4M4.9 4.9L3.5 3.5"/>' />
          <SidebarItem brand={brand} label="Help" glyph='<circle cx="8" cy="8" r="6.5"/><path d="M6 6.5c0-1 .8-2 2-2s2 1 2 2-2 1.5-2 2.5"/><circle cx="8" cy="11.5" r=".5" fill="currentColor"/>' />

          <div style={{ marginTop: 'auto', padding: 10,
                        background: brand.bg, borderRadius: 10, border: `0.5px solid ${brand.line}`,
                        marginTop: 24 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 6 }}>
              <div style={{ width: 28, height: 28, borderRadius: '50%', background: brand.brand2,
                            color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center',
                            fontFamily: brand.fonts.display, fontSize: 12, fontWeight: 700 }}>A</div>
              <div>
                <div style={{ fontSize: 11.5, fontWeight: 600, lineHeight: 1.1 }}>Akha Ama Coffee</div>
                <div style={{ fontSize: 9.5, color: brand.muted }}>Nimman branch</div>
              </div>
            </div>
            <div style={{ fontSize: 9, color: brand.muted, fontFamily: brand.fonts.mono }}>
              ID OP-CNX-00342
            </div>
          </div>
        </div>

        {/* main */}
        <div style={{ padding: '20px 28px 32px', minWidth: 0 }}>
          {/* header */}
          <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', marginBottom: 22 }}>
            <div>
              <div style={{ fontSize: 11, color: brand.muted, fontWeight: 500, letterSpacing: '.06em',
                            textTransform: 'uppercase', marginBottom: 4 }}>Saturday · May 16, 2026</div>
              <div style={{ fontFamily: brand.fonts.display, fontSize: 28, fontWeight: 700,
                            color: brand.ink, lineHeight: 1.1 }}>Overview</div>
              <div style={{ fontSize: 12, color: brand.muted, marginTop: 4 }}>
                47 referrals from LannaLens today · 12 currently in store
              </div>
            </div>
            <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
              <button style={{
                height: 32, padding: '0 14px', borderRadius: 8,
                border: `1px solid ${brand.line}`, background: brand.surf, color: brand.ink,
                fontSize: 12, fontWeight: 500, cursor: 'pointer',
              }}>This week ▾</button>
              <button style={{
                height: 32, padding: '0 14px', borderRadius: 8, border: 0,
                background: brand.brand, color: '#fff', fontSize: 12, fontWeight: 600, cursor: 'pointer',
              }}>Export CSV</button>
            </div>
          </div>

          {/* KPI grid */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 12, marginBottom: 16 }}>
            <KPITile brand={brand} label="LannaLens referrals" value="47" delta="+34%"
                      deltaDir="up" sparkValues={bookingsSpark} sparkColor={brand.brand} />
            <KPITile brand={brand} label="Conversion to seat" value="61" unit="%" delta="+4 pts"
                      deltaDir="up" sparkValues={[52, 55, 53, 58, 56, 59, 61]} sparkColor={brand.ok} />
            <KPITile brand={brand} label="Sentiment score" value="78" unit="/100" delta="+6 pts"
                      deltaDir="up" sparkValues={sentSpark} sparkColor={brand.brand2} />
            <KPITile brand={brand} label="Avg ticket" value="฿185" delta="−฿8"
                      deltaDir="down" sparkValues={[195, 192, 188, 190, 187, 184, 185]} sparkColor={brand.muted} />
          </div>

          {/* two-col: forecast + sentiment */}
          <div style={{ display: 'grid', gridTemplateColumns: '1.5fr 1fr', gap: 12, marginBottom: 16 }}>
            {/* Forecast */}
            <div style={{
              background: brand.surf, border: `0.5px solid ${brand.line}`, borderRadius: 14,
              padding: '18px 20px',
            }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 16 }}>
                <div>
                  <div style={{ fontFamily: brand.fonts.display, fontSize: 16, fontWeight: 700 }}>
                    7-day demand forecast
                  </div>
                  <div style={{ fontSize: 11, color: brand.muted, marginTop: 2 }}>
                    Expected visitors · PM2.5 overlay (μg/m³)
                  </div>
                </div>
                <div style={{ display: 'flex', gap: 12, fontSize: 10.5 }}>
                  <span style={{ display: 'flex', alignItems: 'center', gap: 5, color: brand.ink }}>
                    <span style={{ width: 8, height: 8, background: brand.brand, borderRadius: 2 }} /> Visitors
                  </span>
                  <span style={{ display: 'flex', alignItems: 'center', gap: 5, color: brand.ink }}>
                    <span style={{ width: 8, height: 8, background: brand.bad, borderRadius: 2, opacity: .6 }} /> PM2.5
                  </span>
                </div>
              </div>

              {/* chart */}
              <div style={{ position: 'relative', height: 180, marginBottom: 8 }}>
                <svg width="100%" height="100%" viewBox="0 0 700 180" preserveAspectRatio="none">
                  {/* gridlines */}
                  {[0, 1, 2, 3].map((i) => (
                    <line key={i} x1="40" x2="700" y1={20 + i * 40} y2={20 + i * 40}
                          stroke={brand.line} strokeWidth="0.5" strokeDasharray="2 3" />
                  ))}
                  {/* y-axis labels */}
                  {[60, 40, 20, 0].map((v, i) => (
                    <text key={v} x="34" y={24 + i * 40} fontSize="9" fill={brand.muted}
                          textAnchor="end" fontFamily="ui-monospace, monospace">{v}</text>
                  ))}

                  {/* PM2.5 area (background) */}
                  <path d={`M40,${160 - fcstPm[0] * 1.4} ${fcstPm.map((v, i) => `L${40 + i * 110},${160 - v * 1.4}`).join(' ')} L${40 + (fcstPm.length - 1) * 110},160 L40,160 Z`}
                        fill={brand.bad} opacity="0.15" />
                  <path d={`M40,${160 - fcstPm[0] * 1.4} ${fcstPm.map((v, i) => `L${40 + i * 110},${160 - v * 1.4}`).join(' ')}`}
                        fill="none" stroke={brand.bad} strokeWidth="1.2" opacity="0.7"
                        strokeDasharray="3 3" />

                  {/* Visitor bars */}
                  {fcst.map((v, i) => {
                    const h = v * 2.5;
                    const x = 40 + i * 110 - 18;
                    return (
                      <g key={i}>
                        <rect x={x} y={160 - h} width="36" height={h}
                              fill={brand.brand} rx="3"
                              opacity={i >= 2 && i <= 3 ? .35 : .85} />
                        <text x={x + 18} y={160 - h - 6} fontSize="10" fill={brand.ink}
                              textAnchor="middle" fontFamily="ui-monospace, monospace" fontWeight="600">
                          {v}
                        </text>
                        <text x={x + 18} y="174" fontSize="10" fill={brand.muted}
                              textAnchor="middle" fontWeight="500">
                          {days[i]}
                        </text>
                      </g>
                    );
                  })}

                  {/* highlight: low season */}
                  <rect x="240" y="20" width="220" height="140" fill={brand.bad} opacity=".05" />
                  <text x="350" y="36" fontSize="9" fill={brand.bad} textAnchor="middle"
                        fontWeight="600" letterSpacing="0.04em">
                    BURNING SEASON DIP · Wed–Thu
                  </text>
                </svg>
              </div>

              <div style={{ fontSize: 11.5, lineHeight: 1.45, color: brand.ink, padding: 10,
                            background: brand.bg, borderRadius: 8, borderLeft: `3px solid ${brand.brand}` }}>
                <span style={{ fontWeight: 700 }}>AI insight ·&nbsp;</span>
                Wed–Thu PM2.5 spike to 95μg/m³ → 30 % visitor drop forecast.
                Push a “quiet morning + filtered air” promo to your 1,840 LINE followers.
              </div>
            </div>

            {/* Sentiment + referrals */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              <div style={{
                background: brand.surf, border: `0.5px solid ${brand.line}`, borderRadius: 14,
                padding: '16px 18px',
              }}>
                <div style={{ fontFamily: brand.fonts.display, fontSize: 14, fontWeight: 700, marginBottom: 12 }}>
                  Sentiment · last 30 days
                </div>
                {[['Positive', 78, brand.ok], ['Neutral', 16, brand.gold], ['Negative', 6, brand.bad]].map((r, i) => (
                  <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 8 }}>
                    <div style={{ width: 64, fontSize: 11, fontWeight: 500 }}>{r[0]}</div>
                    <div style={{ flex: 1, height: 6, background: brand.line, borderRadius: 99,
                                  position: 'relative' }}>
                      <div style={{ position: 'absolute', left: 0, top: 0, bottom: 0,
                                    width: `${r[1]}%`, background: r[2], borderRadius: 99 }} />
                    </div>
                    <div style={{ width: 32, fontFamily: brand.fonts.mono, fontSize: 11,
                                  textAlign: 'right', color: brand.muted }}>{r[1]}%</div>
                  </div>
                ))}
                <div style={{ fontSize: 11, color: brand.muted, marginTop: 10, paddingTop: 10,
                              borderTop: `0.5px dashed ${brand.line}`, lineHeight: 1.4 }}>
                  Most-mentioned positive: <b style={{ color: brand.ink }}>natural process</b>, <b style={{ color: brand.ink }}>direct trade</b>, <b style={{ color: brand.ink }}>quiet</b>
                </div>
              </div>

              <div style={{
                background: brand.surf, border: `0.5px solid ${brand.line}`, borderRadius: 14,
                padding: '16px 18px',
              }}>
                <div style={{ fontFamily: brand.fonts.display, fontSize: 14, fontWeight: 700, marginBottom: 4 }}>
                  Top onward routes
                </div>
                <div style={{ fontSize: 10.5, color: brand.muted, marginBottom: 12 }}>
                  Where customers go after your shop · last 7 days
                </div>
                {referredPlaces.map((r, i) => (
                  <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 10,
                                         padding: '8px 0',
                                         borderTop: i ? `0.5px solid ${brand.line}` : 'none' }}>
                    <div style={{ width: 24, height: 24, borderRadius: 6,
                                  background: brand.bg, color: brand.brand,
                                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                                  fontFamily: brand.fonts.mono, fontSize: 11, fontWeight: 700 }}>
                      {String(i + 1).padStart(2, '0')}
                    </div>
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div style={{ fontSize: 12, fontWeight: 600 }}>{r.name}</div>
                      <div style={{ fontSize: 10, color: brand.muted }}>{r.cat} · {r.n} routed</div>
                    </div>
                    <div style={{ fontFamily: brand.fonts.mono, fontSize: 11, color: brand.ok, fontWeight: 600 }}>
                      {Math.round(r.conv * 100)}%
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Recent reviews */}
          <div style={{
            background: brand.surf, border: `0.5px solid ${brand.line}`, borderRadius: 14,
            padding: '18px 20px',
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: 14 }}>
              <div>
                <div style={{ fontFamily: brand.fonts.display, fontSize: 16, fontWeight: 700 }}>Recent reviews</div>
                <div style={{ fontSize: 11, color: brand.muted, marginTop: 2 }}>
                  Auto-translated · sentiment by GPT-4o · click to reply via LINE
                </div>
              </div>
              <button style={{
                height: 28, padding: '0 12px', borderRadius: 7,
                border: `1px solid ${brand.line}`, background: brand.bg, color: brand.ink,
                fontSize: 11, fontWeight: 500, cursor: 'pointer',
              }}>All sources ▾</button>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column' }}>
              {reviews.map((r, i) => {
                const c = r.sent === 'positive' ? brand.ok : r.sent === 'negative' ? brand.bad : brand.gold;
                return (
                  <div key={i} style={{
                    display: 'grid', gridTemplateColumns: '120px 60px 1fr 60px 60px',
                    gap: 12, alignItems: 'center', padding: '12px 0',
                    borderTop: i ? `0.5px solid ${brand.line}` : 'none',
                  }}>
                    <div>
                      <div style={{ fontSize: 12, fontWeight: 600 }}>{r.from}</div>
                      <div style={{ fontSize: 10, color: brand.muted, fontFamily: brand.fonts.mono }}>{r.lang} · {r.when} ago</div>
                    </div>
                    <div>
                      <span style={{
                        fontSize: 10, fontWeight: 600, padding: '2px 8px', borderRadius: 99,
                        background: c + '24', color: c, textTransform: 'capitalize',
                      }}>{r.sent}</span>
                    </div>
                    <div style={{ fontSize: 12, lineHeight: 1.4, color: brand.ink, textWrap: 'pretty' }}>
                      {r.q}
                    </div>
                    <div style={{ fontSize: 10, color: brand.muted, fontFamily: brand.fonts.mono }}>{r.via}</div>
                    <button style={{
                      height: 26, borderRadius: 6, border: `1px solid ${brand.line}`,
                      background: 'transparent', color: brand.brand, fontSize: 10.5, fontWeight: 600,
                      cursor: 'pointer',
                    }}>Reply</button>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    );
  }

  window.OperatorDashboard = OperatorDashboard;
})();
