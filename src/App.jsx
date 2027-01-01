import React, { useState, useEffect, useMemo } from 'react';
import {
  Sparkles, Play, Monitor, Smartphone, FlaskConical, Palette, Layers,
  Gift, Volume2, Frame, Type, Wand2, Users, Coins, Lock, MessageSquare,
  Lightbulb, Settings, HelpCircle, ChevronDown, ChevronRight, Copy, Check,
  Radio, RotateCcw, Search, Trash2, RefreshCw, ExternalLink, Info,
  Music, Clock, Heart, Share2, UserPlus, Bell, Send, Sliders, X, Flame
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
    opacity: 0.78,
    accent: '#F59E0B',
    font: 'Jakarta',
    duration: 6,
    compact: false,
    includeGift: true,
    posX: 50,
    posY: 82,
    scale: 100,
    reverseAnim: false,
    sound: true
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
    posY: 16,
    scale: 95,
    reverseAnim: false,
    sound: false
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
    posY: 32,
    scale: 100,
    reverseAnim: false,
    sound: true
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
    posX: 18,
    posY: 46,
    scale: 90,
    reverseAnim: false,
    sound: false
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
    posY: 22,
    scale: 95,
    reverseAnim: false,
    sound: true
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
    posY: 8,
    scale: 95,
    reverseAnim: false,
    sound: false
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
    posY: 8,
    scale: 90,
    reverseAnim: false,
    sound: false
  },
  {
    id: 'lagi-diputar',
    name: 'Lagi Diputar',
    desc: 'Widget musik interaktif dengan judul lagu & progress bar.',
    urlPath: '/overlay/now-playing',
    enabled: false,
    isFull: true,
    theme: 'Kaca Gelap',
    opacity: 0.8,
    accent: '#F59E0B',
    font: 'Jakarta',
    duration: 0,
    compact: false,
    includeGift: false,
    posX: 50,
    posY: 92,
    scale: 95,
    reverseAnim: false,
    sound: false
  }
];

const PREVIEW_CHIPS = [
  'Notif Chat', 'Notif Join', 'Notif Follow', 'Top Like', 'Top Share',
  'Notif Island', 'Goal Like/Share/Follow', 'Status Live', 'Jam', 'Lagi Diputar',
  'Notif/QR/Target/Top Sawer', 'Balas Otomatis', 'Notif CO', 'Notif Gift',
  'Peliharaan', 'Notif Lapar', 'Top Gift Pesta', 'Tap-Tap Gemoy'
];

const RANDOM_NAMES = ['BudiSantoso', 'SitiMawar', 'RizkyGamer', 'DinaKawaii', 'FajarPro', 'NadiaLIVE', 'AndiJambi'];
const RANDOM_CHATS = [
  'Gas terus bang! Seru banget live-nya',
  'Mantap overlay barunya rapi banget!',
  'Salam dari Jambi bang!',
  'Jangan lupa minum air ya streamer',
  'Keren banget efek notifikasinya',
  'Spill settingan OBS dong bang!'
];

function formatTime(date) {
  return date.toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit', second: '2-digit' });
}

function formatDate(date) {
  return date.toLocaleDateString('id-ID', { weekday: 'short', day: 'numeric', month: 'short' });
}

function playBeep() {
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(660, ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(990, ctx.currentTime + 0.12);
    gain.gain.setValueAtTime(0.06, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.25);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + 0.26);
  } catch (e) {
    // Ignore audio context block
  }
}

