'use client';

import {
  BadgeDollarSign,
  Check,
  ChevronDown,
  CircleDollarSign,
  Copy,
  Gem,
  Home,
  Layers3,
  Leaf,
  Monitor,
  Plus,
  RotateCcw,
  Save,
  Sparkles,
  Trash2,
  TrendingUp,
  Type,
  type LucideIcon,
} from 'lucide-react';
import { useEffect, useMemo, useState, type CSSProperties } from 'react';

type Layout = 'horizontal' | 'vertical';
type IconShape = 'rounded' | 'circle' | 'plain';
type IconName = 'home' | 'sparkles' | 'money' | 'growth' | 'gem' | 'leaf';
type TextAlign = 'left' | 'center' | 'right';

type TypographyStyle = {
  font: string;
  size: number;
  weight: number;
  tracking: number;
  color: string;
  offsetX: number;
  offsetY: number;
};

type WordStyle = TypographyStyle & {
  id: string;
  text: string;
  inheritGlobal: boolean;
};

type SloganLineStyle = TypographyStyle & {
  text: string;
};

type SloganSettings = {
  visible: boolean;
  align: TextAlign;
  gap: number;
  lineGap: number;
  heading: SloganLineStyle;
  body: SloganLineStyle;
};

type StudioSettings = {
  layout: Layout;
  gap: number;
  logoOffsetX: number;
  logoOffsetY: number;
  canvasColor: string;
  icon: IconName;
  iconShape: IconShape;
  iconColor: string;
  iconBackground: string;
  iconSize: number;
  iconGap: number;
  globalStyle: TypographyStyle;
  words: WordStyle[];
  slogan: SloganSettings;
};

type LegacyWordStyle = TypographyStyle & { text: string };
type LegacyStudioSettings = Omit<StudioSettings, 'globalStyle' | 'words' | 'slogan' | 'logoOffsetX' | 'logoOffsetY'> & {
  first: LegacyWordStyle;
  second: LegacyWordStyle;
};

type SavedCombination = {
  id: string;
  name: string;
  savedAt: string;
  settings: StudioSettings;
};

const STORAGE_KEYS = {
  draft: 'logo-studio:draft:v2',
  combinations: 'logo-studio:combinations:v2',
  legacyDraft: 'logo-studio:draft:v1',
  legacyCombinations: 'logo-studio:combinations:v1',
};

const fontOptions = [
  { label: '프리텐다드', family: 'Pretendard, sans-serif', source: '눈누' },
  { label: '페이퍼로지', family: 'Paperlogy, sans-serif', source: '눈누' },
  { label: 'G마켓 산스', family: 'Gmarket Sans, sans-serif', source: '눈누' },
  { label: '나눔스퀘어', family: 'Nanum Square, sans-serif', source: '눈누' },
  { label: '검은고딕', family: 'Black Han Sans, sans-serif', source: 'Google' },
  { label: '주아', family: 'Jua, sans-serif', source: 'Google' },
  { label: '고운돋움', family: 'Gowun Dodum, sans-serif', source: 'Google' },
  { label: '송명', family: 'Song Myung, serif', source: 'Google' },
];

const iconOptions: { name: IconName; label: string; Icon: LucideIcon }[] = [
  { name: 'home', label: '홈', Icon: Home },
  { name: 'sparkles', label: '반짝임', Icon: Sparkles },
  { name: 'money', label: '머니', Icon: CircleDollarSign },
  { name: 'growth', label: '성장', Icon: TrendingUp },
  { name: 'gem', label: '프리미엄', Icon: Gem },
  { name: 'leaf', label: '라이프', Icon: Leaf },
];

const palettes = [
  { name: 'Happy blue', icon: '#FFFFFF', background: '#2563EB', first: '#172033', second: '#2563EB' },
  { name: 'Soft coral', icon: '#FFFFFF', background: '#F26B5E', first: '#2C201E', second: '#F26B5E' },
  { name: 'Forest', icon: '#F7FFFC', background: '#16856A', first: '#183129', second: '#16856A' },
  { name: 'Royal', icon: '#FFF9E8', background: '#6D28D9', first: '#24133F', second: '#6D28D9' },
  { name: 'Mono', icon: '#FFFFFF', background: '#17191D', first: '#17191D', second: '#5E6673' },
];

