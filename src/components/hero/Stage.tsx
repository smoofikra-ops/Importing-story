/* Original vector illustrations of the four story scenes. Illustrative only. */
const INK = '#0f2c25', PAPER = '#f6f4ec', SAND = '#d8b77a', LINE = '#4e7d6c';

/** Isometric carton. (x,y) is the top corner of the lid, s the half width. */
function Carton({ x, y, s = 40, h = 40 }: { x: number; y: number; s?: number; h?: number }) {
  const v = s / 2;
  return (
    <g stroke={INK} strokeWidth="1.5" strokeLinejoin="round">
      <path d={`M${x} ${y}l${s} ${v}l${-s} ${v}l${-s} ${-v}z`} fill="#e9d3a8" />
      <path d={`M${x - s} ${y + v}l${s} ${v}v${h}l${-s} ${-v}z`} fill="#c79f62" />
      <path d={`M${x + s} ${y + v}l${-s} ${v}v${h}l${s} ${-v}z`} fill="#dbb87d" />
      <path d={`M${x - s / 2} ${y + v / 2}l${s} ${v}v${h * 0.35}`} fill="none" stroke={PAPER} strokeWidth={s / 7} opacity=".75" />
    </g>
  );
}

const Label = ({ x, y, children, size = 20, color = PAPER, weight = 500 }: { x: number; y: number; children: string; size?: number; color?: string; weight?: number }) => (
  <text x={x} y={y} textAnchor="middle" direction="rtl" fontSize={size} fontWeight={weight} fill={color}>{children}</text>
);

function Idea() {
  return (
    <>
      <g className="up">
        <g transform="rotate(-3 300 240)">
          <rect x="155" y="70" width="290" height="340" rx="4" fill={PAPER} />
          <Label x={300} y={112} color={INK} weight={700} size={22}>بطاقة طلب منتج</Label>
          <path d="M185 132h230" stroke="#cfd4c6" />
          <g fill="none" stroke={INK} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
            <path className="draw" pathLength="1" style={{ ['--d' as string]: '.3s' }} d="M276 168h48v26c0 10 22 18 22 40v70c0 8-6 14-14 14h-64c-8 0-14-6-14-14v-70c0-22 22-30 22-40z" />
            <path className="draw" pathLength="1" style={{ ['--d' as string]: '.9s' }} d="M254 248h92M254 284h92" />
          </g>
          <g stroke="#c3c9ba" strokeWidth="7" strokeLinecap="round">
            <path d="M215 346h170M245 368h140M275 390h110" />
          </g>
        </g>
      </g>
      <g className="lens">
        <circle cx="352" cy="262" r="52" fill="rgb(216 183 122 / .16)" stroke={SAND} strokeWidth="9" />
        <path d="M390 301l46 48" stroke={SAND} strokeWidth="15" strokeLinecap="round" />
      </g>
      {['صورة', 'رابط', 'مواصفات'].map((t, i) => (
        <g key={t} className="up" style={{ ['--d' as string]: `${0.8 + i * 0.15}s` }}>
          <rect x={392 - i * 148} y="434" width="120" height="40" rx="4" fill="none" stroke={LINE} />
          <Label x={452 - i * 148} y={461}>{t}</Label>
        </g>
      ))}
    </>
  );
}

function Sources() {
  const node = (x: number, y: number, t: string, d: string) => (
    <g className="up" style={{ ['--d' as string]: d }}>
      <circle cx={x} cy={y} r="11" fill={SAND} />
      <circle cx={x} cy={y} r="23" fill="none" stroke={SAND} opacity=".4" />
      <Label x={x} y={y - 38} weight={700}>{t}</Label>
    </g>
  );
  return (
    <>
      <g fill="none" stroke={LINE} opacity=".35">
        {[70, 130, 190, 250].map(r => <circle key={r} cx="300" cy="300" r={r} />)}
        <path d="M300 50v500M50 300h500" />
      </g>
      <g fill="none" stroke={SAND} strokeWidth="2.5">
        <path className="draw" pathLength="1" d="M490 150C440 150 360 190 316 282" />
        <path className="draw" pathLength="1" style={{ ['--d' as string]: '.35s' }} d="M112 138C150 150 250 190 285 282" />
        <path className="draw" pathLength="1" style={{ ['--d' as string]: '.7s' }} d="M135 408C190 420 250 380 275 340" />
      </g>
      {node(490, 150, 'الصين', '0s')}
      {node(112, 138, 'أسواق دولية', '.35s')}
      {node(135, 408, 'موردون محليون', '.7s')}
      <g className="up" style={{ ['--d' as string]: '1s' }}>
        <Carton x={300} y={262} s={46} h={46} />
        <Label x={300} y={392} size={24} weight={700} color={SAND}>طلبك</Label>
      </g>
    </>
  );
}

