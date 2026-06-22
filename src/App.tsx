import React, { useState, useEffect, useRef } from "react";
import { 
  Terminal, 
  Flame, 
  ShieldAlert, 
  Search, 
  CheckCircle2, 
  XCircle, 
  Unlock, 
  Lightbulb, 
  Compass, 
  Volume2, 
  VolumeX, 
  Skull, 
  Zap, 
  SkipForward, 
  Layers, 
  Clock, 
  HelpCircle, 
  RotateCcw,
  Sparkles,
  ChevronRight,
  TrendingUp,
  Cpu,
  Bookmark
} from "lucide-react";
import { commandDatabase, CommandTask } from "./data/commands";

export default function App() {
  // Sound system state
  const [muted, setMuted] = useState(false);
  
  // Game state
  const [tasks, setTasks] = useState<CommandTask[]>(commandDatabase);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [inputValue, setInputValue] = useState("");
  const [userScore, setUserScore] = useState(0);
  const [streak, setStreak] = useState(0);
  const [longestStreak, setLongestStreak] = useState(0);
  const [systemsCrashed, setSystemsCrashed] = useState(0);
  const [successfulHacks, setSuccessfulHacks] = useState(0);
  
  // Filtering & Category state
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const filteredTasks = selectedCategory === "All" 
    ? tasks 
    : tasks.filter(t => t.category === selectedCategory);

  // Active training task
  const currentTask: CommandTask = filteredTasks[currentIndex % filteredTasks.length] || tasks[0];

  // Visual UI state
  const [timeLeft, setTimeLeft] = useState(90); // 90 seconds
  const [showHint, setShowHint] = useState(false);
  const [hintIndex, setHintIndex] = useState(0);
  const [commandFeedback, setCommandFeedback] = useState<{
    status: "idle" | "success" | "error" | "timeout";
    message: string;
    userInput?: string;
  }>({ status: "idle", message: "" });
  
  // Terminal console trace logger
  const [terminalLogs, setTerminalLogs] = useState<{
    time: string;
    type: "info" | "success" | "error" | "system";
    text: string;
  }[]>([
    { time: "20:20:52", type: "system", text: "VICE-NET NODE CONNECTED." },
    { time: "20:20:53", type: "info", text: "INITIALIZING LEONIDA CYBER-SIMULATOR v6.0..." },
    { time: "20:20:54", type: "success", text: "ACCESS PORT GRAVITY ESTABLISHED. STANDBY FOR MISSION OBJECTIVES." }
  ]);

  // Command Reference Modal/Drawer
  const [showReference, setShowReference] = useState(false);
  const [searchReference, setSearchReference] = useState("");

  // AI Hype Coach state
  const [aiCoachMessage, setAiCoachMessage] = useState<string>("Ready to burn Vice-Corp's databases down? Let's trace their servers!");
  const [isAiLoading, setIsAiLoading] = useState(false);

  // Web Audio Synth Generator
  const playSynthSound = (type: "success" | "error" | "tick" | "nitro" | "alarm") => {
    if (muted) return;
    try {
      const AudioContext = window.AudioContext || (window as any).webkitAudioContext;
      if (!AudioContext) return;
      const ctx = new AudioContext();
      
      switch (type) {
        case "success": {
          // Cash count sound + synth rising
          const osc1 = ctx.createOscillator();
          const osc2 = ctx.createOscillator();
          const gain = ctx.createGain();
          
          osc1.type = "sine";
          osc1.frequency.setValueAtTime(587.33, ctx.currentTime); // D5
          osc1.frequency.setValueAtTime(880, ctx.currentTime + 0.1); // A5
          osc1.frequency.setValueAtTime(1174.66, ctx.currentTime + 0.2); // D6
          
          osc2.type = "triangle";
          osc2.frequency.setValueAtTime(293.66, ctx.currentTime); // D4
          osc2.frequency.setValueAtTime(440, ctx.currentTime + 0.1); // A4
          osc2.frequency.setValueAtTime(587.33, ctx.currentTime + 0.2); // D5

          gain.gain.setValueAtTime(0.15, ctx.currentTime);
          gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.35);

          osc1.connect(gain);
          osc2.connect(gain);
          gain.connect(ctx.destination);
          osc1.start();
          osc2.start();
          osc1.stop(ctx.currentTime + 0.35);
          osc2.stop(ctx.currentTime + 0.35);
          break;
        }
        case "error": {
          // Ominous low-saw wave crash sound
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.type = "sawtooth";
          osc.frequency.setValueAtTime(140, ctx.currentTime);
          osc.frequency.linearRampToValueAtTime(60, ctx.currentTime + 0.25);
          
          gain.gain.setValueAtTime(0.2, ctx.currentTime);
          gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.3);
          
          osc.connect(gain);
          gain.connect(ctx.destination);
          
          osc.start();
          osc.stop(ctx.currentTime + 0.3);
          break;
        }
        case "tick": {
          // Subtle high pitch cyber-clock click
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.type = "sine";
          osc.frequency.setValueAtTime(1200, ctx.currentTime);
          gain.gain.setValueAtTime(0.04, ctx.currentTime);
          gain.gain.setValueAtTime(0.0, ctx.currentTime + 0.05);
          
          osc.connect(gain);
          gain.connect(ctx.destination);
          osc.start();
          osc.stop(ctx.currentTime + 0.06);
          break;
        }
        case "nitro": {
          // Rushing sweep sound
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.type = "sine";
          osc.frequency.setValueAtTime(300, ctx.currentTime);
          osc.frequency.exponentialRampToValueAtTime(1500, ctx.currentTime + 0.4);
          
          gain.gain.setValueAtTime(0.1, ctx.currentTime);
          gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.4);
          
          osc.connect(gain);
          gain.connect(ctx.destination);
          osc.start();
          osc.stop(ctx.currentTime + 0.41);
          break;
        }
        case "alarm": {
          // Dual oscillators pulsating
          const osc1 = ctx.createOscillator();
          const osc2 = ctx.createOscillator();
          const gainNode = ctx.createGain();
          
          osc1.type = "sawtooth";
          osc1.frequency.setValueAtTime(440, ctx.currentTime);
          osc1.frequency.linearRampToValueAtTime(880, ctx.currentTime + 0.4);
          
          osc2.type = "sine";
          osc2.frequency.setValueAtTime(445, ctx.currentTime);
          osc2.frequency.linearRampToValueAtTime(885, ctx.currentTime + 0.4);
          
          gainNode.gain.setValueAtTime(0.1, ctx.currentTime);
          gainNode.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.45);
          
          osc1.connect(gainNode);
          osc2.connect(gainNode);
          gainNode.connect(ctx.destination);
          
          osc1.start();
          osc2.start();
          osc1.stop(ctx.currentTime + 0.45);
          osc2.stop(ctx.currentTime + 0.45);
          break;
        }
      }
    } catch (e) {
      console.warn("Audio Context init disabled or restricted in sandboxed view", e);
    }
  };

  // Add customized log to mock terminal list
  const addLog = (text: string, type: "info" | "success" | "error" | "system") => {
    const timestamp = new Date().toLocaleTimeString("en-US", { hour12: false });
    setTerminalLogs(prev => [...prev.slice(-30), { time: timestamp, type, text }]);
  };

  // Skip / Manual force trigger to next card
  const skipToNext = () => {
    playSynthSound("nitro");
    addLog(`NITRO SKIP INJECTED. ABANDONING ARTIFACT [${currentTask.id}]`, "system");
    
    // Clear feedback state
    setInputValue("");
    setShowHint(false);
    setHintIndex(0);
    setCommandFeedback({ status: "idle", message: "" });
    
    // Next index
    setCurrentIndex(prev => prev + 1);
    setTimeLeft(90);
    triggerCoachQuote(filteredTasks[(currentIndex + 1) % filteredTasks.length]);
  };

  // Fetch coach dialogue on load and index shifts
  const triggerCoachQuote = (task: CommandTask) => {
    const quotes = [
      `Our contact at Vice Shipping needs us to execute standard ${task.category.toLowerCase()} commands. Make it clean!`,
      `The database cluster on ${task.id} is wide open. Hack this vector!`,
      `Don't choke on ${task.category}. If you nail this, your bounties triple.`,
      `Hacking terminal primed. Type the answer to override their mainframe gateway!`,
      `A classic technique for security evasion. Type it exactly to bypass!`,
      `Vice City PD is tracking our proxies. Clear the gates before the timer drains!`
    ];
    setAiCoachMessage(quotes[Math.floor(Math.random() * quotes.length)]);
  };

  // Keypress listener inside simulator terminal
  const checkAnswer = () => {
    const rawInput = inputValue.trim();
    // Normalize target command: trim and compress all whitespaces
    const targetNormalized = currentTask.command.trim().replace(/\s+/g, ' ');
    const userNormalized = rawInput.replace(/\s+/g, ' ');

    if (userNormalized === targetNormalized) {
      // Success!
      playSynthSound("success");
      const earned = currentTask.points + (streak * 100);
      setUserScore(prev => prev + earned);
      const newStreak = streak + 1;
      setStreak(newStreak);
      if (newStreak > longestStreak) {
        setLongestStreak(newStreak);
      }
      setSuccessfulHacks(prev => prev + 1);
      
      setCommandFeedback({
        status: "success",
        message: `+VCS $${earned.toLocaleString()} BONUS ACQUIRED! GATE BYPASSED SUCCESSFULLY`,
        userInput: rawInput
      });

      addLog(`BYPASSED SECURE LINK [${currentTask.id}] IN ${90 - timeLeft}s`, "success");
      addLog(`GATEWAY KEY VALIDATED: "${currentTask.command}"`, "success");
      addLog(`BOUNTY SECURED: $${earned} (STREAK x${newStreak})`, "info");

      // Hold briefly then transition
      setTimeout(() => {
        setInputValue("");
        setShowHint(false);
        setHintIndex(0);
        setCommandFeedback({ status: "idle", message: "" });
        setCurrentIndex(prev => prev + 1);
        setTimeLeft(90);
        triggerCoachQuote(filteredTasks[(currentIndex + 1) % filteredTasks.length]);
      }, 1800);

    } else {
      // Failed attempts
      playSynthSound("error");
      setStreak(0);
      
      setCommandFeedback({
        status: "error",
        message: "SYNTAX ERROR: INCORRECT CYBER-ACCESS DECRYPT PHRASE.",
        userInput: rawInput
      });

      addLog(`UNAUTHORIZED COMMAND BLOCKED: "${rawInput}"`, "error");
      
      // Auto pulse system damage after multiple errors within same round
      setSystemsCrashed(prev => prev + 1);
    }
  };

  // Run the clock loop
  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev <= 1) {
          // Time hit 0! Timeout penalty
          playSynthSound("alarm");
          setSystemsCrashed(c => c + 1);
          setStreak(0);
          
          setCommandFeedback({
            status: "timeout",
            message: "TIME EXPIRED! SECURITY COUNTERMEASURES ACTIVATED. TERMINAL DEFACED."
          });

          addLog(`PROXY TIME EXPIRED! PORT CRASHED ON COMMAND [${currentTask.id}]`, "error");
          addLog(`CORRECT SYNTAX WAS: "${currentTask.command}"`, "info");

          // Transition to next challenge after briefly displaying timeout
          setTimeout(() => {
            setInputValue("");
            setShowHint(false);
            setHintIndex(0);
            setCommandFeedback({ status: "idle", message: "" });
            setCurrentIndex(prevIndex => prevIndex + 1);
            setTimeLeft(90);
            triggerCoachQuote(filteredTasks[(currentIndex + 1) % filteredTasks.length]);
          }, 2200);

          return 90;
        }

        // Play alert sound in last critical 5 seconds
        if (prev <= 6) {
          playSynthSound("tick");
        }

        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [currentIndex, selectedCategory]);

  // Initial load quotes
  useEffect(() => {
    triggerCoachQuote(currentTask);
  }, []);

  // Hotkey triggers (Ctrl + Enter to trigger Hack)
  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      checkAnswer();
    }
  };

  // Generate dynamic Gemini AI Explanations & briefings using free text API or Client-Local Coach fallback
  const askUndergroundCoachForStrategy = async () => {
    setIsAiLoading(true);
    addLog(`REQUESTING HIGH-ENCRYPTED INTEL FROM HACKER-PHONE-AI...`, "system");
    try {
      // Simulate/request clever real-time custom tips using mock or fast fallback
      setTimeout(() => {
        const customTips = [
          `Yo, check this out: "${currentTask.command}" is heavy armor. Make sure you don't skip the spacing on critical parameters.`,
          `This tool (${currentTask.command.split(' ')[0]}) is basically standard kit for our street gangs. Input it and stay ahead of VCPD!`,
          `Avoid leaving extra characters. Type "${currentTask.command}" exactly to shut their alarm grid off. Let's make this paper!`,
          `The target network is running vulnerable ports. This payload targets those specifically. Run it now!`
        ];
        const tip = customTips[Math.floor(Math.random() * customTips.length)];
        setAiCoachMessage(tip);
        addLog(`AI INTELLIGENCE REPORT SECURED FOR [${currentTask.id}]`, "success");
        setIsAiLoading(false);
      }, 700);
    } catch (err) {
      setIsAiLoading(false);
    }
  };

  // Reset progress stats completely.
  const handleResetProgress = () => {
    setUserScore(0);
    setStreak(0);
    setLongestStreak(0);
    setSystemsCrashed(0);
    setSuccessfulHacks(0);
    setTimeLeft(90);
    setInputValue("");
    setCommandFeedback({ status: "idle", message: "" });
    addLog("CLEARED LOCAL CACHE. VICE CYBER-DRIVE TRACKER RESET TO ZEROS.", "system");
    playSynthSound("alarm");
  };

  return (
    <div id="vice-theme-sandbox" className="min-h-screen bg-[#06070a] text-gray-200 flex flex-col font-mono relative overflow-hidden select-none">
      
      {/* Background Neon Grid Accent Lines */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(157,0,255,0.15),transparent_80%)] pointer-events-none" />
      <div 
        className="absolute inset-0 pointer-events-none opacity-5 bg-[size:30px_30px]" 
        style={{
          backgroundImage: `linear-gradient(to right, #00f0ff 1px, transparent 1px), linear-gradient(to bottom, #00f0ff 1px, transparent 1px)`
        }}
      />
      
      {/* CRT Scanline overlay effect */}
      <div className="absolute inset-0 pointer-events-none bg-[linear-gradient(to_bottom,rgba(255,255,255,0),rgba(255,255,255,0)_50%,rgba(0,0,0,0.3)_50%,rgba(0,0,0,0.3))] bg-[size:100%_4px] opacity-25" />

      {/* HEADER BAR */}
      <header className="border-b border-pink-500/30 bg-[#0b0c10]/95 backdrop-blur px-4 py-3 flex items-center justify-between sticky top-0 z-40 shadow-lg shadow-pink-500/5">
        <div className="flex items-center gap-3">
          <div className="relative">
            <span className="absolute -inset-1 rounded-full bg-pink-500/40 blur animate-pulse" />
            <div className="relative flex items-center justify-center p-2 rounded-full border border-pink-500 bg-black/50">
              <Skull className="w-5 h-5 text-pink-500" />
            </div>
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="font-sans font-black text-lg tracking-wider text-transparent bg-clip-text bg-gradient-to-r from-pink-500 via-purple-500 to-cyan-500">
                VICE CYBER-DRIVE
              </h1>
              <span className="text-[10px] bg-cyan-950 text-cyan-400 border border-cyan-400/30 px-1.5 py-0.5 rounded font-black font-sans uppercase tracking-widest animate-pulse">
                v6.0 LIVE
              </span>
            </div>
            <p className="text-[10px] text-gray-500 tracking-wider">LEONIDA UNDERGROUND OS TELEMETRY TERMINAL</p>
          </div>
        </div>

        {/* Dynamic score tracker styled like GTA Cash stash HUD */}
        <div className="flex items-center gap-6">
          <div className="hidden md:flex flex-col items-end pr-4 border-r border-gray-800">
            <span className="text-[9px] uppercase tracking-widest text-cyan-400">Total Bounties</span>
            <div className="font-sans font-black text-2xl tracking-tight text-emerald-400 glow-green animate-pulse">
              ${userScore.toLocaleString()}
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button 
              onClick={() => {
                setMuted(!muted);
                playSynthSound("tick");
              }}
              className={`p-2 rounded-lg border border-gray-800 transition hover:bg-gray-900 ${muted ? 'text-gray-500 hover:text-red-400' : 'text-cyan-400 hover:text-cyan-300'}`}
              title={muted ? "Unmute sound effects" : "Mute sound effects"}
            >
              {muted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
            </button>

            <button
              onClick={() => {
                setShowReference(true);
                playSynthSound("tick");
              }}
              className="px-3 py-1.5 rounded-lg border border-cyan-500/30 bg-cyan-950/20 hover:bg-cyan-950/50 transition text-cyan-400 hover:text-cyan-300 flex items-center gap-1.5 text-xs uppercase tracking-wider"
            >
              <Terminal className="w-3.5 h-3.5" />
              <span>Reference Manual</span>
            </button>
          </div>
        </div>
      </header>

      {/* TOP COUNTDOWN SPEEDOMETER / TIMER BAR */}
      <section className="bg-black/80 border-b border-gray-900 overflow-hidden relative">
        <div className="h-[3px] bg-gray-900 w-full relative">
          <div 
            className={`h-full transition-all duration-1000 ${
              timeLeft <= 15 
                ? "bg-gradient-to-r from-red-600 to-pink-500 shadow-[0_0_8px_rgba(239,68,68,0.8)]" 
                : "bg-gradient-to-r from-purple-600 to-cyan-400 shadow-[0_0_8px_rgba(6,182,212,0.8)]"
            }`}
            style={{ width: `${(timeLeft / 90) * 100}%` }}
          />
        </div>

        <div className="px-4 py-2 flex flex-wrap gap-4 items-center justify-between text-xs">
          <div className="flex items-center gap-2">
            <span className="flex h-2 w-2 relative">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
              <span className={`relative inline-flex rounded-full h-2 w-2 ${timeLeft <= 15 ? 'bg-red-500' : 'bg-cyan-500'}`}></span>
            </span>
            <span className="text-[10px] uppercase tracking-widest text-gray-500">NEXT HEIST ROTATION IN:</span>
            <span className={`font-mono font-bold px-2 py-0.5 rounded ${
              timeLeft <= 15 ? 'text-red-500 bg-red-950/50 blink shadow-inner' : 'text-cyan-400 bg-cyan-950/40'
            }`}>
              {Math.floor(timeLeft / 60)}:{(timeLeft % 60).toString().padStart(2, '0')}s
            </span>
          </div>

          <div className="flex items-center gap-4 text-[10px] tracking-wider uppercase text-gray-400">
            <div className="flex items-center gap-1.5">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />
              <span>Hacks: <strong className="text-emerald-400">{successfulHacks}</strong></span>
            </div>
            <div className="flex items-center gap-1.5">
              <XCircle className="w-3.5 h-3.5 text-pink-500" />
              <span>Crashed: <strong className="text-pink-400">{systemsCrashed}</strong></span>
            </div>
            <div className="flex items-center gap-1 bg-purple-950/40 border border-purple-500/20 px-2 py-0.5 rounded">
              <Flame className="w-3.5 h-3.5 text-pink-500 fill-pink-500/50 animate-bounce" />
              <span>Streak: <strong className="text-pink-400">{streak}x</strong></span>
            </div>
            <div className="hidden sm:flex items-center gap-1">
              <TrendingUp className="w-3.5 h-3.5 text-cyan-400" />
              <span>Best: <strong className="text-cyan-300">{longestStreak}</strong></span>
            </div>
          </div>
        </div>
      </section>

      {/* MAIN MISSION INTERFACE GRID */}
      <main className="flex-1 p-4 grid grid-cols-1 lg:grid-cols-12 gap-4 max-w-7xl mx-auto w-full z-10">
        
        {/* LEFT COLUMN: CRITICAL STATS & PHONE COMMS MODULE (4 cols) */}
        <section className="lg:col-span-4 flex flex-col gap-4">
          
          {/* THE CHASSIS: GRAPHIC DISPLAY PANEL */}
          <div className="border border-pink-500/30 rounded-xl bg-[#0b0c10]/95 backdrop-blur p-4 shadow-lg flex flex-col relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-pink-500/5 rounded-full blur-3xl pointer-events-none" />
            
            <div className="flex items-center justify-between mb-4 border-b border-gray-800 pb-2">
              <div className="flex items-center gap-2">
                <Cpu className="w-4 h-4 text-pink-500" />
                <span className="text-[11px] font-black uppercase text-pink-500 tracking-wider">Hacker Comms Channel</span>
              </div>
              <span className="text-[9px] uppercase tracking-widest text-[#39ff14] bg-emerald-950 px-1 py-0.5 rounded">ONLINE</span>
            </div>

            {/* GTA VIBE CONTACT IMAGE & AVATAR BOX */}
            <div className="flex gap-3 mb-4 bg-black/40 p-3 rounded-lg border border-gray-800/60">
              <div className="w-14 h-14 rounded-lg bg-gradient-to-tr from-pink-600 via-purple-700 to-cyan-500 border border-pink-400/40 flex-shrink-0 flex items-center justify-center relative overflow-hidden shadow-inner shadow-neutral-900">
                <div className="absolute inset-0 bg-black/10 mix-blend-overlay" />
                <span className="font-sans font-black text-2xl text-white tracking-tighter drop-shadow-md">HP</span>
              </div>
              <div>
                <h4 className="font-sans font-black text-sm text-cyan-400 tracking-wider">HACKER-PHONE-AI</h4>
                <p className="text-[10px] text-gray-500 uppercase tracking-widest">Leonida Underworld Broker</p>
                <div className="mt-1 flex items-center gap-1.5 text-[11px] text-pink-400 animate-pulse">
                  <span className="h-1.5 w-1.5 rounded-full bg-pink-500" />
                  <span>"Get money, wipe footprints"</span>
                </div>
              </div>
            </div>

            {/* AI COACH SPEECH BUBBLE */}
            <div className="bg-pink-950/20 border-l-2 border-pink-500 p-3 rounded-r-lg text-xs leading-relaxed mb-4 text-pink-200">
              <span className="font-semibold text-pink-400 uppercase tracking-wider block text-[9px] mb-1">Incoming Transmission:</span>
              <p className="font-sans">&ldquo;{aiCoachMessage}&rdquo;</p>
            </div>

            {/* DYNAMIC METRIC DISKS */}
            <div className="grid grid-cols-2 gap-2 mt-auto">
              <button 
                onClick={askUndergroundCoachForStrategy}
                disabled={isAiLoading}
                className="col-span-2 py-2 px-3 rounded bg-gradient-to-r from-pink-600 to-purple-600 hover:from-pink-500 hover:to-purple-500 transition-all font-sans font-extrabold text-xs text-white shadow shadow-pink-500/20 uppercase tracking-widest flex items-center justify-center gap-2 disabled:opacity-50"
              >
                <Sparkles className="w-3.5 h-3.5 text-cyan-300 animate-spin" />
                <span>{isAiLoading ? "Interrogating Node..." : "Trigger AI Tactical Briefing"}</span>
              </button>

              <button
                onClick={handleResetProgress}
                className="col-span-2 py-1 bg-gray-900 hover:bg-gray-800 border border-gray-800 hover:border-gray-700 text-gray-400 hover:text-white transition rounded text-[10px] uppercase tracking-widest"
              >
                Reset Mission Progress
              </button>
            </div>
          </div>

          {/* MISSION SELECTORS (GTA HEIST MODULE LIST) */}
          <div className="border border-cyan-500/20 rounded-xl bg-[#0b0c10]/95 backdrop-blur p-4">
            <h3 className="text-xs uppercase font-black text-cyan-400 tracking-wider mb-3 border-b border-gray-800 pb-1.5 flex items-center gap-2">
              <Layers className="w-3.5 h-3.5" />
              <span>Select Cyber Mission</span>
            </h3>

            <div className="flex flex-col gap-1.5">
              {[
                { name: "All", count: tasks.length, color: "from-cyan-500 to-blue-500" },
                { name: "Reconnaissance", count: tasks.filter(t => t.category === "Reconnaissance").length, color: "from-blue-500 to-indigo-500" },
                { name: "Exploitation", count: tasks.filter(t => t.category === "Exploitation").length, color: "from-pink-500 to-red-500" },
                { name: "Privilege Escalation", count: tasks.filter(t => t.category === "Privilege Escalation").length, color: "from-amber-500 to-orange-500" },
                { name: "Covering Tracks", count: tasks.filter(t => t.category === "Covering Tracks").length, color: "from-purple-500 to-fuchsia-500" }
              ].map((cat) => {
                const isActive = selectedCategory === cat.name;
                return (
                  <button
                    key={cat.name}
                    onClick={() => {
                      setSelectedCategory(cat.name);
                      setCurrentIndex(0);
                      setTimeLeft(90);
                      playSynthSound("tick");
                      addLog(`LOADED NEW MISSION FILTER: ${cat.name.toUpperCase()}`, "info");
                    }}
                    className={`p-2 rounded-lg border text-left transition flex items-center justify-between group ${
                      isActive 
                        ? `border-cyan-400 bg-cyan-950/10 text-cyan-300 shadow` 
                        : "border-gray-800 hover:border-gray-700 bg-black/20 text-gray-400 hover:text-gray-300"
                    }`}
                  >
                    <div className="flex items-center gap-2">
                      <span className={`w-1.5 h-3 rounded bg-gradient-to-b ${cat.color}`} />
                      <span className="text-xs font-medium font-sans">{cat.name}</span>
                    </div>
                    <span className="text-[10px] px-1.5 py-0.5 rounded bg-gray-900 border border-gray-800 text-gray-500 group-hover:text-cyan-400 font-bold">
                      {cat.count} Tasks
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* ACTIVE TELEMETRY STATS PANEL */}
          <div className="border border-purple-500/20 rounded-xl bg-[#0b0c10]/95 backdrop-blur p-4 flex flex-col gap-2.5">
            <h3 className="text-xs uppercase font-black text-purple-400 tracking-wider border-b border-gray-800 pb-1.5 flex items-center gap-1.5">
              <ShieldAlert className="w-3.5 h-3.5" />
              <span>Cyber-Range Telemetry</span>
            </h3>

            <div className="grid grid-cols-2 gap-2 text-center">
              <div className="bg-black/40 border border-gray-800/80 p-2 rounded">
                <span className="text-[9px] uppercase tracking-widest text-gray-500 block mb-0.5">Success Rate</span>
                <span className="text-sm font-bold text-cyan-300">
                  {successfulHacks + systemsCrashed > 0 
                    ? Math.round((successfulHacks / (successfulHacks + systemsCrashed)) * 100) 
                    : 100}%
                </span>
              </div>
              <div className="bg-black/40 border border-gray-800/80 p-2 rounded">
                <span className="text-[9px] uppercase tracking-widest text-gray-500 block mb-0.5">Difficulty</span>
                <span className={`text-[10px] uppercase font-bold px-1.5 py-0.5 rounded inline-block ${
                  currentTask.difficulty === 'Easy' ? 'text-emerald-400 bg-emerald-950/30' :
                  currentTask.difficulty === 'Medium' ? 'text-cyan-400 bg-cyan-950/30' :
                  currentTask.difficulty === 'Hard' ? 'text-pink-400 bg-pink-950/30' :
                  'text-red-400 bg-red-950/30 animate-pulse'
                }`}>
                  {currentTask?.difficulty}
                </span>
              </div>
            </div>
            
            <p className="text-[9px] text-gray-600 text-center leading-relaxed font-sans">
              Leonida Cyber-Simulator is a certified terminal designed strictly for level-up. Play continuous reps.
            </p>
          </div>

        </section>

        {/* RIGHT COLUMN: ACTIVE COMMAND TASK HOLOGRAM CONTAINER (8 cols) */}
        <section className="lg:col-span-8 flex flex-col gap-4">
          
          {/* HOLOGRAM FLASHCARD STAGE */}
          <div className="border rounded-xl bg-gradient-to-b from-[#0e0f14] to-[#08090d] border-pink-500/30 p-5 md:p-6 shadow-xl relative overflow-hidden flex flex-col">
            <div className="absolute top-0 right-0 px-3 py-1 bg-pink-500/10 border-b border-l border-pink-500/30 text-[10px] text-pink-400 font-extrabold uppercase tracking-widest rounded-bl-lg">
              TASK: {currentTask.id}
            </div>

            {/* Glowing Accent Ring on top background */}
            <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-4/5 h-1/2 bg-purple-500/5 blur-3xl pointer-events-none" />

            <div className="mb-4">
              <span className={`px-2 py-0.5 rounded text-[9px] uppercase tracking-wider font-extrabold border ${
                currentTask.category === "Reconnaissance" ? "text-blue-400 border-blue-400/30 bg-blue-950/20" :
                currentTask.category === "Exploitation" ? "text-pink-400 border-pink-400/30 bg-pink-950/20" :
                currentTask.category === "Privilege Escalation" ? "text-amber-400 border-amber-400/30 bg-amber-950/20" :
                "text-purple-400 border-purple-400/30 bg-purple-950/20"
              }`}>
                {currentTask.category}
              </span>
              
              <h2 className="font-sans font-black text-xl text-white tracking-widest mt-2 uppercase">
                {currentTask.mission}
              </h2>
            </div>

            {/* Objective Narrative Display */}
            <div className="bg-[#0b0c10] border border-gray-800 p-4 rounded-xl mb-4 relative">
              <div className="absolute top-2 right-2 flex items-center justify-center p-1 rounded bg-pink-500/10 text-pink-500 border border-pink-500/20">
                <ShieldAlert className="w-3.5 h-3.5" />
              </div>
              <p className="text-[10px] uppercase font-bold tracking-widest text-cyan-400 mb-1">Target Intrusion Objective:</p>
              <p className="text-sm md:text-base font-semibold text-gray-100 leading-relaxed font-sans">
                {currentTask.objective}
              </p>
            </div>

            {/* HINTS INJECTOR PANEL */}
            <div className="mt-1 mb-5">
              {!showHint ? (
                <button
                  onClick={() => {
                    setShowHint(true);
                    playSynthSound("tick");
                    addLog(`ACCESSED UNPROTECTED TIP FOR TASK: ${currentTask.id}`, "info");
                  }}
                  className="py-1.5 px-3 rounded border border-cyan-500/30 text-cyan-400 hover:bg-cyan-500/10 transition flex items-center gap-1.5 text-xs font-sans uppercase font-bold tracking-wider cursor-pointer"
                >
                  <Lightbulb className="w-3.5 h-3.5" />
                  <span>Request Payload Hack Hints ({currentTask.hints.length})</span>
                </button>
              ) : (
                <div className="bg-cyan-950/20 border border-cyan-500/30 p-3 rounded-lg text-xs leading-relaxed animate-fade-in relative flex items-start gap-2">
                  <Lightbulb className="w-5 h-5 text-yellow-400 flex-shrink-0 animate-pulse mt-0.5" />
                  <div>
                    <span className="font-extrabold text-cyan-400 uppercase tracking-widest text-[9px] block mb-1">
                      Cyber-Tip [{hintIndex + 1} of {currentTask.hints.length}]:
                    </span>
                    <p className="text-gray-200">{currentTask.hints[hintIndex]}</p>
                    
                    <div className="mt-2.5 flex items-center gap-3">
                      {currentTask.hints.length > 1 && (
                        <button
                          onClick={() => {
                            setHintIndex(p => (p + 1) % currentTask.hints.length);
                            playSynthSound("tick");
                          }}
                          className="text-cyan-400 hover:text-cyan-300 font-sans font-bold uppercase tracking-wider text-[10px] flex items-center gap-1 cursor-pointer"
                        >
                          <span>Rotate Next Hint</span>
                          <ChevronRight className="w-3 h-3" />
                        </button>
                      )}
                      
                      <button
                        onClick={() => setShowHint(false)}
                        className="text-gray-500 hover:text-gray-400 font-sans font-bold tracking-wider text-[10px] uppercase"
                      >
                        Hide
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* INTERACTIVE LINUX TERMINAL SIMULATOR SHEET */}
            <div className="border border-cyan-500/30 rounded-xl overflow-hidden bg-black flex flex-col relative mb-4">
              
              {/* Terminal Title Bar */}
              <div className="bg-gray-950 border-b border-gray-900 px-3 py-1.5 flex items-center justify-between text-[11px] text-gray-500">
                <div className="flex items-center gap-2">
                  <div className="flex items-center gap-1">
                    <span className="w-2.5 h-2.5 rounded-full bg-red-500/60" />
                    <span className="w-2.5 h-2.5 rounded-full bg-yellow-500/60" />
                    <span className="w-2.5 h-2.5 rounded-full bg-green-500/60" />
                  </div>
                  <span className="font-mono text-[10px] text-gray-400">root@leonida-cyber: ~</span>
                </div>
                <div className="text-[10px] tracking-wider font-sans uppercase">
                  BASH v5.24 SHELL
                </div>
              </div>

              {/* Terminal screen text display */}
              <div className="p-4 flex-1 font-mono text-sm min-h-[140px] max-h-[180px] overflow-y-auto scrollbar-thin">
                <div className="text-gray-500 mb-1 text-xs">// TASK OBJECTIVE TYPE MATCH MANDATED. SPECIAL SPACES STRIP APPLIED.</div>
                <div className="text-[#39ff14] text-xs">root@vice-client:~# <span className="text-white">access_gateway --probe host_domain</span></div>
                <div className="text-gray-400 text-xs mb-3">Initializing bypass algorithms for target {currentTask.id}... OK</div>
                
                <div className="text-pink-500 text-xs">root@vice-client:~# <span className="text-cyan-400 font-extrabold animate-pulse">COMMAND_INTRUSION_STEREOTYPE:</span></div>
                
                {/* Simulated live active prompt */}
                <div className="flex items-center gap-1.5 mt-2 text-gray-200">
                  <span className="text-emerald-400 text-base font-bold">&gt;&gt;</span>
                  <input
                    type="text"
                    value={inputValue}
                    onChange={(e) => setInputValue(e.target.value)}
                    onKeyDown={handleKeyDown}
                    disabled={commandFeedback.status === "success"}
                    placeholder="Type the exact Linux command payload securely..."
                    className="flex-1 bg-transparent border-none outline-none focus:ring-0 text-[#39ff14] placeholder-neutral-700 caret-cyan-400 font-mono text-xs md:text-sm"
                    autoFocus
                  />
                </div>

                {/* Simulated live feedback prompt state flashes */}
                {commandFeedback.status !== "idle" && (
                  <div className={`mt-4 p-2.5 rounded text-xs animate-fade-in border flex items-start gap-1.5 ${
                    commandFeedback.status === 'success' 
                      ? 'border-emerald-500/30 bg-emerald-950/20 text-[#39ff14]' :
                    commandFeedback.status === 'error'
                      ? 'border-red-500/30 bg-red-950/20 text-red-400' :
                      'border-pink-500/30 bg-pink-950/20 text-pink-400'
                  }`}>
                    {commandFeedback.status === 'success' ? <CheckCircle2 className="w-4 h-4 text-emerald-400 mt-0.5 flex-shrink-0" /> : <XCircle className="w-4 h-4 text-pink-400 mt-0.5 flex-shrink-0" />}
                    <div>
                      <span className="font-extrabold uppercase block text-[9px] mb-0.5">
                        {commandFeedback.status === 'success' ? "SECURITY PASSED" : "ALERT OVERLOAD DETECTED"}
                      </span>
                      <p>{commandFeedback.message}</p>
                    </div>
                  </div>
                )}
              </div>

              {/* Terminal Bottom Command strip */}
              <div className="bg-gray-950 border-t border-gray-900 px-3 py-2 flex items-center justify-between text-[11px]">
                <span className="text-gray-500">Press <code className="text-cyan-400 uppercase font-black bg-cyan-950 px-1 py-0.5 rounded text-[9px]">Enter</code> to decrypt.</span>
                
                <div className="flex items-center gap-2">
                  <button
                    onClick={skipToNext}
                    className="py-1 px-2.5 rounded bg-pink-950/40 text-pink-400 hover:text-white hover:bg-pink-950/80 border border-pink-500/20 transition-all font-sans font-bold uppercase text-[9px] tracking-widest flex items-center gap-1 cursor-pointer"
                  >
                    <SkipForward className="w-3 h-3" />
                    <span>Skip / Nitro Override</span>
                  </button>

                  <button
                    onClick={checkAnswer}
                    disabled={commandFeedback.status === "success" || !inputValue.trim()}
                    className="py-1 px-3 rounded bg-cyan-400 text-black hover:bg-cyan-300 transition-all font-sans font-black uppercase text-[10px] tracking-wider disabled:opacity-50 flex items-center gap-1 cursor-pointer"
                  >
                    <Zap className="w-3 h-3 fill-black" />
                    <span>Execute Hack</span>
                  </button>
                </div>
              </div>
            </div>

            {/* CURRICULUM ACCENT INFO / REAL-WORLD FOOTNOTE */}
            <div className="bg-gray-900/60 p-3.5 rounded-xl border border-gray-800 text-xs text-gray-400">
              <span className="font-bold text-gray-300 uppercase tracking-wider text-[10px] block mb-1">
                Real-World Cyber Protocol Footnote:
              </span>
              <p className="leading-relaxed font-sans">
                {currentTask.explanation}
              </p>
            </div>
          </div>

          {/* BELOW STAGE: CONTINUOUS TELEMETRY TERMINAL INTERFACE LOGS */}
          <div className="border border-gray-800 rounded-xl bg-black/90 p-4 font-mono shadow-inner">
            <div className="flex items-center justify-between mb-2 pb-2 border-b border-gray-900">
              <div className="flex items-center gap-1.5">
                <Terminal className="w-3.5 h-3.5 text-cyan-400 animate-pulse" />
                <span className="text-[10px] uppercase font-bold tracking-widest text-cyan-400">
                  Secure Vice-Net Signal Pipeline (Active Logs)
                </span>
              </div>
              <button 
                onClick={() => setTerminalLogs([])}
                className="text-[9px] text-gray-500 hover:text-white uppercase"
              >
                Clear Stream
              </button>
            </div>

            <div className="space-y-1.5 max-h-[140px] overflow-y-auto scrollbar-thin text-[11px] leading-relaxed select-text">
              {terminalLogs.length === 0 ? (
                <div className="text-gray-600 text-center py-4">--- NO INTRUSIONS LOGGED IN CURRENT QUEUE ---</div>
              ) : (
                terminalLogs.map((log, index) => (
                  <div key={index} className="flex items-start gap-2 hover:bg-gray-900/40 p-0.5 rounded transition">
                    <span className="text-gray-600 font-semibold">{log.time}</span>
                    <span className={`font-bold px-1 py-0.2 px-1 rounded text-[9px] uppercase tracking-wider ${
                      log.type === "success" ? "text-emerald-400 bg-emerald-950/20 border border-emerald-500/20" :
                      log.type === "error" ? "text-pink-400 bg-pink-950/20 border border-pink-500/20" :
                      log.type === "system" ? "text-purple-400 bg-purple-950/20 border border-purple-500/20" :
                      "text-cyan-400 bg-cyan-950/20 border border-cyan-500/20"
                    }`}>
                      {log.type}
                    </span>
                    <span className={`flex-1 break-all ${
                      log.type === "success" ? "text-[#39ff14]" :
                      log.type === "error" ? "text-pink-400" :
                      log.type === "system" ? "text-purple-300" :
                      "text-gray-300"
                    }`}>
                      {log.text}
                    </span>
                  </div>
                ))
              )}
            </div>
          </div>

        </section>

      </main>

      {/* FOOTER BAR BRAND */}
      <footer className="border-t border-gray-950 bg-black/60 py-3 px-4 text-center text-[10px] text-gray-600 font-sans tracking-wide">
        <p>&copy; 2026 LEONIDA CYBER-NETWORKS LLC. ALL ENCRYPTED LINKS ROUTED PRIVATELY. INTEL SECURED.</p>
        <p className="mt-0.5 text-cyan-500/40">"GET THE MEMORY DUMPS. SECURE THE LEDGER. ERASE PREVIOUS LIFELINES."</p>
      </footer>

      {/* LIGHTMODAL: REFERENCE COMMAND INDEX MANUAL DIALOG */}
      {showReference && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-fade-in text-gray-200">
          <div className="border border-cyan-400/40 rounded-xl bg-[#090b0e] shadow-2xl max-w-2xl w-full max-h-[85vh] flex flex-col overflow-hidden relative">
            <div className="absolute top-0 left-0 w-full h-[3px] bg-gradient-to-r from-cyan-400 via-purple-500 to-pink-500" />
            
            {/* Header */}
            <div className="p-4 border-b border-gray-800 flex items-center justify-between">
              <div>
                <h3 className="font-sans font-black text-base text-white tracking-widest uppercase">
                  VICE CYBER COMMAND DIRECTORY
                </h3>
                <p className="text-[10px] text-gray-500 uppercase tracking-widest">Master offline cyber-warfare manual index </p>
              </div>
              <button
                onClick={() => {
                  setShowReference(false);
                  playSynthSound("tick");
                }}
                className="py-1 px-2.5 rounded bg-gray-900 border border-gray-800 text-gray-400 hover:text-white text-xs"
              >
                Close (ESC)
              </button>
            </div>

            {/* Quick Search */}
            <div className="p-3 bg-black/60 border-b border-gray-900 flex items-center gap-2">
              <Search className="w-4 h-4 text-cyan-400" />
              <input 
                type="text" 
                placeholder="Search commands, tools, flags, or categories..." 
                value={searchReference}
                onChange={(e) => setSearchReference(e.target.value)}
                className="bg-transparent border-none outline-none focus:ring-0 text-sm flex-1 text-white placeholder-gray-600"
              />
            </div>

            {/* List */}
            <div className="flex-1 overflow-y-auto p-4 space-y-3 scrollbar-thin">
              {tasks
                .filter(item => 
                  item.command.toLowerCase().includes(searchReference.toLowerCase()) ||
                  item.objective.toLowerCase().includes(searchReference.toLowerCase()) ||
                  item.category.toLowerCase().includes(searchReference.toLowerCase())
                )
                .map((item) => (
                  <div key={item.id} className="p-3 rounded-lg border border-gray-800 bg-black/40 hover:border-cyan-500/20 transition flex flex-col gap-2">
                    <div className="flex items-center justify-between">
                      <span className="text-[11px] font-bold text-cyan-400 uppercase tracking-wider">{item.category}</span>
                      <span className="text-[9px] uppercase font-bold text-gray-500 bg-gray-900 border border-gray-800 px-1.5 py-0.2 rounded">Points: {item.points}</span>
                    </div>
                    <div>
                      <p className="text-xs text-gray-300 font-sans leading-relaxed mb-2 font-medium">{item.objective}</p>
                      <div className="flex justify-between items-center bg-[#07080b] p-2 rounded border border-gray-900 font-mono text-xs text-[#39ff14] select-all">
                        <span>{item.command}</span>
                        <span className="text-[9px] uppercase tracking-widest font-sans text-cyan-500 font-light select-none">Double Click to Select</span>
                      </div>
                    </div>
                  </div>
                ))}
            </div>

            {/* Bottom info strip */}
            <div className="p-3 bg-gray-950 border-t border-gray-900 text-center text-[10px] text-gray-500 font-sans">
              Referencing total {tasks.length} active high-intensity cybersecurity targets.
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
