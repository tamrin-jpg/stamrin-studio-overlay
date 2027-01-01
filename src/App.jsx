import React, { useState, useEffect, useMemo } from 'react';
import {
  Sparkles, Play, Monitor, Smartphone, FlaskConical, Palette, Layers,
  Gift, Volume2, Frame, Type, Wand2, Users, Coins, MessageSquare,
  Lightbulb, Settings, HelpCircle, ChevronDown, ChevronRight, Copy, Check,
  Radio, RotateCcw, Search, Trash2, RefreshCw, ExternalLink, Info,
  Music, Heart, Share2, UserPlus, Bell, Send, Flame, Mic, Pause, SkipForward,
  Square, Plus, X, Activity, Bot, Target, SlidersHorizontal
} from 'lucide-react';
import { isFirebaseConfigured, saveCloudState } from './firebase';

const STORAGE_KEY = 'tamrin_studio_overlay_v1';

const DEFAULT_WIDGETS = [
  {
    id: 'notif-chat',
    name: 'Notif Chat',
    desc: 'Satu kotak tanpa menumpuk, gift mendapat garis warna aksen.',
    urlPath: '/overlay/chat',
    enabled: true,
    isFull: false,
    theme: 'Kaca Gelap',
    opacity: 0.45,
    accent: '#7C5CFF',
    font: 'Jakarta',
    duration: 8,
    compact: false,
    includeGift: true,
    posX: 30,
    posY: 1480,
    scale: 1,
    maxWidth: 640,
    reverseAnim: false,
    sound: true,
    volume: 0.7,
    islandDir: 'Kiri',
    boxShape: 'Ikut gaya',
    borderWidth: 1.5,
    blur: 0,
    avatarFrame: 'Bulat',
    avatarRotate: 0
  },
  {
    id: 'notif-join',
    name: 'Notif Join',
    desc: 'Pil kecil nama penonton yang baru join live.',
    urlPath: '/overlay/join',
    enabled: true,
    isFull: false,
    theme: 'Dynamic Island',
    opacity: 0.85,
    accent: '#F97316',
    font: 'Jakarta',
    duration: 4,
    compact: true,
    includeGift: false,
    posX: 50,
    posY: 160,
    scale: 0.95,
    maxWidth: 420,
    reverseAnim: false,
    sound: false,
    volume: 0.5,
    islandDir: 'Tengah',
    boxShape: 'Kapsul',
    borderWidth: 1,
    blur: 6,
    avatarFrame: 'Bulat',
    avatarRotate: 0
  },
  {
    id: 'notif-follow',
    name: 'Notif Follow',
    desc: 'Kartu berisi foto, nama, ucapan, dan garis waktu menyusut.',
    urlPath: '/overlay/follow',
    enabled: true,
    isFull: false,
    theme: 'Kaca Gelap',
    opacity: 0.88,
    accent: '#F59E0B',
    font: 'Jakarta',
    duration: 5,
    compact: false,
    includeGift: false,
    posX: 50,
    posY: 320,
    scale: 1,
    maxWidth: 520,
    reverseAnim: false,
    sound: true,
    volume: 0.7,
    islandDir: 'Kiri',
    boxShape: 'Ikut gaya',
    borderWidth: 1.5,
    blur: 4,
    avatarFrame: 'Bulat',
    avatarRotate: 0
  },
  {
    id: 'top-like-share',
    name: 'Top Like & Top Share',
    desc: 'Papan peringkat minimal penonton paling aktif.',
    urlPath: '/overlay/top',
    enabled: true,
    isFull: false,
    theme: 'Kaca Gelap',
    opacity: 0.72,
    accent: '#FBBF24',
    font: 'Jakarta',
    duration: 0,
    compact: false,
    includeGift: false,
    posX: 20,
    posY: 460,
    scale: 0.9,
    maxWidth: 320,
    reverseAnim: false,
    sound: false,
    volume: 0.5,
    islandDir: 'Kiri',
    boxShape: 'Ikut gaya',
    borderWidth: 1,
    blur: 0,
    avatarFrame: 'Bulat',
    avatarRotate: 0
  },
  {
    id: 'goal-follow',
    name: 'Goal Follow',
    desc: 'Bar target dengan efek konfeti + pesan janji saat 100%, naik otomatis.',
    urlPath: '/overlay/goal-follow',
    enabled: true,
    isFull: false,
    theme: 'Dynamic Island',
    opacity: 0.86,
    accent: '#F97316',
    font: 'Jakarta',
    duration: 0,
    compact: false,
    includeGift: false,
    posX: 50,
    posY: 220,
    scale: 0.95,
    maxWidth: 480,
    reverseAnim: false,
    sound: true,
    volume: 0.7,
    islandDir: 'Tengah',
    boxShape: 'Kapsul',
    borderWidth: 1,
    blur: 0,
    avatarFrame: 'Bulat',
    avatarRotate: 0
  },
  {
    id: 'status-live',
    name: 'Status Live',
    desc: 'Kapsul hitam titik merah LIVE + penonton aktif + total join harian.',
    urlPath: '/overlay/status',
    enabled: true,
    isFull: false,
    theme: 'Dynamic Island',
    opacity: 0.9,
    accent: '#EF4444',
    font: 'Jakarta',
    duration: 0,
    compact: true,
    includeGift: false,
    posX: 20,
    posY: 80,
    scale: 0.95,
    maxWidth: 340,
    reverseAnim: false,
    sound: false,
    volume: 0.5,
    islandDir: 'Kiri',
    boxShape: 'Kapsul',
    borderWidth: 1,
    blur: 0,
    avatarFrame: 'Bulat',
    avatarRotate: 0
  },
  {
    id: 'jam',
    name: 'Jam',
    desc: 'Kapsul hitam tipis berisi jam & tanggal real-time.',
    urlPath: '/overlay/clock',
    enabled: true,
    isFull: false,
    theme: 'Dynamic Island',
    opacity: 0.85,
    accent: '#F59E0B',
    font: 'Space Grotesk',
    duration: 0,
    compact: true,
    includeGift: false,
    posX: 82,
    posY: 80,
    scale: 0.9,
    maxWidth: 240,
    reverseAnim: false,
    sound: false,
    volume: 0.5,
    islandDir: 'Kanan',
    boxShape: 'Kapsul',
    borderWidth: 1,
    blur: 0,
    avatarFrame: 'Bulat',
    avatarRotate: 0
  },
  {
    id: 'lagi-diputar',
    name: 'Lagi Diputar',
    desc: 'Widget musik interaktif dengan judul lagu & progress bar.',
    urlPath: '/overlay/now-playing',
    enabled: true,
    isFull: false,
    theme: 'Kaca Gelap',
    opacity: 0.8,
    accent: '#F59E0B',
    font: 'Jakarta',
    duration: 0,
    compact: false,
    includeGift: false,
    posX: 50,
    posY: 920,
    scale: 0.95,
    maxWidth: 420,
    reverseAnim: false,
    sound: false,
    volume: 0.6,
    islandDir: 'Kiri',
    boxShape: 'Ikut gaya',
    borderWidth: 1,
    blur: 0,
    avatarFrame: 'Bulat',
    avatarRotate: 0
  }
];

const PREVIEW_CHIPS = [
  'Notif Chat', 'Notif Join', 'Notif Follow', 'Top Like', 'Top Share',
  'Notif Island', 'Goal Like/Share/Follow', 'Status Live', 'Jam', 'Lagi Diputar',
  'Notif/QR/Target/Top Sawer', 'Balas Otomatis', 'Notif CO', 'Notif Gift',
  'Peliharaan', 'Notif Lapar', 'Top Gift Pesta', 'Tap-Tap Gemoy'
];

const RANDOM_NAMES = ['joko_ganteng', 'dewi99', 'mamang.racing', 'RizkyGamer', 'DinaKawaii', 'FajarPro', 'AndiJambi'];
const RANDOM_CHATS = [
  'halo kak! 👋',
  'Gas terus bang! Seru banget live-nya',
  'Mantap overlay barunya rapi banget!',
  'Salam dari Jambi bang!',
  'Jangan lupa minum air ya streamer',
  'Keren banget efek notifikasinya'
];

const DEFAULT_SOUNDS = [
  { id: 's1', name: 'Ding Notif', freq: 880, type: 'sine', duration: 0.25 },
  { id: 's2', name: 'Gift Jackpot', freq: 523.25, type: 'triangle', duration: 0.45 },
  { id: 's3', name: 'Alert Hype', freq: 660, type: 'sawtooth', duration: 0.3 },
  { id: 's4', name: 'Pop Lucu', freq: 440, type: 'sine', duration: 0.16 },
  { id: 's5', name: 'Klakson', freq: 220, type: 'square', duration: 0.35 },
  { id: 's6', name: 'Tepuk Tangan', freq: 330, type: 'triangle', duration: 0.5 }
];

function formatTime(date) {
  return date.toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit', second: '2-digit' });
}

function playSynth(freq = 660, type = 'sine', duration = 0.25, volume = 0.08) {
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(freq * 1.45, ctx.currentTime + duration * 0.6);
    gain.gain.setValueAtTime(Math.max(0.01, volume), ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + duration);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + duration + 0.02);
  } catch (e) {}
}

function speakTTS(text) {
  try {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const utter = new SpeechSynthesisUtterance(text);
      utter.lang = 'id-ID';
      utter.rate = 1;
      window.speechSynthesis.speak(utter);
    }
  } catch (e) {}
}

