'use client';

import {
  Activity,
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ArrowUp,
  Award,
  BadgeCheck,
  BadgeDollarSign,
  BarChart3,
  Bike,
  Binary,
  BookOpen,
  Bot,
  Boxes,
  BrainCircuit,
  BriefcaseBusiness,
  Brush,
  Building2,
  Camera,
  Car,
  ChartNoAxesCombined,
  Check,
  ChevronDown,
  CircuitBoard,
  CircleDollarSign,
  Clapperboard,
  Cloud,
  Code2,
  Coffee,
  Compass,
  Copy,
  Cpu,
  CreditCard,
  Crosshair,
  Crown,
  Database,
  Dumbbell,
  Factory,
  Flower2,
  Gem,
  Globe2,
  GraduationCap,
  Grid3X3,
  HandCoins,
  Headphones,
  Heart,
  HeartHandshake,
  HeartPulse,
  Home,
  Landmark,
  Laptop,
  Layers3,
  Leaf,
  Lightbulb,
  MapPin,
  MessageCircle,
  MessagesSquare,
  Mic2,
  Monitor,
  MonitorSmartphone,
  Moon,
  Mountain,
  Music2,
  Origami,
  Package,
  Palette,
  PawPrint,
  PenTool,
  PieChart,
  Plane,
  Plus,
  Rocket,
  RotateCcw,
  Save,
  ScanSearch,
  Search,
  Shapes,
  ShieldCheck,
  Shuffle,
  ShoppingBag,
  ShoppingCart,
  Smartphone,
  Sparkles,
  Star,
  Stethoscope,
  Store,
  Sun,
  Target,
  ThumbsUp,
  Trash2,
  TreePine,
  TrendingUp,
  Trophy,
  Upload,
  UserRound,
  Users,
  Utensils,
  Video,
  WalletCards,
  WandSparkles,
  Wifi,
  Zap,
  type LucideIcon,
} from 'lucide-react';
import Image from 'next/image';
import { useEffect, useMemo, useRef, useState, useSyncExternalStore, type ChangeEvent, type CSSProperties, type FormEvent } from 'react';

type Layout = 'horizontal' | 'vertical';
type IconShape = 'rounded' | 'circle' | 'plain';
type BuiltInIconName =
  | 'home' | 'sparkles' | 'money' | 'growth' | 'gem' | 'leaf' | 'graduation' | 'book' | 'search'
  | 'bot' | 'brain' | 'rocket' | 'lightbulb' | 'target' | 'briefcase' | 'globe' | 'zap' | 'handshake'
  | 'building' | 'store' | 'shopping-bag' | 'shopping-cart' | 'credit-card' | 'wallet' | 'chart'
  | 'bar-chart' | 'pie-chart' | 'hand-coins' | 'landmark' | 'factory' | 'package' | 'boxes'
  | 'cpu' | 'code' | 'database' | 'cloud' | 'wifi' | 'smartphone' | 'laptop' | 'devices'
  | 'circuit' | 'binary' | 'scan-search' | 'magic' | 'verified' | 'palette' | 'pen-tool' | 'brush'
  | 'camera' | 'video' | 'music' | 'microphone' | 'headphones' | 'clapperboard' | 'shapes' | 'origami'
  | 'users' | 'user' | 'message' | 'messages' | 'heart' | 'star' | 'thumbs-up' | 'award' | 'trophy'
  | 'crown' | 'shield' | 'sun' | 'moon' | 'mountain' | 'tree' | 'flower' | 'paw' | 'plane'
  | 'map-pin' | 'compass' | 'bike' | 'car' | 'coffee' | 'utensils' | 'dumbbell' | 'activity'
  | 'heart-pulse' | 'stethoscope';
type IconName = BuiltInIconName | 'custom';
type TextAlign = 'left' | 'center' | 'right';
type PreviewElementKey = 'icon' | `word:${string}` | `slogan:${number}`;

type CustomIcon = {
  dataUrl: string;
  fileName: string;
};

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
  inheritTypography: boolean;
  inheritColor: boolean;
};

type LegacyInheritedWordStyle = TypographyStyle & {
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
  lines: SloganLineStyle[];
};

type LegacySloganSettings = Omit<SloganSettings, 'lines'> & {
  heading: SloganLineStyle;
  body: SloganLineStyle;
};

type ColorPalette = {
  id: string;
  name: string;
  icon: string;
  background: string;
  first: string;
  second: string;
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
  customIcon: CustomIcon | null;
  globalStyle: TypographyStyle;
  words: WordStyle[];
  slogan: SloganSettings;
};

type LegacyWordStyle = TypographyStyle & { text: string };
type LegacyStudioSettings = Omit<StudioSettings, 'globalStyle' | 'words' | 'slogan' | 'customIcon' | 'logoOffsetX' | 'logoOffsetY'> & {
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
  recentIcons: 'logo-studio:recent-icons:v1',
  previewGrid: 'logo-studio:preview-grid:v1',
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
  { label: 'Noto Sans KR', family: 'Noto Sans KR, sans-serif', source: 'Google' },
  { label: 'Noto Serif KR', family: 'Noto Serif KR, serif', source: 'Google' },
  { label: '나눔고딕', family: 'Nanum Gothic, sans-serif', source: 'Google' },
  { label: '나눔명조', family: 'Nanum Myeongjo, serif', source: 'Google' },
  { label: '도현', family: 'Do Hyeon, sans-serif', source: 'Google' },
  { label: '감자꽃', family: 'Gamja Flower, cursive', source: 'Google' },
  { label: '함렛', family: 'Hahmlet, serif', source: 'Google' },
  { label: 'IBM Plex Sans KR', family: 'IBM Plex Sans KR, sans-serif', source: 'Google' },
  { label: 'Poor Story', family: 'Poor Story, cursive', source: 'Google' },
  { label: 'Stylish', family: 'Stylish, sans-serif', source: 'Google' },
  { label: 'Sunflower', family: 'Sunflower, sans-serif', source: 'Google' },
];

const iconOptions: { name: BuiltInIconName; label: string; Icon: LucideIcon }[] = [
  { name: 'home', label: '홈', Icon: Home },
  { name: 'sparkles', label: '반짝임', Icon: Sparkles },
  { name: 'money', label: '머니', Icon: CircleDollarSign },
  { name: 'growth', label: '성장', Icon: TrendingUp },
  { name: 'gem', label: '프리미엄', Icon: Gem },
  { name: 'leaf', label: '라이프', Icon: Leaf },
  { name: 'graduation', label: '교육', Icon: GraduationCap },
  { name: 'book', label: '책', Icon: BookOpen },
  { name: 'search', label: '검색', Icon: Search },
  { name: 'bot', label: 'AI 봇', Icon: Bot },
  { name: 'brain', label: 'AI 두뇌', Icon: BrainCircuit },
  { name: 'rocket', label: '로켓', Icon: Rocket },
  { name: 'lightbulb', label: '아이디어', Icon: Lightbulb },
  { name: 'target', label: '목표', Icon: Target },
  { name: 'briefcase', label: '비즈니스', Icon: BriefcaseBusiness },
  { name: 'globe', label: '글로벌', Icon: Globe2 },
  { name: 'zap', label: '에너지', Icon: Zap },
  { name: 'handshake', label: '협력', Icon: HeartHandshake },
  { name: 'building', label: '기업', Icon: Building2 },
  { name: 'store', label: '스토어', Icon: Store },
  { name: 'shopping-bag', label: '쇼핑백', Icon: ShoppingBag },
  { name: 'shopping-cart', label: '장바구니', Icon: ShoppingCart },
  { name: 'credit-card', label: '카드', Icon: CreditCard },
  { name: 'wallet', label: '지갑', Icon: WalletCards },
  { name: 'chart', label: '성과', Icon: ChartNoAxesCombined },
  { name: 'bar-chart', label: '통계', Icon: BarChart3 },
  { name: 'pie-chart', label: '분석', Icon: PieChart },
  { name: 'hand-coins', label: '수익', Icon: HandCoins },
  { name: 'landmark', label: '금융', Icon: Landmark },
  { name: 'factory', label: '제조', Icon: Factory },
  { name: 'package', label: '패키지', Icon: Package },
  { name: 'boxes', label: '물류', Icon: Boxes },
  { name: 'cpu', label: '프로세서', Icon: Cpu },
  { name: 'code', label: '코드', Icon: Code2 },
  { name: 'database', label: '데이터', Icon: Database },
  { name: 'cloud', label: '클라우드', Icon: Cloud },
  { name: 'wifi', label: '네트워크', Icon: Wifi },
  { name: 'smartphone', label: '모바일', Icon: Smartphone },
  { name: 'laptop', label: '노트북', Icon: Laptop },
  { name: 'devices', label: '디바이스', Icon: MonitorSmartphone },
  { name: 'circuit', label: '회로', Icon: CircuitBoard },
  { name: 'binary', label: '바이너리', Icon: Binary },
  { name: 'scan-search', label: '탐색', Icon: ScanSearch },
  { name: 'magic', label: '매직', Icon: WandSparkles },
  { name: 'verified', label: '인증', Icon: BadgeCheck },
  { name: 'palette', label: '팔레트', Icon: Palette },
  { name: 'pen-tool', label: '디자인', Icon: PenTool },
  { name: 'brush', label: '브러시', Icon: Brush },
  { name: 'camera', label: '카메라', Icon: Camera },
  { name: 'video', label: '비디오', Icon: Video },
  { name: 'music', label: '음악', Icon: Music2 },
  { name: 'microphone', label: '마이크', Icon: Mic2 },
  { name: 'headphones', label: '헤드폰', Icon: Headphones },
  { name: 'clapperboard', label: '영화', Icon: Clapperboard },
  { name: 'shapes', label: '도형', Icon: Shapes },
  { name: 'origami', label: '오리가미', Icon: Origami },
  { name: 'users', label: '커뮤니티', Icon: Users },
  { name: 'user', label: '사용자', Icon: UserRound },
  { name: 'message', label: '메시지', Icon: MessageCircle },
  { name: 'messages', label: '대화', Icon: MessagesSquare },
  { name: 'heart', label: '하트', Icon: Heart },
  { name: 'star', label: '별', Icon: Star },
  { name: 'thumbs-up', label: '추천', Icon: ThumbsUp },
  { name: 'award', label: '어워드', Icon: Award },
  { name: 'trophy', label: '트로피', Icon: Trophy },
  { name: 'crown', label: '왕관', Icon: Crown },
  { name: 'shield', label: '보안', Icon: ShieldCheck },
  { name: 'sun', label: '태양', Icon: Sun },
  { name: 'moon', label: '달', Icon: Moon },
  { name: 'mountain', label: '산', Icon: Mountain },
  { name: 'tree', label: '나무', Icon: TreePine },
  { name: 'flower', label: '꽃', Icon: Flower2 },
  { name: 'paw', label: '반려동물', Icon: PawPrint },
  { name: 'plane', label: '여행', Icon: Plane },
  { name: 'map-pin', label: '위치', Icon: MapPin },
  { name: 'compass', label: '나침반', Icon: Compass },
  { name: 'bike', label: '자전거', Icon: Bike },
  { name: 'car', label: '자동차', Icon: Car },
  { name: 'coffee', label: '커피', Icon: Coffee },
  { name: 'utensils', label: '푸드', Icon: Utensils },
  { name: 'dumbbell', label: '피트니스', Icon: Dumbbell },
  { name: 'activity', label: '활동', Icon: Activity },
  { name: 'heart-pulse', label: '헬스', Icon: HeartPulse },
  { name: 'stethoscope', label: '메디컬', Icon: Stethoscope },
];

