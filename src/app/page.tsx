"use client";

import { useEffect, useMemo, useState } from "react";
import {
  AppPreferences,
  RecoveryRecord,
  calculateStats,
  clearRecoveryHistory,
  createSalt,
  deleteRecord,
  exportBackup,
  getPreferences,
  getRecords,
  hashPin,
  importBackup,
  savePreferences,
  saveRecord,
} from "@/lib/storage";
import { LessonChapter, lessonBooks, lessonSources } from "@/data/lessons";
import { GuidedJournal, journalsFor } from "@/data/journalPrompts";
import { effectFor } from "@/data/recoveryEffects";

const Icon = ({ name, size = 20 }: { name: string; size?: number }) => {
  const paths: Record<string, React.ReactNode> = {
    home: <><path d="m3 11 9-8 9 8"/><path d="M5 10v10h14V10"/><path d="M9 20v-6h6v6"/></>,
    calendar: <><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M16 3v4M8 3v4M3 10h18"/></>,
    chart: <><path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/></>,
    journal: <><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2Z"/><path d="M8 7h8M8 11h6"/></>,
    settings: <><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .34 1.88l.06.06-2.83 2.83-.06-.06a1.7 1.7 0 0 0-1.88-.34 1.7 1.7 0 0 0-1.03 1.56V21h-4v-.08A1.7 1.7 0 0 0 9 19.37a1.7 1.7 0 0 0-1.88.34l-.06.06-2.83-2.83.06-.06A1.7 1.7 0 0 0 4.63 15 1.7 1.7 0 0 0 3.08 14H3v-4h.08A1.7 1.7 0 0 0 4.63 9a1.7 1.7 0 0 0-.34-1.88l-.06-.06 2.83-2.83.06.06A1.7 1.7 0 0 0 9 4.63h.01A1.7 1.7 0 0 0 10 3.08V3h4v.08A1.7 1.7 0 0 0 15 4.63a1.7 1.7 0 0 0 1.88-.34l.06-.06 2.83 2.83-.06.06A1.7 1.7 0 0 0 19.37 9v.01A1.7 1.7 0 0 0 20.92 10H21v4h-.08A1.7 1.7 0 0 0 19.4 15Z"/></>,
    shield: <><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z"/><path d="m9 12 2 2 4-4"/></>,
    flame: <path d="M12 22c4.4 0 7-3.1 7-7.2 0-3.3-2.1-6.5-5.3-9.2.1 2.1-.6 3.7-1.9 4.6.1-3.4-1.7-6.4-4-8.2.1 4-2.8 6.6-2.8 10.5C5 17.8 8 22 12 22Z"/>,
    leaf: <><path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 4.2 20 5 20 5s.8 4.5-1.1 10.2A7 7 0 0 1 11 20Z"/><path d="M2 21c0-3 1.85-5.36 5.08-6.94C9.2 13 12 12 16 12"/></>,
    eye: <><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z"/><circle cx="12" cy="12" r="3"/></>,
    eyeoff: <><path d="m3 3 18 18"/><path d="M10.6 5.2A10.7 10.7 0 0 1 12 5c6.5 0 10 7 10 7a15 15 0 0 1-2.1 3.1M6.6 6.6C3.7 8.5 2 12 2 12s3.5 7 10 7a10 10 0 0 0 5.4-1.6"/><path d="M9.9 9.9a3 3 0 0 0 4.2 4.2"/></>,
    bolt: <path d="m13 2-9 12h8l-1 8 9-12h-8l1-8Z"/>,
    resetpulse: <><path d="M20.8 4.7a5.6 5.6 0 0 0-7.9 0L12 5.6l-.9-.9a5.6 5.6 0 0 0-7.9 7.9l.9.9L12 21l7.9-7.5.9-.9a5.6 5.6 0 0 0 0-7.9Z"/><path d="M3.5 12h4l1.5-3 3 7 2-4h6.5"/></>,
    chevron: <path d="m9 18 6-6-6-6"/>,
    check: <path d="m5 12 4 4L19 6"/>,
    close: <path d="M18 6 6 18M6 6l12 12"/>,
    lock: <><rect x="4" y="10" width="16" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/></>,
    logout: <><path d="M10 17l5-5-5-5"/><path d="M15 12H3"/><path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4"/></>,
    lessons: <><path d="M3 5.5A2.5 2.5 0 0 1 5.5 3H11v17H5.5A2.5 2.5 0 0 0 3 22V5.5Z"/><path d="M21 5.5A2.5 2.5 0 0 0 18.5 3H13v17h5.5A2.5 2.5 0 0 1 21 22V5.5Z"/></>,
    menu: <><path d="M4 6h16M4 12h16M4 18h16"/></>,
  };
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden>{paths[name]}</svg>;
};