const defaultSettings: StudioSettings = {
  layout: 'horizontal',
  gap: 10,
  logoOffsetX: 0,
  logoOffsetY: 0,
  canvasColor: '#FFFFFF',
  icon: 'home',
  iconShape: 'rounded',
  iconColor: '#FFFFFF',
  iconBackground: '#2563EB',
  iconSize: 68,
  iconGap: 20,
  globalStyle: {
    font: 'Paperlogy, sans-serif',
    size: 48,
    weight: 700,
    tracking: -2,
    color: '#172033',
    offsetX: 0,
    offsetY: 0,
  },
  words: [
    {
      id: 'word-1',
      text: '버킷',
      inheritGlobal: true,
      font: 'Paperlogy, sans-serif',
      size: 48,
      weight: 700,
      tracking: -2,
      color: '#172033',
      offsetX: 0,
      offsetY: 0,
    },
    {
      id: 'word-2',
      text: 'LAB',
      inheritGlobal: false,
      font: 'Paperlogy, sans-serif',
      size: 48,
      weight: 700,
      tracking: -2,
      color: '#2563EB',
      offsetX: 0,
      offsetY: 0,
    },
  ],
  slogan: {
    visible: true,
    align: 'center',
    gap: 24,
    lineGap: 7,
    heading: {
      text: 'Bukket Changers',
      font: 'Pretendard, sans-serif',
      size: 20,
      weight: 700,
      tracking: -0.3,
      color: '#172033',
      offsetX: 0,
      offsetY: 0,
    },
    body: {
      text: 'AI, AI Search 및 AX 교육의 판도를 바꿉니다.',
      font: 'Pretendard, sans-serif',
      size: 15,
      weight: 400,
      tracking: -0.1,
      color: '#667085',
      offsetX: 0,
      offsetY: 0,
    },
  },
};

function isTypographyStyle(value: unknown): value is TypographyStyle {
  if (!value || typeof value !== 'object') return false;
  const item = value as Partial<TypographyStyle>;
  return (
    typeof item.font === 'string' &&
    typeof item.size === 'number' &&
    typeof item.weight === 'number' &&
    typeof item.tracking === 'number' &&
    typeof item.color === 'string' &&
    typeof item.offsetX === 'number' &&
    typeof item.offsetY === 'number'
  );
}

function hasBaseSettings(value: unknown): value is Omit<StudioSettings, 'globalStyle' | 'words'> {
  if (!value || typeof value !== 'object') return false;
  const item = value as Partial<StudioSettings>;
  return (
    (item.layout === 'horizontal' || item.layout === 'vertical') &&
    typeof item.gap === 'number' &&
    typeof item.canvasColor === 'string' &&
    iconOptions.some((option) => option.name === item.icon) &&
    (item.iconShape === 'rounded' || item.iconShape === 'circle' || item.iconShape === 'plain') &&
    typeof item.iconColor === 'string' &&
    typeof item.iconBackground === 'string' &&
    typeof item.iconSize === 'number' &&
    typeof item.iconGap === 'number'
  );
}

function isWordStyle(value: unknown): value is WordStyle {
  if (!isTypographyStyle(value)) return false;
  const item = value as Partial<WordStyle>;
  return typeof item.id === 'string' && typeof item.text === 'string' && typeof item.inheritGlobal === 'boolean';
}

function isSloganLineStyle(value: unknown): value is SloganLineStyle {
  return isTypographyStyle(value) && typeof (value as Partial<SloganLineStyle>).text === 'string';
}

function migrateSlogan(value: unknown): SloganSettings {
  if (!value || typeof value !== 'object') return structuredClone(defaultSettings.slogan);
  const item = value as Partial<SloganSettings>;
  if (
    typeof item.visible !== 'boolean' ||
    (item.align !== 'left' && item.align !== 'center' && item.align !== 'right') ||
    typeof item.gap !== 'number' ||
    typeof item.lineGap !== 'number' ||
    !isSloganLineStyle(item.heading) ||
    !isSloganLineStyle(item.body)
  ) return structuredClone(defaultSettings.slogan);

  return {
    visible: item.visible,
    align: item.align,
    gap: item.gap,
    lineGap: item.lineGap,
    heading: { ...item.heading },
    body: { ...item.body },
  };
}

