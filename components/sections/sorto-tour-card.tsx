"use client";

import Image from "next/image";
import { useEffect, useMemo, useRef, useState } from "react";

type Hotspot = {
  x: number;
  y: number;
  title: string;
  line: string;
};

type TourPage = {
  key: string;
  label: string;
  image: string;
  hotspots: Hotspot[];
};

const TOUR_PAGES: TourPage[] = [
  {
    key: "dashboard",
    label: "Dashboard",
    image: "/images/sorto-tour/sorto-dashboard-real.png",
    hotspots: [
      {
        x: 39,
        y: 16,
        title: "Live status",
        line: "This status card shows whether SortoAI is active, how many folders are being watched, and if anything needs review.",
      },
      {
        x: 61,
        y: 16,
        title: "Run Full Scan",
        line: "Run Full Scan rescans every watched folder in one go and refreshes the latest results across the dashboard.",
      },
      {
        x: 39,
        y: 35,
        title: "Key stats",
        line: "These tiles show live totals for organised files, duplicates found, reclaimed space, and active rules.",
      },
      {
        x: 35,
        y: 59,
        title: "Recent activity",
        line: "Recent Activity lists the latest scans, previews, approvals, and other actions so users can see what just happened.",
      },
      {
        x: 57,
        y: 59,
        title: "Quick actions",
        line: "Quick Actions opens the main tools directly, including Organiser, Duplicate Detector, Cleanup, and Audit Log.",
      },
      {
        x: 87,
        y: 42,
        title: "AI assistant",
        line: "This AI assistant can answer questions about almost anything in SortoAI while the user stays on the same page.",
      },
    ],
  },
  {
    key: "organizer",
    label: "File Organiser",
    image: "/images/sorto-tour/sorto-organizer-real.png",
    hotspots: [
      {
        x: 28,
        y: 13,
        title: "Folder picker",
        line: "This folder picker shows which location is being organised and lets the user choose a different folder to scan.",
      },
      {
        x: 52,
        y: 13,
        title: "Preview mode",
        line: "Preview mode keeps SortoAI in a safe dry run so users can review suggested moves before applying them.",
      },
      {
        x: 64,
        y: 13,
        title: "Scan folder",
        line: "Scan Folder analyses the selected location and builds an organisation plan based on what it finds.",
      },
      {
        x: 42,
        y: 30,
        title: "Ready state",
        line: "This main workspace shows when the folder is ready, where results will appear, and what happens next.",
      },
      {
        x: 42,
        y: 39,
        title: "Approval-first flow",
        line: "The organiser results appear here for review so users can approve, undo, or adjust suggested file moves.",
      },
      {
        x: 87,
        y: 42,
        title: "AI assistant",
        line: "This AI assistant explains the organiser screen and helps users decide what to do next without leaving the workflow.",
      },
    ],
  },
  {
    key: "rules",
    label: "Rules Manager",
    image: "/images/sorto-tour/sorto-rules-real.png",
    hotspots: [
      {
        x: 39,
        y: 14,
        title: "Automation totals",
        line: "These totals show how many rules exist, how many are active, and how often they have matched files.",
      },
      {
        x: 69,
        y: 20,
        title: "New rule",
        line: "New Rule opens the setup flow for creating another filing rule with its own trigger and destination.",
      },
      {
        x: 34,
        y: 33,
        title: "Rule details",
        line: "This list shows each rule name, the keywords or file types it looks for, and the folder it sends matching files to.",
      },
      {
        x: 67,
        y: 33,
        title: "Rule actions",
        line: "These row actions let users view, edit, or remove a rule directly from the list.",
      },
      {
        x: 39,
        y: 80,
        title: "Priority order",
        line: "Rules are processed in priority order, so higher rules take precedence when more than one could match a file.",
      },
      {
        x: 87,
        y: 42,
        title: "AI assistant",
        line: "This smart AI assistant can explain rules, suggest setups, and answer almost anything users need inside SortoAI.",
      },
    ],
  },
  {
    key: "assistant",
    label: "AI Assistant",
    image: "/images/sorto-tour/sorto-assistant-real.png",
    hotspots: [
      {
        x: 40,
        y: 16,
        title: "Assistant overview",
        line: "This header explains what the assistant can help with across files, folders, scans, rules, cleanup, and more.",
      },
      {
        x: 40,
        y: 24,
        title: "Prompt suggestions",
        line: "These prompt buttons give users ready-made questions they can click to get help straight away.",
      },
      {
        x: 35,
        y: 54,
        title: "Conversation area",
        line: "The conversation area shows answers, follow-up guidance, and task-specific help based on the current product context.",
      },
      {
        x: 39,
        y: 91,
        title: "Ask box",
        line: "The ask box lets users type questions about almost any part of SortoAI in plain English.",
      },
      {
        x: 79,
        y: 4,
        title: "Open assistant",
        line: "Ask SortoAI opens the assistant from the top bar so guided help is always one click away.",
      },
      {
        x: 87,
        y: 42,
        title: "Smart side assistant",
        line: "This side panel is a smart assistant that can answer almost anything in the program while users keep working.",
      },
    ],
  },
  {
    key: "duplicates",
    label: "Duplicate Detector",
    image: "/images/sorto-tour/sorto-duplicates-real.png",
    hotspots: [
      {
        x: 39,
        y: 14,
        title: "Duplicate overview",
        line: "These summary cards show how many duplicate groups were found, how many files are involved, and how much space can be saved.",
      },
      {
        x: 26,
        y: 24,
        title: "Folder scope",
        line: "This folder selector lets users choose exactly where the duplicate scan should run.",
      },
      {
        x: 38,
        y: 24,
        title: "Start scan",
        line: "Start Scan checks the chosen folder for matching files and builds duplicate groups to review.",
      },
      {
        x: 40,
        y: 35,
        title: "Safe removal notice",
        line: "This notice explains that duplicates are sent through AI Trash, so removals stay reviewable and recoverable.",
      },
      {
        x: 42,
        y: 51,
        title: "Results area",
        line: "Duplicate groups appear here with recommendations on what to keep and what can be removed.",
      },
      {
        x: 87,
        y: 42,
        title: "AI assistant",
        line: "This AI assistant can explain duplicate results and guide users through the safest next step.",
      },
    ],
  },
  {
    key: "cleanup",
    label: "Cleanup Engine",
    image: "/images/sorto-tour/sorto-cleanup-real.png",
    hotspots: [
      {
        x: 39,
        y: 14,
        title: "Cleanup totals",
        line: "These totals show how much junk was found, how many items are involved, and how much space can be reclaimed.",
      },
      {
        x: 25,
        y: 24,
        title: "Folder scope",
        line: "This folder selector chooses where the cleanup scan should run.",
      },
      {
        x: 38,
        y: 24,
        title: "Detect junk",
        line: "Detect Junk scans the selected folder for old files and removable clutter without deleting anything immediately.",
      },
      {
        x: 40,
        y: 34,
        title: "Safety note",
        line: "This notice explains that cleaned files can still be restored before anything is permanently deleted.",
      },
      {
        x: 57,
        y: 44,
        title: "AI Trash controls",
        line: "AI Trash stores removed items temporarily and gives users clear restore or empty actions.",
      },
      {
        x: 41,
        y: 82,
        title: "Cleanup targets",
        line: "Cleanup Targets lists the categories and files available for review before cleanup is approved.",
      },
    ],
  },
  {
    key: "applications",
    label: "Applications",
    image: "/images/sorto-tour/sorto-applications-real.png",
    hotspots: [
      {
        x: 40,
        y: 16,
        title: "Applications overview",
        line: "This overview explains that the Applications section is for safe, read-only inspection of installed apps and support files.",
      },
      {
        x: 67,
        y: 16,
        title: "Refresh apps",
        line: "Refresh Apps rescans the machine and updates the installed application list.",
      },
      {
        x: 42,
        y: 29,
        title: "App totals",
        line: "These counters show how many installed, system, user, and support items SortoAI has found.",
      },
      {
        x: 24,
        y: 47,
        title: "Library filters",
        line: "These filters narrow the library by app type so users can find the right section faster.",
      },
      {
        x: 24,
        y: 58,
        title: "Search bar",
        line: "Search lets users find a specific app by name, bundle ID, or executable.",
      },
      {
        x: 57,
        y: 60,
        title: "Detail area",
        line: "The detail panel shows the selected app information and related support files in one place.",
      },
    ],
  },
  {
    key: "audit",
    label: "Audit Log",
    image: "/images/sorto-tour/sorto-audit-real.png",
    hotspots: [
      {
        x: 40,
        y: 14,
        title: "Audit notice",
        line: "This notice explains where audit logs are stored and reminds users that exports can be generated when needed.",
      },
      {
        x: 39,
        y: 23,
        title: "Activity totals",
        line: "These totals summarise actions, successes, warnings, and files processed today.",
      },
      {
        x: 43,
        y: 31,
        title: "Search and tabs",
        line: "The search bar and quick tabs filter the audit history by file, action type, or workflow.",
      },
      {
        x: 26,
        y: 36,
        title: "Status filter",
        line: "This filter narrows the log to specific outcomes such as previews, moves, deletions, or undos.",
      },
      {
        x: 69,
        y: 36,
        title: "Export CSV",
        line: "Export CSV downloads the audit history as a shareable report for reviews or records.",
      },
      {
        x: 42,
        y: 59,
        title: "Audit table",
        line: "The table lists each event with its source, destination, rule or category, and final status.",
      },
    ],
  },
  {
    key: "settings",
    label: "Settings",
    image: "/images/sorto-tour/sorto-settings-real.png",
    hotspots: [
      {
        x: 79,
        y: 4,
        title: "Save changes",
        line: "Save Changes applies any updated preferences so the new settings take effect.",
      },
      {
        x: 17,
        y: 28,
        title: "Settings menu",
        line: "This menu opens each setup area, including AI, rules, schedule, notifications, integrations, and security.",
      },
      {
        x: 45,
        y: 22,
        title: "Watch folders",
        line: "Watch Folders shows which locations SortoAI monitors and lets users manage what stays under control.",
      },
      {
        x: 34,
        y: 57,
        title: "Add folder",
        line: "Add Folder lets users bring another location into SortoAI's watch list.",
      },
      {
        x: 62,
        y: 72,
        title: "Approval setting",
        line: "This toggle turns approval mode on or off for file moves before changes are applied.",
      },
      {
        x: 62,
        y: 84,
        title: "Safety toggles",
        line: "These switches control preview-first behaviour and undo history so the workflow stays safe and reversible.",
      },
    ],
  },
];

