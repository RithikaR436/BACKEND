import { BrowserRouter, Route, Routes } from "react-router-dom";
import CompletionOverlay from "./components/CompletionOverlay";
import Navbar from "./components/Navbar";
import SpaceBackground from "./components/SpaceBackground";
import { useMissionProgress } from "./hooks/useMissionProgress";
import AchievementsPage from "./pages/AchievementsPage";
import DashboardPage from "./pages/DashboardPage";
import MissionPreviewPage from "./pages/MissionPreviewPage";
import MissionsPage from "./pages/MissionsPage";

const App = () => {
  const {
    completedIds,
    completedCount,
    pendingCount,
    totalCount,
    progressPercent,
    streak,
    totalXp,
    rank,
    activities,
    celebration,
    clearCelebration,
    toggleMissionComplete,
    logActivity,
    resetProgress,
  } = useMissionProgress();

  return (
    <BrowserRouter>
      <div className="relative min-h-screen flex flex-col">
        <SpaceBackground />

        <div className="relative z-10 flex flex-col min-h-screen">
          <Navbar totalXp={totalXp} rank={rank} />

          <main className="flex-1 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
            <Routes>
              <Route
                path="/"
                element={
                  <DashboardPage
                    completedIds={completedIds}
                    completedCount={completedCount}
                    pendingCount={pendingCount}
                    totalCount={totalCount}
                    progressPercent={progressPercent}
                    streak={streak}
                    totalXp={totalXp}
                    rank={rank}
                    activities={activities}
                  />
                }
              />
              <Route
                path="/missions"
                element={<MissionsPage completedIds={completedIds} />}
              />
              <Route
                path="/mission/:id"
                element={
                  <MissionPreviewPage
                    completedIds={completedIds}
                    onToggleComplete={toggleMissionComplete}
                    onLogLaunch={logActivity}
                  />
                }
              />
              <Route
                path="/achievements"
                element={
                  <AchievementsPage
                    completedIds={completedIds}
                    totalXp={totalXp}
                    rank={rank}
                    activities={activities}
                    onResetProgress={resetProgress}
                  />
                }
              />
              <Route
                path="*"
                element={
                  <DashboardPage
                    completedIds={completedIds}
                    completedCount={completedCount}
                    pendingCount={pendingCount}
                    totalCount={totalCount}
                    progressPercent={progressPercent}
                    streak={streak}
                    totalXp={totalXp}
                    rank={rank}
                    activities={activities}
                  />
                }
              />
            </Routes>
          </main>

          <footer className="border-t border-violet-200/70 bg-white/55 backdrop-blur-md py-5 px-4 text-center text-[11px] font-mono-tech text-slate-500">
            DEVVERSE – React Mission Control · All 11 React DAY tasks &amp; sub-tasks unified in one interactive workspace
          </footer>
        </div>

        <CompletionOverlay event={celebration} onClose={clearCelebration} />
      </div>
    </BrowserRouter>
  );
};

export default App;