function migrateSettings(value: unknown): StudioSettings | null {
  if (!hasBaseSettings(value)) return null;
  const item = value as Partial<StudioSettings & LegacyStudioSettings>;

  if (isTypographyStyle(item.globalStyle) && Array.isArray(item.words) && item.words.length > 0 && item.words.every(isWordStyle)) {
    return {
      ...defaultSettings,
      ...item,
      globalStyle: { ...defaultSettings.globalStyle, ...item.globalStyle },
      words: item.words.map((word) => ({ ...word })),
      slogan: migrateSlogan(item.slogan),
    } as StudioSettings;
  }

  if (item.first && item.second && isTypographyStyle(item.first) && isTypographyStyle(item.second) && typeof item.first.text === 'string' && typeof item.second.text === 'string') {
    return {
      layout: item.layout!,
      gap: item.gap!,
      logoOffsetX: 0,
      logoOffsetY: 0,
      canvasColor: item.canvasColor!,
      icon: item.icon!,
      iconShape: item.iconShape!,
      iconColor: item.iconColor!,
      iconBackground: item.iconBackground!,
      iconSize: item.iconSize!,
      iconGap: item.iconGap!,
      globalStyle: {
        font: item.first.font,
        size: item.first.size,
        weight: item.first.weight,
        tracking: item.first.tracking,
        color: item.first.color,
        offsetX: item.first.offsetX,
        offsetY: item.first.offsetY,
      },
      words: [
        { id: 'legacy-word-1', inheritGlobal: true, ...item.first },
        { id: 'legacy-word-2', inheritGlobal: false, ...item.second },
      ],
      slogan: structuredClone(defaultSettings.slogan),
    };
  }

  return null;
}

function migrateCombination(value: unknown): SavedCombination | null {
  if (!value || typeof value !== 'object') return null;
  const item = value as Partial<SavedCombination>;
  const settings = migrateSettings(item.settings);
  if (!settings || typeof item.id !== 'string' || typeof item.name !== 'string' || typeof item.savedAt !== 'string') return null;
  return { id: item.id, name: item.name, savedAt: item.savedAt, settings };
}

function readStorage<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

function writeStorage(key: string, value: unknown) {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // The editor remains usable if storage is unavailable.
  }
}

function hexToRgba(hex: string, alpha: number) {
  const value = hex.replace('#', '');
  const r = Number.parseInt(value.slice(0, 2), 16);
  const g = Number.parseInt(value.slice(2, 4), 16);
  const b = Number.parseInt(value.slice(4, 6), 16);
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}

function LogoMark({ settings, compact = false }: { settings: StudioSettings; compact?: boolean }) {
  const Icon = iconOptions.find((option) => option.name === settings.icon)?.Icon ?? Home;
  const size = compact ? 34 : settings.iconSize;
  return (
    <span
      className={`logo-mark shape-${settings.iconShape}`}
      style={{
        width: size,
        height: size,
        color: settings.iconColor,
        background: settings.iconShape === 'plain' ? 'transparent' : settings.iconBackground,
      }}
      aria-hidden="true"
    >
      <Icon size={compact ? 20 : Math.round(settings.iconSize * 0.53)} strokeWidth={2.35} />
    </span>
  );
}

function LogoLockup({ settings, compact = false }: { settings: StudioSettings; compact?: boolean }) {
  const wordStyle = (word: WordStyle) => {
    const resolved = word.inheritGlobal ? settings.globalStyle : word;
    return {
      fontFamily: resolved.font,
      fontSize: compact ? Math.max(12, resolved.size * 0.31) : resolved.size,
      fontWeight: resolved.weight,
      letterSpacing: compact ? resolved.tracking * 0.31 : resolved.tracking,
      color: resolved.color,
      transform: compact ? undefined : `translate(${resolved.offsetX}px, ${resolved.offsetY}px)`,
    };
  };

  return (
    <div className={`logo-lockup layout-${settings.layout}${compact ? ' compact' : ''}`} style={{ gap: compact ? 8 : settings.iconGap }}>
      <LogoMark settings={settings} compact={compact} />
      <div className="logo-words" style={{ gap: compact ? 2 : settings.gap }}>
        {settings.words.map((word) => <span key={word.id} style={wordStyle(word)}>{word.text}</span>)}
      </div>
    </div>
  );
}

function SloganBlock({ slogan, compact = false }: { slogan: SloganSettings; compact?: boolean }) {
  const lineStyle = (line: SloganLineStyle, scale: number) => ({
    fontFamily: line.font,
    fontSize: compact ? Math.max(7, line.size * scale) : line.size,
    fontWeight: line.weight,
    letterSpacing: compact ? line.tracking * scale : line.tracking,
    color: line.color,
    transform: compact ? undefined : `translate(${line.offsetX}px, ${line.offsetY}px)`,
  });

  return (
    <div
      className={`slogan-block${compact ? ' compact' : ''}`}
      style={{ textAlign: slogan.align, gap: compact ? 2 : slogan.lineGap }}
      aria-label="로고 슬로건"
    >
      {slogan.heading.text.trim() && <strong style={lineStyle(slogan.heading, 0.42)}>{slogan.heading.text}</strong>}
      {slogan.body.text.trim() && <span style={lineStyle(slogan.body, 0.46)}>{slogan.body.text}</span>}
    </div>
  );
}