const AUTO_ADVANCE_DELAY_MS = 2800;

export function SortoTourCard() {
  const [activePageIndex, setActivePageIndex] = useState(0);
  const [activeHotspotIndex, setActiveHotspotIndex] = useState<number | null>(null);
  const [isAutoAdvancing, setIsAutoAdvancing] = useState(false);
  const [viewedHotspots, setViewedHotspots] = useState<boolean[][]>(() =>
    TOUR_PAGES.map((page) => page.hotspots.map(() => false)),
  );

  const autoAdvanceTimerRef = useRef<number | null>(null);
  const lastPageIndex = TOUR_PAGES.length - 1;
  const activePage = TOUR_PAGES[activePageIndex];
  const activePageViewedHotspots = viewedHotspots[activePageIndex];
  const viewedCount = activePageViewedHotspots.filter(Boolean).length;
  const isPageComplete = viewedCount === activePage.hotspots.length;

  const clearAutoAdvance = () => {
    if (autoAdvanceTimerRef.current !== null) {
      window.clearTimeout(autoAdvanceTimerRef.current);
      autoAdvanceTimerRef.current = null;
    }
  };

  useEffect(() => {
    return () => {
      if (autoAdvanceTimerRef.current !== null) {
        window.clearTimeout(autoAdvanceTimerRef.current);
      }
    };
  }, []);

  const hint = useMemo(() => {
    if (isPageComplete && activePageIndex === lastPageIndex) {
      return {
        badge: "Done",
        line: "You have reached the final screen of the SortoAI walkthrough.",
      };
    }

    if (isAutoAdvancing) {
      return {
        badge: "Complete",
        line: "All points viewed. Opening the next screen now.",
      };
    }

    if (activeHotspotIndex !== null) {
      return {
        badge: `Point ${activeHotspotIndex + 1}`,
        line: activePage.hotspots[activeHotspotIndex].line,
      };
    }

    if (viewedCount === 0) {
      return {
        badge: "Start",
        line: "Click the numbered points to explore this screen.",
      };
    }

    if (isPageComplete) {
      return {
        badge: "Complete",
        line: "All points on this screen have been viewed.",
      };
    }

    return {
      badge: "Resume",
      line: "Pick any remaining point to continue this screen.",
    };
  }, [activeHotspotIndex, activePage, activePageIndex, isAutoAdvancing, isPageComplete, lastPageIndex, viewedCount]);

  const goToPage = (pageIndex: number) => {
    clearAutoAdvance();
    setIsAutoAdvancing(false);
    setActivePageIndex(Math.max(0, Math.min(pageIndex, lastPageIndex)));
    setActiveHotspotIndex(null);
  };

  const handleHotspotClick = (hotspotIndex: number) => {
    clearAutoAdvance();
    setIsAutoAdvancing(false);
    setActiveHotspotIndex(hotspotIndex);

    const nextViewedCount = activePageViewedHotspots[hotspotIndex] ? viewedCount : viewedCount + 1;
    const hasCompletedPage = nextViewedCount === activePage.hotspots.length;

    setViewedHotspots((current) =>
      current.map((pageHotspots, pageIndex) => {
        if (pageIndex !== activePageIndex || pageHotspots[hotspotIndex]) {
          return pageHotspots;
        }

        const nextHotspots = [...pageHotspots];
        nextHotspots[hotspotIndex] = true;
        return nextHotspots;
      }),
    );

    if (!hasCompletedPage) {
      return;
    }

    if (activePageIndex === lastPageIndex) {
      return;
    }

    setIsAutoAdvancing(true);
    autoAdvanceTimerRef.current = window.setTimeout(() => {
      autoAdvanceTimerRef.current = null;
      setIsAutoAdvancing(false);
      setActivePageIndex((current) => Math.min(current + 1, lastPageIndex));
      setActiveHotspotIndex(null);
    }, AUTO_ADVANCE_DELAY_MS);
  };

  return (
    <div className="section-frame w-full overflow-hidden rounded-[2rem] border border-white/10 bg-[linear-gradient(180deg,rgba(8,14,26,0.98),rgba(5,10,20,0.94))] p-3 shadow-glow sm:p-4 lg:p-5">
      <div
        className="overflow-hidden rounded-[1.6rem] border border-white/10 p-4 sm:p-5"
        style={{
          background:
            "radial-gradient(circle at top left, rgba(0, 214, 255, 0.16), transparent 30%), radial-gradient(circle at right center, rgba(124, 238, 255, 0.12), transparent 30%), linear-gradient(180deg, rgba(9, 16, 30, 0.98), rgba(6, 11, 22, 0.96))",
        }}
      >
        <div className="flex flex-col gap-4 border-b border-white/8 pb-4 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <p className="text-[0.68rem] font-semibold uppercase tracking-[0.32em] text-accent">
              Interactive Tour
            </p>
            <h3 className="mt-3 font-display text-2xl font-semibold tracking-tight text-white sm:text-[2rem]">
              SortoAI screens, shown in-context
            </h3>
            <p className="mt-3 max-w-2xl text-sm leading-7 text-mute sm:text-base">
              Click each numbered hotspot to walk through the real product flow.
            </p>
          </div>

          <div className="flex gap-2 sm:shrink-0">
            <button
              type="button"
              onClick={() => goToPage(activePageIndex - 1)}
              disabled={activePageIndex === 0}
              className="min-h-11 rounded-full border border-white/12 bg-white/[0.04] px-4 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:border-white/25 disabled:cursor-not-allowed disabled:opacity-40"
              aria-label="Previous tour screen"
            >
              Back
            </button>
            <button
              type="button"
              onClick={() => goToPage(activePageIndex + 1)}
              disabled={activePageIndex === lastPageIndex}
              className="min-h-11 rounded-full bg-[linear-gradient(135deg,rgba(0,214,255,1),rgba(124,238,255,1))] px-4 text-sm font-semibold text-slate-950 transition hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-50"
              aria-label="Next tour screen"
            >
              Next
            </button>
          </div>
        </div>

        <div className="relative mt-4 overflow-hidden rounded-[1.4rem] border border-white/10 bg-slate-950/70 shadow-[0_26px_70px_rgba(0,0,0,0.38)]">
          <div className="relative h-[18.5rem] sm:h-[23.5rem] lg:h-[27rem] xl:h-[30rem]">
            <Image
              key={activePage.key}
              src={activePage.image}
              alt={`${activePage.label} screenshot`}
              fill
              sizes="100vw"
              className="object-cover object-top"
              priority={activePageIndex === 0}
              unoptimized
            />

            <div className="pointer-events-none absolute inset-x-3 top-3 flex flex-col gap-2 sm:inset-x-4 sm:flex-row sm:items-center sm:justify-between">
              <span className="inline-flex min-h-8 items-center rounded-full border border-white/10 bg-slate-950/70 px-3 text-[0.68rem] font-semibold uppercase tracking-[0.22em] text-white/85 backdrop-blur">
                {activePage.label} {activePageIndex + 1}/{TOUR_PAGES.length}
              </span>
              <span className="inline-flex min-h-8 items-center rounded-full border border-white/10 bg-slate-950/70 px-3 text-[0.68rem] font-semibold uppercase tracking-[0.22em] text-white/55 backdrop-blur">
                {viewedCount}/{activePage.hotspots.length} points viewed
              </span>
            </div>

            {activePage.hotspots.map((hotspot, hotspotIndex) => {
              const isViewed = activePageViewedHotspots[hotspotIndex];
              const isActive = activeHotspotIndex === hotspotIndex;

              return (
                <button
                  key={hotspot.title}
                  type="button"
                  onClick={() => handleHotspotClick(hotspotIndex)}
                  aria-label={hotspot.title}
                  title={hotspot.title}
                  className={[
                    "absolute flex h-8 w-8 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border text-sm font-semibold text-white shadow-[0_12px_28px_rgba(2,6,23,0.45)] transition duration-200 sm:h-9 sm:w-9",
                    isActive
                      ? "border-white/45 bg-[linear-gradient(135deg,rgba(0,214,255,1),rgba(124,238,255,1))] text-slate-950 shadow-[0_14px_34px_rgba(0,214,255,0.28)]"
                      : isViewed
                        ? "border-cyan-100/35 bg-[linear-gradient(135deg,rgba(12,148,136,0.96),rgba(0,214,255,0.96))]"
                        : "border-white/25 bg-slate-950/72 hover:scale-[1.05] hover:border-white/40",
                  ].join(" ")}
                  style={{ left: `${hotspot.x}%`, top: `${hotspot.y}%` }}
                >
                  {hotspotIndex + 1}
                </button>
              );
            })}

            <div className="pointer-events-none absolute inset-x-3 bottom-3 sm:inset-x-4 sm:bottom-4">
              <div className="flex flex-col gap-3 rounded-[1.15rem] border border-white/10 bg-slate-950/80 px-4 py-3 backdrop-blur sm:flex-row sm:items-center sm:gap-4">
                <span className="inline-flex min-h-8 items-center justify-center rounded-full bg-[linear-gradient(135deg,rgba(0,214,255,1),rgba(124,238,255,1))] px-3 text-[0.68rem] font-semibold uppercase tracking-[0.24em] text-slate-950">
                  {hint.badge}
                </span>
                <p className="text-sm leading-6 text-white/88 sm:text-[0.95rem]">
                  {hint.line}
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-4 flex flex-wrap items-center justify-center gap-2 sm:gap-3">
          {TOUR_PAGES.map((page, pageIndex) => (
            <button
              key={page.key}
              type="button"
              onClick={() => goToPage(pageIndex)}
              aria-label={`Open ${page.label}`}
              title={page.label}
              className={[
                "h-3 w-3 rounded-full transition duration-200",
                pageIndex === activePageIndex
                  ? "bg-[linear-gradient(135deg,rgba(0,214,255,1),rgba(124,238,255,1))] shadow-[0_0_0_6px_rgba(0,214,255,0.12)]"
                  : "bg-white/20 hover:scale-110 hover:bg-white/40",
              ].join(" ")}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