function Prepare() {
  return (
    <>
      <path d="M40 300h520" stroke={LINE} strokeWidth="14" strokeLinecap="round" />
      <g stroke={PAPER} strokeWidth="3" opacity=".45">{Array.from({ length: 13 }, (_, i) => <circle key={i} cx={52 + i * 41.5} cy="300" r="4" fill="none" />)}</g>
      {[480, 300, 130].map((x, i) => (
        <g key={x} className="up" style={{ ['--d' as string]: `${i * 0.2}s` }}><Carton x={x} y={198} s={48} h={48} /></g>
      ))}
      <g className="scan"><path d="M232 232h136" stroke="#9fe0c4" strokeWidth="4" strokeLinecap="round" /></g>
      <path d="M232 180v-18h22M368 180v-18h-22M232 290v-4M368 290v-4" fill="none" stroke="#9fe0c4" strokeWidth="3" />
      <Label x={480} y={340}>تجهيز</Label><Label x={300} y={340}>فحص</Label><Label x={130} y={340}>تغليف</Label>
      <path d="M40 452h520" stroke={LINE} strokeDasharray="10 10" />
      <g className="drive">
        <rect x="190" y="372" width="150" height="62" rx="4" fill={PAPER} />
        <path d="M190 390h-42l-26 24v20h68z" fill={SAND} />
        <path d="M148 397h30v16h-49z" fill={INK} />
        {[154, 220, 310].map(cx => <g key={cx}><circle cx={cx} cy="436" r="16" fill={INK} stroke={PAPER} strokeWidth="4" /></g>)}
        <Label x={265} y={411} color={INK} weight={700}>شحن وتوصيل</Label>
      </g>
    </>
  );
}

function Growth() {
  return (
    <>
      <g className="up">
        <path d="M80 92h440l20 44H60z" fill={SAND} />
        {Array.from({ length: 8 }, (_, i) => <path key={i} d={`M${60 + i * 60} 136a30 22 0 0 0 60 0z`} fill={i % 2 ? PAPER : SAND} />)}
        <path d="M84 158v292M516 158v292M60 450h480" stroke={PAPER} strokeWidth="6" />
        <path d="M84 270h432M84 360h432" stroke={LINE} strokeWidth="8" />
      </g>
      {[[440, 198], [350, 198], [440, 288], [350, 288], [260, 288], [440, 378], [350, 378], [260, 378], [170, 378]].map(([x, y], i) => (
        <g key={i} className="up" style={{ ['--d' as string]: `${0.2 + i * 0.12}s` }}><Carton x={x} y={y} s={32} h={34} /></g>
      ))}
      <path className="draw" pathLength="1" style={{ ['--d' as string]: '.6s' }} d="M112 318l50-30 36 14 62-72" fill="none" stroke="#9fe0c4" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
      <path className="up" style={{ ['--d' as string]: '1.7s' }} d="M236 226l30-4-3 30" fill="none" stroke="#9fe0c4" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
    </>
  );
}

const ART = [Idea, Sources, Prepare, Growth];

export default function Stage({ index, labels }: { index: number; labels: string[] }) {
  return (
    <div className="stage">
      {ART.map((Art, i) => (
        <svg key={i} className={'scene' + (i === index ? ' on' : '')} viewBox="0 0 600 500" role="img" aria-label={`رسم توضيحي: ${labels[i]}`} aria-hidden={i !== index}>
          <Art />
        </svg>
      ))}
    </div>
  );
}