function LogoComposition({ settings, compact = false }: { settings: StudioSettings; compact?: boolean }) {
  return (
    <div
      className={`brand-composition${compact ? ' compact' : ''}`}
      style={{
        gap: compact ? 5 : settings.slogan.gap,
        '--logo-offset-x': `${compact ? 0 : settings.logoOffsetX}px`,
        '--logo-offset-y': `${compact ? 0 : settings.logoOffsetY}px`,
      } as CSSProperties}
    >
      <LogoLockup settings={settings} compact={compact} />
      {settings.slogan.visible && <SloganBlock slogan={settings.slogan} compact={compact} />}
    </div>
  );
}

function SegmentedControl({ value, onChange }: { value: Layout; onChange: (value: Layout) => void }) {
  return (
    <div className="segmented" role="group" aria-label="텍스트 배치">
      <button type="button" className={value === 'horizontal' ? 'active' : ''} onClick={() => onChange('horizontal')}>가로 배치</button>
      <button type="button" className={value === 'vertical' ? 'active' : ''} onClick={() => onChange('vertical')}>세로 배치</button>
    </div>
  );
}

function RangeField({
  label,
  value,
  min,
  max,
  step = 1,
  suffix = '',
  disabled = false,
  onChange,
}: {
  label: string;
  value: number;
  min: number;
  max: number;
  step?: number;
  suffix?: string;
  disabled?: boolean;
  onChange: (value: number) => void;
}) {
  return (
    <label className={`range-field${disabled ? ' disabled' : ''}`}>
      <span>
        {label}
        <output>{value > 0 && min < 0 ? '+' : ''}{value}{suffix}</output>
      </span>
      <input type="range" min={min} max={max} step={step} value={value} disabled={disabled} onChange={(event) => onChange(Number(event.target.value))} />
    </label>
  );
}

function ColorField({ label, value, disabled = false, onChange }: { label: string; value: string; disabled?: boolean; onChange: (value: string) => void }) {
  return (
    <label className={`color-field${disabled ? ' disabled' : ''}`}>
      <span>{label}</span>
      <span className="color-value">
        <input type="color" value={value} disabled={disabled} onChange={(event) => onChange(event.target.value)} />
        <output>{value.toUpperCase()}</output>
      </span>
    </label>
  );
}

function TypographyFields({
  value,
  disabled = false,
  sizeMin = 24,
  sizeMax = 86,
  trackingStep = 0.5,
  onChange,
}: {
  value: TypographyStyle;
  disabled?: boolean;
  sizeMin?: number;
  sizeMax?: number;
  trackingStep?: number;
  onChange: (value: TypographyStyle) => void;
}) {
  const set = <K extends keyof TypographyStyle>(key: K, next: TypographyStyle[K]) => onChange({ ...value, [key]: next });
  return (
    <div className={`typography-fields${disabled ? ' disabled' : ''}`}>
      <label className="select-field">
        <span>글꼴</span>
        <select value={value.font} disabled={disabled} onChange={(event) => set('font', event.target.value)}>
          {fontOptions.map((font) => <option key={font.family} value={font.family}>{font.label} · {font.source}</option>)}
        </select>
      </label>
      <div className="field-grid two">
        <RangeField label="크기" value={value.size} min={sizeMin} max={sizeMax} suffix="px" disabled={disabled} onChange={(next) => set('size', next)} />
        <RangeField label="굵기" value={value.weight} min={300} max={900} step={100} disabled={disabled} onChange={(next) => set('weight', next)} />
      </div>
      <RangeField label="자간" value={value.tracking} min={-6} max={12} step={trackingStep} suffix="px" disabled={disabled} onChange={(next) => set('tracking', next)} />
      <div className="field-grid two">
        <RangeField label="가로 오프셋" value={value.offsetX} min={-60} max={60} suffix="px" disabled={disabled} onChange={(next) => set('offsetX', next)} />
        <RangeField label="세로 오프셋" value={value.offsetY} min={-40} max={40} suffix="px" disabled={disabled} onChange={(next) => set('offsetY', next)} />
      </div>
      <ColorField label="글자 색상" value={value.color} disabled={disabled} onChange={(next) => set('color', next)} />
    </div>
  );
}

function GlobalStyleEditor({ style, onChange }: { style: TypographyStyle; onChange: (style: TypographyStyle) => void }) {
  return (
    <details className="control-section global-style-editor" open>
      <summary>
        <span className="section-index all">ALL</span>
        <span><strong>전체 텍스트 속성</strong><small>상위 속성을 따르는 단어에 적용</small></span>
        <ChevronDown size={16} aria-hidden="true" />
      </summary>
      <div className="section-content">
        <p className="inherit-help">글꼴, 크기, 굵기, 자간, 색상과 오프셋을 한 번에 조절합니다.</p>
        <TypographyFields value={style} onChange={onChange} />
      </div>
    </details>
  );
}