const recommendedIconNames: BuiltInIconName[] = ['home', 'sparkles', 'growth', 'graduation', 'search', 'rocket'];
// The editor uses an 800 × 400 coordinate plane for its 1200 × 600 preview.
// Both the large preview and saved cards render this same surface, then scale it
// uniformly so typography, offsets, and spacing never need thumbnail overrides.
const LOGO_CANVAS_WIDTH = 800;
const LOGO_CANVAS_HEIGHT = 400;

const palettes: ColorPalette[] = [
  { id: 'happy-blue', name: '해피 블루', icon: '#FFFFFF', background: '#2563EB', first: '#172033', second: '#2563EB' },
  { id: 'soft-coral', name: '소프트 코랄', icon: '#FFFFFF', background: '#D9473F', first: '#2C201E', second: '#C33B34' },
  { id: 'forest', name: '포레스트 그린', icon: '#FFFFFF', background: '#16856A', first: '#183129', second: '#11705A' },
  { id: 'royal', name: '로열 퍼플', icon: '#FFFFFF', background: '#6D28D9', first: '#24133F', second: '#6D28D9' },
  { id: 'mono', name: '모노 블랙', icon: '#FFFFFF', background: '#17191D', first: '#17191D', second: '#5E6673' },
  { id: 'coca-cola', name: '코카콜라 레드', icon: '#FFFFFF', background: '#F40000', first: '#1F1F1F', second: '#C90000' },
  { id: 'olive-young', name: '올리브영 그린', icon: '#FFFFFF', background: '#6B7E13', first: '#26320A', second: '#657A0B' },
  { id: 'kakao', name: '카카오 옐로', icon: '#191919', background: '#FEE500', first: '#191919', second: '#6B5600' },
  { id: 'daangn', name: '당근 오렌지', icon: '#FFFFFF', background: '#E85700', first: '#242424', second: '#C84B00' },
  { id: 'baemin', name: '배민 민트', icon: '#073C3A', background: '#2AC1BC', first: '#1C3433', second: '#087B77' },
  { id: 'wanted', name: '원티드 블랙', icon: '#FFFFFF', background: '#171717', first: '#171717', second: '#4E5968' },
  { id: 'samsung', name: '삼성 블루', icon: '#FFFFFF', background: '#1428A0', first: '#171C36', second: '#1428A0' },
  { id: 'innisfree', name: '이니스프리 그린', icon: '#FFFFFF', background: '#006C3F', first: '#143126', second: '#006C3F' },
  { id: 'nike', name: '나이키 블랙', icon: '#FFFFFF', background: '#111111', first: '#111111', second: '#555555' },
  { id: 'kurly', name: '컬리 퍼플', icon: '#FFFFFF', background: '#5F0080', first: '#26102E', second: '#5F0080' },
  { id: 'youtube', name: '유튜브 레드', icon: '#FFFFFF', background: '#FF0000', first: '#212121', second: '#C90000' },
  { id: 'google', name: '구글 멀티', icon: '#FFFFFF', background: '#4285F4', first: '#202124', second: '#C5221F' },
  { id: 'naver', name: '네이버 그린', icon: '#FFFFFF', background: '#03A94F', first: '#17291F', second: '#008F3E' },
  { id: 'instagram', name: '인스타 마젠타', icon: '#FFFFFF', background: '#C13584', first: '#2D1738', second: '#9A2367' },
  { id: 'starbucks', name: '스타벅스 그린', icon: '#FFFFFF', background: '#00754A', first: '#183229', second: '#00754A' },
  { id: 'toss', name: '토스 블루', icon: '#FFFFFF', background: '#0064FF', first: '#191F28', second: '#0050CC' },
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
  customIcon: null,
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
      text: 'Logo',
      inheritTypography: true,
      inheritColor: true,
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
      text: 'Studio',
      inheritTypography: false,
      inheritColor: false,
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
    lines: [{
      text: 'Bukket Changers',
      font: 'Pretendard, sans-serif',
      size: 20,
      weight: 700,
      tracking: -0.3,
      color: '#172033',
      offsetX: 0,
      offsetY: 0,
    }],
  },
};

type LogoTemplate = {
  id: string;
  name: string;
  category: string;
  settings: StudioSettings;
};

function createTemplate(
  id: string,
  name: string,
  category: string,
  words: string[],
  slogan: string,
  style: Pick<StudioSettings, 'icon' | 'iconShape' | 'iconColor' | 'iconBackground' | 'canvasColor'> &
    Partial<Pick<StudioSettings, 'layout' | 'iconSize' | 'iconGap' | 'gap'>>,
  typography: Pick<TypographyStyle, 'font' | 'size' | 'weight' | 'tracking' | 'color'>,
  accent = typography.color,
): LogoTemplate {
  const globalStyle = { ...defaultSettings.globalStyle, ...typography };
  return {
    id,
    name,
    category,
    settings: {
      ...defaultSettings,
      ...style,
      globalStyle,
      words: words.map((text, index) => ({
        ...globalStyle,
        id: `word-${index + 1}`,
        text,
        inheritTypography: true,
        inheritColor: index === 0 || accent === typography.color,
        color: index === 0 ? typography.color : accent,
      })),
      slogan: {
        ...defaultSettings.slogan,
        visible: Boolean(slogan),
        lines: [{ ...defaultSettings.slogan.lines[0], text: slogan, color: typography.color, size: 24, weight: 500 }],
      },
    },
  };
}

