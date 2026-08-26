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
import { useEffect, useMemo, useState } from 'react';

type Layout = 'horizontal' | 'vertical';
type IconShape = 'rounded' | 'circle' | 'plain';
type IconName = 'home' | 'sparkles' | 'money' | 'growth' | 'gem' | 'leaf';

type WordStyle = {
  text: string;
  font: string;
  size: number;
  weight: number;
  tracking: number;
  color: string;
  offsetX: number;
  offsetY: number;
};

type StudioSettings = {
  layout: Layout;
  gap: number;
  canvasColor: string;
  icon: IconName;
  iconShape: IconShape;
  iconColor: string;
  iconBackground: string;
  iconSize: number;
  iconGap: number;
  first: WordStyle;
  second: WordStyle;
};

type SavedCombination = {
  id: string;
  name: string;
  savedAt: string;
  settings: StudioSettings;
};

const STORAGE_KEYS = {
  draft: 'logo-studio:draft:v1',
  combinations: 'logo-studio:combinations:v1',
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
  canvasColor: '#FFFFFF',
  icon: 'home',
  iconShape: 'rounded',
  iconColor: '#FFFFFF',
  iconBackground: '#2563EB',
  iconSize: 68,
  iconGap: 20,
  first: {
    text: '아임해피',
    font: 'Paperlogy, sans-serif',
    size: 48,
    weight: 700,
    tracking: -2,
    color: '#172033',
    offsetX: 0,
    offsetY: 0,
  },
  second: {
    text: '머니스쿨',
    font: 'Paperlogy, sans-serif',
    size: 48,
    weight: 700,
    tracking: -2,
    color: '#2563EB',
    offsetX: 0,
    offsetY: 0,
  },
};

function isSettings(value: unknown): value is StudioSettings {
  if (!value || typeof value !== 'object') return false;
  const item = value as Partial<StudioSettings>;
  return (
    (item.layout === 'horizontal' || item.layout === 'vertical') &&
    Boolean(item.first?.text) &&
    Boolean(item.second?.text) &&
    iconOptions.some((option) => option.name === item.icon)
  );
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
  const wordStyle = (word: WordStyle) => ({
    fontFamily: word.font,
    fontSize: compact ? Math.max(12, word.size * 0.31) : word.size,
    fontWeight: word.weight,
    letterSpacing: compact ? word.tracking * 0.31 : word.tracking,
    color: word.color,
    transform: compact ? undefined : `translate(${word.offsetX}px, ${word.offsetY}px)`,
  });

  return (
    <div
      className={`logo-lockup layout-${settings.layout}${compact ? ' compact' : ''}`}
      style={{ gap: compact ? 8 : settings.iconGap }}
    >
      <LogoMark settings={settings} compact={compact} />
      <div className="logo-words" style={{ gap: compact ? 2 : settings.gap }}>
        <span style={wordStyle(settings.first)}>{settings.first.text}</span>
        <span style={wordStyle(settings.second)}>{settings.second.text}</span>
      </div>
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
  onChange,
}: {
  label: string;
  value: number;
  min: number;
  max: number;
  step?: number;
  suffix?: string;
  onChange: (value: number) => void;
}) {
  return (
    <label className="range-field">
      <span>
        {label}
        <output>{value > 0 && min < 0 ? '+' : ''}{value}{suffix}</output>
      </span>
      <input type="range" min={min} max={max} step={step} value={value} onChange={(event) => onChange(Number(event.target.value))} />
    </label>
  );
}

function ColorField({ label, value, onChange }: { label: string; value: string; onChange: (value: string) => void }) {
  return (
    <label className="color-field">
      <span>{label}</span>
      <span className="color-value">
        <input type="color" value={value} onChange={(event) => onChange(event.target.value)} />
        <output>{value.toUpperCase()}</output>
      </span>
    </label>
  );
}