function SloganEditor({ slogan, onChange }: { slogan: SloganSettings; onChange: (slogan: SloganSettings) => void }) {
  const set = <K extends keyof SloganSettings>(key: K, value: SloganSettings[K]) => onChange({ ...slogan, [key]: value });
  return (
    <details className="control-section slogan-editor" open>
      <summary>
        <span className="section-index slogan">SUB</span>
        <span><strong>슬로건</strong><small>로고 아래 제목과 설명</small></span>
        <ChevronDown size={16} aria-hidden="true" />
      </summary>
      <div className="section-content">
        <label className="inherit-toggle slogan-toggle">
          <input type="checkbox" checked={slogan.visible} onChange={(event) => set('visible', event.target.checked)} />
          <span><strong>슬로건 표시</strong><small>로고 아래에 슬로건 제목과 설명을 표시합니다.</small></span>
        </label>

        <div className={`slogan-fields${slogan.visible ? '' : ' disabled'}`}>
          <div className="slogan-layout-controls">
            <label>텍스트 정렬</label>
            <div className="segmented" role="group" aria-label="슬로건 정렬">
              {([['left', '왼쪽'], ['center', '가운데'], ['right', '오른쪽']] as const).map(([value, label]) => (
                <button key={value} type="button" className={slogan.align === value ? 'active' : ''} aria-pressed={slogan.align === value} disabled={!slogan.visible} onClick={() => set('align', value)}>{label}</button>
              ))}
            </div>
          </div>
          <div className="field-grid two">
            <RangeField label="로고와 간격" value={slogan.gap} min={8} max={64} suffix="px" disabled={!slogan.visible} onChange={(value) => set('gap', value)} />
            <RangeField label="줄 간격" value={slogan.lineGap} min={0} max={24} suffix="px" disabled={!slogan.visible} onChange={(value) => set('lineGap', value)} />
          </div>

          <div className="slogan-line-editor">
            <div className="slogan-line-heading"><strong>슬로건 제목</strong><span>짧은 영문·브랜드 문구</span></div>
            <label className="text-field"><span>텍스트</span><input value={slogan.heading.text} maxLength={40} disabled={!slogan.visible} onChange={(event) => set('heading', { ...slogan.heading, text: event.target.value })} /></label>
            <TypographyFields value={slogan.heading} sizeMin={12} sizeMax={36} trackingStep={0.1} disabled={!slogan.visible} onChange={(heading) => set('heading', { ...slogan.heading, ...heading })} />
          </div>

          <div className="slogan-line-editor">
            <div className="slogan-line-heading"><strong>설명 본문</strong><span>본문에 자주 쓰는 글씨체 권장</span></div>
            <label className="text-field textarea-field"><span>텍스트</span><textarea value={slogan.body.text} rows={2} maxLength={100} disabled={!slogan.visible} onChange={(event) => set('body', { ...slogan.body, text: event.target.value })} /></label>
            <TypographyFields value={slogan.body} sizeMin={10} sizeMax={28} trackingStep={0.1} disabled={!slogan.visible} onChange={(body) => set('body', { ...slogan.body, ...body })} />
          </div>
        </div>
      </div>
    </details>
  );
}

function WordEditor({
  index,
  word,
  globalStyle,
  canRemove,
  onChange,
  onToggleInheritance,
  onRemove,
}: {
  index: number;
  word: WordStyle;
  globalStyle: TypographyStyle;
  canRemove: boolean;
  onChange: (word: WordStyle) => void;
  onToggleInheritance: (checked: boolean) => void;
  onRemove: () => void;
}) {
  const set = <K extends keyof WordStyle>(key: K, value: WordStyle[K]) => onChange({ ...word, [key]: value });
  const resolvedStyle = word.inheritGlobal ? globalStyle : word;
  return (
    <details className="control-section word-editor" open={index === 0}>
      <summary>
        <span className="section-index">{String(index + 1).padStart(2, '0')}</span>
        <span><strong>{index + 1}번째 단어</strong><small>{word.text}</small></span>
        <ChevronDown size={16} aria-hidden="true" />
      </summary>
      <div className="section-content">
        <label className="text-field"><span>텍스트</span><input value={word.text} maxLength={12} onChange={(event) => set('text', event.target.value)} /></label>
        <label className="inherit-toggle">
          <input type="checkbox" checked={word.inheritGlobal} onChange={(event) => onToggleInheritance(event.target.checked)} />
          <span><strong>상위 속성을 따름</strong><small>{word.inheritGlobal ? '전체 텍스트 속성이 그대로 적용됩니다.' : '이 단어의 속성을 개별 조절합니다.'}</small></span>
        </label>
        <TypographyFields value={resolvedStyle} disabled={word.inheritGlobal} onChange={(next) => onChange({ ...word, ...next })} />
        <button type="button" className="remove-word-button" disabled={!canRemove} onClick={onRemove}><Trash2 size={14} /> 이 단어 삭제</button>
      </div>
    </details>
  );
}