const dateKey = (date: Date) =>
  `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
const ordinal = (value:number) => {
  const remainder=value%100;
  const suffix=remainder>=11&&remainder<=13?"th":value%10===1?"st":value%10===2?"nd":value%10===3?"rd":"th";
  return `${value.toLocaleString()}${suffix}`;
};

export default function Home() {
  const [initializing, setInitializing] = useState(true);
  const [activeView, setActiveView] = useState<"overview" | "calendar" | "insights" | "journal" | "lessons">("overview");
  const [discreet, setDiscreet] = useState(false);
  const [theme, setTheme] = useState<"light" | "dark">("light");
  const [checkIn, setCheckIn] = useState<"clean" | "reset" | null>(null);
  const [modal, setModal] = useState<"pin" | "setup" | "onboarding" | "addictions" | "checkin" | "urge" | "record" | "journal" | "lessons" | "lesson" | "settings" | "achievements" | null>(null);
  const [pin, setPin] = useState("");
  const [setupPin, setSetupPin] = useState("");
  const [confirmingPin, setConfirmingPin] = useState(false);
  const [seconds, setSeconds] = useState(600);
  const [records, setRecords] = useState<RecoveryRecord[]>([]);
  const [preferences, setPreferences] = useState<AppPreferences>({ theme: "light", discreet: false });
  const [selectedDate, setSelectedDate] = useState(dateKey(new Date()));
  const [journalDraft, setJournalDraft] = useState({
    note: "", mood: "", challenges: "", helped: "", lessons: "", tomorrowGoals: "",
  });
  const [draftStatus, setDraftStatus] = useState<"clean" | "relapse">("clean");
  const [calendarMonth, setCalendarMonth] = useState(() => new Date(new Date().getFullYear(), new Date().getMonth(), 1));
  const [deleting, setDeleting] = useState(false);
  const [deletingDate, setDeletingDate] = useState("");
  const [lessonSearch, setLessonSearch] = useState("");
  const [selectedLesson, setSelectedLesson] = useState<LessonChapter | null>(null);
  const [online, setOnline] = useState(true);
  const [currentHour, setCurrentHour] = useState(() => new Date().getHours());
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [impactCount, setImpactCount] = useState<number | null>(null);
  const [impactMessage, setImpactMessage] = useState("");
  const [installCelebration, setInstallCelebration] = useState<{open:boolean;count:number|null}>({open:false,count:null});
  const [notice, setNotice] = useState("");
  const [quoteIndex, setQuoteIndex] = useState(0);
  const [addictionDraft, setAddictionDraft] = useState<string[]>([]);
  const [customAddiction, setCustomAddiction] = useState("");
  const [, setCheckMood] = useState("");
  const today = useMemo(() => new Date(), []);
  const addictionOptions = [
    ["pornography","Pornography","🌿"],["masturbation","Masturbation","🫶"],["doom-scrolling","Doom scrolling","📵"],
    ["gambling","Gambling","🎲"],["alcohol","Alcohol","🥤"],["smoking","Smoking","🚭"],
    ["nicotine-vaping","Nicotine / vaping","🌬️"],["drug-use","Drug use","🛡️"],["social-media","Social media","💬"],
    ["gaming","Gaming","🎮"],["emotional-eating","Emotional eating","🍎"],["sex-addiction","Sex addiction","💗"],
    ["cannabis","Cannabis","🍃"],["cocaine","Cocaine","🛡️"],["opioids","Opioids","🛡️"],["self-harm","Self-harm recovery","🤍"],
  ] as const;

  useEffect(() => {
    if (modal !== "urge" || seconds <= 0) return;
    const timer = setInterval(() => setSeconds((s) => s - 1), 1000);
    return () => clearInterval(timer);
  }, [modal, seconds]);

  useEffect(() => {
    Promise.all([getRecords(), getPreferences()]).then(([savedRecords, savedPreferences]) => {
      setRecords(savedRecords);
      setPreferences(savedPreferences);
      setTheme(savedPreferences.theme);
      setDiscreet(savedPreferences.discreet);
      const todayRecord = savedRecords.find((record) => record.date === dateKey(today));
      const savedActive = savedPreferences.activeAddiction ?? savedPreferences.selectedAddictions?.[0];
      const todayStatus = savedActive ? todayRecord?.addictionStatuses?.[savedActive] ?? todayRecord?.status : todayRecord?.status;
      setCheckIn(todayStatus === "relapse" ? "reset" : todayStatus ?? null);
      setAddictionDraft(savedPreferences.selectedAddictions ?? []);
      setModal(savedPreferences.pinHash ? "pin" : "setup");
    }).finally(() => setInitializing(false));
    setOnline(navigator.onLine);
    const syncOnline = () => setOnline(navigator.onLine);
    window.addEventListener("online", syncOnline);
    window.addEventListener("offline", syncOnline);
    if (process.env.NODE_ENV === "production" && "serviceWorker" in navigator) {
      navigator.serviceWorker.register("/sw.js");
    }
    return () => {
      window.removeEventListener("online", syncOnline);
      window.removeEventListener("offline", syncOnline);
    };
  }, [today]);

  useEffect(() => {
    const syncDeviceTime = () => setCurrentHour(new Date().getHours());
    const timer = window.setInterval(syncDeviceTime, 30_000);
    document.addEventListener("visibilitychange", syncDeviceTime);
    window.addEventListener("focus", syncDeviceTime);
    return () => {
      window.clearInterval(timer);
      document.removeEventListener("visibilitychange", syncDeviceTime);
      window.removeEventListener("focus", syncDeviceTime);
    };
  }, []);

  useEffect(() => {
    const cached = localStorage.getItem("obitisi-impact-count");
    if (cached) Promise.resolve().then(() => setImpactCount(Number(cached)));
    const updateCount = (count: number) => {
      setImpactCount(count);
      localStorage.setItem("obitisi-impact-count", String(count));
    };
    const showVerifiedNumber = (count:number) => {
      if(localStorage.getItem("obitisi-install-celebrated")==="yes"&&localStorage.getItem("obitisi-install-number-shown")!=="yes"){
        localStorage.setItem("obitisi-install-number-shown","yes");
        setInstallCelebration({open:true,count});
      }
    };
    const refresh = () => fetch("/api/impact").then(response=>response.ok?response.json():null).then(data=>{
      if(data?.count==null)return;
      updateCount(data.count);
      showVerifiedNumber(data.count);
    }).catch(()=>undefined);
    const registerInstall = async () => {
      let installationId=localStorage.getItem("obitisi-installation-id");
      if (!installationId) {
        installationId=crypto.randomUUID();
        localStorage.setItem("obitisi-installation-id",installationId);
      }
      if(localStorage.getItem("obitisi-install-celebrated")!=="yes"){
        localStorage.setItem("obitisi-install-celebrated","yes");
        setInstallCelebration({open:true,count:cached ? Number(cached) : null});
      }
      if (localStorage.getItem("obitisi-install-counted")==="yes") return refresh();
      try {
        const response=await fetch("/api/impact",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({installationId})});
        if (!response.ok) return;
        const data=await response.json();
        updateCount(data.count);
        setInstallCelebration({open:true,count:data.count});
        localStorage.setItem("obitisi-install-number-shown","yes");
        localStorage.setItem("obitisi-install-counted","yes");
        if(data.counted)setImpactMessage(`You are person ${data.count.toLocaleString()} choosing to reclaim their life. Welcome.`);
      } catch { /* Retry the next time the app is online. */ }
    };
    refresh();
    const standalone=window.matchMedia("(display-mode: standalone)").matches || (navigator as Navigator & {standalone?:boolean}).standalone;
    if(standalone)registerInstall();
    window.addEventListener("appinstalled",registerInstall);
    window.addEventListener("online",refresh);
    return()=>{window.removeEventListener("appinstalled",registerInstall);window.removeEventListener("online",refresh)};
  },[]);

  const activeAddiction = preferences.activeAddiction ?? preferences.selectedAddictions?.[0] ?? "recovery";
  const recoveryEffect = effectFor(activeAddiction);
  const addictionLabel = addictionOptions.find(([id])=>id===activeAddiction)?.[1] ?? activeAddiction;
  const recordsForAddiction = useMemo(() => records.map(record => ({
    ...record,
    status: record.addictionStatuses?.[activeAddiction] ?? record.status,
  })), [records, activeAddiction]);
  const stats = useMemo(() => calculateStats(recordsForAddiction, today), [recordsForAddiction, today]);
  const journalEntries = useMemo(
    () => records
      .filter((record) => Boolean(record.note || record.mood || record.challenges || record.helped || record.lessons || record.tomorrowGoals))
      .sort((a, b) => b.date.localeCompare(a.date)),
    [records],
  );
  const allLessons = useMemo(() => lessonBooks.flatMap((book) => book.chapters.map((chapter) => ({ ...chapter, book }))), []);
  const completedLessons = allLessons.filter(({ id }) => preferences.lessonProgress?.[id] === "completed").length;
  const lessonPercentage = Math.round((completedLessons / allLessons.length) * 100);
  const nextLesson = allLessons.find(({ id }) => preferences.lessonProgress?.[id] === "in-progress")
    ?? allLessons.find(({ id }) => preferences.lessonProgress?.[id] !== "completed");
  const monthDays = useMemo(() => {
    const first = new Date(calendarMonth.getFullYear(), calendarMonth.getMonth(), 1);
    const offset = (first.getDay() + 6) % 7;
    const count = new Date(calendarMonth.getFullYear(), calendarMonth.getMonth() + 1, 0).getDate();
    return [...Array(offset).fill(null), ...Array.from({ length: count }, (_, index) => index + 1)];
  }, [calendarMonth]);

  const persistPreferences = async (next: Partial<AppPreferences>) => {
    const value = { ...preferences, ...next };
    setPreferences(value);
    await savePreferences(value);
  };

  const recordDay = async (date: string, status: "clean" | "relapse", details: Partial<RecoveryRecord> = {}) => {
    const existing = records.find((item) => item.date === date);
    const addictionStatuses = { ...(existing?.addictionStatuses ?? {}), [activeAddiction]: status };
    const record = { ...existing, ...details, date, status, addictionStatuses, note: details.note ?? existing?.note ?? "", updatedAt: Date.now() } satisfies RecoveryRecord;
    await saveRecord(record);
    setRecords((current) => [...current.filter((item) => item.date !== date), record]);
    if (date === dateKey(today)) setCheckIn(status === "clean" ? "clean" : "reset");
  };

  const openRecord = (date: string) => {
    const existing = records.find((record) => record.date === date);
    setSelectedDate(date);
    setDraftStatus(existing?.status ?? "clean");
    setJournalDraft({
      note: existing?.note ?? "",
      mood: existing?.mood ?? "",
      challenges: existing?.challenges ?? "",
      helped: existing?.helped ?? "",
      lessons: existing?.lessons ?? "",
      tomorrowGoals: existing?.tomorrowGoals ?? "",
    });
    setModal("record");
  };
  const openGuidedJournal = (guide: GuidedJournal) => {
    const existing=records.find(record=>record.date===dateKey(today));
    setSelectedDate(dateKey(today));
    setDraftStatus(existing?.addictionStatuses?.[activeAddiction]??existing?.status??"clean");
    setJournalDraft({
      note: `${guide.title}\n\n${guide.prompts.map((prompt,index)=>`${index+1}. ${prompt}\n`).join("\n")}`,
      mood: existing?.mood??"", challenges:"", helped:"", lessons:"", tomorrowGoals:"",
    });
    setModal("record");
  };

  const time = useMemo(() => `${String(Math.floor(seconds / 60)).padStart(2, "0")}:${String(seconds % 60).padStart(2, "0")}`, [seconds]);
  const urgeStage = useMemo(() => {
    if (seconds > 480) return { title: "Slow the moment down", message: "Breathe in for four counts, pause, then breathe out for six.", action: "Put both feet firmly on the floor." };
    if (seconds > 300) return { title: "The wave is already changing", message: "Name five things you see, four you feel, and three you hear.", action: "Move to a shared or brighter space." };
    if (seconds > 120) return { title: "Choose a healthy interruption", message: "Your urge is a feeling, not an instruction. You remain in control.", action: "Drink water, walk outside, or take a cool shower." };
    return { title: "You are nearly through", message: "Notice how the intensity has shifted since you began.", action: "Plan your next safe activity before returning." };
  }, [seconds]);
  const quotes = [
    ["Success is the sum of small efforts, repeated day in and day out.", "Robert Collier"],
    ["Progress is rarely a straight line. Every return is an act of courage.", "O’bitisi"],
    ["You do not have to win the whole day. Choose the next good minute.", "O’bitisi"],
  ];
  const navigate = (view: typeof activeView) => {
    setActiveView(view);
    setMobileMenuOpen(false);
    if (view === "calendar") document.querySelector(".calendar-panel")?.scrollIntoView({ behavior: "smooth", block: "center" });
    if (view === "insights") setModal("achievements");
    if (view === "journal") setModal("journal");
    if (view === "lessons") setModal("lessons");
  };
  const openLesson = async (lesson: LessonChapter) => {
    setSelectedLesson(lesson);
    const current = preferences.lessonProgress?.[lesson.id] ?? "not-started";
    const recent = [lesson.id, ...(preferences.recentLessons ?? []).filter((id) => id !== lesson.id)].slice(0, 5);
    await persistPreferences({
      lessonProgress: { ...(preferences.lessonProgress ?? {}), [lesson.id]: current === "not-started" ? "in-progress" : current },
      recentLessons: recent,
    });
    setModal("lesson");
  };
  const logout = () => {
    setPin("");
    setSetupPin("");
    setConfirmingPin(false);
    setNotice("");
    setSeconds(600);
    setModal("pin");
  };
  const greeting = currentHour < 12 ? "Good morning" : currentHour < 18 ? "Good afternoon" : "Good evening";
  const totalUrges = records.reduce((sum, record) => sum + (record.urgesResisted ?? 0), 0);
  const minutesSaved = stats.cleanDays * (preferences.minutesPerDay ?? 45);
  const moneySaved = stats.cleanDays * (preferences.dailyCost ?? 0);
  const saveAddictions = async () => {
    const selected = [...addictionDraft];
    if (customAddiction.trim()) selected.push(customAddiction.trim());
    if (!selected.length) return setNotice("Choose at least one recovery to continue.");
    await persistPreferences({ selectedAddictions: selected, activeAddiction: selected[0], onboardingComplete: true });
    setCustomAddiction(""); setNotice(""); setModal(null);
  };
  const selectAddiction = async (id:string) => {
    const record=records.find(item=>item.date===dateKey(today));
    const status=record?.addictionStatuses?.[id]??(record?.addictionStatuses?undefined:record?.status);
    setCheckIn(status==="relapse"?"reset":status??null);
    await persistPreferences({activeAddiction:id});
  };

  if (initializing) {
    return (
      <div className={`app-loader ${theme === "dark" ? "loader-dark" : ""}`} role="status" aria-live="polite" aria-label="Loading O'bitisi">
        <div className="loader-emblem">
          <span className="loader-orbit"><i /></span>
          <img src="/obitisi-icon-512.png" alt="" width="92" height="92" />
        </div>
        <strong>O&apos;bitisi</strong>
        <p>Preparing your private space</p>
        <span className="loader-dots" aria-hidden><i /><i /><i /></span>
      </div>
    );
  }

  return (
    <div className={`app ${theme} ${discreet ? "discreet" : ""} ${mobileMenuOpen?"mobile-menu-open":""}`} style={{"--effect-accent":recoveryEffect.accent,"--effect-soft":recoveryEffect.soft} as React.CSSProperties}>
      <div className="recovery-backdrop" aria-hidden="true">
        <span className="effect-orb effect-one">{recoveryEffect.symbol}</span>
        <span className="effect-orb effect-two">{recoveryEffect.symbol}</span>
        <span className="effect-orb effect-three">{recoveryEffect.symbol}</span>
        <i className="effect-line line-one"/><i className="effect-line line-two"/>
        <div className="harm-note harm-one"><b>What recovery restores</b><span>{recoveryEffect.harms[0]}</span></div>
        <div className="harm-note harm-two"><b>Leaving behind</b><span>{recoveryEffect.harms[1]}</span></div>
        <div className="harm-note harm-three"><b>One day at a time</b><span>{recoveryEffect.harms[2]}</span></div>
      </div>
      {mobileMenuOpen&&<button className="drawer-scrim" aria-label="Close navigation" onClick={()=>setMobileMenuOpen(false)}/>}
      <aside className="sidebar" aria-label="Primary navigation">
        <div className="brand">
          <div className="brandmark">{discreet ? <span>✓</span> : <Icon name="leaf" size={23}/>}</div>
          <div><strong>{discreet ? "Daily Notes" : "O’bitisi"}</strong>{discreet&&<span>Personal organizer</span>}</div>
          <button className="drawer-close" onClick={()=>setMobileMenuOpen(false)} aria-label="Close navigation"><Icon name="close"/></button>
        </div>
        <nav>
          <button className={activeView==="overview"?"active":""} onClick={()=>navigate("overview")}><Icon name="home"/> Overview</button>
          <button className={activeView==="calendar"?"active":""} onClick={()=>navigate("calendar")}><Icon name="calendar"/> Calendar</button>
          <button className={activeView==="insights"?"active":""} onClick={()=>navigate("insights")}><Icon name="chart"/> Insights</button>
          <button className={activeView==="journal"?"active":""} onClick={()=>navigate("journal")}><Icon name="journal"/> Journal</button>
          <button className={activeView==="lessons"?"active":""} onClick={()=>navigate("lessons")}><Icon name="lessons"/> Lessons</button>
        </nav>
        <div className="side-bottom">
          <button className="discreet-toggle" onClick={() => { setDiscreet(!discreet); persistPreferences({ discreet: !discreet }); }}>
            <span className="toggle-icon"><Icon name={discreet ? "eye" : "eyeoff"} size={18}/></span>
            <span><strong>{discreet ? "Exit discreet mode" : "Discreet mode"}</strong><small>{discreet ? "Return to O’bitisi" : "Hide sensitive details"}</small></span>
            <i className={discreet ? "on" : ""}/>
          </button>
          <button className="settings" onClick={()=>setModal("settings")}><Icon name="settings"/> Settings</button>
          <button className="settings logout-button" onClick={logout}><Icon name="logout"/> Lock and logout</button>
          <div className="privacy"><Icon name="shield" size={16}/> <span><strong>Private by design</strong><small>Your data stays on this device</small></span></div>
        </div>
      </aside>

      <main>
        <header>
          <div className="mobile-brand"><button className="hamburger" onClick={()=>setMobileMenuOpen(true)} aria-label="Open navigation" aria-expanded={mobileMenuOpen}><Icon name="menu"/></button><div className="brandmark"><Icon name="leaf"/></div><strong>{discreet ? "Daily Notes" : "O’bitisi"}</strong></div>
          <div className={`online ${online ? "" : "is-offline"}`}><i/> {online ? "Online · data saved locally" : "Offline · everything still works"}</div>
          <div className="header-actions">
            <button className={`top-discreet ${discreet?"enabled":""}`} onClick={() => { setDiscreet(!discreet); persistPreferences({ discreet: !discreet }); }}><Icon name={discreet?"eye":"eyeoff"} size={16}/><span>{discreet?"Show dashboard":"Discreet mode"}</span></button>
            <button className="theme-btn" onClick={() => { const next = theme === "light" ? "dark" : "light"; setTheme(next); persistPreferences({ theme: next }); }} aria-label="Change theme">{theme === "light" ? "☾" : "☀"}</button>
            <button className="mobile-logout" onClick={logout} aria-label="Lock and logout"><Icon name="logout" size={16}/><span>Logout</span></button>
            <button className="avatar" onClick={logout} title="Lock and logout" aria-label="Lock and logout">OA</button>
          </div>
        </header>

        <div className="content">
          <section className="welcome">
            <div>
              <p className="eyebrow">{today.toLocaleDateString(undefined,{weekday:"long",month:"long",day:"numeric"}).toUpperCase()}</p>
              <h1>{discreet ? `${greeting}.` : <>{greeting}. <span>How are you today?</span></>}</h1>
              <p>{discreet ? "Your personal overview is ready." : "Reclaim Yourself, One Day at a Time"}</p>
            </div>
            <button className="urge-btn" onClick={() => {setSeconds(600); setModal("urge");}}><span className="reset-beacon"><i/><Icon name="resetpulse" size={21}/></span><div><strong>I’m having an urge</strong><small>Start a 10-minute reset</small></div><Icon name="chevron" size={18}/></button>
          </section>

          <section className="recovery-switcher">
            <div><p className="eyebrow">MY RECOVERY</p><h3>Your journeys</h3></div>
            <div className="recovery-pills">
              {(preferences.selectedAddictions ?? []).map(id => {
                const option=addictionOptions.find(([key])=>key===id);
                return <button key={id} className={activeAddiction===id?"active":""} onClick={()=>selectAddiction(id)}><span>{option?.[2]??"◆"}</span>{option?.[1]??id}</button>
              })}
              <button className="add-recovery" onClick={()=>{setAddictionDraft(preferences.selectedAddictions??[]);setModal("addictions")}}>＋ Add recovery</button>
            </div>
            <div className="overall-score"><strong>{stats.overallPercentage || 0}%</strong><span>Recovery score<br/><small>{preferences.selectedAddictions?.length ?? 0} journeys tracked</small></span></div>
          </section>

          <section className="impact-banner">
            <span className="impact-people">♥</span>
            <div><p className="eyebrow">A WORLD RECLAIMING ITSELF</p><h3>{impactCount === null ? "Your journey matters" : `${impactCount.toLocaleString()} ${impactCount===1?"person has":"people have"} taken the first step`}</h3><p>{impactMessage || "Every installation represents someone choosing hope, honesty and a new direction."}</p></div>
            <span className="impact-live"><i/>{online?"Live global impact":"Saved offline"}</span>
          </section>

          <section className="stats">
            <div className="stat-card featured clickable" role="button" tabIndex={0} onClick={()=>setModal("achievements")} onKeyDown={(e)=>e.key==="Enter"&&setModal("achievements")}>
              <div className="stat-icon"><Icon name="flame"/></div>
              <div><p>Current streak</p><h2>{stats.currentStreak} <span>days</span></h2><small>Personal best: {stats.longestStreak} days</small></div>
              <div className="mini-bars">{[4,7,9,8,12,15,18,21,25,29,33,38].map((h,i)=><i key={i} style={{height:h}} className={i>8 ? "strong":""}/>)}</div>
            </div>
            <div className="stat-card clickable" role="button" tabIndex={0} onClick={()=>navigate("calendar")}><div className="stat-icon purple"><Icon name="calendar"/></div><div><p>This month</p><h2>{stats.monthlyPercentage}<span>%</span></h2><small>{stats.cleanDays} total successful days</small></div><div className="ring" style={{background:`conic-gradient(#9475ab ${stats.monthlyPercentage}%,#eee 0)`}}>{stats.monthlyPercentage}</div></div>
            <div className="stat-card clickable" role="button" tabIndex={0} onClick={()=>setModal("achievements")}><div className="stat-icon gold"><Icon name="chart"/></div><div><p>Total progress</p><h2>{stats.cleanDays} <span>days</span></h2><small>{stats.overallPercentage}% overall success rate</small></div><div className="trend">↗ <span>{stats.averageStreak} avg</span></div></div>
            <div className="stat-card journal-stat clickable" role="button" tabIndex={0} onClick={()=>setModal("journal")}><div className="stat-icon journal-color"><Icon name="journal"/></div><div><p>Time saved</p><h2>{Math.floor(minutesSaved/60)}<span>h {minutesSaved%60}m</span></h2><small>{moneySaved ? `Estimated ${moneySaved.toLocaleString()} saved` : `${totalUrges} urges resisted`}</small></div><Icon name="chevron" size={18}/></div>
          </section>

          <section className="grid">
            <div className="panel checkin">
              <div className="panel-head"><div><h3>Today’s check-in</h3><p>How are you feeling about your {addictionLabel.toLowerCase()} recovery?</p></div><span>{today.toLocaleDateString(undefined,{month:"short",day:"numeric"}).toUpperCase()}</span></div>
              {checkIn ? <div className="checked"><div><Icon name="check" size={28}/></div><h3>Check-in saved</h3><p>{checkIn === "clean" ? "You stayed on track today. Well done." : "A reset is information, not failure. Keep going."}</p><button onClick={()=>setCheckIn(null)}>Change response</button></div> :
              <div className="mood-checkin">{[["😊","Great","clean"],["🙂","Okay","clean"],["😞","Struggling","clean"],["😭","I relapsed","relapse"]].map(([emoji,label,status])=><button key={label} onClick={async()=>{setCheckMood(label);await recordDay(dateKey(today),status as "clean"|"relapse",{mood:label})}}><span>{emoji}</span><strong>{label}</strong></button>)}</div>}
              <button className="note" onClick={()=>openRecord(dateKey(today))}><Icon name="journal" size={17}/> Add a private note <Icon name="chevron" size={16}/></button>
            </div>

            <div className="panel calendar-panel clickable-panel" onClick={(e)=>{if(e.target===e.currentTarget)navigate("calendar")}}>
              <div className="panel-head calendar-head"><div><h3>{calendarMonth.toLocaleDateString(undefined,{month:"long",year:"numeric"})}</h3><p>Your month at a glance</p></div><div className="month-controls"><button aria-label="Previous month" onClick={()=>setCalendarMonth(current=>new Date(current.getFullYear(),current.getMonth()-1,1))}>‹</button><button onClick={()=>setCalendarMonth(new Date(today.getFullYear(),today.getMonth(),1))}>Today</button><button aria-label="Next month" disabled={calendarMonth.getFullYear()===today.getFullYear()&&calendarMonth.getMonth()===today.getMonth()} onClick={()=>setCalendarMonth(current=>new Date(current.getFullYear(),current.getMonth()+1,1))}>›</button></div></div>
              <div className="week">{["MON","TUE","WED","THU","FRI","SAT","SUN"].map(d=><b key={d}>{d}</b>)}</div>
              <div className="days">{monthDays.map((day,index)=>{
                if (!day) return <span key={index}/>;
                const key = `${calendarMonth.getFullYear()}-${String(calendarMonth.getMonth()+1).padStart(2,"0")}-${String(day).padStart(2,"0")}`;
                const baseRecord = records.find((item)=>item.date===key);
                const record = baseRecord ? {...baseRecord,status:baseRecord.addictionStatuses?.[activeAddiction]??baseRecord.status} : undefined;
                const isToday = key===dateKey(today);
                const future = new Date(key+"T12:00:00")>today;
                return <button disabled={future} onClick={()=>openRecord(key)} key={key} className={record?.status==="clean"?"good":record?.status==="relapse"?"reset-day":isToday?"today-awaiting":""}>{day}</button>;
              })}</div>
              <div className="legend"><span><i className="good"/> On track</span><span><i className="reset-day"/> Reset</span><span><i/> Not logged</span></div>
            </div>
          </section>

          <section className="bottom-grid">
            <button className="quote-card" onClick={()=>setQuoteIndex((quoteIndex+1)%quotes.length)}><span className="quote-mark">“</span><blockquote>{quotes[quoteIndex][0]}</blockquote><p>{quotes[quoteIndex][1]} · tap for another</p></button>
            <button className="panel journey" onClick={()=>setModal("achievements")}><div><span className="journey-icon">🏔</span><h3>Your next milestone</h3><p>{Math.max(0,14-stats.currentStreak)} days until your two-week milestone</p></div><div className="progress"><i style={{width:`${Math.min(100,(stats.currentStreak/14)*100)}%`}}/><span>{stats.currentStreak} of 14 days</span></div></button>
          </section>
          <section className="gamification-card" onClick={()=>setModal("achievements")} role="button" tabIndex={0}>
            <div className="orb-scene"><div className="orb"><span>LVL</span><strong>{Math.max(1,Math.floor(stats.cleanDays/7)+1)}</strong></div><i className="orbit one">✦</i><i className="orbit two">◆</i><i className="orbit three">●</i></div>
            <div className="level-copy"><p className="eyebrow">YOUR MOMENTUM</p><h3>Pathfinder · Level {Math.max(1,Math.floor(stats.cleanDays/7)+1)}</h3><p>Build XP with each private check-in. A reset never removes XP you already earned.</p><div className="xp-bar"><i style={{width:`${(stats.cleanDays%7)/7*100}%`}}/><span>{stats.cleanDays%7 * 100} / 700 XP</span></div></div>
            <div className="badge-stack"><span title="First check-in">🌱</span><span title="Three-day rhythm" className={stats.cleanDays<3?"locked":""}>🔥</span><span title="Two-week milestone" className={stats.cleanDays<14?"locked":""}>🏆</span></div>
          </section>
          <section className="lessons-preview" onClick={()=>navigate("lessons")} role="button" tabIndex={0}>
            <div className="lesson-preview-icon"><Icon name="lessons" size={25}/></div>
            <div><p className="eyebrow">OFFLINE RECOVERY LIBRARY</p><h3>{lessonBooks.length} practical recovery books</h3><p>{completedLessons} of {allLessons.length} chapters completed. Every chapter, worksheet and reflection is available without internet.</p></div>
            <div className="lesson-preview-progress"><strong>{lessonPercentage}%</strong><span><i style={{width:`${lessonPercentage}%`}}/></span></div>
            <Icon name="chevron"/>
          </section>
        </div>
      </main>
      <nav className="mobile-nav">
        <button className={activeView==="overview"?"active":""} onClick={()=>navigate("overview")}><Icon name="home"/><span>Overview</span></button>
        <button className={activeView==="calendar"?"active":""} onClick={()=>navigate("calendar")}><Icon name="calendar"/><span>Calendar</span></button>
        <button className="urge-mobile" onClick={()=>{setSeconds(600);setModal("urge")}}><span className="mobile-pulse"/><Icon name="resetpulse"/></button>
        <button className={activeView==="lessons"?"active":""} onClick={()=>navigate("lessons")}><Icon name="lessons"/><span>Lessons</span></button>
        <button className={activeView==="journal"?"active":""} onClick={()=>navigate("journal")}><Icon name="journal"/><span>Journal</span></button>
      </nav>

      {modal && <div className="modal-backdrop" onMouseDown={(e)=>e.target===e.currentTarget&&!["pin","setup","onboarding"].includes(modal)&&setModal(null)}>
        {(modal === "pin" || modal === "setup") ? <div className="modal pin-modal">
          <div className="modal-logo"><Icon name="lock" size={26}/></div><p className="eyebrow">PRIVATE ACCESS</p><h2>{modal==="setup"?(confirmingPin?"Confirm your PIN":"Create your PIN"):"Welcome back"}</h2><p>{modal==="setup"?(confirmingPin?"Enter the same four digits again.":"Choose four digits you will remember. No personal details are required."):"Enter your four-digit PIN to open your private space."}</p>
          <div className="pin-dots">{[0,1,2,3].map(i=><i key={i} className={pin.length>i?"filled":""}/>)}</div>
          <div className="keypad">{[1,2,3,4,5,6,7,8,9,"",0,"⌫"].map((n,i)=> n===""?<span key={i}/>:<button key={i} onClick={()=>n==="⌫"?setPin(pin.slice(0,-1)):pin.length<4&&setPin(pin+String(n))}>{n}</button>)}</div>
          <button className="unlock" disabled={pin.length<4} onClick={async()=>{
            if(modal==="setup"&&!confirmingPin){setSetupPin(pin);setPin("");setConfirmingPin(true);setNotice("");}
            else if(modal==="setup"){
              if(pin!==setupPin){setPin("");setSetupPin("");setConfirmingPin(false);setNotice("The PINs did not match. Please create your PIN again.");return}
              const salt=createSalt();const pinHash=await hashPin(pin,salt);await persistPreferences({pinSalt:salt,pinHash});setPin("");setSetupPin("");setConfirmingPin(false);setNotice("PIN created. Enter it once more to log in.");setModal("pin");
            }
            else if(preferences.pinSalt&&await hashPin(pin,preferences.pinSalt)===preferences.pinHash){setPin("");setModal(preferences.onboardingComplete?null:"onboarding")}else{setPin("");setNotice("Incorrect PIN. Try again.")}
          }}>{modal==="setup"?(confirmingPin?"Confirm PIN":"Continue"):"Log in privately"}</button>
          {notice&&<p className="form-notice">{notice}</p>}
        </div> :
        (modal === "onboarding" || modal === "addictions") ? <div className="modal addiction-modal">
          {modal==="addictions"&&<button className="modal-close" onClick={()=>setModal(null)}><Icon name="close"/></button>}
          <div className="onboarding-mark"><Icon name="leaf" size={28}/></div>
          <p className="eyebrow">{modal==="onboarding"?"MAKE IT YOURS":"EDIT YOUR JOURNEYS"}</p>
          <h2>What would you like to overcome?</h2>
          <p>Select one or several. Your dashboard, streaks, check-ins and learning will adapt to each journey.</p>
          <div className="addiction-grid">{addictionOptions.map(([id,label,emoji])=><button key={id} className={addictionDraft.includes(id)?"selected":""} onClick={()=>setAddictionDraft(items=>items.includes(id)?items.filter(item=>item!==id):[...items,id])}><span>{emoji}</span><b>{label}</b><i>{addictionDraft.includes(id)?"✓":"+"}</i></button>)}</div>
          <label className="custom-addiction">Something else<input value={customAddiction} onChange={e=>setCustomAddiction(e.target.value)} placeholder="Type another recovery goal"/></label>
          {addictionDraft.includes("self-harm")&&<div className="safety-note"><Icon name="shield" size={18}/><p><b>You deserve immediate, human support.</b><br/>This tracker is not emergency care. If you may hurt yourself, contact local emergency services or a trusted person now.</p></div>}
          <button className="unlock" onClick={saveAddictions}>Build my private dashboard</button>
          <small className="modal-foot"><Icon name="shield" size={13}/> Your choices stay only on this device and work offline.</small>
          {notice&&<p className="form-notice">{notice}</p>}
        </div> :
        modal === "urge" ? <div className="modal urge-modal">
          <button className="modal-close" onClick={()=>setModal(null)}><Icon name="close"/></button>
          <p className="eyebrow">URGE RESET</p><h2>You only need to choose<br/>the next minute.</h2>
          <div className="breath"><div><span>{time}</span><small>BREATHE SLOWLY</small></div></div>
          <h3>{urgeStage.title}</h3><p>{urgeStage.message}</p>
          <div className="grounding"><span><b>NOW</b>{urgeStage.action}</span><span><b>MOVE</b>Stand up and change your environment</span><span><b>RESET</b>Drink a glass of cool water slowly</span></div>
          <button className="unlock" onClick={()=>setModal(null)}>I feel grounded now</button>
          <small className="modal-foot">Everything here stays completely private.</small>
        </div> : modal === "record" ? <div className={`modal record-modal ${deleting?"dissolving":""}`}>
          <button className="modal-close" onClick={()=>setModal(null)}><Icon name="close"/></button>
          <p className="eyebrow">PRIVATE DAILY RECORD</p><h2>{new Date(selectedDate+"T12:00:00").toLocaleDateString(undefined,{weekday:"long",month:"long",day:"numeric"})}</h2>
          <div className="status-select"><button className={draftStatus==="clean"?"selected":""} onClick={()=>setDraftStatus("clean")}><Icon name="check"/> On track</button><button className={draftStatus==="relapse"?"selected relapse":""} onClick={()=>setDraftStatus("relapse")}>↻ Reset</button></div>
          <label>Mood<div className="mood-row">{["Calm","Hopeful","Low","Anxious","Strong"].map(mood=><button type="button" key={mood} className={journalDraft.mood===mood?"selected":""} onClick={()=>setJournalDraft(draft=>({...draft,mood}))}>{mood}</button>)}</div></label>
          <div className="journal-fields">
            <label>Quick reflection<textarea value={journalDraft.note} onChange={(e)=>setJournalDraft(draft=>({...draft,note:e.target.value}))} placeholder="What is on your mind?"/></label>
            <label>Challenges faced<textarea value={journalDraft.challenges} onChange={(e)=>setJournalDraft(draft=>({...draft,challenges:e.target.value}))} placeholder="Triggers, difficult moments, or patterns"/></label>
            <label>What helped<textarea value={journalDraft.helped} onChange={(e)=>setJournalDraft(draft=>({...draft,helped:e.target.value}))} placeholder="Actions or support that worked"/></label>
            <label>Lessons learned<textarea value={journalDraft.lessons} onChange={(e)=>setJournalDraft(draft=>({...draft,lessons:e.target.value}))} placeholder="What will you remember from today?"/></label>
            <label>Goal for tomorrow<textarea value={journalDraft.tomorrowGoals} onChange={(e)=>setJournalDraft(draft=>({...draft,tomorrowGoals:e.target.value}))} placeholder="One realistic next step"/></label>
          </div>
          <button className="unlock" onClick={async()=>{await recordDay(selectedDate,draftStatus,journalDraft);setModal(null)}}>Save privately on this device</button>
          {records.some((record)=>record.date===selectedDate)&&<button className="delete-link" onClick={async()=>{if(confirm("Permanently delete this record? This cannot be undone.")){setDeleting(true);await new Promise(resolve=>setTimeout(resolve,650));await deleteRecord(selectedDate);setRecords(items=>items.filter(item=>item.date!==selectedDate));if(selectedDate===dateKey(today))setCheckIn(null);setDeleting(false);setModal(null)}}}>Permanently delete this record</button>}
        </div> : modal === "journal" ? <div className="modal journal-modal">
          <button className="modal-close" onClick={()=>setModal(null)}><Icon name="close"/></button>
          <div className="journal-title"><div><p className="eyebrow">RECOVERY JOURNAL</p><h2>Your private entries</h2><p>{journalEntries.length} {journalEntries.length===1?"entry":"entries"} stored on this device</p></div><button onClick={()=>openRecord(dateKey(today))}>New entry</button></div>
          <section className="guided-journals">
            <div><p className="eyebrow">GUIDED JOURNALS FOR {addictionLabel.toUpperCase()}</p><h3>Choose what you need today</h3></div>
            <div>{journalsFor(activeAddiction).map((guide,index)=><button key={guide.title} onClick={()=>openGuidedJournal(guide)}><span>{index===0?"✦":index===1?"◎":"↗"}</span><strong>{guide.title}</strong><small>{guide.description}</small><em>{guide.prompts.length} prompts</em></button>)}</div>
          </section>
          {journalEntries.length===0 ? <div className="journal-empty"><div><Icon name="journal" size={28}/></div><h3>Your journal is ready</h3><p>Choose a guided journal above or write freely about what happened, what helped, and what you want to remember.</p><button className="unlock" onClick={()=>openRecord(dateKey(today))}>Write a free-form entry</button></div> :
          <div className="journal-list">{journalEntries.map(entry=><article key={entry.date} className={deletingDate===entry.date?"entry-dissolving":""}>
            <button className="journal-entry-main" onClick={()=>openRecord(entry.date)}>
              <span className={`entry-status ${entry.status}`}>{entry.status==="clean"?"✓":"↻"}</span>
              <span className="entry-copy"><strong>{new Date(entry.date+"T12:00:00").toLocaleDateString(undefined,{weekday:"short",month:"short",day:"numeric",year:"numeric"})}</strong><small>{entry.mood&&`${entry.mood} · `}{entry.note||entry.lessons||entry.challenges||"Private recovery reflection"}</small></span>
              <span className="entry-edit"><Icon name="journal" size={15}/> Edit</span>
            </button>
            <button className="entry-delete" title="Delete entry" aria-label={`Delete journal entry for ${entry.date}`} onClick={async()=>{if(confirm("Permanently delete this journal entry? The calendar status will remain.")){setDeletingDate(entry.date);await new Promise(resolve=>setTimeout(resolve,500));const updated={...entry,note:"",mood:"",challenges:"",helped:"",lessons:"",tomorrowGoals:"",updatedAt:Date.now()};await saveRecord(updated);setRecords(items=>items.map(item=>item.date===entry.date?updated:item));setDeletingDate("")}}}><Icon name="close" size={15}/></button>
          </article>)}</div>}
        </div> : modal === "lessons" ? <div className="modal lessons-modal">
          <button className="modal-close" onClick={()=>setModal(null)}><Icon name="close"/></button>
          <div className="lessons-heading"><p className="eyebrow">BUILT IN AND OFFLINE</p><h2>Lessons Library</h2><p>Original practical reading for understanding patterns, handling difficult moments, and building a stronger daily foundation.</p></div>
          <div className="lesson-overview">
            <span><b>{completedLessons}</b> completed</span><span><b>{lessonPercentage}%</b> progress</span><span><b>{preferences.recentLessons?.length ?? 0}</b> recently viewed</span>
          </div>
          {nextLesson&&<button className="next-lesson" onClick={()=>openLesson(nextLesson)}><span><small>RECOMMENDED NEXT</small><strong>{nextLesson.title}</strong><em>{nextLesson.book.title} · {nextLesson.minutes} min</em></span><Icon name="chevron"/></button>}
          <label className="lesson-search"><Icon name="lessons" size={16}/><input value={lessonSearch} onChange={(event)=>setLessonSearch(event.target.value)} placeholder="Search books and chapters"/></label>
          <div className="book-list">{lessonBooks.map((book)=>{
            const visibleChapters=book.chapters.filter(chapter=>`${book.title} ${book.category} ${chapter.title} ${chapter.summary}`.toLowerCase().includes(lessonSearch.toLowerCase()));
            if(!visibleChapters.length)return null;
            const bookCompleted=book.chapters.filter(chapter=>preferences.lessonProgress?.[chapter.id]==="completed").length;
            return <section className={`lesson-book ${book.color}`} key={book.id}>
              <div className="book-head"><span>{book.icon}</span><div><small>{book.category}</small><h3>{book.title}</h3><p>{book.subtitle}</p></div><em>{bookCompleted}/{book.chapters.length}</em></div>
              <div>{visibleChapters.map((chapter,index)=>{
                const status=preferences.lessonProgress?.[chapter.id]??"not-started";
                return <button key={chapter.id} onClick={()=>openLesson(chapter)}><span className={`chapter-number ${status}`}>{status==="completed"?"✓":index+1}</span><span><strong>{chapter.title}</strong><small>{chapter.summary}</small></span><em>{status==="not-started"?"Not started":status==="in-progress"?"In progress":"Completed"} · {chapter.minutes} min</em><Icon name="chevron" size={15}/></button>
              })}</div>
            </section>;
          })}</div>
          <details className="lesson-sources"><summary>Research foundations</summary><p>Lessons are original educational summaries informed by public guidance. They are not medical treatment.</p>{lessonSources.map(source=><a key={source.url} href={source.url} target="_blank" rel="noreferrer">{source.label}</a>)}</details>
        </div> : modal === "lesson" && selectedLesson ? <div className="modal lesson-reader">
          <div className="reader-top"><button onClick={()=>setModal("lessons")}>‹ Library</button><span>{selectedLesson.minutes} minute read</span><button onClick={()=>setModal(null)} aria-label="Close"><Icon name="close" size={18}/></button></div>
          <p className="eyebrow">OFFLINE CHAPTER</p><h2>{selectedLesson.title}</h2><p className="reader-summary">{selectedLesson.summary}</p>
          <div className="reader-body">{selectedLesson.sections.map(section=><section key={section.heading}><h3>{section.heading}</h3><p>{section.body}</p></section>)}</div>
          <div className="practice-box"><h3>Practice now</h3><ol>{selectedLesson.practice.map(item=><li key={item}>{item}</li>)}</ol></div>
          <blockquote className="reflection-box"><small>REFLECTION</small>{selectedLesson.reflection}</blockquote>
          <div className="reader-actions"><button onClick={()=>setModal("lessons")}>Read later</button><button className={preferences.lessonProgress?.[selectedLesson.id]==="completed"?"done":""} onClick={async()=>{await persistPreferences({lessonProgress:{...(preferences.lessonProgress??{}),[selectedLesson.id]:"completed"}});setModal("lessons")}}><Icon name="check" size={16}/>{preferences.lessonProgress?.[selectedLesson.id]==="completed"?"Completed":"Mark as completed"}</button></div>
        </div> : modal === "settings" ? <div className="modal settings-modal">
          <button className="modal-close" onClick={()=>setModal(null)}><Icon name="close"/></button><p className="eyebrow">LOCAL DATA CONTROL</p><h2>Privacy & backup</h2><p>Nothing is uploaded. These controls act only on this device.</p>
          <div className="analytics-list"><span><b>{stats.cleanDays}</b> clean days</span><span><b>{stats.relapseDays}</b> resets</span><span><b>{journalEntries.length}</b> journals</span><span><b>{completedLessons}</b> lessons</span><span><b>{stats.yearlyPercentage}%</b> this year</span><span><b>{stats.averageStreak}</b> avg. streak</span></div>
          <button className="data-action" onClick={async()=>{const blob=new Blob([await exportBackup()],{type:"application/json"});const url=URL.createObjectURL(blob);const a=document.createElement("a");a.href=url;a.download=`obitisi-backup-${dateKey(today)}.json`;a.click();URL.revokeObjectURL(url)}}>Export private backup</button>
          <label className="data-action import-action">Import a backup<input type="file" accept=".json,application/json" onChange={async(e)=>{const file=e.target.files?.[0];if(!file)return;try{setRecords(await importBackup(await file.text()));setNotice("Backup imported successfully.")}catch(error){setNotice(error instanceof Error?error.message:"Import failed.")}}}/></label>
          <button className="data-action logout-action" onClick={logout}><Icon name="logout" size={16}/> Lock and logout</button>
          <button className="delete-all" onClick={async()=>{if(confirm("Permanently delete your entire recovery history? A backup is the only way to restore it.")){await clearRecoveryHistory();setRecords([]);setCheckIn(null);setModal(null)}}}>Delete entire recovery history</button>
          {notice&&<p className="form-notice">{notice}</p>}
        </div> : <div className="modal achievements-modal">
          <button className="modal-close" onClick={()=>setModal(null)}><Icon name="close"/></button><p className="eyebrow">PROGRESS, NOT PERFECTION</p><h2>Your achievements</h2><p>Milestones celebrate consistency. Resets never take earned badges away.</p>
          <div className="trophy-3d">🏆<i/></div>
          <div className="achievement-list">
            {[
              [1,"🌱","First Day"],[3,"🔥","Three Days"],[7,"⭐","One Week"],[30,"🏅","One Month"],
              [100,"💯","100 Days"],[365,"🏆","One Year"],[1825,"💎","Five Years"],
            ].map(([days,emoji,title])=><div key={String(title)} className={stats.currentStreak>=Number(days)?"earned":""}><span>{emoji}</span><p><b>{title}</b><small>Keep your {addictionLabel.toLowerCase()} recovery streak</small></p><em>{stats.currentStreak>=Number(days)?"Earned":`${Math.min(stats.currentStreak,Number(days))} / ${days}`}</em></div>)}
          </div>
          <button className="unlock" onClick={()=>setModal(null)}>Keep moving forward</button>
        </div>}
      </div>}
      {installCelebration.open&&<div className="install-celebration" role="dialog" aria-modal="true" aria-labelledby="install-welcome-title">
        <div className="curtain curtain-left"><i/><i/><i/></div>
        <div className="curtain curtain-right"><i/><i/><i/></div>
        <div className="celebration-light"/><span className="celebration-spark spark-one">✦</span><span className="celebration-spark spark-two">✧</span><span className="celebration-spark spark-three">✦</span>
        <section>
          <div className="celebration-emblem"><Icon name="leaf" size={34}/></div>
          <p className="eyebrow">WELCOME TO O’BITISI</p>
          {installCelebration.count!==null&&<div className="impact-number"><small>YOU ARE PERSON</small><strong>#{installCelebration.count.toLocaleString()}</strong></div>}
          <h2 id="install-welcome-title">{installCelebration.count===null?"You have taken a brave first step.":"choosing to reclaim yourself."}</h2>
          <p>{installCelebration.count===null?"Your place in our worldwide recovery community will sync when the global counter is available.":<>You are the <strong>{ordinal(installCelebration.count)}</strong> person to download O’bitisi and take this step. Thank you for choosing hope, honesty and a new direction. You are not walking alone.</>}</p>
          <blockquote>“Reclaim Yourself, One Day at a Time”</blockquote>
          <button onClick={()=>setInstallCelebration({open:false,count:installCelebration.count})}>Begin my journey <Icon name="chevron" size={17}/></button>
          <small><Icon name="shield" size={13}/> Your recovery data remains private on this device.</small>
        </section>
      </div>}
    </div>
  );
}