function WordEditor({ index, word, onChange }: { index: 1 | 2; word: WordStyle; onChange: (word: WordStyle) => void }) {
  const set = <K extends keyof WordStyle>(key: K, value: WordStyle[K]) => onChange({ ...word, [key]: value });
  return (
    <details className="control-section word-editor" open={index === 1}>
      <summary>
        <span className="section-index">0{index}</span>
        <span><strong>{index === 1 ? '첫 번째 단어' : '두 번째 단어'}</strong><small>{word.text}</small></span>
        <ChevronDown size={16} aria-hidden="true" />
      </summary>
      <div className="section-content">
        <label className="text-field"><span>텍스트</span><input value={word.text} maxLength={12} onChange={(event) => set('text', event.target.value)} /></label>
        <label className="select-field">
          <span>글꼴</span>
          <select value={word.font} onChange={(event) => set('font', event.target.value)}>
            {fontOptions.map((font) => <option key={font.family} value={font.family}>{font.label} · {font.source}</option>)}
          </select>
        </label>
        <div className="field-grid two">
          <RangeField label="크기" value={word.size} min={24} max={86} suffix="px" onChange={(value) => set('size', value)} />
          <RangeField label="굵기" value={word.weight} min={300} max={900} step={100} onChange={(value) => set('weight', value)} />
        </div>
        <RangeField label="자간" value={word.tracking} min={-6} max={12} step={0.5} suffix="px" onChange={(value) => set('tracking', value)} />
        <div className="field-grid two">
          <RangeField label="가로 위치" value={word.offsetX} min={-60} max={60} suffix="px" onChange={(value) => set('offsetX', value)} />
          <RangeField label="세로 위치" value={word.offsetY} min={-40} max={40} suffix="px" onChange={(value) => set('offsetY', value)} />
        </div>
        <ColorField label="글자 색상" value={word.color} onChange={(value) => set('color', value)} />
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
    const draft = readStorage<unknown>(STORAGE_KEYS.draft, null);
    const combinations = readStorage<SavedCombination[]>(STORAGE_KEYS.combinations, []);
    const frame = window.requestAnimationFrame(() => {
      if (isSettings(draft)) setSettings({ ...defaultSettings, ...draft });
      if (Array.isArray(combinations)) setSaved(combinations.filter((item) => isSettings(item.settings)));
      setReady(true);
    });
    return () => window.cancelAnimationFrame(frame);
  }, []);

  useEffect(() => {
    if (ready) writeStorage(STORAGE_KEYS.draft, settings);
  }, [ready, settings]);

  const activeIcon = iconOptions.find((option) => option.name === settings.icon)?.label ?? '';
  const title = useMemo(() => `${settings.first.text} ${settings.second.text}`.trim(), [settings.first.text, settings.second.text]);
  const updateWord = (key: 'first' | 'second', word: WordStyle) => setSettings((current) => ({ ...current, [key]: word }));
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

  return (
    <main className="studio-shell">
      <header className="app-header entrance entrance-1">
        <div className="app-identity">
          <span className="app-symbol"><Layers3 size={18} strokeWidth={2.4} /></span>
          <div><h1>로고 스튜디오</h1><p>두 단어 로고 · 로컬 작업공간</p></div>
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
          <div className="panel-heading"><span><Type size={15} /> EDITOR</span><h2>로고 구성</h2><p>아이콘과 두 단어의 모양을 각각 조절합니다.</p></div>
          <div className="layout-control"><label>단어 배치</label><SegmentedControl value={settings.layout} onChange={(value) => update('layout', value)} /></div>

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

          <WordEditor index={1} word={settings.first} onChange={(word) => updateWord('first', word)} />
          <WordEditor index={2} word={settings.second} onChange={(word) => updateWord('second', word)} />
        </aside>

        <section className="preview-stage entrance entrance-3" aria-label="로고 실시간 미리보기">
          <div className="stage-toolbar">
            <div><span className="live-dot" /><strong>실시간 미리보기</strong><small>100%</small></div>
            <div><button type="button" className="toolbar-button" onClick={copySettings}><Copy size={15} /> 설정 복사</button><ColorField label="캔버스" value={settings.canvasColor} onChange={(value) => update('canvasColor', value)} /></div>
          </div>
          <div className="canvas-wrap">
            <div className="logo-canvas" style={{ backgroundColor: settings.canvasColor, backgroundImage: `radial-gradient(${hexToRgba(settings.first.color, 0.11)} 0.8px, transparent 0.8px)` }}>
              <div className="canvas-rulers" aria-hidden="true"><span /><span /></div>
              <LogoLockup settings={settings} />
              <span className="canvas-size">1200 × 600</span>
            </div>
          </div>
          <div className="palette-strip" aria-label="추천 색상 조합">
            <div><strong>색상 조합</strong><span>빠르게 비교해보세요</span></div>
            {palettes.map((palette) => {
              const isActive = settings.iconBackground === palette.background && settings.first.color === palette.first && settings.second.color === palette.second;
              return (
                <button key={palette.name} type="button" className={isActive ? 'active' : ''} aria-label={`${palette.name} 적용`} aria-pressed={isActive} onClick={() => setSettings((current) => ({ ...current, iconColor: palette.icon, iconBackground: palette.background, first: { ...current.first, color: palette.first }, second: { ...current.second, color: palette.second } }))}>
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
                  <button type="button" className="saved-preview" onClick={() => loadCombination(item)}><LogoLockup settings={item.settings} compact /></button>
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