export default function HomePage() {
  const [settings, setSettings] = useState<StudioSettings>(defaultSettings);
  const [saved, setSaved] = useState<SavedCombination[]>([]);
  const [activeId, setActiveId] = useState<string | null>(null);
  const [ready, setReady] = useState(false);
  const [notice, setNotice] = useState('');

  useEffect(() => {
    const currentDraft = readStorage<unknown>(STORAGE_KEYS.draft, null);
    const legacyDraft = readStorage<unknown>(STORAGE_KEYS.legacyDraft, null);
    const restoredDraft = migrateSettings(currentDraft) ?? migrateSettings(legacyDraft);
    const currentCombinations = readStorage<unknown>(STORAGE_KEYS.combinations, null);
    const legacyCombinations = readStorage<unknown>(STORAGE_KEYS.legacyCombinations, []);
    const rawCombinations = Array.isArray(currentCombinations) ? currentCombinations : legacyCombinations;
    const restoredCombinations = Array.isArray(rawCombinations)
      ? rawCombinations.map(migrateCombination).filter((item): item is SavedCombination => item !== null)
      : [];
    const frame = window.requestAnimationFrame(() => {
      if (restoredDraft) setSettings(restoredDraft);
      setSaved(restoredCombinations);
      writeStorage(STORAGE_KEYS.combinations, restoredCombinations);
      setReady(true);
    });
    return () => window.cancelAnimationFrame(frame);
  }, []);

  useEffect(() => {
    if (ready) writeStorage(STORAGE_KEYS.draft, settings);
  }, [ready, settings]);

  const activeIcon = iconOptions.find((option) => option.name === settings.icon)?.label ?? '';
  const title = useMemo(() => settings.words.map((word) => word.text.trim()).filter(Boolean).join(' '), [settings.words]);
  const updateWord = (id: string, word: WordStyle) => setSettings((current) => ({
    ...current,
    words: current.words.map((item) => item.id === id ? word : item),
  }));
  const update = <K extends keyof StudioSettings>(key: K, value: StudioSettings[K]) => setSettings((current) => ({ ...current, [key]: value }));

  function flash(message: string) {
    setNotice(message);
    window.setTimeout(() => setNotice(''), 1800);
  }

  function saveCombination() {
    const timestamp = new Date().toISOString();
    if (activeId) {
      const next = saved.map((item) => item.id === activeId ? { ...item, name: title || item.name, savedAt: timestamp, settings } : item);
      setSaved(next);
      writeStorage(STORAGE_KEYS.combinations, next);
      flash('선택한 조합을 업데이트했습니다.');
      return;
    }
    const item: SavedCombination = {
      id: window.crypto.randomUUID(),
      name: title || `로고 조합 ${saved.length + 1}`,
      savedAt: timestamp,
      settings: structuredClone(settings),
    };
    const next = [item, ...saved];
    setSaved(next);
    setActiveId(item.id);
    writeStorage(STORAGE_KEYS.combinations, next);
    flash('새 조합으로 저장했습니다.');
  }

  function duplicateCurrent() {
    setActiveId(null);
    flash('현재 설정으로 새 조합을 시작합니다.');
  }

  function loadCombination(item: SavedCombination) {
    setSettings(structuredClone(item.settings));
    setActiveId(item.id);
    flash(`${item.name} 조합을 불러왔습니다.`);
  }

  function deleteCombination(id: string) {
    const next = saved.filter((item) => item.id !== id);
    setSaved(next);
    if (activeId === id) setActiveId(null);
    writeStorage(STORAGE_KEYS.combinations, next);
  }

  async function copySettings() {
    try {
      await window.navigator.clipboard.writeText(JSON.stringify(settings, null, 2));
      flash('설정값을 클립보드에 복사했습니다.');
    } catch {
      flash('설정값을 복사하지 못했습니다.');
    }
  }

  function resetSettings() {
    setSettings(structuredClone(defaultSettings));
    setActiveId(null);
    flash('기본 설정으로 되돌렸습니다.');
  }

  function addWord() {
    const nextIndex = settings.words.length + 1;
    const word: WordStyle = {
      id: window.crypto.randomUUID(),
      text: `새단어${nextIndex}`,
      inheritGlobal: true,
      ...settings.globalStyle,
    };
    setSettings((current) => ({ ...current, words: [...current.words, word] }));
    flash(`${nextIndex}번째 단어를 추가했습니다.`);
  }

  function removeWord(id: string) {
    if (settings.words.length <= 1) {
      flash('로고에는 단어가 하나 이상 필요합니다.');
      return;
    }
    setSettings((current) => ({ ...current, words: current.words.filter((word) => word.id !== id) }));
  }

  return (
    <main className="studio-shell">
      <header className="app-header entrance entrance-1">
        <div className="app-identity">
          <span className="app-symbol"><Layers3 size={18} strokeWidth={2.4} /></span>
          <div><h1>로고 스튜디오</h1><p>다단어 로고 · 로컬 작업공간</p></div>
        </div>
        <div className="header-status">
          <span className="autosave"><Check size={14} /> 이 기기에 자동 저장</span>
          <button type="button" className="button secondary icon-button" onClick={resetSettings} aria-label="기본값으로 초기화" title="기본값으로 초기화"><RotateCcw size={17} /></button>
          <button type="button" className="button secondary" onClick={duplicateCurrent}><Plus size={16} /> 새 조합</button>
          <button type="button" className="button primary" onClick={saveCombination}><Save size={16} /> 조합 저장</button>
        </div>
      </header>

      <div className="studio-layout">
        <aside className="controls-panel entrance entrance-2" aria-label="로고 속성 편집">
          <div className="panel-heading"><span><Type size={15} /> EDITOR</span><h2>로고 구성</h2><p>아이콘과 여러 단어의 모양을 각각 조절합니다.</p></div>
          <div className="layout-control">
            <label>전체 배치</label>
            <SegmentedControl value={settings.layout} onChange={(value) => update('layout', value)} />
            <div className="layout-ranges">
              <RangeField label="단어 간격" value={settings.gap} min={0} max={40} suffix="px" onChange={(value) => update('gap', value)} />
              <div className="field-grid two">
                <RangeField label="로고 가로 위치" value={settings.logoOffsetX} min={-120} max={120} suffix="px" onChange={(value) => update('logoOffsetX', value)} />
                <RangeField label="로고 세로 위치" value={settings.logoOffsetY} min={-80} max={80} suffix="px" onChange={(value) => update('logoOffsetY', value)} />
              </div>
            </div>
          </div>

          <details className="control-section" open>
            <summary>
              <span className="section-index">00</span>
              <span><strong>아이콘</strong><small>{activeIcon} · {settings.iconShape === 'rounded' ? '둥근 사각형' : settings.iconShape === 'circle' ? '원형' : '배경 없음'}</small></span>
              <ChevronDown size={16} aria-hidden="true" />
            </summary>
            <div className="section-content">
              <div className="icon-grid" role="group" aria-label="아이콘 선택">
                {iconOptions.map(({ name, label, Icon }) => (
                  <button key={name} type="button" className={settings.icon === name ? 'active' : ''} onClick={() => update('icon', name)} aria-pressed={settings.icon === name} title={label}><Icon size={21} /><span>{label}</span></button>
                ))}
              </div>
              <div className="segmented shape-control" role="group" aria-label="아이콘 배경 모양">
                {([['rounded', '라운드'], ['circle', '원형'], ['plain', '없음']] as const).map(([value, label]) => <button key={value} type="button" className={settings.iconShape === value ? 'active' : ''} onClick={() => update('iconShape', value)}>{label}</button>)}
              </div>
              <div className="field-grid two">
                <RangeField label="아이콘 크기" value={settings.iconSize} min={36} max={112} suffix="px" onChange={(value) => update('iconSize', value)} />
                <RangeField label="아이콘 간격" value={settings.iconGap} min={0} max={56} suffix="px" onChange={(value) => update('iconGap', value)} />
              </div>
              <div className="field-grid two">
                <ColorField label="아이콘" value={settings.iconColor} onChange={(value) => update('iconColor', value)} />
                <ColorField label="배경" value={settings.iconBackground} onChange={(value) => update('iconBackground', value)} />
              </div>
            </div>
          </details>

          <GlobalStyleEditor style={settings.globalStyle} onChange={(style) => update('globalStyle', style)} />
          <SloganEditor slogan={settings.slogan} onChange={(slogan) => update('slogan', slogan)} />

          {settings.words.map((word, index) => (
            <WordEditor
              key={word.id}
              index={index}
              word={word}
              globalStyle={settings.globalStyle}
              canRemove={settings.words.length > 1}
              onChange={(next) => updateWord(word.id, next)}
              onToggleInheritance={(checked) => updateWord(word.id, { ...word, inheritGlobal: checked })}
              onRemove={() => removeWord(word.id)}
            />
          ))}
          <div className="add-word-area">
            <button type="button" className="add-word-button" onClick={addWord}><Plus size={15} /> 단어 추가</button>
            <span>현재 {settings.words.length}개</span>
          </div>
        </aside>

        <section className="preview-stage entrance entrance-3" aria-label="로고 실시간 미리보기">
          <div className="stage-toolbar">
            <div><span className="live-dot" /><strong>실시간 미리보기</strong><small>100%</small></div>
            <div><button type="button" className="toolbar-button" onClick={copySettings}><Copy size={15} /> 설정 복사</button><ColorField label="캔버스" value={settings.canvasColor} onChange={(value) => update('canvasColor', value)} /></div>
          </div>
          <div className="canvas-wrap">
            <div className="logo-canvas" style={{ backgroundColor: settings.canvasColor, backgroundImage: `radial-gradient(${hexToRgba(settings.globalStyle.color, 0.11)} 0.8px, transparent 0.8px)` }}>
              <div className="canvas-rulers" aria-hidden="true"><span /><span /></div>
              <LogoComposition settings={settings} />
              <span className="canvas-size">1200 × 600</span>
            </div>
          </div>
          <div className="palette-strip" aria-label="추천 색상 조합">
            <div><strong>색상 조합</strong><span>빠르게 비교해보세요</span></div>
            {palettes.map((palette) => {
              const firstWord = settings.words[0];
              const secondWord = settings.words[1];
              const firstColor = firstWord ? (firstWord.inheritGlobal ? settings.globalStyle.color : firstWord.color) : settings.globalStyle.color;
              const secondColor = secondWord ? (secondWord.inheritGlobal ? settings.globalStyle.color : secondWord.color) : palette.second;
              const isActive = settings.iconBackground === palette.background && firstColor === palette.first && secondColor === palette.second;
              return (
                <button key={palette.name} type="button" className={isActive ? 'active' : ''} aria-label={`${palette.name} 적용`} aria-pressed={isActive} onClick={() => setSettings((current) => ({
                  ...current,
                  iconColor: palette.icon,
                  iconBackground: palette.background,
                  globalStyle: { ...current.globalStyle, color: palette.first },
                  words: current.words.map((word, index) => word.inheritGlobal ? word : { ...word, color: index === 0 ? palette.first : palette.second }),
                }))}>
                  <i style={{ background: palette.background }} /><i style={{ background: palette.first }} /><i style={{ background: palette.second }} /><span>{palette.name}</span>
                </button>
              );
            })}
          </div>
          <div className="next-step-note"><Monitor size={17} /><span><strong>다음 단계</strong> 헤더, 파비콘, 검색결과, 앱 아이콘 미리보기를 이 작업공간에 추가합니다.</span></div>
        </section>

        <aside className="saved-panel entrance entrance-4" aria-label="저장된 조합">
          <div className="saved-heading"><div><span>SAVED</span><h2>저장된 조합</h2></div><b>{saved.length}</b></div>
          <p className="saved-description">저장한 조합은 이 브라우저에만 보관됩니다.</p>
          {saved.length === 0 ? (
            <div className="empty-saved"><span><Save size={20} /></span><strong>아직 저장된 조합이 없어요</strong><p>마음에 드는 조합을 만든 뒤 상단의 ‘조합 저장’을 눌러주세요.</p></div>
          ) : (
            <div className="saved-list">
              {saved.map((item) => (
                <article key={item.id} className={activeId === item.id ? 'active' : ''}>
                  <button type="button" className="saved-preview" onClick={() => loadCombination(item)}><LogoComposition settings={item.settings} compact /></button>
                  <div>
                    <button type="button" className="saved-name" onClick={() => loadCombination(item)}><strong>{item.name}</strong><small>{new Intl.DateTimeFormat('ko-KR', { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' }).format(new Date(item.savedAt))}</small></button>
                    <button type="button" className="delete-button" onClick={() => deleteCombination(item.id)} aria-label={`${item.name} 삭제`}><Trash2 size={14} /></button>
                  </div>
                </article>
              ))}
            </div>
          )}
          <div className="storage-note"><BadgeDollarSign size={16} /><span>서버 저장으로 이전할 수 있도록 조합 데이터와 편집 상태를 분리해 저장합니다.</span></div>
        </aside>
      </div>

      <div className={`toast ${notice ? 'show' : ''}`} role="status" aria-live="polite">{notice}</div>
    </main>
  );
}