export default function App() {
  const baseUrl = typeof window !== 'undefined' ? window.location.origin : 'http://127.0.0.1:5173';
  const isDockMode = typeof window !== 'undefined' && new URLSearchParams(window.location.search).get('mode') === 'dock';
  const isDeckMode = typeof window !== 'undefined' && new URLSearchParams(window.location.search).get('mode') === 'deck';

  const [activePage, setActivePage] = useState('mulai');
  const [penontonOpen, setPenontonOpen] = useState(false);
  const [copiedId, setCopiedId] = useState(null);
  const [toast, setToast] = useState(null);
  const [now, setNow] = useState(new Date());

  // Persistent config
  const [config, setConfig] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) return JSON.parse(saved);
    } catch (e) {}
    return {
      tiktokUser: 'tam_efootball',
      youtubeChannel: '',
      character: 'Clean',
      widgets: DEFAULT_WIDGETS,
      runningTextEnabled: true,
      runningTexts: [
        'Selamat datang di live aku! ✨',
        'Jangan lupa follow ya 💖',
        'Tap-tap layarnya biar makin rame 🤍'
      ],
      customTextTitle: 'LIVE SPESIAL HARI INI',
      customDesignMsg: 'Terima kasih {nama} sudah {aksi}!',
      sawerLink: 'https://saweria.co/tamrinstudio',
      takoLink: 'https://tako.id/tamrinstudio',
      sawerMin: 5000,
      ttsEnabled: true,
      bgMode: 'Dark Obsidian',
      language: 'Bahasa Indonesia',
      firebaseRoom: 'tamrin-default',
      frameStyle: 'Neon Amber',
      frameColor: '#F59E0B',
      frameRadius: 20,
      frameThickness: 3,
      giftAlertTitle: 'GIFT MASUK!',
      giftAlertDuration: 5,
      giftAlertVideoUrl: '',
      giftAlertSound: true,
      sounds: DEFAULT_SOUNDS
    };
  });

  const [selectedWidgetId, setSelectedWidgetId] = useState('notif-chat');

  // Dock collapsible sections state
  const [dockOpen, setDockOpen] = useState({
    status: true,
    chat: true,
    balas: true,
    tes: true,
    running: true,
    mic: true,
    goal: true,
    setelan: true,
    lainnya: true,
    lagu: true
  });
  const toggleDock = (key) => setDockOpen((p) => ({ ...p, [key]: !p[key] }));

  // Live / Simulator states
  const [isConnected, setIsConnected] = useState(false);
  const [simName, setSimName] = useState('');
  const [simMessage, setSimMessage] = useState('');
  const [newRunningText, setNewRunningText] = useState('');
  const [micActive, setMicActive] = useState(true);
  const [micPaused, setMicPaused] = useState(false);
  const [songVolume, setSongVolume] = useState(0.8);
  const [songPlaying, setSongPlaying] = useState(false);
  const [songQueue, setSongQueue] = useState([]);
  const [newSongTitle, setNewSongTitle] = useState('');

  const [activeChips, setActiveChips] = useState(PREVIEW_CHIPS);
  const [notifications, setNotifications] = useState([]);
  const [stats, setStats] = useState({ chat: 3, gift: 5, join: 0, follow: 1, like: 57, share: 1 });
  const [chatLog, setChatLog] = useState([
    { id: 1, name: 'joko_ganteng', text: 'kirim Rose', type: 'gift', mins: 56, color: 'bg-indigo-600' },
    { id: 2, name: 'dewi99', text: 'halo kak! 👋', type: 'chat', mins: 56, color: 'bg-amber-600' },
    { id: 3, name: 'dewi99', text: 'kirim Rose', type: 'gift', mins: 59, color: 'bg-amber-600' },
    { id: 4, name: 'dewi99', text: 'kirim Rose', type: 'gift', mins: 129, color: 'bg-amber-600' },
    { id: 5, name: 'mamang.racing', text: 'kirim Rose', type: 'gift', mins: 129, color: 'bg-emerald-600' }
  ]);
  const [dockSearch, setDockSearch] = useState('');
  const [dockGiftOnly, setDockGiftOnly] = useState(false);
  const [topLikes, setTopLikes] = useState([{ name: 'dewi99', count: 1420 }, { name: 'joko_ganteng', count: 980 }]);
  const [topShares, setTopShares] = useState([{ name: 'mamang.racing', count: 18 }, { name: 'AndiJambi', count: 11 }]);
  const [goalFollowCount, setGoalFollowCount] = useState(68);
  const [goalFollowTarget, setGoalFollowTarget] = useState(100);
  const [viewers, setViewers] = useState(0);
  const [totalJoins, setTotalJoins] = useState(0);
  const [ideaText, setIdeaText] = useState('');

  // Sawer test form
  const [sawerName, setSawerName] = useState('SultanJambi');
  const [sawerAmount, setSawerAmount] = useState(25000);
  const [sawerMsg, setSawerMsg] = useState('Semangat live bang! Jangan lupa ngopi.');
  const [sawerHistory, setSawerHistory] = useState([
    { id: 1, name: 'BudiSantoso', amount: 10000, msg: 'Mantap overlaynya!', time: '15:40' }
  ]);

  // Soundboard add form
  const [newSoundName, setNewSoundName] = useState('');

  // Studio OBS states
  const [obsScenes, setObsScenes] = useState([
    { id: 'sc-1', name: 'Starting Soon', active: false },
    { id: 'sc-2', name: 'Live Utama (Full Cam)', active: true },
    { id: 'sc-3', name: 'Gaming / Screen Share', active: false },
    { id: 'sc-4', name: 'BRB / Istirahat', active: false },
    { id: 'sc-5', name: 'Ending / Terima Kasih', active: false }
  ]);
  const [obsStreamActive, setObsStreamActive] = useState(false);
  const [obsRecordActive, setObsRecordActive] = useState(false);
  const [obsMicMuted, setObsMicMuted] = useState(false);
  const [obsDesktopMuted, setObsDesktopMuted] = useState(false);
  const [newSceneName, setNewSceneName] = useState('');

  useEffect(() => {
    const t = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(t);
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(config));
    } catch (e) {}
  }, [config]);

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(null), 2600);
  };

  const copyText = async (text, id) => {
    try {
      await navigator.clipboard.writeText(text);
    } catch (e) {}
    setCopiedId(id);
    showToast('Tautan berhasil disalin!');
    setTimeout(() => setCopiedId(null), 1800);
  };

  const handleSyncCloud = async () => {
    if (!isFirebaseConfigured) {
      showToast('Isi .env Firebase terlebih dahulu untuk sinkron cloud.');
      return;
    }
    const ok = await saveCloudState(config.firebaseRoom || 'tamrin-default', config);
    showToast(ok ? 'Tersimpan ke Firebase Cloud!' : 'Gagal menyimpan ke Firebase.');
  };

  const selectedWidget = useMemo(
    () => config.widgets.find((w) => w.id === selectedWidgetId) || config.widgets[0],
    [config.widgets, selectedWidgetId]
  );

  const updateWidget = (id, patch) => {
    setConfig((prev) => ({
      ...prev,
      widgets: prev.widgets.map((w) => (w.id === id ? { ...w, ...patch } : w))
    }));
  };

  const resetWidget = (id) => {
    const def = DEFAULT_WIDGETS.find((w) => w.id === id);
    if (def) {
      updateWidget(id, { ...def });
      showToast(`Pengaturan ${def.name} dikembalikan ke awal.`);
    }
  };

  const triggerSim = (type, customUser, customText) => {
    const name = (customUser ?? simName).trim() || RANDOM_NAMES[Math.floor(Math.random() * RANDOM_NAMES.length)];
    const msg = (customText ?? simMessage).trim() || RANDOM_CHATS[Math.floor(Math.random() * RANDOM_CHATS.length)];
    const id = Date.now() + Math.random();
    const colors = ['bg-indigo-600', 'bg-amber-600', 'bg-emerald-600', 'bg-rose-600', 'bg-sky-600'];
    const color = colors[Math.floor(Math.random() * colors.length)];

    setStats((s) => ({ ...s, [type]: (s[type] || 0) + 1 }));

    if (type === 'chat') {
      setChatLog((prev) => [{ id, name, text: msg, type: 'chat', mins: 0, color }, ...prev.slice(0, 29)]);
      setNotifications((prev) => [{ id, type: 'chat', name, text: msg }, ...prev.slice(0, 4)]);
      if (config.ttsEnabled) speakTTS(`${name} bilang: ${msg}`);
    } else if (type === 'gift') {
      setChatLog((prev) => [{ id, name, text: 'kirim Rose', type: 'gift', mins: 0, color }, ...prev.slice(0, 29)]);
      setNotifications((prev) => [{ id, type: 'gift', name, text: 'kirim Rose (1 Koin)' }, ...prev.slice(0, 4)]);
      playSynth(523.25, 'triangle', 0.4, 0.08);
    } else if (type === 'join') {
      setTotalJoins((v) => v + 1);
      setViewers((v) => v + 1);
      setNotifications((prev) => [{ id, type: 'join', name, text: 'baru bergabung' }, ...prev.slice(0, 4)]);
    } else if (type === 'follow') {
      setGoalFollowCount((c) => {
        const next = c + 5;
        if (next >= goalFollowTarget) {
          setGoalFollowTarget((t) => t + 50);
          showToast('Goal Follow 100%! Target naik otomatis.');
          return next;
        }
        return next;
      });
      setNotifications((prev) => [{ id, type: 'follow', name, text: 'mulai mengikuti!' }, ...prev.slice(0, 4)]);
      playSynth(660, 'sine', 0.25, 0.08);
    } else if (type === 'like') {
      setTopLikes((prev) => {
        const existing = prev.find((p) => p.name === name);
        const updated = existing
          ? prev.map((p) => (p.name === name ? { ...p, count: p.count + 120 } : p))
          : [...prev, { name, count: 120 }];
        return updated.sort((a, b) => b.count - a.count).slice(0, 5);
      });
      setNotifications((prev) => [{ id, type: 'like', name, text: 'Tap-tap 120 Like!' }, ...prev.slice(0, 4)]);
    } else if (type === 'share') {
      setTopShares((prev) => {
        const existing = prev.find((p) => p.name === name);
        const updated = existing
          ? prev.map((p) => (p.name === name ? { ...p, count: p.count + 1 } : p))
          : [...prev, { name, count: 1 }];
        return updated.sort((a, b) => b.count - a.count).slice(0, 5);
      });
      setNotifications((prev) => [{ id, type: 'share', name, text: 'membagikan live!' }, ...prev.slice(0, 4)]);
    }
  };

  const triggerSawer = () => {
    const id = Date.now();
    const entry = {
      id,
      name: sawerName || 'Anonim',
      amount: Number(sawerAmount) || 5000,
      msg: sawerMsg || 'Semangat terus!',
      time: new Date().toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' })
    };
    setSawerHistory((prev) => [entry, ...prev.slice(0, 19)]);
    setNotifications((prev) => [
      { id, type: 'sawer', name: entry.name, text: `Rp${entry.amount.toLocaleString('id-ID')} — ${entry.msg}` },
      ...prev.slice(0, 4)
    ]);
    playSynth(587.33, 'triangle', 0.45, 0.1);
    if (config.ttsEnabled) {
      speakTTS(`Terima kasih ${entry.name} atas saweran sebesar ${entry.amount} rupiah. Pesannya: ${entry.msg}`);
    }
    showToast(`Alert sawer Rp${entry.amount.toLocaleString('id-ID')} aktif!`);
  };

  const toggleChip = (chip) => {
    setActiveChips((prev) =>
      prev.includes(chip) ? prev.filter((c) => c !== chip) : [...prev, chip]
    );
  };

  const filteredChats = chatLog.filter((c) => {
    const matchSearch =
      c.name.toLowerCase().includes(dockSearch.toLowerCase()) ||
      c.text.toLowerCase().includes(dockSearch.toLowerCase());
    const matchGift = dockGiftOnly ? c.type === 'gift' : true;
    return matchSearch && matchGift;
  });

  const navGroups = [
    {
      label: 'MULAI',
      items: [
        { id: 'mulai', label: 'Mulai di sini', icon: Play },
        { id: 'dock', label: 'Dock pas live', icon: Monitor },
        { id: 'studio-obs', label: 'Studio OBS', icon: Layers, badge: 'Full' },
        { id: 'deck-hp', label: 'Deck HP', icon: Smartphone, badge: 'Full' },
        { id: 'tes-overlay', label: 'Coba tanpa live', icon: FlaskConical }
      ]
    },
    {
      label: 'TAMPILAN LIVE',
      items: [
        { id: 'karakter', label: 'Pilih karakter', icon: Palette },
        { id: 'obs', label: 'Pasang di OBS', icon: Radio },
        { id: 'alert-gift', label: 'Alert & video gift', icon: Gift },
        { id: 'soundboard', label: 'Soundboard', icon: Volume2 },
        { id: 'bingkai', label: 'Bingkai kamera', icon: Frame },
        { id: 'teks-layar', label: 'Teks di layar', icon: Type },
        { id: 'desain-custom', label: 'Desain custom', icon: Wand2 }
      ]
    },
    {
      label: 'CUAN',
      items: [{ id: 'sawer', label: 'Sawer & Baca Komen', icon: Coins }]
    },
    {
      label: 'LAINNYA',
      items: [
        { id: 'teman', label: 'Teman', icon: MessageSquare },
        { id: 'kasih-ide', label: 'Kasih Ide', icon: Lightbulb },
        { id: 'pengaturan', label: 'Pengaturan', icon: Settings },
        { id: 'bantuan', label: 'Bantuan', icon: HelpCircle }
      ]
    }
  ];

  // Reusable Gemoy Dock Panel (matches the 4 screenshots closely)
  const renderGemoyDockPanel = (fullWidth = false) => (
    <div className={`${fullWidth ? 'w-full max-w-[420px] mx-auto' : 'w-full'} rounded-2xl bg-[#101116] border border-zinc-800/90 text-zinc-100 shadow-2xl overflow-hidden`}>
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-3 border-b border-zinc-800/80 bg-[#0D0E12]">
        <div className="flex items-center gap-2.5">
          <div className="h-7 w-7 rounded-full bg-gradient-to-br from-amber-300 to-orange-500 flex items-center justify-center text-sm shadow">
            🐻
          </div>
          <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
          <span className="font-extrabold text-sm tracking-tight">
            Gemoy <span className="text-orange-400">Dock</span>
          </span>
        </div>
        <div className="flex items-center gap-2 text-zinc-400">
          <button onClick={() => showToast('Dock disegarkan!')} className="p-1.5 hover:text-zinc-100 rounded-lg hover:bg-zinc-800">
            <RefreshCw className="w-4 h-4" />
          </button>
          <button onClick={() => setActivePage('pengaturan')} className="p-1.5 hover:text-zinc-100 rounded-lg hover:bg-zinc-800">
            <SlidersHorizontal className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Time & Status Pills */}
      <div className="flex items-center justify-center gap-2 px-3 py-2.5 border-b border-zinc-800/60 bg-[#0B0C10]">
        <div className="rounded-full bg-black border border-zinc-800 px-3 py-1 font-mono text-xs font-bold tracking-wider">
          {formatTime(now).slice(0, 5)}
        </div>
        <div className="flex items-center gap-2 rounded-full bg-black border border-zinc-800 px-3 py-1 text-xs">
          <span className={`h-2 w-2 rounded-full ${isConnected ? 'bg-red-500 animate-pulse' : 'bg-zinc-500'}`} />
          <span className="rounded bg-zinc-800 px-1.5 py-0.5 text-[10px] font-bold tracking-wider text-zinc-200">
            {isConnected ? 'LIVE' : 'NUNGGU'}
          </span>
          <span className="text-zinc-300 font-semibold">{viewers} <span className="text-zinc-500 font-normal">join</span></span>
          <span className="text-zinc-700">|</span>
          <span className="text-zinc-300 font-semibold">{totalJoins} <span className="text-zinc-500 font-normal">total join</span></span>
        </div>
      </div>

      <div className="p-3 space-y-2.5 max-h-[760px] overflow-y-auto">
        {/* Status Card */}
        <div className="rounded-xl bg-[#16171E] border border-zinc-800/80 overflow-hidden">
          <button onClick={() => toggleDock('status')} className="w-full flex items-center justify-between px-3.5 py-2.5">
            <span className="flex items-center gap-2 text-xs font-bold">
              <span className="p-1.5 rounded-lg bg-orange-500/15 text-orange-400">
                <Activity className="w-3.5 h-3.5" />
              </span>
              Status
            </span>
            <ChevronDown className={`w-4 h-4 text-zinc-500 transition-transform ${dockOpen.status ? '' : '-rotate-90'}`} />
          </button>
          {dockOpen.status && (
            <div className="px-3.5 pb-3.5 space-y-2.5">
              <p className="text-xs text-zinc-400">
                {isConnected ? `Terhubung ke @${config.tiktokUser}` : `Nyari live @${config.tiktokUser}..`}
              </p>
              <div className="flex gap-2">
                <input
                  value={config.tiktokUser}
                  onChange={(e) => setConfig((p) => ({ ...p, tiktokUser: e.target.value }))}
                  className="flex-1 rounded-lg bg-[#0D0E12] border border-zinc-800 px-3 py-2 text-xs outline-none focus:border-orange-500"
                />
                <button
                  onClick={() => {
                    setIsConnected((v) => !v);
                    showToast(!isConnected ? 'Berhasil terhubung!' : 'Koneksi diputus.');
                  }}
                  className="rounded-lg bg-zinc-800 hover:bg-zinc-700 px-4 py-2 text-xs font-bold"
                >
                  {isConnected ? 'Putus' : 'Sambung'}
                </button>
              </div>
              <div className="grid grid-cols-6 gap-1.5">
                {[
                  ['Chat', stats.chat],
                  ['Gift', stats.gift],
                  ['Join', stats.join],
                  ['Follow', stats.follow],
                  ['Like', stats.like],
                  ['Share', stats.share]
                ].map(([label, val]) => (
                  <div key={label} className="rounded-lg bg-[#0D0E12] border border-zinc-800/80 py-2 text-center">
                    <div className="text-[10px] text-zinc-400">{label}</div>
                    <div className="text-sm font-extrabold mt-0.5">{val}</div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Chat masuk Card */}
        <div className="rounded-xl bg-[#16171E] border border-zinc-800/80 overflow-hidden">
          <button onClick={() => toggleDock('chat')} className="w-full flex items-center justify-between px-3.5 py-2.5">
            <span className="flex items-center gap-2 text-xs font-bold">
              <span className="p-1.5 rounded-lg bg-orange-500/15 text-orange-400">
                <MessageSquare className="w-3.5 h-3.5" />
              </span>
              Chat masuk <span className="text-[10px] font-normal text-zinc-500">klik = tampilin lagi</span>
            </span>
            <ChevronDown className={`w-4 h-4 text-zinc-500 transition-transform ${dockOpen.chat ? '' : '-rotate-90'}`} />
          </button>
          {dockOpen.chat && (
            <div className="px-3.5 pb-3.5 space-y-2.5">
              <div className="flex items-center gap-2">
                <input
                  value={dockSearch}
                  onChange={(e) => setDockSearch(e.target.value)}
                  placeholder="cari nama / isi chat.."
                  className="flex-1 rounded-lg bg-[#0D0E12] border border-zinc-800 px-3 py-1.5 text-xs outline-none focus:border-orange-500"
                />
                <label className="flex items-center gap-1.5 text-[11px] text-zinc-300 cursor-pointer shrink-0">
                  <input
                    type="checkbox"
                    checked={dockGiftOnly}
                    onChange={(e) => setDockGiftOnly(e.target.checked)}
                    className="accent-orange-500 rounded"
                  />
                  gift aja
                </label>
              </div>
              <div className="max-h-56 overflow-y-auto space-y-1.5 pr-1">
                {filteredChats.map((c) => (
                  <button
                    key={c.id}
                    onClick={() => {
                      setNotifications((prev) => [{ id: Date.now(), type: c.type, name: c.name, text: c.text }, ...prev.slice(0, 4)]);
                      showToast(`Tampil ulang @${c.name} di overlay!`);
                    }}
                    className={`w-full flex items-center gap-2.5 rounded-xl px-2.5 py-2 text-left transition-colors ${
                      c.type === 'gift' ? 'bg-[#292218] hover:bg-[#332a1d]' : 'bg-[#0D0E12] hover:bg-zinc-900'
                    }`}
                  >
                    <div className={`h-7 w-7 rounded-full ${c.color} flex items-center justify-center text-xs font-bold uppercase shrink-0`}>
                      {c.name.charAt(0)}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="text-[11px]">
                        <span className="font-bold text-amber-400">@{c.name}</span>{' '}
                        <span className="text-[10px] text-zinc-500">{c.mins} mnt</span>
                      </div>
                      <div className="text-xs text-zinc-100 truncate">
                        {c.type === 'gift' ? '🎁 ' : ''}{c.text}
                      </div>
                    </div>
                    <RotateCcw className="w-3.5 h-3.5 text-zinc-500 shrink-0" />
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Balas otomatis Card */}
        <div className="rounded-xl bg-[#16171E] border border-zinc-800/80 overflow-hidden">
          <button onClick={() => toggleDock('balas')} className="w-full flex items-center justify-between px-3.5 py-2.5">
            <span className="flex items-center gap-2 text-xs font-bold">
              <span className="p-1.5 rounded-lg bg-orange-500/15 text-orange-400">
                <Bot className="w-3.5 h-3.5" />
              </span>
              Balas otomatis <span className="text-[10px] font-normal text-zinc-500">klik Salin lalu tempel di komentar</span>
            </span>
            <ChevronDown className={`w-4 h-4 text-zinc-500 transition-transform ${dockOpen.balas ? '' : '-rotate-90'}`} />
          </button>
          {dockOpen.balas && (
            <div className="px-3.5 pb-3.5 text-xs text-zinc-400 space-y-2">
              <p>Belum ada. Penonton yang nanya pakai kata kunci (atur di aplikasi, menu Balas Otomatis) muncul di sini.</p>
              <button
                onClick={() => copyText('Terima kasih banyak sudah hadir & support live hari ini!', 'balas-1')}
                className="w-full text-left rounded-lg bg-[#0D0E12] border border-zinc-800 hover:border-orange-500/50 px-3 py-2 flex items-center justify-between"
              >
                <span className="truncate text-zinc-300">“Terima kasih banyak sudah hadir & support!”</span>
                <span className="text-[10px] font-bold text-orange-400 shrink-0 ml-2">Salin</span>
              </button>
            </div>
          )}
        </div>

        {/* Tema & alur chat row */}
        <button
          onClick={() => setActivePage('obs')}
          className="w-full rounded-xl bg-[#16171E] border border-zinc-800/80 hover:border-orange-500/40 px-3.5 py-2.5 flex items-center justify-between text-xs font-bold"
        >
          <span className="flex items-center gap-2">
            <span className="p-1.5 rounded-lg bg-orange-500/15 text-orange-400">
              <Palette className="w-3.5 h-3.5" />
            </span>
            Tema & alur chat
          </span>
          <ChevronRight className="w-4 h-4 text-zinc-500" />
        </button>

        {/* Tes notif Card */}
        <div className="rounded-xl bg-[#16171E] border border-zinc-800/80 overflow-hidden">
          <button onClick={() => toggleDock('tes')} className="w-full flex items-center justify-between px-3.5 py-2.5">
            <span className="flex items-center gap-2 text-xs font-bold">
              <span className="p-1.5 rounded-lg bg-orange-500/15 text-orange-400">
                <Play className="w-3.5 h-3.5" />
              </span>
              Tes notif
            </span>
            <ChevronDown className={`w-4 h-4 text-zinc-500 transition-transform ${dockOpen.tes ? '' : '-rotate-90'}`} />
          </button>
          {dockOpen.tes && (
            <div className="px-3.5 pb-3.5 grid grid-cols-3 gap-2">
              {['Chat', 'Gift', 'Join', 'Follow', 'Like', 'Share'].map((label) => (
                <button
                  key={label}
                  onClick={() => triggerSim(label.toLowerCase())}
                  className="rounded-lg bg-[#0D0E12] hover:bg-orange-500 hover:text-black border border-zinc-800 py-2 text-xs font-semibold transition-colors"
                >
                  {label}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Running text Card */}
        <div className="rounded-xl bg-[#16171E] border border-zinc-800/80 overflow-hidden">
          <button onClick={() => toggleDock('running')} className="w-full flex items-center justify-between px-3.5 py-2.5">
            <span className="flex items-center gap-2 text-xs font-bold">
              <span className="p-1.5 rounded-lg bg-orange-500/15 text-orange-400">
                <Type className="w-3.5 h-3.5" />
              </span>
              Running text
            </span>
            <ChevronDown className={`w-4 h-4 text-zinc-500 transition-transform ${dockOpen.running ? '' : '-rotate-90'}`} />
          </button>
          {dockOpen.running && (
            <div className="px-3.5 pb-3.5 space-y-2">
              <div className="flex items-center gap-3">
                <span className="text-xs text-zinc-300">Nyala</span>
                <button
                  onClick={() => setConfig((p) => ({ ...p, runningTextEnabled: !p.runningTextEnabled }))}
                  className={`w-11 h-6 rounded-full p-0.5 transition-colors ${config.runningTextEnabled ? 'bg-orange-500' : 'bg-zinc-700'}`}
                >
                  <div className={`w-5 h-5 rounded-full bg-white transition-transform ${config.runningTextEnabled ? 'translate-x-5' : ''}`} />
                </button>
              </div>
              <div className="space-y-1.5">
                {(config.runningTexts || []).map((txt, idx) => (
                  <div key={idx} className="flex items-center gap-2">
                    <div className="flex-1 rounded-lg bg-[#0D0E12] border border-zinc-800 px-3 py-1.5 text-xs text-zinc-200 truncate">
                      {txt}
                    </div>
                    <button
                      onClick={() => setConfig((p) => ({ ...p, runningTexts: p.runningTexts.filter((_, i) => i !== idx) }))}
                      className="p-1 text-zinc-500 hover:text-red-400"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  </div>
                ))}
              </div>
              <div className="flex gap-2">
                <input
                  value={newRunningText}
                  onChange={(e) => setNewRunningText(e.target.value)}
                  placeholder="tambah teks berjalan.."
                  className="flex-1 rounded-lg bg-[#0D0E12] border border-zinc-800 px-3 py-1.5 text-xs outline-none focus:border-orange-500"
                />
                <button
                  onClick={() => {
                    if (!newRunningText.trim()) return;
                    setConfig((p) => ({ ...p, runningTexts: [...(p.runningTexts || []), newRunningText.trim()] }));
                    setNewRunningText('');
                  }}
                  className="rounded-lg bg-zinc-800 hover:bg-orange-500 hover:text-black px-2.5 py-1.5"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Subtitle mic Card */}
        <div className="rounded-xl bg-[#16171E] border border-zinc-800/80 overflow-hidden">
          <button onClick={() => toggleDock('mic')} className="w-full flex items-center justify-between px-3.5 py-2.5">
            <span className="flex items-center gap-2 text-xs font-bold">
              <span className="p-1.5 rounded-lg bg-orange-500/15 text-orange-400">
                <Mic className="w-3.5 h-3.5" />
              </span>
              Subtitle mic
            </span>
            <ChevronDown className={`w-4 h-4 text-zinc-500 transition-transform ${dockOpen.mic ? '' : '-rotate-90'}`} />
          </button>
          {dockOpen.mic && (
            <div className="px-3.5 pb-3.5 space-y-2.5">
              <div className="flex items-center gap-2 text-xs text-zinc-300">
                <span className={`h-2 w-2 rounded-full ${micActive && !micPaused ? 'bg-emerald-500 animate-pulse' : 'bg-zinc-500'}`} />
                {micActive && !micPaused ? 'Mic lagi dengerin' : micPaused ? 'Mic dijeda' : 'Mic mati'}
              </div>
              <div className="flex gap-2">
                <button
                  onClick={() => { setMicActive(true); setMicPaused(false); showToast('Subtitle mic aktif!'); }}
                  className="rounded-lg bg-[#0D0E12] border border-zinc-800 px-3 py-1.5 text-xs font-semibold hover:border-zinc-600"
                >
                  Nyalain mic
                </button>
                <button
                  onClick={() => setMicPaused((v) => !v)}
                  className="flex items-center gap-1 rounded-lg bg-orange-500 text-black px-3 py-1.5 text-xs font-bold"
                >
                  <Pause className="w-3 h-3" /> {micPaused ? 'Lanjut' : 'Jeda'}
                </button>
                <button
                  onClick={() => { setMicActive(false); setMicPaused(false); showToast('Teks subtitle dihapus.'); }}
                  className="rounded-lg bg-[#0D0E12] border border-zinc-800 px-3 py-1.5 text-xs font-semibold hover:border-zinc-600"
                >
                  Hapus
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Goal Card */}
        <div className="rounded-xl bg-[#16171E] border border-zinc-800/80 overflow-hidden">
          <button onClick={() => toggleDock('goal')} className="w-full flex items-center justify-between px-3.5 py-2.5">
            <span className="flex items-center gap-2 text-xs font-bold">
              <span className="p-1.5 rounded-lg bg-orange-500/15 text-orange-400">
                <Target className="w-3.5 h-3.5" />
              </span>
              Goal
            </span>
            <ChevronDown className={`w-4 h-4 text-zinc-500 transition-transform ${dockOpen.goal ? '' : '-rotate-90'}`} />
          </button>
          {dockOpen.goal && (
            <div className="px-3.5 pb-3.5 space-y-2 text-xs">
              <div className="flex justify-between">
                <span className="text-zinc-400">Goal Follow</span>
                <span className="font-bold text-amber-400">{goalFollowCount}/{goalFollowTarget}</span>
              </div>
              <div className="h-2 rounded-full bg-zinc-800 overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-amber-500 to-orange-500"
                  style={{ width: `${Math.min(100, Math.round((goalFollowCount / goalFollowTarget) * 100))}%` }}
                />
              </div>
            </div>
          )}
        </div>

        {/* Setelan overlay Card */}
        <div className="rounded-xl bg-[#16171E] border border-zinc-800/80 overflow-hidden">
          <button onClick={() => toggleDock('setelan')} className="w-full flex items-center justify-between px-3.5 py-2.5">
            <span className="flex items-center gap-2 text-xs font-bold">
              <span className="p-1.5 rounded-lg bg-orange-500/15 text-orange-400">
                <SlidersHorizontal className="w-3.5 h-3.5" />
              </span>
              Setelan overlay
            </span>
            <ChevronDown className={`w-4 h-4 text-zinc-500 transition-transform ${dockOpen.setelan ? '' : '-rotate-90'}`} />
          </button>
          {dockOpen.setelan && (
            <div className="px-3.5 pb-3.5 space-y-3 text-xs">
              <select
                value={selectedWidgetId}
                onChange={(e) => setSelectedWidgetId(e.target.value)}
                className="w-full rounded-lg bg-[#0D0E12] border border-zinc-800 px-3 py-2 outline-none"
              >
                {config.widgets.map((w) => (
                  <option key={w.id} value={w.id}>{w.name}</option>
                ))}
              </select>

              <div className="text-[10px] font-bold tracking-wider text-orange-400 uppercase">Posisi</div>
              {[
                ['Geser kiri-kanan', 'posX', 0, 1000, 1],
                ['Geser atas-bawah', 'posY', 0, 1920, 1],
                ['Ukuran', 'scale', 0.5, 2, 0.05]
              ].map(([label, key, min, max, step]) => (
                <div key={key} className="grid grid-cols-12 items-center gap-2">
                  <span className="col-span-5 text-zinc-300">{label}</span>
                  <input
                    type="range"
                    min={min}
                    max={max}
                    step={step}
                    value={selectedWidget[key] ?? 0}
                    onChange={(e) => updateWidget(selectedWidget.id, { [key]: parseFloat(e.target.value) })}
                    className="col-span-5 accent-orange-500"
                  />
                  <span className="col-span-2 text-right font-mono text-[11px] text-zinc-400">
                    {selectedWidget[key]}
                  </span>
                </div>
              ))}

              <div className="flex items-center justify-between gap-2">
                <span className="text-[11px] text-zinc-300 leading-tight">
                  Balik arah (masuk dari kanan) — geser kiri-kanan jadi dihitung dari kanan
                </span>
                <button
                  onClick={() => updateWidget(selectedWidget.id, { reverseAnim: !selectedWidget.reverseAnim })}
                  className={`w-10 h-5 rounded-full p-0.5 shrink-0 transition-colors ${selectedWidget.reverseAnim ? 'bg-orange-500' : 'bg-zinc-700'}`}
                >
                  <div className={`w-4 h-4 rounded-full bg-white transition-transform ${selectedWidget.reverseAnim ? 'translate-x-5' : ''}`} />
                </button>
              </div>

              <div className="text-[10px] font-bold tracking-wider text-orange-400 uppercase pt-1">Suara</div>
              <div className="flex items-center justify-between">
                <span className="text-zinc-300">Suara</span>
                <button
                  onClick={() => updateWidget(selectedWidget.id, { sound: !selectedWidget.sound })}
                  className={`w-10 h-5 rounded-full p-0.5 transition-colors ${selectedWidget.sound ? 'bg-orange-500' : 'bg-zinc-700'}`}
                >
                  <div className={`w-4 h-4 rounded-full bg-white transition-transform ${selectedWidget.sound ? 'translate-x-5' : ''}`} />
                </button>
              </div>
              <div className="grid grid-cols-12 items-center gap-2">
                <span className="col-span-5 text-zinc-300">Volume</span>
                <input
                  type="range"
                  min={0}
                  max={1}
                  step={0.05}
                  value={selectedWidget.volume ?? 0.7}
                  onChange={(e) => updateWidget(selectedWidget.id, { volume: parseFloat(e.target.value) })}
                  className="col-span-5 accent-orange-500"
                />
                <span className="col-span-2 text-right font-mono text-[11px] text-zinc-400">{selectedWidget.volume ?? 0.7}</span>
              </div>

              <div className="text-[10px] font-bold tracking-wider text-orange-400 uppercase pt-1">Gaya</div>
              <div className="grid grid-cols-12 items-center gap-2">
                <span className="col-span-6 text-[11px] text-zinc-300">Model kotak</span>
                <select
                  value={selectedWidget.theme}
                  onChange={(e) => updateWidget(selectedWidget.id, { theme: e.target.value })}
                  className="col-span-6 rounded-lg bg-[#0D0E12] border border-zinc-800 px-2 py-1.5"
                >
                  <option>Kaca Gelap</option>
                  <option>Dynamic Island</option>
                  <option>Neon Outline</option>
                </select>
              </div>
              <div className="grid grid-cols-12 items-center gap-2">
                <span className="col-span-5 text-[11px] text-zinc-300">Transparansi latar</span>
                <input
                  type="range"
                  min={0}
                  max={1}
                  step={0.05}
                  value={selectedWidget.opacity}
                  onChange={(e) => updateWidget(selectedWidget.id, { opacity: parseFloat(e.target.value) })}
                  className="col-span-5 accent-orange-500"
                />
                <span className="col-span-2 text-right font-mono text-[11px] text-zinc-400">{selectedWidget.opacity}</span>
              </div>
              <div className="grid grid-cols-12 items-center gap-2">
                <span className="col-span-6 text-zinc-300">Warna aksen</span>
                <input
                  type="color"
                  value={selectedWidget.accent}
                  onChange={(e) => updateWidget(selectedWidget.id, { accent: e.target.value })}
                  className="col-span-3 h-7 rounded bg-transparent cursor-pointer"
                />
              </div>
              <div className="grid grid-cols-12 items-center gap-2">
                <span className="col-span-6 text-zinc-300">Huruf</span>
                <select
                  value={selectedWidget.font}
                  onChange={(e) => updateWidget(selectedWidget.id, { font: e.target.value })}
                  className="col-span-6 rounded-lg bg-[#0D0E12] border border-zinc-800 px-2 py-1.5"
                >
                  <option>Jakarta</option>
                  <option>Inter</option>
                  <option>Space Grotesk</option>
                </select>
              </div>
              <div className="grid grid-cols-12 items-center gap-2">
                <span className="col-span-5 text-[11px] text-zinc-300">Hilang setelah (dtk)</span>
                <input
                  type="range"
                  min={0}
                  max={30}
                  step={1}
                  value={selectedWidget.duration}
                  onChange={(e) => updateWidget(selectedWidget.id, { duration: parseInt(e.target.value, 10) })}
                  className="col-span-5 accent-orange-500"
                />
                <span className="col-span-2 text-right font-mono text-[11px] text-zinc-400">{selectedWidget.duration}</span>
              </div>

              <div className="grid grid-cols-12 items-center gap-2">
                <span className="col-span-5 text-[11px] text-zinc-300">Lebar maksimal kotak</span>
                <input
                  type="range"
                  min={220}
                  max={960}
                  step={10}
                  value={selectedWidget.maxWidth ?? 640}
                  onChange={(e) => updateWidget(selectedWidget.id, { maxWidth: parseInt(e.target.value, 10) })}
                  className="col-span-5 accent-orange-500"
                />
                <span className="col-span-2 text-right font-mono text-[11px] text-zinc-400">{selectedWidget.maxWidth ?? 640}</span>
              </div>

              <div className="flex items-center justify-between">
                <span className="text-zinc-300">Mode ringkas (lebih kecil)</span>
                <button
                  onClick={() => updateWidget(selectedWidget.id, { compact: !selectedWidget.compact })}
                  className={`w-10 h-5 rounded-full p-0.5 transition-colors ${selectedWidget.compact ? 'bg-orange-500' : 'bg-zinc-700'}`}
                >
                  <div className={`w-4 h-4 rounded-full bg-white transition-transform ${selectedWidget.compact ? 'translate-x-5' : ''}`} />
                </button>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-zinc-300">Gift ikut muncul</span>
                <button
                  onClick={() => updateWidget(selectedWidget.id, { includeGift: !selectedWidget.includeGift })}
                  className={`w-10 h-5 rounded-full p-0.5 transition-colors ${selectedWidget.includeGift ? 'bg-orange-500' : 'bg-zinc-700'}`}
                >
                  <div className={`w-4 h-4 rounded-full bg-white transition-transform ${selectedWidget.includeGift ? 'translate-x-5' : ''}`} />
                </button>
              </div>

              <div className="text-[10px] font-bold tracking-wider text-orange-400 uppercase pt-1">Bentuk</div>
              <div className="grid grid-cols-12 items-center gap-2">
                <span className="col-span-6 text-zinc-300">Bentuk kotak</span>
                <select
                  value={selectedWidget.boxShape || 'Ikut gaya'}
                  onChange={(e) => updateWidget(selectedWidget.id, { boxShape: e.target.value })}
                  className="col-span-6 rounded-lg bg-[#0D0E12] border border-zinc-800 px-2 py-1.5"
                >
                  <option>Ikut gaya</option>
                  <option>Kapsul</option>
                  <option>Kotak Tegas</option>
                </select>
              </div>
              <div className="grid grid-cols-12 items-center gap-2">
                <span className="col-span-5 text-zinc-300">Tebal garis pinggir</span>
                <input
                  type="range"
                  min={0}
                  max={6}
                  step={0.5}
                  value={selectedWidget.borderWidth ?? 1.5}
                  onChange={(e) => updateWidget(selectedWidget.id, { borderWidth: parseFloat(e.target.value) })}
                  className="col-span-5 accent-orange-500"
                />
                <span className="col-span-2 text-right font-mono text-[11px] text-zinc-400">{selectedWidget.borderWidth ?? 1.5}</span>
              </div>
              <div className="grid grid-cols-12 items-center gap-2">
                <span className="col-span-5 text-zinc-300">Kaca buram (0 = mati)</span>
                <input
                  type="range"
                  min={0}
                  max={20}
                  step={1}
                  value={selectedWidget.blur ?? 0}
                  onChange={(e) => updateWidget(selectedWidget.id, { blur: parseInt(e.target.value, 10) })}
                  className="col-span-5 accent-orange-500"
                />
                <span className="col-span-2 text-right font-mono text-[11px] text-zinc-400">{selectedWidget.blur ?? 0}</span>
              </div>
              <div className="grid grid-cols-12 items-center gap-2">
                <span className="col-span-6 text-zinc-300">Bingkai foto</span>
                <select
                  value={selectedWidget.avatarFrame || 'Bulat'}
                  onChange={(e) => updateWidget(selectedWidget.id, { avatarFrame: e.target.value })}
                  className="col-span-6 rounded-lg bg-[#0D0E12] border border-zinc-800 px-2 py-1.5"
                >
                  <option>Bulat</option>
                  <option>Kotak</option>
                  <option>Hexagon</option>
                </select>
              </div>
              <div className="grid grid-cols-12 items-center gap-2">
                <span className="col-span-5 text-zinc-300">Putar bingkai foto</span>
                <input
                  type="range"
                  min={0}
                  max={360}
                  step={5}
                  value={selectedWidget.avatarRotate ?? 0}
                  onChange={(e) => updateWidget(selectedWidget.id, { avatarRotate: parseInt(e.target.value, 10) })}
                  className="col-span-5 accent-orange-500"
                />
                <span className="col-span-2 text-right font-mono text-[11px] text-zinc-400">{selectedWidget.avatarRotate ?? 0}</span>
              </div>

              <button
                onClick={() => resetWidget(selectedWidget.id)}
                className="flex items-center gap-1.5 rounded-lg bg-zinc-800 hover:bg-zinc-700 px-3 py-2 text-xs font-semibold"
              >
                <RotateCcw className="w-3.5 h-3.5" /> Balikin ke awal
              </button>
            </div>
          )}
        </div>

        {/* Lainnya Card */}
        <div className="rounded-xl bg-[#16171E] border border-zinc-800/80 overflow-hidden">
          <button onClick={() => toggleDock('lainnya')} className="w-full flex items-center justify-between px-3.5 py-2.5">
            <span className="flex items-center gap-2 text-xs font-bold">
              <span className="p-1.5 rounded-lg bg-orange-500/15 text-orange-400">
                <Trash2 className="w-3.5 h-3.5" />
              </span>
              Lainnya
            </span>
            <ChevronDown className={`w-4 h-4 text-zinc-500 transition-transform ${dockOpen.lainnya ? '' : '-rotate-90'}`} />
          </button>
          {dockOpen.lainnya && (
            <div className="px-3.5 pb-3.5">
              <button
                onClick={() => {
                  setTopLikes([]);
                  setTopShares([]);
                  showToast('Top Like & Share dikosongkan.');
                }}
                className="rounded-lg bg-[#0D0E12] hover:bg-red-500/20 hover:text-red-300 border border-zinc-800 px-3.5 py-2 text-xs font-semibold"
              >
                Kosongin Top Like & Share
              </button>
            </div>
          )}
        </div>

        {/* Request Lagu Card */}
        <div className="rounded-xl bg-[#16171E] border border-zinc-800/80 overflow-hidden">
          <button onClick={() => toggleDock('lagu')} className="w-full flex items-center justify-between px-3.5 py-2.5">
            <span className="flex items-center gap-2 text-xs font-bold">
              <span className="p-1.5 rounded-lg bg-orange-500/15 text-orange-400">
                <Music className="w-3.5 h-3.5" />
              </span>
              Request Lagu
            </span>
            <ChevronDown className={`w-4 h-4 text-zinc-500 transition-transform ${dockOpen.lagu ? '' : '-rotate-90'}`} />
          </button>
          {dockOpen.lagu && (
            <div className="px-3.5 pb-3.5 space-y-2.5">
              <div className="text-xs text-zinc-400">
                {songQueue.length > 0 ? songQueue[0] : 'Nggak ada lagu'}
              </div>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setSongPlaying((v) => !v)}
                  className="flex items-center gap-1 rounded-lg bg-[#0D0E12] border border-zinc-800 px-3 py-1.5 text-xs font-semibold"
                >
                  {songPlaying ? <Pause className="w-3 h-3" /> : <Play className="w-3 h-3" />}
                  {songPlaying ? 'Jeda' : 'Putar'}
                </button>
                <button
                  onClick={() => setSongQueue((q) => q.slice(1))}
                  className="flex items-center gap-1 rounded-lg bg-[#0D0E12] border border-zinc-800 px-3 py-1.5 text-xs font-semibold"
                >
                  <SkipForward className="w-3 h-3" /> Lewati
                </button>
                <button
                  onClick={() => { setSongPlaying(false); setSongQueue([]); }}
                  className="rounded-lg bg-[#0D0E12] border border-zinc-800 p-1.5"
                >
                  <Square className="w-3 h-3" />
                </button>
                <input
                  type="range"
                  min={0}
                  max={1}
                  step={0.05}
                  value={songVolume}
                  onChange={(e) => setSongVolume(parseFloat(e.target.value))}
                  className="flex-1 accent-orange-500"
                />
              </div>
              <div className="flex gap-2">
                <input
                  value={newSongTitle}
                  onChange={(e) => setNewSongTitle(e.target.value)}
                  placeholder="Tambah request lagu..."
                  className="flex-1 rounded-lg bg-[#0D0E12] border border-zinc-800 px-2.5 py-1.5 text-[11px] outline-none"
                />
                <button
                  onClick={() => {
                    if (!newSongTitle.trim()) return;
                    setSongQueue((q) => [...q, newSongTitle.trim()]);
                    setNewSongTitle('');
                    setSongPlaying(true);
                  }}
                  className="rounded-lg bg-orange-500 text-black px-2.5 py-1.5 text-[11px] font-bold"
                >
                  +
                </button>
              </div>
              <div className="text-[11px] text-zinc-500">
                {songQueue.length === 0 ? 'Antrean kosong' : `${songQueue.length} lagu dalam antrean`}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );

  const renderDeckHP = (standalone = false) => (
    <div className={`${standalone ? 'min-h-screen bg-[#0B0B0F] p-4 max-w-md mx-auto' : 'w-full'} space-y-4`}>
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-extrabold tracking-tight flex items-center gap-2">
            <Smartphone className="w-5 h-5 text-amber-400" />
            Deck HP <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-amber-500/20 text-amber-300 border border-amber-500/30">LIVE</span>
          </h2>
          <p className="text-xs text-zinc-400 mt-0.5">Remote kontrol layar sentuh untuk HP di sebelah keyboard.</p>
        </div>
        {!standalone && (
          <button
            onClick={() => copyText(`${baseUrl}/?mode=deck`, 'deck-url')}
            className="flex items-center gap-1.5 rounded-xl bg-zinc-800 hover:bg-zinc-700 px-3 py-2 text-xs font-semibold"
          >
            {copiedId === 'deck-url' ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
            Salin Link HP
          </button>
        )}
      </div>

      {/* Live Status Bar */}
      <div className="grid grid-cols-3 gap-2">
        <button
          onClick={() => { setObsStreamActive((v) => !v); showToast(!obsStreamActive ? 'Stream DIMULAI!' : 'Stream DIHENTIKAN.'); }}
          className={`rounded-2xl p-3 text-center font-bold text-xs border transition-all ${obsStreamActive ? 'bg-red-500/20 border-red-500 text-red-300 animate-pulse' : 'bg-[#121218] border-zinc-800 text-zinc-300'}`}
        >
          <Radio className="w-5 h-5 mx-auto mb-1" />
          {obsStreamActive ? 'STOP LIVE' : 'MULAI LIVE'}
        </button>
        <button
          onClick={() => { setObsMicMuted((v) => !v); showToast(!obsMicMuted ? 'Mic di-mute' : 'Mic aktif'); }}
          className={`rounded-2xl p-3 text-center font-bold text-xs border transition-all ${obsMicMuted ? 'bg-amber-500/20 border-amber-500 text-amber-300' : 'bg-[#121218] border-zinc-800 text-zinc-300'}`}
        >
          <Mic className="w-5 h-5 mx-auto mb-1" />
          {obsMicMuted ? 'MIC MUTE' : 'MIC ON'}
        </button>
        <button
          onClick={() => { setObsRecordActive((v) => !v); showToast(!obsRecordActive ? 'Rekam DIMULAI!' : 'Rekam disimpan.'); }}
          className={`rounded-2xl p-3 text-center font-bold text-xs border transition-all ${obsRecordActive ? 'bg-emerald-500/20 border-emerald-500 text-emerald-300' : 'bg-[#121218] border-zinc-800 text-zinc-300'}`}
        >
          <Monitor className="w-5 h-5 mx-auto mb-1" />
          {obsRecordActive ? 'STOP REC' : 'REKAM'}
        </button>
      </div>

      {/* Big Touch Buttons for Alerts */}
      <div className="rounded-2xl bg-[#121218] border border-zinc-800/80 p-4 space-y-3">
        <div className="text-[11px] font-bold tracking-wider text-zinc-400 uppercase">Pemicu Notif Instan</div>
        <div className="grid grid-cols-3 gap-2.5">
          {[
            ['chat', 'Chat', 'from-indigo-600/30 to-indigo-900/20 border-indigo-500/40 text-indigo-200'],
            ['gift', 'Gift', 'from-amber-500/30 to-orange-600/20 border-amber-500/40 text-amber-200'],
            ['follow', 'Follow', 'from-emerald-600/30 to-emerald-900/20 border-emerald-500/40 text-emerald-200'],
            ['like', 'Like', 'from-rose-600/30 to-rose-900/20 border-rose-500/40 text-rose-200'],
            ['share', 'Share', 'from-sky-600/30 to-sky-900/20 border-sky-500/40 text-sky-200'],
            ['join', 'Join', 'from-purple-600/30 to-purple-900/20 border-purple-500/40 text-purple-200']
          ].map(([id, label, cls]) => (
            <button
              key={id}
              onClick={() => triggerSim(id)}
              className={`rounded-2xl bg-gradient-to-br ${cls} border py-5 text-sm font-extrabold active:scale-95 transition-transform shadow-lg`}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      {/* Quick Scene Switcher */}
      <div className="rounded-2xl bg-[#121218] border border-zinc-800/80 p-4 space-y-2.5">
        <div className="text-[11px] font-bold tracking-wider text-zinc-400 uppercase">Ganti Scene Cepat</div>
        <div className="grid grid-cols-2 gap-2">
          {obsScenes.map((sc) => (
            <button
              key={sc.id}
              onClick={() => {
                setObsScenes((prev) => prev.map((s) => ({ ...s, active: s.id === sc.id })));
                showToast(`Scene pindah ke: ${sc.name}`);
              }}
              className={`rounded-xl px-3 py-3 text-xs font-bold text-left border transition-all ${
                sc.active
                  ? 'bg-gradient-to-r from-amber-500/25 to-orange-500/15 border-amber-500 text-amber-300'
                  : 'bg-zinc-950 border-zinc-800 text-zinc-300 hover:border-zinc-600'
              }`}
            >
              {sc.active ? '● ' : ''}{sc.name}
            </button>
          ))}
        </div>
      </div>

      {/* Soundboard Mini Pads */}
      <div className="rounded-2xl bg-[#121218] border border-zinc-800/80 p-4 space-y-2.5">
        <div className="text-[11px] font-bold tracking-wider text-zinc-400 uppercase">Soundboard Instan</div>
        <div className="grid grid-cols-3 gap-2">
          {(config.sounds || DEFAULT_SOUNDS).slice(0, 6).map((s) => (
            <button
              key={s.id}
              onClick={() => { playSynth(s.freq, s.type, s.duration, 0.1); showToast(`Suara: ${s.name}`); }}
              className="rounded-xl bg-zinc-950 hover:bg-amber-500/20 border border-zinc-800 py-3 px-2 text-[11px] font-bold text-zinc-200 active:scale-95 transition-transform truncate"
            >
              {s.name}
            </button>
          ))}
        </div>
      </div>
    </div>
  );

  if (isDeckMode) {
    return renderDeckHP(true);
  }

  // If opened directly with ?mode=dock (for OBS Custom Browser Dock)
  if (isDockMode) {
    return (
      <div className="min-h-screen bg-[#0B0C10] p-2">
        {renderGemoyDockPanel(true)}
      </div>
    );
  }

  const renderPreviewPhone = (isWidgetCustomizer = false) => {
    const activeNotif = notifications[0];
    const progress = Math.min(100, Math.round((goalFollowCount / goalFollowTarget) * 100));

    return (
      <div className="relative mx-auto w-[270px] h-[480px] rounded-[28px] border-2 border-zinc-800 bg-gradient-to-b from-zinc-900 via-[#0E0E14] to-black shadow-2xl overflow-hidden flex flex-col">
        <div className="absolute inset-0 opacity-20 bg-[radial-gradient(#F59E0B_1px,transparent_1px)] [background-size:18px_18px]" />

        <div className="relative z-10 flex items-center justify-between px-3 pt-3">
          {activeChips.includes('Status Live') && (
            <div className="flex items-center gap-1.5 rounded-full bg-black/80 border border-white/10 px-2.5 py-1 text-[10px] font-semibold">
              <span className="h-2 w-2 rounded-full bg-red-500 animate-pulse" />
              <span>LIVE</span>
              <span className="text-zinc-400">· {viewers}</span>
              <span className="text-amber-400">+{totalJoins}</span>
            </div>
          )}
          {activeChips.includes('Jam') && (
            <div className="rounded-full bg-black/80 border border-white/10 px-2.5 py-1 text-[10px] font-mono text-zinc-200">
              {formatTime(now).slice(0, 5)}
            </div>
          )}
        </div>

        {activeChips.includes('Notif Join') && (
          <div className="relative z-10 mt-2 mx-auto rounded-full bg-zinc-900/90 border border-amber-500/30 px-3 py-0.5 text-[10px] text-amber-200">
            {activeNotif?.type === 'join' ? `${activeNotif.name} baru bergabung` : 'AndiJambi baru bergabung'}
          </div>
        )}

        {activeChips.includes('Goal Like/Share/Follow') && (
          <div className="relative z-10 mx-3 mt-3 rounded-xl bg-black/75 border border-white/10 p-2 backdrop-blur">
            <div className="flex justify-between text-[10px] font-semibold mb-1">
              <span className="text-zinc-300">Goal Follow</span>
              <span className="text-amber-400">{goalFollowCount}/{goalFollowTarget}</span>
            </div>
            <div className="h-2 w-full rounded-full bg-zinc-800 overflow-hidden">
              <div
                className="h-full rounded-full bg-gradient-to-r from-amber-500 to-orange-500 transition-all duration-300"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>
        )}

        {(activeChips.includes('Top Like') || activeChips.includes('Top Share')) && (
          <div className="relative z-10 mx-3 mt-3 space-y-1.5">
            {activeChips.includes('Top Like') && (
              <div className="w-36 rounded-lg bg-black/65 border border-white/10 px-2 py-1.5 text-[10px]">
                <div className="font-bold text-amber-400 mb-0.5">Top Like</div>
                {topLikes.slice(0, 2).map((u, idx) => (
                  <div key={u.name} className="flex justify-between text-zinc-200">
                    <span className="truncate">{idx + 1}. {u.name}</span>
                    <span className="text-zinc-400">{u.count}</span>
                  </div>
                ))}
              </div>
            )}
            {activeChips.includes('Top Share') && (
              <div className="w-36 rounded-lg bg-black/65 border border-white/10 px-2 py-1.5 text-[10px]">
                <div className="font-bold text-orange-400 mb-0.5">Top Share</div>
                {topShares.slice(0, 2).map((u, idx) => (
                  <div key={u.name} className="flex justify-between text-zinc-200">
                    <span className="truncate">{idx + 1}. {u.name}</span>
                    <span className="text-zinc-400">{u.count}x</span>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        <div className="relative z-10 mt-auto mb-4 px-3 space-y-2">
          {isWidgetCustomizer && selectedWidget && (
            <div
              className={`rounded-xl p-2.5 text-xs transition-all ${
                selectedWidget.reverseAnim ? 'anim-in-reverse' : 'anim-in-normal'
              }`}
              style={{
                backgroundColor: `rgba(18, 18, 24, ${selectedWidget.opacity})`,
                border: `${selectedWidget.borderWidth ?? 1.5}px solid ${selectedWidget.accent}`,
                backdropFilter: `blur(${selectedWidget.blur ?? 0}px)`
              }}
            >
              <div className="flex items-center justify-between mb-1">
                <span className="font-bold" style={{ color: selectedWidget.accent }}>
                  {selectedWidget.name}
                </span>
                <span className="text-[10px] text-zinc-400">{selectedWidget.theme}</span>
              </div>
              <p className="text-[11px] text-zinc-200">
                Preview real-time widget {selectedWidget.name}.
              </p>
            </div>
          )}

          {activeNotif && (
            <div className="rounded-xl bg-zinc-900/90 border-l-4 border-amber-500 p-2.5 shadow-lg anim-in-normal overflow-hidden">
              <div className="flex items-center justify-between text-[11px] font-bold">
                <span className="text-amber-400">{activeNotif.name}</span>
                <span className="uppercase text-[9px] px-1.5 py-0.5 rounded bg-amber-500/20 text-amber-300">
                  {activeNotif.type}
                </span>
              </div>
              <p className="text-[11px] text-zinc-100 mt-0.5">{activeNotif.text}</p>
            </div>
          )}

          {config.runningTextEnabled && config.runningTexts?.length > 0 && (
            <div className="rounded-full bg-black/80 border border-amber-500/30 px-3 py-1 text-[10px] text-amber-200 truncate">
              {config.runningTexts.join('  •  ')}
            </div>
          )}
        </div>
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-[#0B0B0F] text-zinc-100 flex">
      {toast && (
        <div className="fixed bottom-5 right-5 z-50 rounded-xl bg-zinc-900 border border-amber-500/50 px-4 py-2.5 text-sm font-medium text-amber-200 shadow-2xl flex items-center gap-2">
          <Sparkles className="w-4 h-4 text-amber-400" />
          {toast}
        </div>
      )}

      {/* Sidebar */}
      <aside className="w-64 shrink-0 border-r border-zinc-800/80 bg-[#0F0F15] flex flex-col max-h-screen sticky top-0">
        <div className="p-4 border-b border-zinc-800/80 flex items-center gap-3">
          <div className="h-9 w-9 rounded-xl bg-gradient-to-br from-amber-400 to-orange-600 flex items-center justify-center shadow-lg shadow-amber-500/20">
            <Flame className="w-5 h-5 text-black" />
          </div>
          <div>
            <h1 className="font-bold text-sm leading-tight tracking-tight">Tamrin Studio</h1>
            <p className="text-[11px] text-amber-400 font-medium">Overlay Live · v1.2</p>
          </div>
        </div>

        <nav className="flex-1 overflow-y-auto p-3 space-y-5">
          {navGroups.map((group) => (
            <div key={group.label}>
              <div className="px-2.5 mb-1.5 text-[10px] font-bold tracking-wider text-zinc-500 uppercase">
                {group.label}
              </div>
              <div className="space-y-0.5">
                {group.items.map((item) => {
                  const Icon = item.icon;
                  const active = activePage === item.id;
                  return (
                    <button
                      key={item.id}
                      onClick={() => setActivePage(item.id)}
                      className={`w-full flex items-center justify-between px-2.5 py-2 rounded-lg text-xs font-medium transition-all ${
                        active
                          ? 'bg-gradient-to-r from-amber-500/20 to-orange-500/10 text-amber-300 border border-amber-500/30'
                          : 'text-zinc-400 hover:text-zinc-100 hover:bg-zinc-800/50 border border-transparent'
                      }`}
                    >
                      <span className="flex items-center gap-2.5">
                        <Icon className={`w-4 h-4 ${active ? 'text-amber-400' : 'text-zinc-500'}`} />
                        {item.label}
                      </span>
                      {item.badge && (
                        <span className="text-[9px] font-bold px-1.5 py-0.5 rounded bg-amber-500/20 text-amber-300 border border-amber-500/30">
                          {item.badge}
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>

              {group.label === 'TAMPILAN LIVE' && (
                <div className="mt-4">
                  <button
                    onClick={() => setPenontonOpen((v) => !v)}
                    className="w-full flex items-center justify-between px-2.5 py-1.5 text-[10px] font-bold tracking-wider text-zinc-500 hover:text-zinc-300 uppercase"
                  >
                    <span className="flex items-center gap-1.5">
                      <Users className="w-3.5 h-3.5" />
                      PENONTON IKUTAN
                    </span>
                    {penontonOpen ? <ChevronDown className="w-3.5 h-3.5" /> : <ChevronRight className="w-3.5 h-3.5" />}
                  </button>
                  {penontonOpen && (
                    <div className="mt-1 pl-3 space-y-0.5 border-l border-zinc-800 ml-3">
                      <button onClick={() => setActivePage('tes-overlay')} className="w-full text-left px-2 py-1.5 text-xs text-zinc-400 hover:text-amber-300 rounded">Tap-Tap Gemoy</button>
                      <button onClick={() => setActivePage('tes-overlay')} className="w-full text-left px-2 py-1.5 text-xs text-zinc-400 hover:text-amber-300 rounded">Peliharaan Live</button>
                      <button onClick={() => setActivePage('tes-overlay')} className="w-full text-left px-2 py-1.5 text-xs text-zinc-400 hover:text-amber-300 rounded">Top Gift Pesta</button>
                    </div>
                  )}
                </div>
              )}
            </div>
          ))}
        </nav>

        <div className="p-3 border-t border-zinc-800/80 text-[11px] text-zinc-500 flex items-center justify-between">
          <span className="flex items-center gap-1.5">
            <span className={`h-2 w-2 rounded-full ${isFirebaseConfigured ? 'bg-emerald-500' : 'bg-amber-500'}`} />
            {isFirebaseConfigured ? 'Firebase Aktif' : 'Mode Lokal'}
          </span>
          <button onClick={handleSyncCloud} className="text-amber-400 hover:text-amber-300 font-semibold">
            Sync
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto p-6 lg:p-8">
        <div className="max-w-6xl mx-auto">
          {/* MULAI DI SINI */}
          {activePage === 'mulai' && (
            <div className="space-y-6">
              <div>
                <h2 className="text-2xl font-extrabold tracking-tight">Mulai di sini</h2>
                <p className="text-sm text-zinc-400 mt-1">
                  Ikuti 4 langkah cepat untuk menghubungkan overlay ke OBS Studio atau TikTok LIVE Studio.
                </p>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                {[
                  { step: 1, title: 'Sambungkan akun', desc: 'Masukkan @username TikTok atau channel YouTube Live.' },
                  { step: 2, title: 'Pilih karakter', desc: 'Tentukan gaya maskot & tema notifikasi.' },
                  { step: 3, title: 'Pasang link di OBS', desc: 'Salin URL overlay ke Browser Source.' },
                  { step: 4, title: 'Coba tanpa live', desc: 'Tes animasi chat, gift, like, dan follow secara langsung.' }
                ].map((s) => (
                  <div key={s.step} className="rounded-2xl bg-[#121218] border border-zinc-800/80 p-4">
                    <div className="h-7 w-7 rounded-lg bg-amber-500/20 text-amber-400 font-bold text-xs flex items-center justify-center mb-3">{s.step}</div>
                    <h3 className="font-bold text-sm">{s.title}</h3>
                    <p className="text-xs text-zinc-400 mt-1">{s.desc}</p>
                  </div>
                ))}
              </div>
              <div className="rounded-2xl bg-[#121218] border border-zinc-800/80 p-5">
                <h3 className="font-bold text-base mb-4">Koneksi Akun Live</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs font-semibold text-zinc-400">TikTok (@username)</label>
                    <input
                      value={config.tiktokUser}
                      onChange={(e) => setConfig((p) => ({ ...p, tiktokUser: e.target.value }))}
                      className="mt-1.5 w-full rounded-xl bg-zinc-950 border border-zinc-800 px-3.5 py-2.5 text-sm outline-none focus:border-amber-500"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-semibold text-zinc-400">YouTube Live (opsional)</label>
                    <input
                      value={config.youtubeChannel}
                      onChange={(e) => setConfig((p) => ({ ...p, youtubeChannel: e.target.value }))}
                      placeholder="https://youtube.com/@channel/live"
                      className="mt-1.5 w-full rounded-xl bg-zinc-950 border border-zinc-800 px-3.5 py-2.5 text-sm outline-none focus:border-amber-500"
                    />
                  </div>
                </div>
                <div className="mt-4 flex gap-3">
                  <button onClick={() => showToast(`Akun @${config.tiktokUser} tersimpan!`)} className="rounded-xl bg-gradient-to-r from-amber-500 to-orange-500 px-4 py-2 text-xs font-bold text-black">
                    Simpan Koneksi
                  </button>
                  <button onClick={() => setActivePage('dock')} className="rounded-xl bg-zinc-800 hover:bg-zinc-700 px-4 py-2 text-xs font-semibold">
                    Buka Gemoy Dock
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* DOCK PAS LIVE */}
          {activePage === 'dock' && (
            <div className="space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                  <h2 className="text-2xl font-extrabold tracking-tight">Dock pas live (Gemoy Dock)</h2>
                  <p className="text-sm text-zinc-400 mt-1">
                    Tampilan dock lengkap: Status, Chat masuk, Balas otomatis, Tes notif, Running text, Subtitle mic, Goal, Setelan overlay, Lainnya, dan Request Lagu.
                  </p>
                </div>
                <div className="flex gap-2.5">
                  <button
                    onClick={() => window.open(`${baseUrl}/?mode=dock`, 'GemoyDock', 'width=410,height=780')}
                    className="flex items-center gap-2 rounded-xl bg-gradient-to-r from-amber-500 to-orange-500 px-4 py-2 text-xs font-bold text-black"
                  >
                    <ExternalLink className="w-4 h-4" /> Buka Dock melayang
                  </button>
                  <button
                    onClick={() => copyText(`${baseUrl}/?mode=dock`, 'dock-url')}
                    className="flex items-center gap-2 rounded-xl bg-zinc-800 hover:bg-zinc-700 px-4 py-2 text-xs font-semibold"
                  >
                    {copiedId === 'dock-url' ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
                    Salin link buat OBS
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                <div className="lg:col-span-6">{renderGemoyDockPanel(true)}</div>
                <div className="lg:col-span-6 space-y-4">
                  <div className="rounded-2xl bg-[#121218] border border-zinc-800/80 p-5 space-y-3">
                    <h3 className="font-bold text-sm">Cara pasang Custom Browser Dock di OBS</h3>
                    <ol className="text-xs text-zinc-400 space-y-2 list-decimal list-inside">
                      <li>Klik <strong className="text-zinc-200">Salin link buat OBS</strong> (otomatis memakai alamat Vercel/Lokal kamu).</li>
                      <li>Di OBS Studio, buka <strong className="text-zinc-200">Docks → Custom Browser Docks...</strong></li>
                      <li>Isi nama <strong className="text-amber-300">Gemoy Dock</strong> dan tempel URL.</li>
                      <li>Klik Apply lalu tarik panel ke sisi layar OBS.</li>
                    </ol>
                  </div>
                  <div className="rounded-2xl bg-[#121218] border border-zinc-800/80 p-5">
                    <h3 className="font-bold text-sm mb-3 text-center">Preview Live Overlay</h3>
                    {renderPreviewPhone(false)}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* PASANG DI OBS */}
          {activePage === 'obs' && (
            <div className="space-y-6">
              <div>
                <h2 className="text-2xl font-extrabold tracking-tight">Pasang di OBS / Overlay</h2>
                <p className="text-sm text-zinc-400 mt-1">URL otomatis menyesuaikan alamat hosting (Vercel / Firebase / Lokal).</p>
              </div>
              <div className="rounded-2xl bg-amber-500/10 border border-amber-500/30 p-4 flex items-start gap-3">
                <Info className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
                <div className="text-xs text-amber-100">
                  <strong className="text-amber-300">Mode Kentang (Hemat CPU):</strong> Ukuran <code className="bg-black/40 px-1.5 py-0.5 rounded">540x960</code>, <code className="bg-black/40 px-1.5 py-0.5 rounded">Custom FPS: 20</code>, lalu <strong>Transform → Fit to screen (Ctrl+F)</strong>.
                </div>
              </div>
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                <div className="lg:col-span-7 space-y-3">
                  {config.widgets.map((w) => {
                    const localUrl = `${baseUrl}${w.urlPath}`;
                    return (
                      <div
                        key={w.id}
                        onClick={() => setSelectedWidgetId(w.id)}
                        className={`cursor-pointer rounded-2xl border p-4 ${
                          selectedWidgetId === w.id ? 'bg-[#171720] border-amber-500/60' : 'bg-[#121218] border-zinc-800/80'
                        }`}
                      >
                        <div className="flex items-start justify-between gap-3">
                          <div>
                            <h3 className="font-bold text-sm">{w.name}</h3>
                            <p className="text-xs text-zinc-400 mt-1">{w.desc}</p>
                          </div>
                          <button
                            onClick={(e) => { e.stopPropagation(); updateWidget(w.id, { enabled: !w.enabled }); }}
                            className={`px-3 py-1 rounded-full text-[11px] font-bold ${w.enabled ? 'bg-amber-500 text-black' : 'bg-zinc-800 text-zinc-400'}`}
                          >
                            {w.enabled ? 'Aktif' : 'Nonaktif'}
                          </button>
                        </div>
                        <div className="mt-3 flex flex-wrap gap-2">
                          <input readOnly value={localUrl} onClick={(e) => e.stopPropagation()} className="flex-1 min-w-[200px] rounded-lg bg-zinc-950 border border-zinc-800 px-2.5 py-1.5 text-[11px] font-mono text-zinc-300" />
                          <button onClick={(e) => { e.stopPropagation(); copyText(localUrl, w.id); }} className="flex items-center gap-1.5 rounded-lg bg-zinc-800 hover:bg-zinc-700 px-3 py-1.5 text-[11px] font-semibold">
                            {copiedId === w.id ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />} Salin
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
                <div className="lg:col-span-5">
                  <div className="sticky top-6 rounded-2xl bg-[#121218] border border-zinc-800/80 p-5 space-y-4">
                    <div className="flex justify-between items-center">
                      <h3 className="font-bold text-sm">Preview: {selectedWidget.name}</h3>
                      <button onClick={() => triggerSim('chat')} className="rounded-lg bg-amber-500 text-black px-3 py-1 text-xs font-bold">Tes</button>
                    </div>
                    {renderPreviewPhone(true)}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* SOUNDBOARD (AKTIF) */}
          {activePage === 'soundboard' && (
            <div className="space-y-6">
              <div>
                <h2 className="text-2xl font-extrabold tracking-tight">Soundboard (Aktif)</h2>
                <p className="text-sm text-zinc-400 mt-1">Klik tombol untuk membunyikan efek suara instan saat live.</p>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
                {(config.sounds || DEFAULT_SOUNDS).map((s) => (
                  <button
                    key={s.id}
                    onClick={() => {
                      playSynth(s.freq, s.type, s.duration, 0.1);
                      showToast(`Memutar suara: ${s.name}`);
                    }}
                    className="rounded-2xl bg-[#121218] hover:bg-amber-500/20 border border-zinc-800 hover:border-amber-500/50 p-4 text-left transition-all"
                  >
                    <Volume2 className="w-5 h-5 text-amber-400 mb-2" />
                    <div className="font-bold text-sm">{s.name}</div>
                    <div className="text-[11px] text-zinc-500 mt-0.5">{s.type} · {s.duration}s</div>
                  </button>
                ))}
              </div>
              <div className="rounded-2xl bg-[#121218] border border-zinc-800/80 p-5 flex gap-3 max-w-md">
                <input
                  value={newSoundName}
                  onChange={(e) => setNewSoundName(e.target.value)}
                  placeholder="Nama efek suara baru..."
                  className="flex-1 rounded-xl bg-zinc-950 border border-zinc-800 px-3 py-2 text-xs outline-none focus:border-amber-500"
                />
                <button
                  onClick={() => {
                    if (!newSoundName.trim()) return;
                    setConfig((p) => ({
                      ...p,
                      sounds: [...(p.sounds || DEFAULT_SOUNDS), { id: String(Date.now()), name: newSoundName.trim(), freq: 400 + Math.random() * 500, type: 'triangle', duration: 0.3 }]
                    }));
                    setNewSoundName('');
                    showToast('Tombol suara baru ditambahkan!');
                  }}
                  className="rounded-xl bg-amber-500 text-black px-4 py-2 text-xs font-bold"
                >
                  Tambah
                </button>
              </div>
            </div>
          )}

          {/* SAWER & BACA KOMEN (AKTIF) */}
          {activePage === 'sawer' && (
            <div className="space-y-6">
              <div>
                <h2 className="text-2xl font-extrabold tracking-tight">Sawer & Baca Komen (Aktif)</h2>
                <p className="text-sm text-zinc-400 mt-1">Integrasi Saweria, Tako, QR Donasi, dan Text-to-Speech (TTS) suara Bahasa Indonesia.</p>
              </div>
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                <div className="lg:col-span-6 space-y-4">
                  <div className="rounded-2xl bg-[#121218] border border-zinc-800/80 p-5 space-y-3 text-xs">
                    <div>
                      <label className="text-zinc-400 font-semibold">Link Saweria</label>
                      <input
                        value={config.sawerLink}
                        onChange={(e) => setConfig((p) => ({ ...p, sawerLink: e.target.value }))}
                        className="mt-1 w-full rounded-xl bg-zinc-950 border border-zinc-800 px-3 py-2 outline-none focus:border-amber-500"
                      />
                    </div>
                    <div>
                      <label className="text-zinc-400 font-semibold">Link Tako</label>
                      <input
                        value={config.takoLink}
                        onChange={(e) => setConfig((p) => ({ ...p, takoLink: e.target.value }))}
                        className="mt-1 w-full rounded-xl bg-zinc-950 border border-zinc-800 px-3 py-2 outline-none focus:border-amber-500"
                      />
                    </div>
                    <label className="flex items-center justify-between pt-2">
                      <span className="font-semibold text-zinc-200">Aktifkan Baca Komentar & Sawer (TTS Indonesia)</span>
                      <input
                        type="checkbox"
                        checked={Boolean(config.ttsEnabled)}
                        onChange={(e) => setConfig((p) => ({ ...p, ttsEnabled: e.target.checked }))}
                        className="accent-amber-500 w-4 h-4"
                      />
                    </label>
                  </div>

                  <div className="rounded-2xl bg-[#121218] border border-zinc-800/80 p-5 space-y-3 text-xs">
                    <h3 className="font-bold text-sm">Tes Alert & Baca Sawer</h3>
                    <div className="grid grid-cols-2 gap-3">
                      <input value={sawerName} onChange={(e) => setSawerName(e.target.value)} placeholder="Nama donatur" className="rounded-xl bg-zinc-950 border border-zinc-800 px-3 py-2" />
                      <input type="number" value={sawerAmount} onChange={(e) => setSawerAmount(e.target.value)} placeholder="Nominal Rp" className="rounded-xl bg-zinc-950 border border-zinc-800 px-3 py-2" />
                    </div>
                    <textarea rows={2} value={sawerMsg} onChange={(e) => setSawerMsg(e.target.value)} className="w-full rounded-xl bg-zinc-950 border border-zinc-800 p-3" />
                    <button onClick={triggerSawer} className="w-full rounded-xl bg-gradient-to-r from-amber-500 to-orange-500 py-2.5 text-xs font-bold text-black">
                      Kirim Tes Sawer + Bacakan Suara
                    </button>
                  </div>
                </div>

                <div className="lg:col-span-6 space-y-4">
                  <div className="rounded-2xl bg-[#121218] border border-zinc-800/80 p-5 space-y-2.5">
                    <h3 className="font-bold text-sm">Riwayat Sawer Masuk</h3>
                    {sawerHistory.map((h) => (
                      <div key={h.id} className="rounded-xl bg-zinc-950 border border-amber-500/30 p-3 flex items-center justify-between gap-3">
                        <div>
                          <div className="text-xs font-bold text-amber-400">{h.name} · Rp{h.amount.toLocaleString('id-ID')}</div>
                          <div className="text-xs text-zinc-300 mt-0.5">{h.msg}</div>
                        </div>
                        <button
                          onClick={() => speakTTS(`Terima kasih ${h.name} atas saweran sebesar ${h.amount} rupiah. Pesannya: ${h.msg}`)}
                          className="rounded-lg bg-zinc-800 hover:bg-amber-500 hover:text-black px-2.5 py-1.5 text-[11px] font-semibold shrink-0"
                        >
                          Bacakan
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* ALERT & VIDEO GIFT (AKTIF) */}
          {activePage === 'alert-gift' && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              <div className="lg:col-span-7 rounded-2xl bg-[#121218] border border-zinc-800/80 p-6 space-y-4 text-xs">
                <h2 className="text-2xl font-extrabold tracking-tight">Alert & Video Gift (Aktif)</h2>
                <div>
                  <label className="text-zinc-400">Judul Alert Gift</label>
                  <input value={config.giftAlertTitle} onChange={(e) => setConfig((p) => ({ ...p, giftAlertTitle: e.target.value }))} className="mt-1 w-full rounded-xl bg-zinc-950 border border-zinc-800 px-3 py-2" />
                </div>
                <div>
                  <label className="text-zinc-400">URL Video/GIF Animasi Gift (mp4/webm/gif)</label>
                  <input value={config.giftAlertVideoUrl} onChange={(e) => setConfig((p) => ({ ...p, giftAlertVideoUrl: e.target.value }))} placeholder="https://.../animasi.webm" className="mt-1 w-full rounded-xl bg-zinc-950 border border-zinc-800 px-3 py-2" />
                </div>
                <div>
                  <label className="text-zinc-400">Durasi Tampil (detik): {config.giftAlertDuration}s</label>
                  <input type="range" min={2} max={15} value={config.giftAlertDuration} onChange={(e) => setConfig((p) => ({ ...p, giftAlertDuration: parseInt(e.target.value, 10) }))} className="w-full accent-amber-500 mt-1" />
                </div>
                <button onClick={() => triggerSim('gift')} className="rounded-xl bg-gradient-to-r from-amber-500 to-orange-500 px-4 py-2 text-xs font-bold text-black">
                  Tes Alert Gift
                </button>
              </div>
              <div className="lg:col-span-5">{renderPreviewPhone(false)}</div>
            </div>
          )}

          {/* BINGKAI KAMERA (AKTIF) */}
          {activePage === 'bingkai' && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              <div className="lg:col-span-6 rounded-2xl bg-[#121218] border border-zinc-800/80 p-6 space-y-4 text-xs">
                <h2 className="text-2xl font-extrabold tracking-tight">Bingkai Kamera (Aktif)</h2>
                <div>
                  <label className="text-zinc-400">Gaya Bingkai</label>
                  <select value={config.frameStyle} onChange={(e) => setConfig((p) => ({ ...p, frameStyle: e.target.value }))} className="mt-1 w-full rounded-xl bg-zinc-950 border border-zinc-800 px-3 py-2">
                    <option>Neon Amber</option>
                    <option>Cyber Minimal</option>
                    <option>Glass Clean</option>
                  </select>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="text-zinc-400">Warna Bingkai</label>
                    <input type="color" value={config.frameColor} onChange={(e) => setConfig((p) => ({ ...p, frameColor: e.target.value }))} className="mt-1 w-full h-9 rounded bg-transparent cursor-pointer" />
                  </div>
                  <div>
                    <label className="text-zinc-400">Ketebalan: {config.frameThickness}px</label>
                    <input type="range" min={1} max={12} value={config.frameThickness} onChange={(e) => setConfig((p) => ({ ...p, frameThickness: parseInt(e.target.value, 10) }))} className="w-full accent-amber-500 mt-3" />
                  </div>
                </div>
                <div>
                  <label className="text-zinc-400">Kelengkungan Sudut: {config.frameRadius}px</label>
                  <input type="range" min={0} max={48} value={config.frameRadius} onChange={(e) => setConfig((p) => ({ ...p, frameRadius: parseInt(e.target.value, 10) }))} className="w-full accent-amber-500 mt-1" />
                </div>
                <button onClick={() => copyText(`${baseUrl}/overlay/frame`, 'frame-url')} className="rounded-xl bg-zinc-800 hover:bg-zinc-700 px-4 py-2 text-xs font-semibold flex items-center gap-2">
                  <Copy className="w-3.5 h-3.5" /> Salin Link Bingkai OBS
                </button>
              </div>
              <div className="lg:col-span-6 flex items-center justify-center">
                <div
                  className="w-full max-w-md aspect-video bg-zinc-950 flex items-center justify-center text-zinc-500 text-xs shadow-2xl"
                  style={{
                    border: `${config.frameThickness}px solid ${config.frameColor}`,
                    borderRadius: `${config.frameRadius}px`,
                    boxShadow: `0 0 28px ${config.frameColor}40`
                  }}
                >
                  Area Kamera Transparan ({config.frameStyle})
                </div>
              </div>
            </div>
          )}

          {/* DESAIN CUSTOM (AKTIF) */}
          {activePage === 'desain-custom' && (
            <div className="rounded-2xl bg-[#121218] border border-zinc-800/80 p-6 space-y-4 max-w-2xl">
              <h2 className="text-2xl font-extrabold tracking-tight">Desain Custom (Aktif)</h2>
              <p className="text-xs text-zinc-400">Gunakan variabel <code className="text-amber-300">{'{nama}'}</code> dan <code className="text-amber-300">{'{aksi}'}</code> untuk mempersonalisasi pesan notifikasi.</p>
              <input
                value={config.customDesignMsg}
                onChange={(e) => setConfig((p) => ({ ...p, customDesignMsg: e.target.value }))}
                className="w-full rounded-xl bg-zinc-950 border border-zinc-800 px-3.5 py-2.5 text-sm outline-none focus:border-amber-500"
              />
              <div className="rounded-xl bg-zinc-950 border border-amber-500/40 p-4 text-sm">
                <div className="text-[10px] font-bold text-amber-400 uppercase mb-1">Hasil Preview</div>
                <p className="text-zinc-100">
                  {config.customDesignMsg.replace('{nama}', 'dewi99').replace('{aksi}', 'kirim Rose 🌹')}
                </p>
              </div>
              <button
                onClick={() => {
                  const preview = config.customDesignMsg.replace('{nama}', 'dewi99').replace('{aksi}', 'kirim Rose');
                  triggerSim('chat', 'Custom', preview);
                }}
                className="rounded-xl bg-gradient-to-r from-amber-500 to-orange-500 px-4 py-2 text-xs font-bold text-black"
              >
                Tes Desain ke Overlay
              </button>
            </div>
          )}

          {/* TES OVERLAY */}
          {activePage === 'tes-overlay' && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              <div className="lg:col-span-7 space-y-5">
                <div className="rounded-2xl bg-[#121218] border border-zinc-800/80 p-5 space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <input value={simName} onChange={(e) => setSimName(e.target.value)} placeholder="Nama penonton (acak jika kosong)" className="rounded-xl bg-zinc-950 border border-zinc-800 px-3 py-2 text-xs outline-none" />
                    <input value={simMessage} onChange={(e) => setSimMessage(e.target.value)} placeholder="Isi chat (acak jika kosong)" className="rounded-xl bg-zinc-950 border border-zinc-800 px-3 py-2 text-xs outline-none" />
                  </div>
                  <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
                    {['chat', 'gift', 'join', 'follow', 'like', 'share'].map((id) => (
                      <button key={id} onClick={() => triggerSim(id)} className="rounded-xl bg-zinc-950 hover:bg-amber-500 hover:text-black border border-zinc-800 py-2.5 text-xs font-bold capitalize">
                        {id}
                      </button>
                    ))}
                  </div>
                </div>
                <div className="rounded-2xl bg-[#121218] border border-zinc-800/80 p-5 space-y-3">
                  <div className="flex flex-wrap gap-2">
                    <button onClick={() => setActiveChips(PREVIEW_CHIPS)} className="text-[11px] font-semibold px-2.5 py-1 rounded-lg bg-amber-500/20 text-amber-300">Tampilkan semua</button>
                    <button onClick={() => setActiveChips([])} className="text-[11px] font-semibold px-2.5 py-1 rounded-lg bg-zinc-800 text-zinc-300">Matiin semua</button>
                    <button onClick={() => { setTopLikes([]); setTopShares([]); }} className="text-[11px] font-semibold px-2.5 py-1 rounded-lg bg-red-500/20 text-red-300">Kosongin</button>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {PREVIEW_CHIPS.map((chip) => (
                      <button
                        key={chip}
                        onClick={() => toggleChip(chip)}
                        className={`rounded-full px-3 py-1 text-[11px] border ${activeChips.includes(chip) ? 'bg-amber-500/20 border-amber-500/50 text-amber-200' : 'bg-zinc-950 border-zinc-800 text-zinc-500'}`}
                      >
                        {chip}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
              <div className="lg:col-span-5 flex flex-col items-center">
                <div className="flex gap-2 mb-3">
                  <button onClick={() => setNotifications([])} className="rounded-lg bg-zinc-800 px-3 py-1.5 text-xs font-semibold">hapus notif</button>
                  <button onClick={() => showToast('Preview disegarkan!')} className="rounded-lg bg-zinc-800 px-3 py-1.5 text-xs font-semibold">refresh</button>
                </div>
                {renderPreviewPhone(false)}
              </div>
            </div>
          )}

          {/* STUDIO OBS (AKTIF) */}
          {activePage === 'studio-obs' && (
            <div className="space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                  <h2 className="text-2xl font-extrabold tracking-tight flex items-center gap-2">
                    Studio OBS <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-amber-500/20 text-amber-300 border border-amber-500/30">Full</span>
                  </h2>
                  <p className="text-sm text-zinc-400 mt-1">
                    Kelola scene, audio mixer, status stream, dan kontrol overlay dari satu layar.
                  </p>
                </div>
                <div className="flex gap-2.5">
                  <button
                    onClick={() => { setObsStreamActive((v) => !v); showToast(!obsStreamActive ? 'Streaming dimulai!' : 'Streaming dihentikan.'); }}
                    className={`flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-bold ${obsStreamActive ? 'bg-red-500 text-white' : 'bg-gradient-to-r from-amber-500 to-orange-500 text-black'}`}
                  >
                    <Radio className="w-4 h-4" /> {obsStreamActive ? 'Stop Streaming' : 'Start Streaming'}
                  </button>
                  <button
                    onClick={() => { setObsRecordActive((v) => !v); showToast(!obsRecordActive ? 'Recording dimulai!' : 'Recording disimpan.'); }}
                    className={`flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-bold border ${obsRecordActive ? 'bg-emerald-500/20 border-emerald-500 text-emerald-300' : 'bg-zinc-800 border-zinc-700 text-zinc-200'}`}
                  >
                    {obsRecordActive ? 'Stop Recording' : 'Start Recording'}
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                {/* Scenes Panel */}
                <div className="lg:col-span-4 rounded-2xl bg-[#121218] border border-zinc-800/80 p-5 space-y-3">
                  <h3 className="font-bold text-sm">Scenes</h3>
                  <div className="space-y-2">
                    {obsScenes.map((sc) => (
                      <button
                        key={sc.id}
                        onClick={() => {
                          setObsScenes((prev) => prev.map((s) => ({ ...s, active: s.id === sc.id })));
                          showToast(`Pindah ke scene: ${sc.name}`);
                        }}
                        className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-bold border transition-all ${
                          sc.active
                            ? 'bg-amber-500/20 border-amber-500 text-amber-300'
                            : 'bg-zinc-950 border-zinc-800 text-zinc-300 hover:border-zinc-700'
                        }`}
                      >
                        <span>{sc.name}</span>
                        {sc.active && <span className="text-[10px] px-1.5 py-0.5 rounded bg-amber-500 text-black">AKTIF</span>}
                      </button>
                    ))}
                  </div>
                  <div className="flex gap-2 pt-2">
                    <input
                      value={newSceneName}
                      onChange={(e) => setNewSceneName(e.target.value)}
                      placeholder="Nama scene baru..."
                      className="flex-1 rounded-xl bg-zinc-950 border border-zinc-800 px-3 py-2 text-xs outline-none focus:border-amber-500"
                    />
                    <button
                      onClick={() => {
                        if (!newSceneName.trim()) return;
                        setObsScenes((p) => [...p, { id: String(Date.now()), name: newSceneName.trim(), active: false }]);
                        setNewSceneName('');
                        showToast('Scene baru ditambahkan!');
                      }}
                      className="rounded-xl bg-amber-500 text-black px-3 py-2 text-xs font-bold"
                    >
                      +
                    </button>
                  </div>
                </div>

                {/* Live Preview & Audio Mixer */}
                <div className="lg:col-span-5 space-y-4">
                  <div className="rounded-2xl bg-[#121218] border border-zinc-800/80 p-5 space-y-3">
                    <div className="flex items-center justify-between">
                      <h3 className="font-bold text-sm">Program Preview</h3>
                      <span className="text-[11px] text-amber-400 font-semibold">
                        {obsScenes.find((s) => s.active)?.name}
                      </span>
                    </div>
                    {renderPreviewPhone(false)}
                  </div>
                </div>

                {/* Sources & Mixer */}
                <div className="lg:col-span-3 space-y-4">
                  <div className="rounded-2xl bg-[#121218] border border-zinc-800/80 p-5 space-y-3">
                    <h3 className="font-bold text-sm">Audio Mixer</h3>
                    <div className="space-y-3 text-xs">
                      <div className="flex items-center justify-between">
                        <span>Mic / Aux</span>
                        <button
                          onClick={() => setObsMicMuted((v) => !v)}
                          className={`px-2.5 py-1 rounded-lg font-bold ${obsMicMuted ? 'bg-red-500/20 text-red-300' : 'bg-emerald-500/20 text-emerald-300'}`}
                        >
                          {obsMicMuted ? 'MUTED' : 'ON'}
                        </button>
                      </div>
                      <div className="flex items-center justify-between">
                        <span>Desktop Audio</span>
                        <button
                          onClick={() => setObsDesktopMuted((v) => !v)}
                          className={`px-2.5 py-1 rounded-lg font-bold ${obsDesktopMuted ? 'bg-red-500/20 text-red-300' : 'bg-emerald-500/20 text-emerald-300'}`}
                        >
                          {obsDesktopMuted ? 'MUTED' : 'ON'}
                        </button>
                      </div>
                    </div>
                  </div>
                  <div className="rounded-2xl bg-[#121218] border border-zinc-800/80 p-5 space-y-2.5">
                    <h3 className="font-bold text-sm">Sinkronisasi Firebase</h3>
                    <p className="text-[11px] text-zinc-400">Project: <code className="text-amber-300">overlay-obs-by-tam</code></p>
                    <button
                      onClick={handleSyncCloud}
                      className="w-full rounded-xl bg-amber-500 text-black py-2 text-xs font-bold"
                    >
                      Simpan ke Cloud
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* DECK HP (AKTIF) */}
          {activePage === 'deck-hp' && renderDeckHP(false)}

          {/* OTHER PAGES */}
          {['karakter', 'teks-layar', 'teman', 'kasih-ide', 'pengaturan', 'bantuan'].includes(activePage) && (
            <div className="rounded-2xl bg-[#121218] border border-zinc-800/80 p-6 space-y-4">
              <h2 className="text-2xl font-extrabold capitalize">{activePage.replace('-', ' ')}</h2>
              {activePage === 'kasih-ide' ? (
                <div className="space-y-3 max-w-lg">
                  <textarea rows={4} value={ideaText} onChange={(e) => setIdeaText(e.target.value)} placeholder="Tulis usulan fitur..." className="w-full rounded-xl bg-zinc-950 border border-zinc-800 p-3 text-sm" />
                  <button onClick={() => { if (!ideaText.trim()) return; showToast('Ide kamu sudah dicatat!'); setIdeaText(''); }} className="rounded-xl bg-amber-500 text-black px-4 py-2 text-xs font-bold">Kirim Ide</button>
                </div>
              ) : activePage === 'pengaturan' ? (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-2xl text-sm">
                  <div>
                    <label className="text-xs text-zinc-400">Background</label>
                    <select value={config.bgMode} onChange={(e) => setConfig((p) => ({ ...p, bgMode: e.target.value }))} className="mt-1 w-full rounded-xl bg-zinc-950 border border-zinc-800 px-3 py-2">
                      <option>Dark Obsidian</option>
                      <option>Midnight Charcoal</option>
                    </select>
                  </div>
                  <div>
                    <label className="text-xs text-zinc-400">Bahasa</label>
                    <select value={config.language} onChange={(e) => setConfig((p) => ({ ...p, language: e.target.value }))} className="mt-1 w-full rounded-xl bg-zinc-950 border border-zinc-800 px-3 py-2">
                      <option>Bahasa Indonesia</option>
                      <option>English</option>
                    </select>
                  </div>
                </div>
              ) : activePage === 'teks-layar' ? (
                <div className="space-y-4 max-w-xl text-sm">
                  <input value={config.customTextTitle} onChange={(e) => setConfig((p) => ({ ...p, customTextTitle: e.target.value }))} className="w-full rounded-xl bg-zinc-950 border border-zinc-800 px-3 py-2" />
                  <textarea rows={3} value={(config.runningTexts || []).join('\n')} onChange={(e) => setConfig((p) => ({ ...p, runningTexts: e.target.value.split('\n') }))} className="w-full rounded-xl bg-zinc-950 border border-zinc-800 px-3 py-2" />
                </div>
              ) : activePage === 'karakter' ? (
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  {['Clean', 'Cyber Amber', 'Minimalist', 'Playful'].map((c) => (
                    <button key={c} onClick={() => { setConfig((p) => ({ ...p, character: c })); showToast(`Karakter ${c} dipilih!`); }} className={`rounded-2xl border p-4 text-center text-sm font-bold ${config.character === c ? 'bg-amber-500/20 border-amber-500 text-amber-300' : 'bg-zinc-950 border-zinc-800 text-zinc-400'}`}>
                      {c}
                    </button>
                  ))}
                </div>
              ) : (
                <p className="text-sm text-zinc-400">Modul <strong className="text-zinc-200">{activePage.replace('-', ' ')}</strong> aktif dan siap digunakan.</p>
              )}
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