export default function App() {
  const [activePage, setActivePage] = useState('mulai');
  const [penontonOpen, setPenontonOpen] = useState(false);
  const [copiedId, setCopiedId] = useState(null);
  const [toast, setToast] = useState(null);
  const [now, setNow] = useState(new Date());

  // Persistent state
  const [config, setConfig] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) return JSON.parse(saved);
    } catch (e) {}
    return {
      tiktokUser: '@tamrinstudio',
      youtubeChannel: '',
      character: 'Clean',
      widgets: DEFAULT_WIDGETS,
      runningText: 'Selamat datang di live stream! Jangan lupa Tap-Tap layar dan Follow untuk masuk target hari ini.',
      customTextTitle: 'LIVE SPESIAL HARI INI',
      customDesignMsg: 'Terima kasih {nama} sudah {aksi}!',
      sawerKey: '',
      bgMode: 'Dark Obsidian',
      language: 'Bahasa Indonesia',
      firebaseRoom: 'tamrin-default'
    };
  });

  const [selectedWidgetId, setSelectedWidgetId] = useState('notif-chat');

  // Simulator & Live Dock state
  const [simName, setSimName] = useState('');
  const [simMessage, setSimMessage] = useState('');
  const [activeChips, setActiveChips] = useState(PREVIEW_CHIPS);
  const [notifications, setNotifications] = useState([]);
  const [chatLog, setChatLog] = useState([
    { id: 1, name: 'RizkyGamer', text: 'Mantap bang live-nya lancar banget!', type: 'chat', time: '15:10' },
    { id: 2, name: 'SitiMawar', text: 'Kirim Mawar x5', type: 'gift', time: '15:12' },
    { id: 3, name: 'FajarPro', text: 'Halo semua salam dari Rimbo Bujang!', type: 'chat', time: '15:14' }
  ]);
  const [dockSearch, setDockSearch] = useState('');
  const [dockGiftOnly, setDockGiftOnly] = useState(false);
  const [topLikes, setTopLikes] = useState([{ name: 'SitiMawar', count: 1420 }, { name: 'BudiSantoso', count: 980 }]);
  const [topShares, setTopShares] = useState([{ name: 'FajarPro', count: 18 }, { name: 'AndiJambi', count: 11 }]);
  const [goalFollowCount, setGoalFollowCount] = useState(68);
  const [goalFollowTarget, setGoalFollowTarget] = useState(100);
  const [viewers, setViewers] = useState(124);
  const [totalJoins, setTotalJoins] = useState(412);
  const [ideaText, setIdeaText] = useState('');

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
    } catch (e) {
      // Fallback
    }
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
    const timeStr = new Date().toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' });

    if (type === 'chat') {
      setChatLog((prev) => [{ id, name, text: msg, type: 'chat', time: timeStr }, ...prev.slice(0, 29)]);
      setNotifications((prev) => [{ id, type: 'chat', name, text: msg }, ...prev.slice(0, 4)]);
    } else if (type === 'gift') {
      setChatLog((prev) => [{ id, name, text: 'Kirim Paus Cyber x1', type: 'gift', time: timeStr }, ...prev.slice(0, 29)]);
      setNotifications((prev) => [{ id, type: 'gift', name, text: 'Kirim Paus Cyber x1 (1.000 Koin)' }, ...prev.slice(0, 4)]);
      playBeep();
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
      playBeep();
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
        { id: 'soundboard', label: 'Soundboard', icon: Volume2, locked: true },
        { id: 'bingkai', label: 'Bingkai kamera', icon: Frame, badge: 'Full' },
        { id: 'teks-layar', label: 'Teks di layar', icon: Type },
        { id: 'desain-custom', label: 'Desain custom', icon: Wand2 }
      ]
    },
    {
      label: 'CUAN',
      items: [{ id: 'sawer', label: 'Sawer', icon: Coins, locked: true }]
    },
    {
      label: 'LAINNYA',
      items: [
        { id: 'teman', label: 'Teman', icon: MessageSquare, locked: true },
        { id: 'kasih-ide', label: 'Kasih Ide', icon: Lightbulb },
        { id: 'pengaturan', label: 'Pengaturan', icon: Settings },
        { id: 'bantuan', label: 'Bantuan', icon: HelpCircle }
      ]
    }
  ];

  const renderPreviewPhone = (isWidgetCustomizer = false) => {
    const activeNotif = notifications[0];
    const progress = Math.min(100, Math.round((goalFollowCount / goalFollowTarget) * 100));

    return (
      <div className="relative mx-auto w-[270px] h-[480px] rounded-[28px] border-2 border-zinc-800 bg-gradient-to-b from-zinc-900 via-[#0E0E14] to-black shadow-2xl overflow-hidden flex flex-col">
        {/* Background pattern */}
        <div className="absolute inset-0 opacity-20 bg-[radial-gradient(#F59E0B_1px,transparent_1px)] [background-size:18px_18px]" />

        {/* Status Live & Clock */}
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

        {/* Notif Join Pill */}
        {activeChips.includes('Notif Join') && (
          <div className="relative z-10 mt-2 mx-auto rounded-full bg-zinc-900/90 border border-amber-500/30 px-3 py-0.5 text-[10px] text-amber-200">
            {activeNotif?.type === 'join' ? `${activeNotif.name} baru bergabung` : 'AndiJambi baru bergabung'}
          </div>
        )}

        {/* Goal Follow Bar */}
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

        {/* Top Like & Top Share */}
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

        {/* Center / Dynamic Notification Slot */}
        <div className="relative z-10 mt-auto mb-4 px-3 space-y-2">
          {isWidgetCustomizer && selectedWidget && (
            <div
              className={`rounded-xl border p-2.5 text-xs transition-all ${
                selectedWidget.reverseAnim ? 'anim-in-reverse' : 'anim-in-normal'
              }`}
              style={{
                backgroundColor: `rgba(18, 18, 24, ${selectedWidget.opacity})`,
                borderColor: selectedWidget.accent,
                transform: `scale(${selectedWidget.scale / 100}) translate(${(selectedWidget.posX - 50) * 0.6}px, ${(selectedWidget.posY - 50) * 0.3}px)`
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

          {activeNotif && (activeChips.includes('Notif Chat') || activeChips.includes('Notif Gift') || activeChips.includes('Notif Follow')) && (
            <div
              className="rounded-xl bg-zinc-900/90 border-l-4 border-amber-500 p-2.5 shadow-lg anim-in-normal overflow-hidden"
            >
              <div className="flex items-center justify-between text-[11px] font-bold">
                <span className="text-amber-400">{activeNotif.name}</span>
                <span className="uppercase text-[9px] px-1.5 py-0.5 rounded bg-amber-500/20 text-amber-300">
                  {activeNotif.type}
                </span>
              </div>
              <p className="text-[11px] text-zinc-100 mt-0.5">{activeNotif.text}</p>
              {activeNotif.type === 'follow' && (
                <div className="mt-2 h-1 w-full bg-zinc-800 rounded-full overflow-hidden">
                  <div className="h-full bg-amber-500 bar-shrink" style={{ animationDuration: '5s' }} />
                </div>
              )}
            </div>
          )}

          {activeChips.includes('Lagi Diputar') && (
            <div className="flex items-center gap-2 rounded-full bg-black/80 border border-white/10 px-3 py-1.5 text-[10px]">
              <Music className="w-3.5 h-3.5 text-amber-400 shrink-0" />
              <span className="truncate text-zinc-200">Lofi Beat Stream — Tamrin Radio</span>
            </div>
          )}
        </div>
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-[#0B0B0F] text-zinc-100 flex">
      {/* Toast Notification */}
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
            <p className="text-[11px] text-amber-400 font-medium">Overlay Live · v1.0</p>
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
                      {item.locked && <Lock className="w-3.5 h-3.5 text-zinc-500" />}
                    </button>
                  );
                })}
              </div>

              {/* Accordion PENONTON IKUTAN right after TAMPILAN LIVE */}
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
                      <button
                        onClick={() => setActivePage('tes-overlay')}
                        className="w-full text-left px-2 py-1.5 text-xs text-zinc-400 hover:text-amber-300 rounded"
                      >
                        Tap-Tap Gemoy
                      </button>
                      <button
                        onClick={() => setActivePage('tes-overlay')}
                        className="w-full text-left px-2 py-1.5 text-xs text-zinc-400 hover:text-amber-300 rounded"
                      >
                        Peliharaan Live
                      </button>
                      <button
                        onClick={() => setActivePage('tes-overlay')}
                        className="w-full text-left px-2 py-1.5 text-xs text-zinc-400 hover:text-amber-300 rounded"
                      >
                        Top Gift Pesta
                      </button>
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
          <button
            onClick={handleSyncCloud}
            className="text-amber-400 hover:text-amber-300 font-semibold"
          >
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

              {/* 4 Steps Onboarding */}
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                {[
                  { step: 1, title: 'Sambungkan akun', desc: 'Masukkan @username TikTok atau channel YouTube Live.' },
                  { step: 2, title: 'Pilih karakter', desc: 'Tentukan gaya maskot & tema notifikasi.' },
                  { step: 3, title: 'Pasang link di OBS', desc: 'Salin URL lokal http://127.0.0.1 ke Browser Source.' },
                  { step: 4, title: 'Coba tanpa live', desc: 'Tes animasi chat, gift, like, dan follow secara langsung.' }
                ].map((s) => (
                  <div key={s.step} className="rounded-2xl bg-[#121218] border border-zinc-800/80 p-4">
                    <div className="h-7 w-7 rounded-lg bg-amber-500/20 text-amber-400 font-bold text-xs flex items-center justify-center mb-3">
                      {s.step}
                    </div>
                    <h3 className="font-bold text-sm">{s.title}</h3>
                    <p className="text-xs text-zinc-400 mt-1 leading-relaxed">{s.desc}</p>
                  </div>
                ))}
              </div>

              {/* Account Connection Form */}
              <div className="rounded-2xl bg-[#121218] border border-zinc-800/80 p-5">
                <h3 className="font-bold text-base mb-4">Koneksi Akun Live</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs font-semibold text-zinc-400">TikTok (@username)</label>
                    <input
                      value={config.tiktokUser}
                      onChange={(e) => setConfig((p) => ({ ...p, tiktokUser: e.target.value }))}
                      placeholder="@username"
                      className="mt-1.5 w-full rounded-xl bg-zinc-950 border border-zinc-800 px-3.5 py-2.5 text-sm focus:border-amber-500 outline-none"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-semibold text-zinc-400">YouTube Live (opsional)</label>
                    <input
                      value={config.youtubeChannel}
                      onChange={(e) => setConfig((p) => ({ ...p, youtubeChannel: e.target.value }))}
                      placeholder="https://youtube.com/@channel/live"
                      className="mt-1.5 w-full rounded-xl bg-zinc-950 border border-zinc-800 px-3.5 py-2.5 text-sm focus:border-amber-500 outline-none"
                    />
                  </div>
                </div>
                <div className="mt-4 flex gap-3">
                  <button
                    onClick={() => showToast(`Akun ${config.tiktokUser || 'TikTok'} tersimpan!`)}
                    className="rounded-xl bg-gradient-to-r from-amber-500 to-orange-500 px-4 py-2 text-xs font-bold text-black hover:opacity-95"
                  >
                    Simpan Koneksi
                  </button>
                  <button
                    onClick={() => setActivePage('tes-overlay')}
                    className="rounded-xl bg-zinc-800 hover:bg-zinc-700 px-4 py-2 text-xs font-semibold"
                  >
                    Coba tanpa live
                  </button>
                </div>
              </div>

              {/* Quick Guide Cards */}
              <div>
                <h3 className="font-bold text-base mb-3">Panduan Singkat</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {[
                    { title: 'Dock pas live', desc: 'Panel kontrol ringkas yang bisa disematkan di OBS.' },
                    { title: 'Deck HP', desc: 'Kontrol scene dan tombol efek langsung dari HP.' },
                    { title: 'Studio OBS', desc: 'Generator scene dan layout otomatis sekali klik.' },
                    { title: 'Bingkai kamera', desc: 'Frame dekoratif modern untuk kamera atau gameplay.' },
                    { title: 'Bacain chat & sawer', desc: 'Suara otomatis (TTS) untuk chat penting & donasi.' },
                    { title: 'Mode Kentang / Tomat', desc: 'Gunakan ukuran 540x960 FPS 20 agar super ringan di CPU.' }
                  ].map((c) => (
                    <div key={c.title} className="rounded-2xl bg-[#121218] border border-zinc-800/80 p-4 hover:border-amber-500/40 transition-colors">
                      <h4 className="font-bold text-sm text-amber-300">{c.title}</h4>
                      <p className="text-xs text-zinc-400 mt-1">{c.desc}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* PASANG DI OBS */}
          {activePage === 'obs' && (
            <div className="space-y-6">
              <div>
                <h2 className="text-2xl font-extrabold tracking-tight">Pasang di OBS / Overlay</h2>
                <p className="text-sm text-zinc-400 mt-1">
                  Pilih widget, atur tampilan real-time, lalu salin URL lokal ke Browser Source OBS.
                </p>
              </div>

              {/* Banner Mode Kentang */}
              <div className="rounded-2xl bg-amber-500/10 border border-amber-500/30 p-4 flex items-start gap-3">
                <Info className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
                <div className="text-xs text-amber-100 leading-relaxed">
                  <strong className="text-amber-300">Tips Mode Kentang (Hemat CPU):</strong> Pasang Browser Source di OBS dengan ukuran{' '}
                  <code className="bg-black/40 px-1.5 py-0.5 rounded text-amber-300">540x960</code>, aktifkan{' '}
                  <code className="bg-black/40 px-1.5 py-0.5 rounded text-amber-300">Custom FPS: 20</code>, lalu tekan{' '}
                  <strong>Transform → Fit to screen (Ctrl+F)</strong>.
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                {/* Widget List */}
                <div className="lg:col-span-7 space-y-3">
                  {config.widgets.map((w) => {
                    const localUrl = `https://tamrin-studio-overlay.vercel.app/${w.urlPath}`;
                    const selected = selectedWidgetId === w.id;
                    return (
                      <div
                        key={w.id}
                        onClick={() => setSelectedWidgetId(w.id)}
                        className={`cursor-pointer rounded-2xl border p-4 transition-all ${
                          selected
                            ? 'bg-[#171720] border-amber-500/60 shadow-lg shadow-amber-500/5'
                            : 'bg-[#121218] border-zinc-800/80 hover:border-zinc-700'
                        }`}
                      >
                        <div className="flex items-start justify-between gap-3">
                          <div>
                            <div className="flex items-center gap-2">
                              <h3 className="font-bold text-sm">{w.name}</h3>
                              {w.isFull && (
                                <span className="text-[9px] font-bold px-1.5 py-0.5 rounded bg-amber-500/20 text-amber-300">
                                  Full
                                </span>
                              )}
                              <span className="text-[10px] text-zinc-500">· {w.theme}</span>
                            </div>
                            <p className="text-xs text-zinc-400 mt-1">{w.desc}</p>
                          </div>
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              updateWidget(w.id, { enabled: !w.enabled });
                            }}
                            className={`px-3 py-1 rounded-full text-[11px] font-bold transition-colors ${
                              w.enabled ? 'bg-amber-500 text-black' : 'bg-zinc-800 text-zinc-400'
                            }`}
                          >
                            {w.enabled ? 'Aktif' : 'Nonaktif'}
                          </button>
                        </div>

                        <div className="mt-3 flex flex-wrap items-center gap-2">
                          <input
                            readOnly
                            value={localUrl}
                            onClick={(e) => e.stopPropagation()}
                            className="flex-1 min-w-[200px] rounded-lg bg-zinc-950 border border-zinc-800 px-2.5 py-1.5 text-[11px] font-mono text-zinc-300"
                          />
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              copyText(localUrl, w.id);
                            }}
                            className="flex items-center gap-1.5 rounded-lg bg-zinc-800 hover:bg-zinc-700 px-3 py-1.5 text-[11px] font-semibold"
                          >
                            {copiedId === w.id ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                            Salin
                          </button>
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              showToast(`Format LIVE Studio untuk ${w.name} siap ditempel.`);
                            }}
                            className="rounded-lg bg-amber-500/20 hover:bg-amber-500/30 border border-amber-500/30 text-amber-300 px-3 py-1.5 text-[11px] font-semibold"
                          >
                            LIVE Studio
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* Real-time Customizer Panel */}
                <div className="lg:col-span-5">
                  <div className="sticky top-6 rounded-2xl bg-[#121218] border border-zinc-800/80 p-5 space-y-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <h3 className="font-bold text-sm">Kustomisasi: {selectedWidget.name}</h3>
                        <p className="text-[11px] text-zinc-400">Preview vertikal 9:16 real-time</p>
                      </div>
                      <div className="flex gap-2">
                        <button
                          onClick={() => triggerSim('chat')}
                          className="rounded-lg bg-amber-500 text-black px-2.5 py-1 text-[11px] font-bold"
                        >
                          Tes
                        </button>
                        <button
                          onClick={() => resetWidget(selectedWidget.id)}
                          className="rounded-lg bg-zinc-800 hover:bg-zinc-700 px-2.5 py-1 text-[11px] font-semibold flex items-center gap-1"
                        >
                          <RotateCcw className="w-3 h-3" /> Reset
                        </button>
                      </div>
                    </div>

                    {renderPreviewPhone(true)}

                    <div className="space-y-3 pt-2 text-xs">
                      <div className="grid grid-cols-2 gap-3">
                        <div>
                          <label className="text-zinc-400">Model kotak</label>
                          <select
                            value={selectedWidget.theme}
                            onChange={(e) => updateWidget(selectedWidget.id, { theme: e.target.value })}
                            className="mt-1 w-full rounded-lg bg-zinc-950 border border-zinc-800 px-2 py-1.5"
                          >
                            <option>Kaca Gelap</option>
                            <option>Dynamic Island</option>
                            <option>Neon Outline</option>
                          </select>
                        </div>
                        <div>
                          <label className="text-zinc-400">Font</label>
                          <select
                            value={selectedWidget.font}
                            onChange={(e) => updateWidget(selectedWidget.id, { font: e.target.value })}
                            className="mt-1 w-full rounded-lg bg-zinc-950 border border-zinc-800 px-2 py-1.5"
                          >
                            <option>Jakarta</option>
                            <option>Inter</option>
                            <option>Space Grotesk</option>
                          </select>
                        </div>
                      </div>

                      <div>
                        <div className="flex justify-between text-zinc-400">
                          <span>Transparansi latar</span>
                          <span>{selectedWidget.opacity.toFixed(2)}</span>
                        </div>
                        <input
                          type="range"
                          min="0"
                          max="1"
                          step="0.05"
                          value={selectedWidget.opacity}
                          onChange={(e) => updateWidget(selectedWidget.id, { opacity: parseFloat(e.target.value) })}
                          className="w-full accent-amber-500 mt-1"
                        />
                      </div>

                      <div className="grid grid-cols-2 gap-3">
                        <div>
                          <label className="text-zinc-400">Warna aksen</label>
                          <input
                            type="color"
                            value={selectedWidget.accent}
                            onChange={(e) => updateWidget(selectedWidget.id, { accent: e.target.value })}
                            className="mt-1 w-full h-8 rounded bg-zinc-950 border border-zinc-800 cursor-pointer"
                          />
                        </div>
                        <div>
                          <label className="text-zinc-400">Durasi hilang (dtk, 0=tetap)</label>
                          <input
                            type="number"
                            min="0"
                            max="60"
                            value={selectedWidget.duration}
                            onChange={(e) => updateWidget(selectedWidget.id, { duration: parseInt(e.target.value || '0', 10) })}
                            className="mt-1 w-full rounded-lg bg-zinc-950 border border-zinc-800 px-2 py-1.5"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-2 gap-3">
                        <div>
                          <div className="flex justify-between text-zinc-400">
                            <span>Posisi X</span>
                            <span>{selectedWidget.posX}%</span>
                          </div>
                          <input
                            type="range"
                            min="0"
                            max="100"
                            value={selectedWidget.posX}
                            onChange={(e) => updateWidget(selectedWidget.id, { posX: parseInt(e.target.value, 10) })}
                            className="w-full accent-amber-500"
                          />
                        </div>
                        <div>
                          <div className="flex justify-between text-zinc-400">
                            <span>Posisi Y</span>
                            <span>{selectedWidget.posY}%</span>
                          </div>
                          <input
                            type="range"
                            min="0"
                            max="100"
                            value={selectedWidget.posY}
                            onChange={(e) => updateWidget(selectedWidget.id, { posY: parseInt(e.target.value, 10) })}
                            className="w-full accent-amber-500"
                          />
                        </div>
                      </div>

                      <div>
                        <div className="flex justify-between text-zinc-400">
                          <span>Skala ukuran</span>
                          <span>{selectedWidget.scale}%</span>
                        </div>
                        <input
                          type="range"
                          min="60"
                          max="140"
                          value={selectedWidget.scale}
                          onChange={(e) => updateWidget(selectedWidget.id, { scale: parseInt(e.target.value, 10) })}
                          className="w-full accent-amber-500"
                        />
                      </div>

                      <div className="grid grid-cols-2 gap-2 pt-1">
                        {[
                          ['compact', 'Mode ringkas'],
                          ['includeGift', 'Gift ikut muncul'],
                          ['reverseAnim', 'Balik arah animasi'],
                          ['sound', 'Suara notifikasi']
                        ].map(([key, label]) => (
                          <label key={key} className="flex items-center gap-2 rounded-lg bg-zinc-950 border border-zinc-800 px-2.5 py-2 cursor-pointer">
                            <input
                              type="checkbox"
                              checked={Boolean(selectedWidget[key])}
                              onChange={(e) => updateWidget(selectedWidget.id, { [key]: e.target.checked })}
                              className="accent-amber-500"
                            />
                            <span className="text-[11px]">{label}</span>
                          </label>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* DOCK PAS LIVE */}
          {activePage === 'dock' && (
            <div className="space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                  <h2 className="text-2xl font-extrabold tracking-tight">Dock pas live</h2>
                  <p className="text-sm text-zinc-400 mt-1">
                    Panel kontrol ringkas untuk disematkan sebagai Custom Browser Dock di OBS Studio.
                  </p>
                </div>
                <div className="flex gap-2.5">
                  <button
                    onClick={() => window.open(window.location.href, 'TamrinDock', 'width=390,height=720')}
                    className="flex items-center gap-2 rounded-xl bg-gradient-to-r from-amber-500 to-orange-500 px-4 py-2 text-xs font-bold text-black"
                  >
                    <ExternalLink className="w-4 h-4" /> Buka Dock melayang
                  </button>
                  <button
                    onClick={() => copyText('https://tamrin-studio-overlay.vercel.app//?mode=dock', 'dock-url')}
                    className="flex items-center gap-2 rounded-xl bg-zinc-800 hover:bg-zinc-700 px-4 py-2 text-xs font-semibold"
                  >
                    <Copy className="w-4 h-4" /> Salin link buat OBS
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                <div className="lg:col-span-5 rounded-2xl bg-[#121218] border border-zinc-800/80 p-5 space-y-4">
                  <h3 className="font-bold text-sm">Cara pasang Custom Browser Dock di OBS</h3>
                  <ol className="text-xs text-zinc-400 space-y-2 list-decimal list-inside leading-relaxed">
                    <li>Klik tombol <strong className="text-zinc-200">Salin link buat OBS</strong> di atas.</li>
                    <li>Di OBS Studio, buka menu <strong className="text-zinc-200">Docks → Custom Browser Docks...</strong></li>
                    <li>Beri nama <strong className="text-amber-300">Tamrin Dock</strong> lalu tempel URL.</li>
                    <li>Klik Apply dan tarik panel dock ke sisi kanan/kiri layar OBS.</li>
                  </ol>
                </div>

                {/* Interactive Dock Preview */}
                <div className="lg:col-span-7 rounded-2xl bg-[#121218] border border-amber-500/30 p-4 space-y-4">
                  <div className="flex items-center justify-between border-b border-zinc-800 pb-3">
                    <div className="flex items-center gap-2">
                      <span className="h-2.5 w-2.5 rounded-full bg-red-500 animate-pulse" />
                      <span className="font-bold text-xs">LIVE</span>
                      <span className="text-xs text-zinc-400">· Join: {viewers} · Total: {totalJoins}</span>
                    </div>
                    <span className="font-mono text-xs text-amber-400">{formatTime(now)}</span>
                  </div>

                  {/* Chat Masuk */}
                  <div>
                    <div className="flex items-center gap-2 mb-2">
                      <div className="relative flex-1">
                        <Search className="w-3.5 h-3.5 text-zinc-500 absolute left-2.5 top-2.5" />
                        <input
                          value={dockSearch}
                          onChange={(e) => setDockSearch(e.target.value)}
                          placeholder="Cari chat masuk..."
                          className="w-full rounded-lg bg-zinc-950 border border-zinc-800 pl-8 pr-3 py-1.5 text-xs outline-none focus:border-amber-500"
                        />
                      </div>
                      <button
                        onClick={() => setDockGiftOnly((v) => !v)}
                        className={`rounded-lg px-3 py-1.5 text-xs font-semibold border ${
                          dockGiftOnly
                            ? 'bg-amber-500/20 border-amber-500 text-amber-300'
                            : 'bg-zinc-950 border-zinc-800 text-zinc-400'
                        }`}
                      >
                        gift aja
                      </button>
                    </div>
                    <div className="max-h-48 overflow-y-auto space-y-1.5 pr-1">
                      {filteredChats.map((c) => (
                        <button
                          key={c.id}
                          onClick={() => {
                            setNotifications((prev) => [{ id: Date.now(), type: c.type, name: c.name, text: c.text }, ...prev.slice(0, 4)]);
                            showToast(`Tampil ulang chat ${c.name} di overlay!`);
                          }}
                          className={`w-full text-left rounded-lg p-2 text-xs border transition-colors ${
                            c.type === 'gift'
                              ? 'bg-amber-500/10 border-amber-500/40'
                              : 'bg-zinc-950 border-zinc-800 hover:border-zinc-700'
                          }`}
                        >
                          <div className="flex justify-between">
                            <span className="font-bold text-amber-300">{c.name}</span>
                            <span className="text-[10px] text-zinc-500">{c.time}</span>
                          </div>
                          <p className="text-zinc-300 mt-0.5">{c.text}</p>
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Balas Otomatis, CO Terbaru, Sawer */}
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 pt-2 border-t border-zinc-800">
                    <button
                      onClick={() => copyText('Terima kasih banyak sudah hadir & support live hari ini!', 'auto-reply')}
                      className="rounded-xl bg-zinc-950 border border-zinc-800 hover:border-amber-500/50 p-2.5 text-left"
                    >
                      <div className="text-[10px] font-bold text-amber-400">Balas Otomatis</div>
                      <p className="text-[11px] text-zinc-400 mt-0.5">Klik untuk salin balasan cepat</p>
                    </button>
                    <div className="rounded-xl bg-zinc-950 border border-zinc-800 p-2.5">
                      <div className="text-[10px] font-bold text-orange-400">CO Terbaru</div>
                      <p className="text-[11px] text-zinc-300 mt-0.5">TikTok Shop · 1 Item</p>
                    </div>
                    <button
                      onClick={() => showToast('Membacakan ulang sawer terakhir...')}
                      className="rounded-xl bg-zinc-950 border border-zinc-800 hover:border-amber-500/50 p-2.5 text-left"
                    >
                      <div className="text-[10px] font-bold text-emerald-400">Sawer Masuk</div>
                      <p className="text-[11px] text-zinc-300 mt-0.5">Klik bacakan lagi</p>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* TES OVERLAY (COBA TANPA LIVE) */}
          {activePage === 'tes-overlay' && (
            <div className="space-y-6">
              <div>
                <h2 className="text-2xl font-extrabold tracking-tight">Tes Overlay (Coba tanpa live)</h2>
                <p className="text-sm text-zinc-400 mt-1">
                  Simulasikan chat, gift, join, follow, like, dan share langsung ke preview vertikal 9:16.
                </p>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                <div className="lg:col-span-7 space-y-5">
                  <div className="rounded-2xl bg-[#121218] border border-zinc-800/80 p-5 space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div>
                        <label className="text-xs font-semibold text-zinc-400">Nama penonton (acak jika kosong)</label>
                        <input
                          value={simName}
                          onChange={(e) => setSimName(e.target.value)}
                          placeholder="Contoh: BudiSantoso"
                          className="mt-1.5 w-full rounded-xl bg-zinc-950 border border-zinc-800 px-3 py-2 text-xs outline-none focus:border-amber-500"
                        />
                      </div>
                      <div>
                        <label className="text-xs font-semibold text-zinc-400">Isi chat (acak jika kosong)</label>
                        <input
                          value={simMessage}
                          onChange={(e) => setSimMessage(e.target.value)}
                          placeholder="Contoh: Mantap bang!"
                          className="mt-1.5 w-full rounded-xl bg-zinc-950 border border-zinc-800 px-3 py-2 text-xs outline-none focus:border-amber-500"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
                      {[
                        { id: 'chat', label: 'Chat', icon: MessageSquare },
                        { id: 'gift', label: 'Gift', icon: Gift },
                        { id: 'join', label: 'Join', icon: UserPlus },
                        { id: 'follow', label: 'Follow', icon: Bell },
                        { id: 'like', label: 'Like', icon: Heart },
                        { id: 'share', label: 'Share', icon: Share2 }
                      ].map((b) => {
                        const Icon = b.icon;
                        return (
                          <button
                            key={b.id}
                            onClick={() => triggerSim(b.id)}
                            className="flex flex-col items-center justify-center gap-1 rounded-xl bg-zinc-950 hover:bg-amber-500 hover:text-black border border-zinc-800 py-2.5 text-xs font-bold transition-all"
                          >
                            <Icon className="w-4 h-4" />
                            {b.label}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Chips Filter */}
                  <div className="rounded-2xl bg-[#121218] border border-zinc-800/80 p-5 space-y-3">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h3 className="font-bold text-sm">Isi preview</h3>
                      <div className="flex gap-2">
                        <button
                          onClick={() => setActiveChips(PREVIEW_CHIPS)}
                          className="text-[11px] font-semibold px-2.5 py-1 rounded-lg bg-amber-500/20 text-amber-300"
                        >
                          Tampilkan semua
                        </button>
                        <button
                          onClick={() => setActiveChips([])}
                          className="text-[11px] font-semibold px-2.5 py-1 rounded-lg bg-zinc-800 text-zinc-300"
                        >
                          Matiin semua
                        </button>
                        <button
                          onClick={() => {
                            setTopLikes([]);
                            setTopShares([]);
                            showToast('Top Like & Top Share dikosongkan.');
                          }}
                          className="text-[11px] font-semibold px-2.5 py-1 rounded-lg bg-red-500/20 text-red-300"
                        >
                          Kosongin
                        </button>
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-2">
                      {PREVIEW_CHIPS.map((chip) => {
                        const active = activeChips.includes(chip);
                        return (
                          <button
                            key={chip}
                            onClick={() => toggleChip(chip)}
                            className={`rounded-full px-3 py-1 text-[11px] font-medium border transition-colors ${
                              active
                                ? 'bg-amber-500/20 border-amber-500/50 text-amber-200'
                                : 'bg-zinc-950 border-zinc-800 text-zinc-500'
                            }`}
                          >
                            {chip}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>

                {/* Vertical Preview */}
                <div className="lg:col-span-5 flex flex-col items-center">
                  <div className="flex items-center gap-2 mb-3">
                    <button
                      onClick={() => setNotifications([])}
                      className="flex items-center gap-1.5 rounded-lg bg-zinc-800 hover:bg-zinc-700 px-3 py-1.5 text-xs font-semibold"
                    >
                      <Trash2 className="w-3.5 h-3.5" /> hapus notif
                    </button>
                    <button
                      onClick={() => showToast('Preview disegarkan!')}
                      className="flex items-center gap-1.5 rounded-lg bg-zinc-800 hover:bg-zinc-700 px-3 py-1.5 text-xs font-semibold"
                    >
                      <RefreshCw className="w-3.5 h-3.5" /> refresh
                    </button>
                  </div>
                  {renderPreviewPhone(false)}
                </div>
              </div>
            </div>
          )}

          {/* OTHER PAGES */}
          {['studio-obs', 'deck-hp', 'karakter', 'alert-gift', 'soundboard', 'bingkai', 'teks-layar', 'desain-custom', 'sawer', 'teman', 'kasih-ide', 'pengaturan', 'bantuan'].includes(activePage) && (
            <div className="rounded-2xl bg-[#121218] border border-zinc-800/80 p-6 space-y-4">
              <div className="flex items-center gap-3">
                <h2 className="text-2xl font-extrabold capitalize">
                  {activePage.replace('-', ' ')}
                </h2>
                {['soundboard', 'sawer', 'teman'].includes(activePage) && (
                  <span className="flex items-center gap-1 text-xs font-bold px-2.5 py-1 rounded-full bg-zinc-800 text-zinc-300">
                    <Lock className="w-3.5 h-3.5" /> Terkunci
                  </span>
                )}
                {['studio-obs', 'deck-hp', 'bingkai'].includes(activePage) && (
                  <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-amber-500/20 text-amber-300">
                    Full
                  </span>
                )}
              </div>

              {activePage === 'kasih-ide' ? (
                <div className="space-y-3 max-w-lg">
                  <p className="text-sm text-zinc-400">Punya ide fitur baru untuk Tamrin Studio Overlay?</p>
                  <textarea
                    rows={4}
                    value={ideaText}
                    onChange={(e) => setIdeaText(e.target.value)}
                    placeholder="Tulis usulan fitur kamu di sini..."
                    className="w-full rounded-xl bg-zinc-950 border border-zinc-800 p-3 text-sm outline-none focus:border-amber-500"
                  />
                  <button
                    onClick={() => {
                      if (!ideaText.trim()) return;
                      showToast('Terima kasih! Ide kamu sudah dicatat.');
                      setIdeaText('');
                    }}
                    className="flex items-center gap-2 rounded-xl bg-gradient-to-r from-amber-500 to-orange-500 px-4 py-2 text-xs font-bold text-black"
                  >
                    <Send className="w-4 h-4" /> Kirim Ide
                  </button>
                </div>
              ) : activePage === 'pengaturan' ? (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-2xl text-sm">
                  <div>
                    <label className="text-xs text-zinc-400">Background</label>
                    <select
                      value={config.bgMode}
                      onChange={(e) => setConfig((p) => ({ ...p, bgMode: e.target.value }))}
                      className="mt-1 w-full rounded-xl bg-zinc-950 border border-zinc-800 px-3 py-2"
                    >
                      <option>Dark Obsidian</option>
                      <option>Midnight Charcoal</option>
                    </select>
                  </div>
                  <div>
                    <label className="text-xs text-zinc-400">Bahasa</label>
                    <select
                      value={config.language}
                      onChange={(e) => setConfig((p) => ({ ...p, language: e.target.value }))}
                      className="mt-1 w-full rounded-xl bg-zinc-950 border border-zinc-800 px-3 py-2"
                    >
                      <option>Bahasa Indonesia</option>
                      <option>English</option>
                    </select>
                  </div>
                </div>
              ) : activePage === 'teks-layar' ? (
                <div className="space-y-4 max-w-xl text-sm">
                  <div>
                    <label className="text-xs text-zinc-400">Teks Besar</label>
                    <input
                      value={config.customTextTitle}
                      onChange={(e) => setConfig((p) => ({ ...p, customTextTitle: e.target.value }))}
                      className="mt-1 w-full rounded-xl bg-zinc-950 border border-zinc-800 px-3 py-2"
                    />
                  </div>
                  <div>
                    <label className="text-xs text-zinc-400">Running Text</label>
                    <textarea
                      rows={3}
                      value={config.runningText}
                      onChange={(e) => setConfig((p) => ({ ...p, runningText: e.target.value }))}
                      className="mt-1 w-full rounded-xl bg-zinc-950 border border-zinc-800 px-3 py-2"
                    />
                  </div>
                </div>
              ) : activePage === 'karakter' ? (
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  {['Clean', 'Cyber Amber', 'Minimalist', 'Playful'].map((c) => (
                    <button
                      key={c}
                      onClick={() => {
                        setConfig((p) => ({ ...p, character: c }));
                        showToast(`Karakter ${c} dipilih!`);
                      }}
                      className={`rounded-2xl border p-4 text-center text-sm font-bold transition-all ${
                        config.character === c
                          ? 'bg-amber-500/20 border-amber-500 text-amber-300'
                          : 'bg-zinc-950 border-zinc-800 text-zinc-400 hover:border-zinc-700'
                      }`}
                    >
                      {c}
                    </button>
                  ))}
                </div>
              ) : (
                <p className="text-sm text-zinc-400">
                  Modul <strong className="text-zinc-200">{activePage.replace('-', ' ')}</strong> siap digunakan dan dapat dihubungkan ke Firebase / OBS Studio lokal Anda.
                </p>
              )}
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
