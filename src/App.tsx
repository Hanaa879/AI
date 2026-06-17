import { useState, useCallback } from "react";
import AtmosphereCanvas from "./components/AtmosphereCanvas";
import {
  Snowflake,
  Wind,
  Sun,
  Moon,
  RefreshCw,
  Info,
  Activity,
} from "lucide-react";

export default function App() {
  const [theme, setTheme] = useState<"light" | "dark">("light");

  // Triggers that increment to tell the Canvas to start a 5s session
  const [snowflakeTrigger, setSnowflakeTrigger] = useState(0);
  const [balloonTrigger, setBalloonTrigger] = useState(0);

  // States synchronized from the AtmosphereCanvas simulation callback
  const [status, setStatus] = useState({
    snowActive: false,
    balloonActive: false,
    snowRemaining: 0.0,
    balloonRemaining: 0.0,
    particleCount: 0,
  });

  // Handle updates coming straight from the Canvas animation loop
  const handleStatusUpdate = useCallback(
    (newStatus: {
      snowActive: boolean;
      balloonActive: boolean;
      snowRemaining: number;
      balloonRemaining: number;
      particleCount: number;
    }) => {
      setStatus(newStatus);
    },
    []
  );

  // Triggers the snowflake session
  const handleTriggerSnowflakes = () => {
    setSnowflakeTrigger((prev) => prev + 1);
  };

  // Triggers the balloon session
  const handleTriggerBalloons = () => {
    setBalloonTrigger((prev) => prev + 1);
  };

  // Resets particles and cleans the environment
  const handleClearChamber = () => {
    // Resetting trigger signals
    setSnowflakeTrigger(0);
    setBalloonTrigger(0);
    // Unmounting/remounting is a simple clean way, but we can also trigger a reset by passing 0.
    // To instantly purge existing particles inside the canvas ref,
    // the user can click this and we'll reload triggers or set state which causes recreation
    window.location.reload();
  };

  return (
    <div
      className={`relative min-h-screen w-full transition-all duration-700 ease-in-out font-sans overflow-hidden select-none ${
        theme === "light"
          ? "bg-gradient-to-br from-slate-100 via-slate-50 to-slate-200 text-slate-800"
          : "bg-gradient-to-br from-[#0F172A] via-[#1E293B] to-[#0F172A] text-slate-100"
      }`}
    >
      {/* Background Interactive Canvas Particle Layer */}
      <AtmosphereCanvas
        snowflakeTrigger={snowflakeTrigger}
        balloonTrigger={balloonTrigger}
        theme={theme}
        onStatusUpdate={handleStatusUpdate}
      />

      {/* Decorative high-contrast radial gradients for background styling */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div
          className={`absolute top-0 right-1/4 w-[500px] h-[500px] rounded-full filter blur-[120px] opacity-15 transition-all duration-700 ${
            theme === "light" ? "bg-sky-200" : "bg-sky-950/40"
          }`}
        />
        <div
          className={`absolute bottom-0 left-1/4 w-[500px] h-[500px] rounded-full filter blur-[120px] opacity-15 transition-all duration-700 ${
            theme === "light" ? "bg-rose-200" : "bg-purple-950/40"
          }`}
        />
      </div>

      {/* Primary Layout Wrapper */}
      <div className="relative z-20 flex flex-col items-center justify-between min-h-screen px-4 py-8 md:py-16">
        
        {/* Upper Header Brand / Segmented Theme Selector */}
        <header className="w-full max-w-4xl flex flex-col sm:flex-row items-center justify-between gap-4 pb-4">
          <div className="text-center sm:text-left">
            <div className="flex items-center justify-center sm:justify-start gap-2 mb-1">
              <span className={`inline-block w-2 h-2 rounded-full bg-emerald-500 animate-pulse`} />
              <span className="font-mono text-[10px] font-bold tracking-widest uppercase opacity-70">
                Atmosphere Modality OS
              </span>
            </div>
            <h1 className="font-display text-xl font-light text-slate-900 dark:text-white tracking-widest">
              WORKSPACE AMBIANCE
            </h1>
          </div>

          {/* Premium theme toggle switch (Frosted Glass style) */}
          <div className="flex items-center gap-1.5 p-1 rounded-2xl bg-white/20 dark:bg-slate-950/20 backdrop-blur-md border border-white/30 dark:border-slate-800/20 shadow-sm">
            <button
              onClick={() => setTheme("light")}
              className={`flex items-center gap-1.5 px-4 py-1.5 rounded-xl text-xs font-semibold tracking-wide transition-all duration-300 ${
                theme === "light"
                  ? "bg-slate-900 text-white shadow-md shadow-slate-900/10"
                  : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200"
              }`}
            >
              <Sun className="w-3.5 h-3.5" />
              Satin Light
            </button>
            <button
              onClick={() => setTheme("dark")}
              className={`flex items-center gap-1.5 px-4 py-1.5 rounded-xl text-xs font-semibold tracking-wide transition-all duration-300 ${
                theme === "dark"
                  ? "bg-white text-slate-900 shadow-md shadow-white/10"
                  : "text-slate-500 hover:text-slate-800 dark:hover:text-slate-200"
              }`}
            >
              <Moon className="w-3.5 h-3.5" />
              Midnight Frost
            </button>
          </div>
        </header>

        {/* Central Display Console Layout - Center Card */}
        <main className="w-full max-w-xl my-auto py-8">
          <div
            className={`w-full rounded-[40px] border transition-all duration-500 shadow-[0_32px_64px_-12px_rgba(0,0,0,0.06)] dark:shadow-[0_32px_64px_-12px_rgba(0,0,0,0.5)] p-8 md:p-12 backdrop-blur-3xl ${
              theme === "light"
                ? "bg-white/30 border-white/40 shadow-slate-200/50"
                : "bg-slate-900/20 border-white/10 shadow-black/40"
            }`}
          >
            {/* Header Content of Card */}
            <div className="text-center mb-10 pb-2">
              <div className="inline-block px-3 py-1 mb-6 rounded-md bg-slate-900 dark:bg-white text-white dark:text-slate-900 text-[10px] font-black tracking-[0.3em] uppercase">
                EXECUTIVE SUITE
              </div>
              <h2 className="font-display text-4xl font-light text-slate-900 dark:text-white tracking-tight mb-3">
                Interface Modality
              </h2>
              <p className="text-slate-500 dark:text-slate-400 text-sm font-medium leading-relaxed max-w-sm mx-auto">
                Select an environmental parameter to adjust the current visual workspace ambiance.
              </p>
            </div>

            {/* Quick Action Buttons */}
            <div className="flex flex-col gap-4">
              
              {/* TRIGGER A: SNOWFLAKES */}
              <div className="relative">
                {status.snowActive ? (
                  <button
                    id="trigger-snowflakes-btn"
                    disabled
                    className="w-full h-16 bg-sky-900/20 dark:bg-sky-500/10 border border-sky-300/35 text-sky-600 dark:text-sky-300 rounded-2xl font-semibold flex items-center justify-between px-6 cursor-not-allowed transition-all duration-300"
                  >
                    <div className="flex items-center gap-3">
                      <Snowflake className="w-5 h-5 animate-[spin_4s_linear_infinite]" />
                      <span className="font-sans uppercase text-xs tracking-wider font-bold">Snowflakes Falling...</span>
                    </div>
                    <span className="font-mono text-xs font-bold tracking-wider">
                      {status.snowRemaining.toFixed(1)}s
                    </span>
                  </button>
                ) : (
                  <button
                    id="trigger-snowflakes-btn"
                    onClick={handleTriggerSnowflakes}
                    className="w-full h-16 bg-slate-900 hover:bg-slate-800 dark:bg-white dark:hover:bg-slate-100 text-white dark:text-slate-900 rounded-2xl font-semibold transition-all active:scale-[0.98] shadow-xl shadow-slate-900/10 dark:shadow-none flex items-center justify-between px-6"
                  >
                    <div className="flex items-center gap-3">
                      <Snowflake className="w-5 h-5" />
                      <span className="font-sans uppercase text-xs tracking-wider font-bold">Snowflakes</span>
                    </div>
                    <span className="text-[10px] font-mono tracking-widest opacity-60 uppercase font-black">Medium Size</span>
                  </button>
                )}
                
                {/* Embedded sleek progress timeline */}
                {status.snowActive && (
                  <div className="absolute bottom-0 left-4 right-4 h-[3px] bg-sky-300/20 dark:bg-sky-500/20 rounded-full overflow-hidden">
                    <div
                      className="bg-sky-500 h-full transition-all duration-100 ease-linear"
                      style={{
                        width: `${(status.snowRemaining / 5.0) * 100}%`,
                      }}
                    />
                  </div>
                )}
              </div>

              {/* TRIGGER B: BALLOONS */}
              <div className="relative">
                {status.balloonActive ? (
                  <button
                    id="trigger-balloons-btn"
                    disabled
                    className="w-full h-16 bg-rose-900/20 dark:bg-rose-500/10 border border-rose-300/35 text-rose-600 dark:text-rose-300 rounded-2xl font-semibold flex items-center justify-between px-6 cursor-not-allowed transition-all duration-300"
                  >
                    <div className="flex items-center gap-3">
                      <Wind className="w-5 h-5 animate-bounce" />
                      <span className="font-sans uppercase text-xs tracking-wider font-bold">Balloons Floating...</span>
                    </div>
                    <span className="font-mono text-xs font-bold tracking-wider">
                      {status.balloonRemaining.toFixed(1)}s
                    </span>
                  </button>
                ) : (
                  <button
                    id="trigger-balloons-btn"
                    onClick={handleTriggerBalloons}
                    className="w-full h-16 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700/50 hover:bg-slate-50 dark:hover:bg-slate-700 text-slate-900 dark:text-slate-100 rounded-2xl font-semibold transition-all active:scale-[0.98] shadow-sm flex items-center justify-between px-6"
                  >
                    <div className="flex items-center gap-3">
                      <Wind className="w-5 h-5 text-slate-400 dark:text-slate-500" />
                      <span className="font-sans uppercase text-xs tracking-wider font-bold">Balloons</span>
                    </div>
                    <span className="text-[10px] font-mono tracking-widest opacity-60 uppercase font-black">Rising Orbs</span>
                  </button>
                )}

                {/* Embedded sleek progress timeline */}
                {status.balloonActive && (
                  <div className="absolute bottom-0 left-4 right-4 h-[3px] bg-rose-300/20 dark:bg-rose-500/20 rounded-full overflow-hidden">
                    <div
                      className="bg-rose-400 h-full transition-all duration-100 ease-linear"
                      style={{
                        width: `${(status.balloonRemaining / 5.0) * 100}%`,
                      }}
                    />
                  </div>
                )}
              </div>

            </div>

            {/* Dynamic Telemetry Deck nested beautifully in the card */}
            <div className="mt-8 pt-6 border-t border-slate-200/20 dark:border-slate-800/10">
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-white/10 dark:bg-black/10 rounded-xl p-3 text-center border border-white/20 dark:border-slate-800/10">
                  <span className="block text-[9px] font-mono tracking-wider opacity-60 uppercase mb-0.5">
                    Rendered Particles
                  </span>
                  <span className="font-mono text-sm font-bold">
                    {status.particleCount} <span className="text-[10px] font-normal opacity-50">Units</span>
                  </span>
                </div>
                <div className="bg-white/10 dark:bg-black/10 rounded-xl p-3 text-center border border-white/20 dark:border-slate-800/10">
                  <span className="block text-[9px] font-mono tracking-wider opacity-60 uppercase mb-0.5">
                    Simulation Ambiance
                  </span>
                  <span className="font-mono text-sm font-bold">
                    {status.snowActive || status.balloonActive ? "Dynamic" : "Quiescent"}
                  </span>
                </div>
              </div>
            </div>

            {/* Layout Bottom Indicators exactly mimicking the executive template style */}
            <div className="mt-10 flex items-center justify-between px-2 pt-2 border-t border-slate-200/15 dark:border-slate-800/10">
              <div className="flex items-center gap-2">
                <div className={`w-1.5 h-1.5 rounded-full transition-all duration-500 ${
                  status.snowActive || status.balloonActive ? "bg-emerald-500 animate-pulse" : "bg-blue-500"
                }`} />
                <span className="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest">
                  {status.snowActive || status.balloonActive ? "STATUS: SIMULATING" : "STATUS: NOMINAL"}
                </span>
              </div>
              <div className="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest">
                Ref: 29.04-Z
              </div>
            </div>

          </div>
        </main>

        {/* Quick chamber reset control inside a minimalist frosted deck */}
        <div className="flex flex-col items-center gap-4">
          <button
            onClick={handleClearChamber}
            className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-white/20 dark:bg-slate-900/10 hover:bg-white/40 dark:hover:bg-slate-900/25 border border-white/30 dark:border-slate-800/20 text-slate-600 dark:text-slate-400 dark:hover:text-slate-200 text-xs font-mono tracking-wider uppercase transition-all duration-300"
          >
            <RefreshCw className="w-3 h-3" />
            Clear Environment
          </button>

          {/* Minimal Footer Info */}
          <footer className="max-w-md text-[11px] font-sans font-medium text-slate-400 dark:text-slate-500 text-center leading-relaxed">
            Atmospheric manifestations exist for exactly 5 seconds. Rendered crystals and satin orbs fade off-screen gracefully.
          </footer>
        </div>

      </div>
    </div>
  );
}