const logoTemplates = [
  createTemplate('orbit', '오르빗 랩', '기술 · 스타트업', ['Orbit', 'Lab'], 'Ideas in motion',
    { icon: 'rocket', iconShape: 'rounded', iconColor: '#0D1739', iconBackground: '#A8B9FF', canvasColor: '#111C3E', iconSize: 96 },
    { font: 'Gmarket Sans, sans-serif', size: 78, weight: 700, tracking: -4, color: '#FFFFFF' }, '#A8B9FF'),
  createTemplate('garden', '모스 가든', '라이프스타일', ['Moss', 'Garden'], 'Grow gently',
    { icon: 'leaf', iconShape: 'circle', iconColor: '#F6F9EB', iconBackground: '#315641', canvasColor: '#E8EFDF', layout: 'vertical', iconSize: 104, gap: 1 },
    { font: 'Hahmlet, serif', size: 68, weight: 600, tracking: -4, color: '#254734' }),
  createTemplate('coffee', '모닝 컵', '카페 · 식음료', ['Morning', 'Cup'], 'Coffee & bakery',
    { icon: 'coffee', iconShape: 'plain', iconColor: '#803D2B', iconBackground: '#FFE2C4', canvasColor: '#FBE6CC', iconSize: 110, iconGap: 6 },
    { font: 'Hahmlet, serif', size: 66, weight: 800, tracking: -4, color: '#602C24' }),
  createTemplate('class', '한걸음 클래스', '교육', ['한걸음', '클래스'], '배우는 즐거움',
    { icon: 'book', iconShape: 'rounded', iconColor: '#153FAD', iconBackground: '#FFFFFF', canvasColor: '#DCE8FF', iconSize: 96 },
    { font: 'Paperlogy, sans-serif', size: 72, weight: 800, tracking: -4, color: '#153FAD' }),
  createTemplate('studio', '폼 스튜디오', '디자인 · 크리에이티브', ['FORM', 'STUDIO'], '',
    { icon: 'shapes', iconShape: 'plain', iconColor: '#271C27', iconBackground: '#F5CBDA', canvasColor: '#F5CBDA', layout: 'vertical', iconSize: 112, gap: 2 },
    { font: 'Gmarket Sans, sans-serif', size: 86, weight: 700, tracking: -5, color: '#271C27' }),
  createTemplate('trail', '트레일 클럽', '여행 · 아웃도어', ['Trail', 'Club'], 'Find your own way',
    { icon: 'mountain', iconShape: 'circle', iconColor: '#F8D26D', iconBackground: '#263122', canvasColor: '#F4D788', iconSize: 104 },
    { font: 'Paperlogy, sans-serif', size: 86, weight: 900, tracking: -4, color: '#263122' }),
  createTemplate('wellness', '온유 웰니스', '건강 · 웰니스', ['온유', '웰니스'], '나를 돌보는 시간',
    { icon: 'sun', iconShape: 'plain', iconColor: '#664186', iconBackground: '#EDE2F5', canvasColor: '#EDE2F5', iconSize: 110, iconGap: 4 },
    { font: 'Noto Serif KR, serif', size: 70, weight: 700, tracking: -4, color: '#4C2F66' }),
  createTemplate('goods', '데일리 굿즈', '쇼핑 · 리테일', ['Daily', 'Goods'], 'Made for every day',
    { icon: 'shopping-bag', iconShape: 'rounded', iconColor: '#FFF6E5', iconBackground: '#AE3D26', canvasColor: '#FFF4E2', iconSize: 98 },
    { font: 'Paperlogy, sans-serif', size: 76, weight: 800, tracking: -4, color: '#6B281B' }, '#AF3825'),
  createTemplate('collective', '이음 콜렉티브', '모임 · 커뮤니티', ['이음', 'Collective'], '함께 만드는 변화',
    { icon: 'handshake', iconShape: 'circle', iconColor: '#25222E', iconBackground: '#E2EEAE', canvasColor: '#292632', iconSize: 100 },
    { font: 'Paperlogy, sans-serif', size: 72, weight: 700, tracking: -4, color: '#F9F7F2' }, '#E2EEAE'),
];

function subscribeToPage(onChange: () => void) {
  function handleHashChange() {
    window.scrollTo(0, 0);
    onChange();
  }
  window.addEventListener('hashchange', handleHashChange);
  return () => window.removeEventListener('hashchange', handleHashChange);
}

function isEditorPage() {
  return window.location.hash === '#editor';
}

function isEditorPageOnServer() {
  return false;
}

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

function isCustomIcon(value: unknown): value is CustomIcon {
  if (!value || typeof value !== 'object') return false;
  const item = value as Partial<CustomIcon>;
  return typeof item.dataUrl === 'string' && /^data:image\/(png|jpeg|webp);/i.test(item.dataUrl) && typeof item.fileName === 'string';
}

function hasBaseSettings(value: unknown): value is Omit<StudioSettings, 'globalStyle' | 'words'> {
  if (!value || typeof value !== 'object') return false;
  const item = value as Partial<StudioSettings>;
  return (
    (item.layout === 'horizontal' || item.layout === 'vertical') &&
    typeof item.gap === 'number' &&
    typeof item.canvasColor === 'string' &&
    (iconOptions.some((option) => option.name === item.icon) || (item.icon === 'custom' && isCustomIcon(item.customIcon))) &&
    (item.iconShape === 'rounded' || item.iconShape === 'circle' || item.iconShape === 'plain') &&
    typeof item.iconColor === 'string' &&
    typeof item.iconBackground === 'string' &&
    typeof item.iconSize === 'number' &&
    typeof item.iconGap === 'number'
  );
}

function migrateWordStyle(value: unknown): WordStyle | null {
  if (!isTypographyStyle(value)) return null;
  const item = value as Partial<WordStyle & LegacyInheritedWordStyle>;
  if (typeof item.id !== 'string' || typeof item.text !== 'string') return null;
  const inheritTypography = typeof item.inheritTypography === 'boolean' ? item.inheritTypography : item.inheritGlobal;
  const inheritColor = typeof item.inheritColor === 'boolean' ? item.inheritColor : item.inheritGlobal;
  if (typeof inheritTypography !== 'boolean' || typeof inheritColor !== 'boolean') return null;
  return {
    id: item.id,
    text: item.text,
    inheritTypography,
    inheritColor,
    font: value.font,
    size: value.size,
    weight: value.weight,
    tracking: value.tracking,
    color: value.color,
    offsetX: value.offsetX,
    offsetY: value.offsetY,
  };
}

function isSloganLineStyle(value: unknown): value is SloganLineStyle {
  return isTypographyStyle(value) && typeof (value as Partial<SloganLineStyle>).text === 'string';
}

function migrateSlogan(value: unknown): SloganSettings {
  if (!value || typeof value !== 'object') return structuredClone(defaultSettings.slogan);
  const item = value as Partial<SloganSettings & LegacySloganSettings>;
  const hasLayout = (
    typeof item.visible === 'boolean' &&
    (item.align === 'left' || item.align === 'center' || item.align === 'right') &&
    typeof item.gap === 'number' &&
    typeof item.lineGap === 'number'
  );
  if (!hasLayout) return structuredClone(defaultSettings.slogan);

  const currentLines = Array.isArray(item.lines)
    ? item.lines.filter(isSloganLineStyle).map((line) => ({ ...line }))
    : [];
  const legacyLines = [item.heading, item.body]
    .filter((line): line is SloganLineStyle => isSloganLineStyle(line))
    .filter((line) => line.text.trim().length > 0)
    .map((line) => ({ ...line }));
  const lines = currentLines.length > 0 ? currentLines : legacyLines;

  return {
    visible: item.visible!,
    align: item.align!,
    gap: item.gap!,
    lineGap: item.lineGap!,
    lines: lines.length > 0 ? lines : structuredClone(defaultSettings.slogan.lines),
  };
}

function migrateSettings(value: unknown): StudioSettings | null {
  if (!hasBaseSettings(value)) return null;
  const item = value as Partial<StudioSettings & LegacyStudioSettings>;

  const migratedWords = Array.isArray(item.words) ? item.words.map(migrateWordStyle) : [];
  if (isTypographyStyle(item.globalStyle) && migratedWords.length > 0 && migratedWords.every((word): word is WordStyle => word !== null)) {
    const words = migratedWords.map((word, index) => {
      const storedWord = item.words?.[index] as Partial<LegacyInheritedWordStyle> | undefined;
      return storedWord?.inheritGlobal === true
        ? { ...word, offsetX: item.globalStyle!.offsetX, offsetY: item.globalStyle!.offsetY }
        : word;
    });
    return {
      ...defaultSettings,
      ...item,
      globalStyle: { ...defaultSettings.globalStyle, ...item.globalStyle },
      words,
      slogan: migrateSlogan(item.slogan),
      customIcon: isCustomIcon(item.customIcon) ? { ...item.customIcon } : null,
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
      customIcon: null,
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
        { id: 'legacy-word-1', inheritTypography: true, inheritColor: true, ...item.first },
        { id: 'legacy-word-2', inheritTypography: false, inheritColor: false, ...item.second },
      ],
      slogan: structuredClone(defaultSettings.slogan),
    };
  }

  return null;
}

