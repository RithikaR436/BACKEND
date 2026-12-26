import { useCallback, useEffect, useMemo, useState } from "react";
import { MISSIONS, getDeveloperRank } from "../data/missions";

const STORAGE_KEY = "devverse_mission_state_v1";

const getTodayKey = () => new Date().toISOString().slice(0, 10);

const getDefaultState = () => ({
  completedIds: [],
  streak: 1,
  lastActiveDate: getTodayKey(),
  activities: [
    {
      id: "init-1",
      type: "system",
      text: "DEVVERSE Mission Control initialized — 11 React DAY missions online.",
      time: "System Ready",
    },
  ],
});

const loadState = () => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return getDefaultState();
    const parsed = JSON.parse(raw);
    return {
      completedIds: Array.isArray(parsed.completedIds) ? parsed.completedIds : [],
      streak: typeof parsed.streak === "number" ? parsed.streak : 1,
      lastActiveDate: parsed.lastActiveDate || getTodayKey(),
      activities: Array.isArray(parsed.activities) ? parsed.activities : [],
    };
  } catch {
    return getDefaultState();
  }
};

export const useMissionProgress = () => {
  const [state, setState] = useState(loadState);
  const [celebration, setCelebration] = useState(null);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota issues
    }
  }, [state]);

  const totalXp = useMemo(() => {
    return MISSIONS.reduce(
      (sum, m) => (state.completedIds.includes(m.id) ? sum + m.xp : sum),
      0
    );
  }, [state.completedIds]);

  const rank = useMemo(() => getDeveloperRank(totalXp), [totalXp]);
  const completedCount = state.completedIds.length;
  const totalCount = MISSIONS.length;
  const pendingCount = totalCount - completedCount;
  const progressPercent = totalCount > 0 ? (completedCount / totalCount) * 100 : 0;

  const logActivity = useCallback((type, text) => {
    setState((prev) => ({
      ...prev,
      activities: [
        {
          id: `${Date.now()}-${Math.random().toString(16).slice(2, 6)}`,
          type,
          text,
          time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
        },
        ...prev.activities,
      ].slice(0, 20),
    }));
  }, []);

  const toggleMissionComplete = useCallback((missionId) => {
    const mission = MISSIONS.find((m) => m.id === missionId);
    if (!mission) return;

    setState((prev) => {
      const alreadyDone = prev.completedIds.includes(missionId);
      const today = getTodayKey();
      const prevXp = MISSIONS.reduce(
        (sum, m) => (prev.completedIds.includes(m.id) ? sum + m.xp : sum),
        0
      );
      const prevRank = getDeveloperRank(prevXp);

      if (alreadyDone) {
        return {
          ...prev,
          completedIds: prev.completedIds.filter((id) => id !== missionId),
          activities: [
            {
              id: `${Date.now()}-undo`,
              type: "undo",
              text: `Marked ${mission.number} (${mission.day}: ${mission.title}) back to pending.`,
              time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
            },
            ...prev.activities,
          ].slice(0, 20),
        };
      }

      const nextIds = [...prev.completedIds, missionId];
      const nextXp = prevXp + mission.xp;
      const nextRank = getDeveloperRank(nextXp);

      // Compute streak increment if transitioning from a previous day
      let nextStreak = prev.streak || 1;
      if (prev.lastActiveDate !== today) {
        const prevDate = new Date(prev.lastActiveDate);
        const currDate = new Date(today);
        const diffDays = Math.round((currDate - prevDate) / (1000 * 60 * 60 * 24));
        nextStreak = diffDays === 1 ? nextStreak + 1 : 1;
      }

      // Queue celebration modal outside reducer safely via microtask
      queueMicrotask(() => {
        setCelebration({
          title: `${mission.day}: ${mission.title}`,
          xp: mission.xp,
          leveledUp: nextRank.level > prevRank.level,
          newRank: `Level ${nextRank.level} · ${nextRank.name}`,
        });
      });

      return {
        completedIds: nextIds,
        streak: nextStreak,
        lastActiveDate: today,
        activities: [
          {
            id: `${Date.now()}-done`,
            type: "complete",
            text: `Completed ${mission.number} (${mission.day}: ${mission.title}) · +${mission.xp} XP`,
            time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
          },
          ...prev.activities,
        ].slice(0, 20),
      };
    });
  }, []);

  const resetProgress = useCallback(() => {
    setState(getDefaultState());
  }, []);

  return {
    completedIds: state.completedIds,
    completedCount,
    pendingCount,
    totalCount,
    progressPercent,
    streak: state.streak,
    totalXp,
    rank,
    activities: state.activities,
    celebration,
    clearCelebration: () => setCelebration(null),
    toggleMissionComplete,
    logActivity,
    resetProgress,
  };
};