function migrateDefaultDraftWords(settings: StudioSettings): StudioSettings {
  const isPreviousDefault = settings.words.length === 2 &&
    settings.words.every((word, index) => word.id === `word-${index + 1}` || word.id === `legacy-word-${index + 1}`) &&
    settings.words[0].text === '버킷' && settings.words[1].text === 'LAB';
  if (!isPreviousDefault) return settings;

  return {
    ...settings,
    words: settings.words.map((word, index) => ({ ...word, text: index === 0 ? 'Logo' : 'Studio' })),
  };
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

function readFileAsDataUrl(file: File) {
  return new Promise<string>((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => typeof reader.result === 'string' ? resolve(reader.result) : reject(new Error('invalid file result'));
    reader.onerror = () => reject(reader.error ?? new Error('file read failed'));
    reader.readAsDataURL(file);
  });
}

async function prepareCustomIcon(file: File) {
  const source = await readFileAsDataUrl(file);
  const image = await new Promise<HTMLImageElement>((resolve, reject) => {
    const element = new window.Image();
    element.onload = () => resolve(element);
    element.onerror = () => reject(new Error('image decode failed'));
    element.src = source;
  });
  const maxDimension = 256;
  const scale = Math.min(1, maxDimension / Math.max(image.naturalWidth, image.naturalHeight));
  const canvas = document.createElement('canvas');
  canvas.width = Math.max(1, Math.round(image.naturalWidth * scale));
  canvas.height = Math.max(1, Math.round(image.naturalHeight * scale));
  const context = canvas.getContext('2d');
  if (!context) throw new Error('canvas unavailable');
  context.drawImage(image, 0, 0, canvas.width, canvas.height);
  const optimized = canvas.toDataURL('image/webp', 0.9);
  if (!optimized.startsWith('data:image/webp;')) throw new Error('image conversion failed');
  return optimized;
}

function hexToRgba(hex: string, alpha: number) {
  const value = hex.replace('#', '');
  const r = Number.parseInt(value.slice(0, 2), 16);
  const g = Number.parseInt(value.slice(2, 4), 16);
  const b = Number.parseInt(value.slice(4, 6), 16);
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}

function hslToHex(hue: number, saturation: number, lightness: number) {
  const s = saturation / 100;
  const l = lightness / 100;
  const chroma = (1 - Math.abs(2 * l - 1)) * s;
  const section = ((hue % 360) + 360) % 360 / 60;
  const x = chroma * (1 - Math.abs((section % 2) - 1));
  const [r1, g1, b1] = section < 1 ? [chroma, x, 0]
    : section < 2 ? [x, chroma, 0]
      : section < 3 ? [0, chroma, x]
        : section < 4 ? [0, x, chroma]
          : section < 5 ? [x, 0, chroma]
            : [chroma, 0, x];
  const match = l - chroma / 2;
  const toHex = (value: number) => Math.round((value + match) * 255).toString(16).padStart(2, '0');
  return `#${toHex(r1)}${toHex(g1)}${toHex(b1)}`.toUpperCase();
}

function colorLuminance(hex: string) {
  const normalized = hex.replace('#', '');
  const channels = [0, 2, 4].map((start) => Number.parseInt(normalized.slice(start, start + 2), 16) / 255);
  const [r, g, b] = channels.map((channel) => channel <= 0.04045 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4);
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

function contrastRatio(first: string, second: string) {
  const lighter = Math.max(colorLuminance(first), colorLuminance(second));
  const darker = Math.min(colorLuminance(first), colorLuminance(second));
  return (lighter + 0.05) / (darker + 0.05);
}

function mostReadableColor(background: string) {
  return contrastRatio(background, '#FFFFFF') >= contrastRatio(background, '#111827') ? '#FFFFFF' : '#111827';
}

function randomReadableTextColor(canvasColor: string, hue: number, saturation: number) {
  const canvasIsDark = colorLuminance(canvasColor) < 0.34;
  const lightnessCandidates = canvasIsDark ? [88, 82, 76, 92, 70] : [18, 24, 30, 14, 36];
  const candidate = lightnessCandidates
    .map((lightness) => hslToHex(hue, saturation, lightness))
    .find((color) => contrastRatio(color, canvasColor) >= 4.5);
  return candidate ?? (canvasIsDark ? '#FFFFFF' : '#111827');
}

function createRandomPalette(canvasColor: string): ColorPalette {
  const hue = Math.floor(Math.random() * 360);
  const accentHue = (hue + 28 + Math.floor(Math.random() * 76)) % 360;
  let background = hslToHex(hue, 68, 38);
  let icon = mostReadableColor(background);
  for (let attempt = 0; attempt < 16; attempt += 1) {
    const lightness = Math.random() > 0.5
      ? 28 + Math.floor(Math.random() * 14)
      : 62 + Math.floor(Math.random() * 13);
    const candidate = hslToHex(hue, 62 + Math.floor(Math.random() * 24), lightness);
    const candidateIcon = mostReadableColor(candidate);
    if (contrastRatio(candidate, candidateIcon) >= 4.5) {
      background = candidate;
      icon = candidateIcon;
      break;
    }
  }
  return {
    id: `random-${Date.now()}`,
    name: '랜덤 조합',
    icon,
    background,
    first: randomReadableTextColor(canvasColor, hue, 34 + Math.floor(Math.random() * 28)),
    second: randomReadableTextColor(canvasColor, accentHue, 58 + Math.floor(Math.random() * 28)),
  };
}

function LogoMark({ settings, interactive = false, selected = false, onSelect }: { settings: StudioSettings; interactive?: boolean; selected?: boolean; onSelect?: () => void }) {
  const Icon = iconOptions.find((option) => option.name === settings.icon)?.Icon ?? Home;
  const size = settings.iconSize;
  const glyphSize = Math.round(settings.iconSize * 0.53);
  const content = settings.icon === 'custom' && settings.customIcon ? (
    <Image className="custom-logo-image" src={settings.customIcon.dataUrl} alt="" width={glyphSize} height={glyphSize} unoptimized />
  ) : (
    <Icon size={glyphSize} strokeWidth={2.35} />
  );
  const style = {
    width: size,
    height: size,
    color: settings.iconColor,
    background: settings.iconShape === 'plain' ? 'transparent' : settings.iconBackground,
  };

  return interactive ? (
    <button
      type="button"
      className={`logo-mark preview-edit-target shape-${settings.iconShape}${selected ? ' selected' : ''}`}
      style={style}
      aria-label="아이콘 편집기로 이동"
      aria-pressed={selected}
      onClick={onSelect}
    >
      {content}
    </button>
  ) : (
    <span className={`logo-mark shape-${settings.iconShape}`} style={style} aria-hidden="true">{content}</span>
  );
}

function BuiltInIconButton({ option, active, onSelect }: { option: (typeof iconOptions)[number]; active: boolean; onSelect: () => void }) {
  const { label, Icon } = option;
  return <button type="button" className={active ? 'active' : ''} onClick={onSelect} aria-label={label} aria-pressed={active} title={label}><Icon size={22} /></button>;
}

function CustomIconButton({ icon, active, onSelect }: { icon: CustomIcon; active: boolean; onSelect: () => void }) {
  return (
    <button type="button" className={`custom-icon-choice${active ? ' active' : ''}`} onClick={onSelect} aria-pressed={active} title={icon.fileName}>
      <Image src={icon.dataUrl} alt="" width={22} height={22} unoptimized />
    </button>
  );
}

function resolveWordStyle(word: WordStyle, globalStyle: TypographyStyle): TypographyStyle {
  return {
    font: word.inheritTypography ? globalStyle.font : word.font,
    size: word.inheritTypography ? globalStyle.size : word.size,
    weight: word.inheritTypography ? globalStyle.weight : word.weight,
    tracking: word.inheritTypography ? globalStyle.tracking : word.tracking,
    offsetX: word.offsetX,
    offsetY: word.offsetY,
    color: word.inheritColor ? globalStyle.color : word.color,
  };
}

function LogoLockup({ settings, interactive = false, selectedElement, onSelectElement }: { settings: StudioSettings; interactive?: boolean; selectedElement?: PreviewElementKey | null; onSelectElement?: (element: PreviewElementKey) => void }) {
  const wordStyle = (word: WordStyle) => {
    const resolved = resolveWordStyle(word, settings.globalStyle);
    return {
      fontFamily: resolved.font,
      fontSize: resolved.size,
      fontWeight: resolved.weight,
      letterSpacing: resolved.tracking,
      color: resolved.color,
      transform: `translate(${resolved.offsetX}px, ${resolved.offsetY}px)`,
    };
  };

  return (
    <div className={`logo-lockup layout-${settings.layout}`} style={{ gap: settings.iconGap }}>
      <LogoMark settings={settings} interactive={interactive} selected={selectedElement === 'icon'} onSelect={() => onSelectElement?.('icon')} />
      <div className="logo-words" style={{ gap: settings.gap }}>
        {settings.words.map((word, index) => {
          const key: PreviewElementKey = `word:${word.id}`;
          return interactive ? (
            <button key={word.id} type="button" className={`preview-edit-target${selectedElement === key ? ' selected' : ''}`} style={wordStyle(word)} aria-label={`${index + 1}번째 단어 편집기로 이동`} aria-pressed={selectedElement === key} onClick={() => onSelectElement?.(key)}>{word.text}</button>
          ) : (
            <span key={word.id} style={wordStyle(word)}>{word.text}</span>
          );
        })}
      </div>
    </div>
  );
}

function SloganBlock({ slogan, interactive = false, selectedElement, onSelectElement }: { slogan: SloganSettings; interactive?: boolean; selectedElement?: PreviewElementKey | null; onSelectElement?: (element: PreviewElementKey) => void }) {
  const lineStyle = (line: SloganLineStyle) => ({
    fontFamily: line.font,
    fontSize: line.size,
    fontWeight: line.weight,
    letterSpacing: line.tracking,
    color: line.color,
    transform: `translate(${line.offsetX}px, ${line.offsetY}px)`,
  });

  return (
    <div
      className={`slogan-block align-${slogan.align}`}
      style={{ textAlign: slogan.align, gap: slogan.lineGap }}
      aria-label="로고 슬로건"
    >
      {slogan.lines.map((line, index) => {
        if (!line.text.trim()) return null;
        const key: PreviewElementKey = `slogan:${index}`;
        return interactive ? (
          <button key={index} type="button" className={`preview-edit-target${index === 0 ? ' primary' : ''}${selectedElement === key ? ' selected' : ''}`} style={lineStyle(line)} aria-label={`${index + 1}번째 슬로건 편집기로 이동`} aria-pressed={selectedElement === key} onClick={() => onSelectElement?.(key)}>{line.text}</button>
        ) : (
          <span key={index} className={index === 0 ? 'primary' : ''} style={lineStyle(line)}>{line.text}</span>
        );
      })}
    </div>
  );
}

function LogoComposition({ settings, interactive = false, selectedElement, onSelectElement }: { settings: StudioSettings; interactive?: boolean; selectedElement?: PreviewElementKey | null; onSelectElement?: (element: PreviewElementKey) => void }) {
  return (
    <div
      className="brand-composition"
      style={{
        gap: settings.slogan.gap,
        '--logo-offset-x': `${settings.logoOffsetX}px`,
        '--logo-offset-y': `${settings.logoOffsetY}px`,
      } as CSSProperties}
    >
      <LogoLockup settings={settings} interactive={interactive} selectedElement={selectedElement} onSelectElement={onSelectElement} />
      {settings.slogan.visible && <SloganBlock slogan={settings.slogan} interactive={interactive} selectedElement={selectedElement} onSelectElement={onSelectElement} />}
    </div>
  );
}

function LogoCanvas({ settings, thumbnail = false, showGrid = false, selectedElement, onSelectElement }: { settings: StudioSettings; thumbnail?: boolean; showGrid?: boolean; selectedElement?: PreviewElementKey | null; onSelectElement?: (element: PreviewElementKey) => void }) {
  const viewportRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(0);

  useEffect(() => {
    const viewport = viewportRef.current;
    if (!viewport) return;
    const updateScale = () => {
      if (viewport.clientWidth === 0 || viewport.clientHeight === 0) return;
      setScale(Math.min(viewport.clientWidth / LOGO_CANVAS_WIDTH, viewport.clientHeight / LOGO_CANVAS_HEIGHT));
    };
    updateScale();
    const frame = window.requestAnimationFrame(updateScale);
    const observer = new ResizeObserver(updateScale);
    observer.observe(viewport);
    window.addEventListener('resize', updateScale);
    return () => {
      window.cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener('resize', updateScale);
    };
  }, []);

  return (
    <div ref={viewportRef} className={`logo-canvas${thumbnail ? ' thumbnail' : ''}`}>
      <div className="logo-canvas-frame" style={{ width: LOGO_CANVAS_WIDTH * scale, height: LOGO_CANVAS_HEIGHT * scale }}>
        <div
          className="logo-canvas-surface"
          style={{
            width: LOGO_CANVAS_WIDTH,
            height: LOGO_CANVAS_HEIGHT,
            backgroundColor: settings.canvasColor,
            backgroundImage: showGrid ? `radial-gradient(${hexToRgba(settings.globalStyle.color, 0.11)} 0.8px, transparent 0.8px)` : 'none',
            transform: `scale(${scale})`,
          }}
        >
          {showGrid && <div className="canvas-rulers" aria-hidden="true"><span /><span /></div>}
          <LogoComposition settings={settings} interactive={!thumbnail && Boolean(onSelectElement)} selectedElement={selectedElement} onSelectElement={onSelectElement} />
          {!thumbnail && <span className="canvas-size">1200 × 600</span>}
        </div>
      </div>
    </div>
  );
}

function TemplateCatalog({ ready, onStart, onSelect }: { ready: boolean; onStart: () => void; onSelect: (template: LogoTemplate) => void }) {
  return (
    <main className="template-catalog" aria-labelledby="catalog-title">
      <div className="catalog-heading">
        <h1 id="catalog-title" className="entrance entrance-1">로고 템플릿</h1>
        <p className="entrance entrance-2">마음에 드는 로고를 골라 브랜드 이름과 색상을 바꿔보세요.</p>
        <button type="button" className="studio-dialog-close catalog-start entrance entrance-3" aria-haspopup="dialog" disabled={!ready} onClick={onStart}>시작하기</button>
      </div>
      <ul className="template-grid entrance entrance-3">
        {logoTemplates.map((template) => (
          <li key={template.id}>
            <button
              type="button"
              className="template-card"
              disabled={!ready}
              aria-label={`${template.name} 템플릿 편집하기`}
              aria-describedby={`template-category-${template.id}`}
              onClick={() => onSelect(template)}
            >
              <div className="template-art" style={{ backgroundColor: template.settings.canvasColor }} aria-hidden="true">
                <LogoCanvas settings={template.settings} thumbnail />
              </div>
              <div className="template-caption">
                <div>
                  <strong>{template.name}</strong>
                  <span id={`template-category-${template.id}`}>{template.category}</span>
                </div>
                <span className="template-action">편집하기</span>
              </div>
            </button>
          </li>
        ))}
      </ul>
    </main>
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

function PositionControl({ x, y, onChange }: { x: number; y: number; onChange: (position: { x: number; y: number }) => void }) {
  const clamp = (value: number, min: number, max: number) => Math.min(max, Math.max(min, value));
  const setX = (value: number) => onChange({ x: clamp(value, -120, 120), y });
  const setY = (value: number) => onChange({ x, y: clamp(value, -80, 80) });
  return (
    <div className="position-control">
      <div className="position-heading">
        <div><strong>로고 위치</strong><span>1px 이동 또는 정확한 값 입력</span></div>
        <button type="button" onClick={() => onChange({ x: 0, y: 0 })}><Crosshair size={13} /> 중앙 맞춤</button>
      </div>
      <div className="position-body">
        <div className="nudge-pad" role="group" aria-label="로고 위치 미세 조정">
          <button type="button" className="up" aria-label="로고를 위로 1픽셀 이동" onClick={() => setY(y - 1)}><ArrowUp size={14} /></button>
          <button type="button" className="left" aria-label="로고를 왼쪽으로 1픽셀 이동" onClick={() => setX(x - 1)}><ArrowLeft size={14} /></button>
          <button type="button" className="center" aria-label="로고 위치를 중앙으로 초기화" onClick={() => onChange({ x: 0, y: 0 })}><Crosshair size={13} /></button>
          <button type="button" className="right" aria-label="로고를 오른쪽으로 1픽셀 이동" onClick={() => setX(x + 1)}><ArrowRight size={14} /></button>
          <button type="button" className="down" aria-label="로고를 아래로 1픽셀 이동" onClick={() => setY(y + 1)}><ArrowDown size={14} /></button>
        </div>
        <div className="position-inputs">
          <label><span>X</span><input type="number" min={-120} max={120} value={x} onChange={(event) => setX(Number(event.target.value))} /><small>px</small></label>
          <label><span>Y</span><input type="number" min={-80} max={80} value={y} onChange={(event) => setY(Number(event.target.value))} /><small>px</small></label>
        </div>
      </div>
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
  typographyDisabled = disabled,
  colorDisabled = disabled,
  offsetDisabled = disabled,
  showOffsets = true,
  sizeMin = 24,
  sizeMax = 86,
  trackingStep = 0.5,
  onChange,
}: {
  value: TypographyStyle;
  disabled?: boolean;
  typographyDisabled?: boolean;
  colorDisabled?: boolean;
  offsetDisabled?: boolean;
  showOffsets?: boolean;
  sizeMin?: number;
  sizeMax?: number;
  trackingStep?: number;
  onChange: (value: TypographyStyle, changedKey: keyof TypographyStyle) => void;
}) {
  const set = <K extends keyof TypographyStyle>(key: K, next: TypographyStyle[K]) => onChange({ ...value, [key]: next }, key);
  return (
    <div className="typography-fields">
      <label className={`select-field${typographyDisabled ? ' disabled' : ''}`}>
        <span>글꼴</span>
        <select value={value.font} disabled={typographyDisabled} onChange={(event) => set('font', event.target.value)}>
          {fontOptions.map((font) => <option key={font.family} value={font.family}>{font.label} · {font.source}</option>)}
        </select>
      </label>
      <div className="field-grid two">
        <RangeField label="크기" value={value.size} min={sizeMin} max={sizeMax} suffix="px" disabled={typographyDisabled} onChange={(next) => set('size', next)} />
        <RangeField label="굵기" value={value.weight} min={300} max={900} step={100} disabled={typographyDisabled} onChange={(next) => set('weight', next)} />
      </div>
      <RangeField label="자간" value={value.tracking} min={-6} max={12} step={trackingStep} suffix="px" disabled={typographyDisabled} onChange={(next) => set('tracking', next)} />
      {showOffsets && (
        <div className="field-grid two">
          <RangeField label="가로 오프셋" value={value.offsetX} min={-60} max={60} suffix="px" disabled={offsetDisabled} onChange={(next) => set('offsetX', next)} />
          <RangeField label="세로 오프셋" value={value.offsetY} min={-40} max={40} suffix="px" disabled={offsetDisabled} onChange={(next) => set('offsetY', next)} />
        </div>
      )}
      <ColorField label="글자 색상" value={value.color} disabled={colorDisabled} onChange={(next) => set('color', next)} />
    </div>
  );
}

function GlobalStyleEditor({ style, onChange }: { style: TypographyStyle; onChange: (style: TypographyStyle) => void }) {
  return (
    <details className="control-section global-style-editor" open>
      <summary>
        <span className="section-index all">ALL</span>
        <span><strong>전체 텍스트 속성</strong><small>폰트 또는 색상을 따르는 단어에 적용</small></span>
        <ChevronDown size={16} aria-hidden="true" />
      </summary>
      <div className="section-content">
        <p className="inherit-help">각 단어에서 폰트 속성과 색상 따름을 독립적으로 선택하고, 위치는 단어별로 조절합니다.</p>
        <TypographyFields value={style} showOffsets={false} onChange={onChange} />
      </div>
    </details>
  );
}

function SloganEditor({ slogan, selectedLineIndex = null, onChange }: { slogan: SloganSettings; selectedLineIndex?: number | null; onChange: (slogan: SloganSettings) => void }) {
  const set = <K extends keyof SloganSettings>(key: K, value: SloganSettings[K]) => onChange({ ...slogan, [key]: value });
  const updateLine = (index: number, line: SloganLineStyle) => set('lines', slogan.lines.map((current, lineIndex) => lineIndex === index ? line : current));
  const removeLine = (index: number) => set('lines', slogan.lines.filter((_, lineIndex) => lineIndex !== index));
  return (
    <details id="editor-slogan" className={`control-section slogan-editor${selectedLineIndex !== null ? ' preview-linked-active' : ''}`} open>
      <summary>
        <span className="section-index slogan">SUB</span>
        <span><strong>슬로건</strong><small>{slogan.visible ? `${slogan.lines.length}개 문구` : '숨김'}</small></span>
        <ChevronDown size={16} aria-hidden="true" />
      </summary>
      <div className="section-content">
        <label className="inherit-toggle slogan-toggle">
          <input type="checkbox" checked={slogan.visible} onChange={(event) => set('visible', event.target.checked)} />
          <span><strong>슬로건 표시</strong><small>로고 아래에 등록한 문구를 표시합니다.</small></span>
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

          {slogan.lines.map((line, index) => (
            <div id={`editor-slogan-line-${index}`} className={`slogan-line-editor${selectedLineIndex === index ? ' preview-linked-active' : ''}`} key={index}>
              <div className="slogan-line-heading">
                <div><strong>슬로건 {index + 1}</strong><span>{index === 0 ? '기본 문구' : '추가 문구'}</span></div>
                {slogan.lines.length > 1 && (
                  <button type="button" disabled={!slogan.visible} onClick={() => removeLine(index)}><Trash2 size={13} /> 삭제</button>
                )}
              </div>
              <label className="text-field textarea-field"><span>텍스트</span><textarea value={line.text} rows={2} maxLength={100} disabled={!slogan.visible} onChange={(event) => updateLine(index, { ...line, text: event.target.value })} /></label>
              <TypographyFields value={line} sizeMin={10} sizeMax={36} trackingStep={0.1} disabled={!slogan.visible} onChange={(next) => updateLine(index, { ...line, ...next })} />
            </div>
          ))}
        </div>
      </div>
    </details>
  );
}

function WordEditor({
  index,
  word,
  globalStyle,
  active,
  canRemove,
  onChange,
  onToggleTypographyInheritance,
  onToggleColorInheritance,
  onRemove,
}: {
  index: number;
  word: WordStyle;
  globalStyle: TypographyStyle;
  active: boolean;
  canRemove: boolean;
  onChange: (word: WordStyle) => void;
  onToggleTypographyInheritance: (checked: boolean) => void;
  onToggleColorInheritance: (checked: boolean) => void;
  onRemove: () => void;
}) {
  const set = <K extends keyof WordStyle>(key: K, value: WordStyle[K]) => onChange({ ...word, [key]: value });
  const resolvedStyle = resolveWordStyle(word, globalStyle);
  return (
    <details id={`editor-word-${word.id}`} className={`control-section word-editor${active ? ' preview-linked-active' : ''}`} open={index === 0}>
      <summary>
        <span className="section-index">{String(index + 1).padStart(2, '0')}</span>
        <span><strong>로고 · {index + 1}번째 단어</strong><small>{word.text}</small></span>
        <ChevronDown size={16} aria-hidden="true" />
      </summary>
      <div className="section-content">
        <label className="text-field"><span>텍스트</span><input value={word.text} maxLength={12} onChange={(event) => set('text', event.target.value)} /></label>
        <div className="inherit-options" role="group" aria-label="상위 속성 따르기">
          <label className="inherit-toggle">
            <input type="checkbox" checked={word.inheritTypography} onChange={(event) => onToggleTypographyInheritance(event.target.checked)} />
            <span><strong>폰트 속성 따름</strong><small>글꼴 · 크기 · 굵기 · 자간</small></span>
          </label>
          <label className="inherit-toggle color-inherit-toggle">
            <input type="checkbox" checked={word.inheritColor} onChange={(event) => onToggleColorInheritance(event.target.checked)} />
            <span><strong>색상 따름</strong><small>전체 글자 색상만 적용</small></span>
          </label>
        </div>
        <TypographyFields
          value={resolvedStyle}
          typographyDisabled={word.inheritTypography}
          colorDisabled={word.inheritColor}
          offsetDisabled={false}
          onChange={(next, changedKey) => onChange({ ...word, [changedKey]: next[changedKey] })}
        />
        <button type="button" className="remove-word-button" disabled={!canRemove} onClick={onRemove}><Trash2 size={14} /> 이 단어 삭제</button>
      </div>
    </details>
  );
}

export default function HomePage() {
  const showEditor = useSyncExternalStore(subscribeToPage, isEditorPage, isEditorPageOnServer);
  const iconMakerDialog = useRef<HTMLDialogElement>(null);
  const logoNameDialog = useRef<HTMLDialogElement>(null);
  const editorHeading = useRef<HTMLHeadingElement>(null);
  const focusEditorOnOpen = useRef(false);
  const [settings, setSettings] = useState<StudioSettings>(defaultSettings);
  const [saved, setSaved] = useState<SavedCombination[]>([]);
  const [activeId, setActiveId] = useState<string | null>(null);
  const [ready, setReady] = useState(false);
  const [notice, setNotice] = useState('');
  const [recentIcons, setRecentIcons] = useState<BuiltInIconName[]>(recommendedIconNames.slice(0, 3));
  const [showAllIcons, setShowAllIcons] = useState(false);
  const [randomPalette, setRandomPalette] = useState<ColorPalette | null>(null);
  const [showPreviewGrid, setShowPreviewGrid] = useState(true);
  const [selectedPreviewElement, setSelectedPreviewElement] = useState<PreviewElementKey | null>(null);

  useEffect(() => {
    const currentDraft = readStorage<unknown>(STORAGE_KEYS.draft, null);
    const legacyDraft = readStorage<unknown>(STORAGE_KEYS.legacyDraft, null);
    const migratedDraft = migrateSettings(currentDraft) ?? migrateSettings(legacyDraft);
    const restoredDraft = migratedDraft ? migrateDefaultDraftWords(migratedDraft) : null;
    const currentCombinations = readStorage<unknown>(STORAGE_KEYS.combinations, null);
    const legacyCombinations = readStorage<unknown>(STORAGE_KEYS.legacyCombinations, []);
    const storedRecentIcons = readStorage<unknown>(STORAGE_KEYS.recentIcons, []);
    const storedPreviewGrid = readStorage<unknown>(STORAGE_KEYS.previewGrid, true);
    const rawCombinations = Array.isArray(currentCombinations) ? currentCombinations : legacyCombinations;
    const restoredCombinations = Array.isArray(rawCombinations)
      ? rawCombinations.map(migrateCombination).filter((item): item is SavedCombination => item !== null)
      : [];
    const frame = window.requestAnimationFrame(() => {
      if (restoredDraft) setSettings(restoredDraft);
      setSaved(restoredCombinations);
      if (Array.isArray(storedRecentIcons)) {
        const validRecentIcons = storedRecentIcons.filter((name): name is BuiltInIconName => typeof name === 'string' && iconOptions.some((option) => option.name === name));
        if (validRecentIcons.length > 0) setRecentIcons(validRecentIcons.slice(0, 6));
      }
      if (typeof storedPreviewGrid === 'boolean') setShowPreviewGrid(storedPreviewGrid);
      writeStorage(STORAGE_KEYS.combinations, restoredCombinations);
      setReady(true);
    });
    return () => window.cancelAnimationFrame(frame);
  }, []);

  useEffect(() => {
    if (ready) writeStorage(STORAGE_KEYS.draft, settings);
  }, [ready, settings]);

  useEffect(() => {
    if (showEditor && focusEditorOnOpen.current) {
      editorHeading.current?.focus({ preventScroll: true });
      focusEditorOnOpen.current = false;
    }
  }, [showEditor]);

  const quickIconNames = useMemo(() => {
    const current = settings.icon === 'custom' ? [] : [settings.icon];
    return Array.from(new Set([...current, ...recentIcons, ...recommendedIconNames])).slice(0, 6);
  }, [recentIcons, settings.icon]);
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

  function selectIcon(name: IconName) {
    update('icon', name);
    if (name === 'custom') return;
    setRecentIcons((current) => {
      const next = [name, ...current.filter((item) => item !== name)].slice(0, 6);
      writeStorage(STORAGE_KEYS.recentIcons, next);
      return next;
    });
  }

  async function uploadCustomIcon(event: ChangeEvent<HTMLInputElement>) {
    const input = event.target;
    const file = input.files?.[0];
    input.value = '';
    if (!file) return;
    const allowedTypes = ['image/png', 'image/jpeg', 'image/webp'];
    if (!allowedTypes.includes(file.type)) {
      flash('PNG, JPEG 또는 WebP 아이콘만 업로드할 수 있습니다.');
      return;
    }
    if (file.size > 2 * 1024 * 1024) {
      flash('아이콘 파일은 2MB 이하로 올려주세요.');
      return;
    }

    try {
      const dataUrl = await prepareCustomIcon(file);
      setSettings((current) => ({
        ...current,
        icon: 'custom',
        customIcon: { dataUrl, fileName: file.name.slice(0, 60) },
      }));
      flash('커스텀 아이콘을 적용했습니다.');
    } catch {
      flash('아이콘 파일을 처리하지 못했습니다.');
    }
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
    setSelectedPreviewElement(null);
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
    setSelectedPreviewElement(null);
    flash('기본 설정으로 되돌렸습니다.');
  }

  function togglePreviewGrid() {
    setShowPreviewGrid((current) => {
      const next = !current;
      writeStorage(STORAGE_KEYS.previewGrid, next);
      return next;
    });
  }

  function navigateToEditor(element: PreviewElementKey) {
    setSelectedPreviewElement(element);

    const sloganIndex = element.startsWith('slogan:') ? Number(element.slice('slogan:'.length)) : null;
    const sectionId = element === 'icon'
      ? 'editor-icon'
      : element.startsWith('word:')
        ? `editor-word-${element.slice('word:'.length)}`
        : 'editor-slogan';
    const section = document.getElementById(sectionId) as HTMLDetailsElement | null;
    if (!section) return;

    section.open = true;
    window.requestAnimationFrame(() => {
      const target = sloganIndex === null ? section.querySelector('summary') : document.getElementById(`editor-slogan-line-${sloganIndex}`);
      const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      target?.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth', block: 'center' });
      const focusTarget = sloganIndex === null ? target : target?.querySelector('textarea');
      if (focusTarget instanceof HTMLElement) focusTarget.focus({ preventScroll: true });
    });
  }

  function addWord() {
    const nextIndex = settings.words.length + 1;
    const word: WordStyle = {
      id: window.crypto.randomUUID(),
      text: `새단어${nextIndex}`,
      inheritTypography: true,
      inheritColor: true,
      ...settings.globalStyle,
      offsetX: 0,
      offsetY: 0,
    };
    setSettings((current) => ({ ...current, words: [...current.words, word] }));
    flash(`${nextIndex}번째 단어를 추가했습니다.`);
  }

  function addSlogan() {
    setSettings((current) => {
      const nextIndex = current.slogan.lines.length + 1;
      const previous = current.slogan.lines.at(-1) ?? defaultSettings.slogan.lines[0];
      const line: SloganLineStyle = {
        ...previous,
        text: `새 슬로건 ${nextIndex}`,
        size: nextIndex === 1 ? 20 : Math.min(previous.size, 15),
        weight: nextIndex === 1 ? 700 : 400,
        color: nextIndex === 1 ? '#172033' : '#667085',
        offsetX: 0,
        offsetY: 0,
      };
      return {
        ...current,
        slogan: { ...current.slogan, visible: true, lines: [...current.slogan.lines, line] },
      };
    });
    flash('슬로건을 추가했습니다.');
  }

  function removeWord(id: string) {
    if (settings.words.length <= 1) {
      flash('로고에는 단어가 하나 이상 필요합니다.');
      return;
    }
    setSettings((current) => ({ ...current, words: current.words.filter((word) => word.id !== id) }));
    if (selectedPreviewElement === `word:${id}`) setSelectedPreviewElement(null);
  }

  function applyPalette(palette: ColorPalette) {
    setSettings((current) => ({
      ...current,
      iconColor: palette.icon,
      iconBackground: palette.background,
      globalStyle: { ...current.globalStyle, color: palette.first },
      words: current.words.map((word, index) => word.inheritColor ? word : { ...word, color: index === 0 ? palette.first : palette.second }),
    }));
  }

  function applyRandomPalette() {
    const palette = createRandomPalette(settings.canvasColor);
    setRandomPalette(palette);
    applyPalette(palette);
    flash('가독성을 확인한 랜덤 조합을 적용했습니다.');
  }

  function openEditor(nextSettings: StudioSettings) {
    setSettings(nextSettings);
    setActiveId(null);
    setSelectedPreviewElement(null);
    setRandomPalette(null);
    focusEditorOnOpen.current = true;
    window.location.hash = 'editor';
  }

  function startLogo(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const name = new FormData(form).get('logoName');
    if (typeof name !== 'string' || !name.trim()) return;

    const draft = structuredClone(defaultSettings);
    const words = name.trim().split(/\s+/).map((text, index) => ({
      ...(draft.words[index] ?? draft.words[0]),
      id: `named-word-${index + 1}`,
      text,
    }));
    logoNameDialog.current?.close();
    form.reset();
    openEditor({
      ...draft,
      words,
      slogan: { ...draft.slogan, visible: false, lines: [{ ...draft.slogan.lines[0], text: '' }] },
    });
  }

  function openTemplate(template: LogoTemplate) {
    openEditor(structuredClone(template.settings));
    flash(`${template.name} 템플릿을 열었습니다.`);
  }

  return (
    <div className={`studio-shell ${showEditor ? 'studio-editor-page' : 'studio-catalog-page'}`}>
      <div className="studio-header-stack">
        <header className="app-header">
          <a className="app-identity" href="#templates">
            <span className="app-symbol"><Layers3 size={18} strokeWidth={2.4} /></span>
            <strong>로고 스튜디오</strong>
          </a>
          <nav className="studio-nav" aria-label="주 메뉴">
            <a href="#templates" aria-current={showEditor ? undefined : 'page'}>로고 템플릿</a>
            <button type="button" className="studio-nav-upcoming" aria-haspopup="dialog" onClick={() => iconMakerDialog.current?.showModal()}>
              아이콘 제작기 <small>추후 추가 예정</small>
            </button>
            <a href="#editor" aria-current={showEditor ? 'page' : undefined}>편집 도구</a>
          </nav>
        </header>
        {showEditor && (
          <div className="editor-header" role="region" aria-label="로고 편집 작업공간">
            <span className="editor-workspace-label">다단어 로고 · 로컬 작업공간</span>
            <div className="header-status">
              <span className="autosave"><Check size={14} /> 이 기기에 자동 저장</span>
              <button type="button" className="button secondary icon-button" onClick={resetSettings} aria-label="기본값으로 초기화" title="기본값으로 초기화"><RotateCcw size={17} /></button>
              <button type="button" className="button secondary" onClick={duplicateCurrent}><Plus size={16} /> 새 조합</button>
              <button type="button" className="button primary" onClick={saveCombination} aria-label="조합 저장"><Save size={16} /> 조합 저장</button>
            </div>
          </div>
        )}
      </div>

      <dialog ref={iconMakerDialog} className="studio-dialog" aria-labelledby="icon-maker-title">
        <h2 id="icon-maker-title">아이콘 제작기는 준비 중이에요</h2>
        <form method="dialog">
          <button type="submit" className="studio-dialog-close">닫기</button>
        </form>
      </dialog>

      <dialog ref={logoNameDialog} className="studio-dialog logo-name-dialog" aria-labelledby="logo-name-title">
        <h2 id="logo-name-title">로고 이름을 입력하세요</h2>
        <form onSubmit={startLogo}>
          <label htmlFor="logo-name">로고 이름</label>
          <input id="logo-name" name="logoName" type="text" placeholder="예: 이음 스튜디오" required pattern={String.raw`.*\S.*`} />
          <div className="logo-name-actions">
            <button type="button" className="button secondary" onClick={() => logoNameDialog.current?.close()}>취소</button>
            <button type="submit" className="studio-dialog-close">편집 시작</button>
          </div>
        </form>
      </dialog>

      {showEditor ? <main className="studio-layout">
        <aside className="controls-panel entrance entrance-2" aria-label="로고 속성 편집">
          <div className="panel-heading">
            <h1 ref={editorHeading} tabIndex={-1}>로고 편집 도구</h1>
            <p>아이콘과 여러 단어의 모양을 각각 조절합니다.</p>
            <div className="add-element-area">
              <button type="button" className="add-word-button" onClick={addWord}><Plus size={16} aria-hidden="true" /> 단어 추가</button>
              <button type="button" className="add-slogan-button" onClick={addSlogan}><Plus size={16} aria-hidden="true" /> 슬로건 추가</button>
              <span>단어 {settings.words.length}개 · 슬로건 {settings.slogan.lines.length}개</span>
            </div>
          </div>
          <details className="control-section layout-control">
            <summary>
              <span className="section-index layout">LAY</span>
              <span><strong>전체 배치</strong><small>{settings.layout === 'horizontal' ? '가로 배치' : '세로 배치'} · 단어 간격 {settings.gap}px</small></span>
              <ChevronDown size={16} aria-hidden="true" />
            </summary>
            <div className="section-content layout-section-content">
              <SegmentedControl value={settings.layout} onChange={(value) => update('layout', value)} />
              <div className="layout-ranges">
                <RangeField label="단어 간격" value={settings.gap} min={0} max={40} suffix="px" onChange={(value) => update('gap', value)} />
                <PositionControl x={settings.logoOffsetX} y={settings.logoOffsetY} onChange={({ x, y }) => setSettings((current) => ({ ...current, logoOffsetX: x, logoOffsetY: y }))} />
                <div className="field-grid two">
                  <RangeField label="로고 가로 위치" value={settings.logoOffsetX} min={-120} max={120} suffix="px" onChange={(value) => update('logoOffsetX', value)} />
                  <RangeField label="로고 세로 위치" value={settings.logoOffsetY} min={-80} max={80} suffix="px" onChange={(value) => update('logoOffsetY', value)} />
                </div>
              </div>
            </div>
          </details>

          <details id="editor-icon" className={`control-section${selectedPreviewElement === 'icon' ? ' preview-linked-active' : ''}`} open>
            <summary>
              <span className="section-index">00</span>
              <span><strong>아이콘</strong><small>{iconOptions.length}개 · {settings.iconShape === 'rounded' ? '둥근 사각형' : settings.iconShape === 'circle' ? '원형' : '배경 없음'}</small></span>
              <ChevronDown size={16} aria-hidden="true" />
            </summary>
            <div className="section-content">
              <div className="icon-library-heading">
                <div><strong>{showAllIcons ? '전체 아이콘' : '추천 · 최근 선택'}</strong><span>{iconOptions.length}개 기본 아이콘</span></div>
                <button type="button" className={showAllIcons ? 'open' : ''} aria-expanded={showAllIcons} onClick={() => setShowAllIcons((current) => !current)}>{showAllIcons ? '접기' : '더보기'} <ChevronDown size={13} /></button>
              </div>
              {!showAllIcons && (
                <div className="icon-grid quick-icons" role="group" aria-label="추천 및 최근 아이콘">
                  {quickIconNames.map((name) => {
                    const option = iconOptions.find((item) => item.name === name)!;
                    return <BuiltInIconButton key={name} option={option} active={settings.icon === name} onSelect={() => selectIcon(name)} />;
                  })}
                  {settings.customIcon && <CustomIconButton icon={settings.customIcon} active={settings.icon === 'custom'} onSelect={() => selectIcon('custom')} />}
                </div>
              )}
              {showAllIcons && (
                <div className="icon-library-more">
                  <div className="icon-grid" role="group" aria-label="전체 아이콘">
                    {settings.customIcon && <CustomIconButton icon={settings.customIcon} active={settings.icon === 'custom'} onSelect={() => selectIcon('custom')} />}
                    {iconOptions.map((option) => <BuiltInIconButton key={option.name} option={option} active={settings.icon === option.name} onSelect={() => selectIcon(option.name)} />)}
                  </div>
                </div>
              )}
              <label className="upload-icon-button">
                <Upload size={15} />
                <span><strong>아이콘 직접 업로드</strong><small>PNG · JPEG · WebP, 최대 2MB</small></span>
                <input type="file" accept="image/png,image/jpeg,image/webp" onChange={uploadCustomIcon} />
              </label>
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

          {settings.words.map((word, index) => (
            <WordEditor
              key={word.id}
              index={index}
              word={word}
              globalStyle={settings.globalStyle}
              active={selectedPreviewElement === `word:${word.id}`}
              canRemove={settings.words.length > 1}
              onChange={(next) => updateWord(word.id, next)}
              onToggleTypographyInheritance={(checked) => updateWord(word.id, { ...word, inheritTypography: checked })}
              onToggleColorInheritance={(checked) => updateWord(word.id, { ...word, inheritColor: checked })}
              onRemove={() => removeWord(word.id)}
            />
          ))}
          <SloganEditor
            slogan={settings.slogan}
            selectedLineIndex={selectedPreviewElement?.startsWith('slogan:') ? Number(selectedPreviewElement.slice('slogan:'.length)) : null}
            onChange={(slogan) => update('slogan', slogan)}
          />
        </aside>

        <section className="preview-stage entrance entrance-3" aria-label="로고 실시간 미리보기">
          <div className="stage-toolbar">
            <div><span className="live-dot" /><strong>실시간 미리보기</strong><small>100%</small></div>
            <div className="stage-actions">
              <button type="button" className="toolbar-button" onClick={copySettings}><Copy size={15} /><span>설정 복사</span></button>
              <button
                type="button"
                className={`toolbar-button grid-toggle${showPreviewGrid ? ' active' : ''}`}
                aria-label={showPreviewGrid ? '모눈 배경 끄기' : '모눈 배경 켜기'}
                aria-pressed={showPreviewGrid}
                title={showPreviewGrid ? '모눈 배경 끄기' : '모눈 배경 켜기'}
                onClick={togglePreviewGrid}
              >
                <Grid3X3 size={15} /><span>{showPreviewGrid ? '모눈 끄기' : '모눈 켜기'}</span>
              </button>
              <ColorField label="캔버스" value={settings.canvasColor} onChange={(value) => update('canvasColor', value)} />
            </div>
          </div>
          <div className="canvas-wrap">
            <LogoCanvas settings={settings} showGrid={showPreviewGrid} selectedElement={selectedPreviewElement} onSelectElement={navigateToEditor} />
          </div>
          <div className="palette-strip" aria-label="추천 색상 조합">
            <div className="palette-heading"><strong>색상 조합</strong><span>브랜드 영감 · {palettes.length}개</span></div>
            <div className="palette-options">
              <button type="button" className="random-palette" aria-label="가독성을 고려한 랜덤 색상 조합 적용" onClick={applyRandomPalette}>
                <Shuffle size={15} />
                {randomPalette && <span className="random-swatches" aria-hidden="true"><i style={{ background: randomPalette.background }} /><i style={{ background: randomPalette.first }} /><i style={{ background: randomPalette.second }} /></span>}
                <span>랜덤 조합</span>
              </button>
              {palettes.map((palette) => {
                const firstWord = settings.words[0];
                const secondWord = settings.words[1];
                const firstColor = firstWord ? (firstWord.inheritColor ? settings.globalStyle.color : firstWord.color) : settings.globalStyle.color;
                const secondColor = secondWord ? (secondWord.inheritColor ? settings.globalStyle.color : secondWord.color) : palette.second;
                const isActive = settings.iconBackground === palette.background && firstColor === palette.first && secondColor === palette.second;
                return (
                  <button key={palette.id} type="button" className={isActive ? 'active' : ''} aria-label={`${palette.name} 적용`} aria-pressed={isActive} onClick={() => applyPalette(palette)}>
                    <i style={{ background: palette.background }} /><i style={{ background: palette.first }} /><i style={{ background: palette.second }} /><span>{palette.name}</span>
                  </button>
                );
              })}
            </div>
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
                  <button type="button" className="saved-preview" onClick={() => loadCombination(item)}><LogoCanvas settings={item.settings} thumbnail /></button>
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
      </main> : (
        <TemplateCatalog ready={ready} onStart={() => logoNameDialog.current?.showModal()} onSelect={openTemplate} />
      )}

      <div className={`toast ${notice ? 'show' : ''}`} role="status" aria-live="polite">{notice}</div>
    </div>
  );
}
