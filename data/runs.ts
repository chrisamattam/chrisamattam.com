export type Run = {
  date: string;         // "2026-06-02"
  distanceKm: number;   // 5.01
  paceMinPerKm: string; // "6:31"  — pre-converted from sec/km
  durationMmSs: string; // "24:14" — activeDuration, pre-converted from ms
};

export type MonthSummary = {
  month: string;          // "June 2026"
  totalDistanceKm: number;
  medianPace: string;     // "6:54"
  runCount: number;
  totalTime: string;      // "3:30:36"
  runs: Run[];
};

// Agent-managed: updated monthly via Google Health takeout → AI agent → PR.
export const runsByMonth: MonthSummary[] = [
  {
    month: "July 2025",
    totalDistanceKm: 3.75,
    medianPace: "9:53",
    runCount: 1,
    totalTime: "37:06",
    runs: [
      { date: "2025-07-30", distanceKm: 3.75, paceMinPerKm: "9:53", durationMmSs: "37:06" },
    ],
  },
  {
    month: "September 2025",
    totalDistanceKm: 14.30,
    medianPace: "10:31",
    runCount: 3,
    totalTime: "2:41:44",
    runs: [
      { date: "2025-09-01", distanceKm: 6.46, paceMinPerKm: "14:12", durationMmSs: "1:31:36" },
      { date: "2025-09-13", distanceKm: 3.82, paceMinPerKm: "10:31", durationMmSs: "40:08" },
      { date: "2025-09-21", distanceKm: 4.02, paceMinPerKm: "7:27", durationMmSs: "30:00" },
    ],
  },
  {
    month: "May 2026",
    totalDistanceKm: 20.45,
    medianPace: "7:10",
    runCount: 5,
    totalTime: "2:24:31",
    runs: [
      { date: "2026-05-20", distanceKm: 1.85, paceMinPerKm: "8:03", durationMmSs: "14:56" },
      { date: "2026-05-20", distanceKm: 2.44, paceMinPerKm: "6:03", durationMmSs: "14:52" },
      { date: "2026-05-22", distanceKm: 2.46, paceMinPerKm: "7:10", durationMmSs: "17:43" },
      { date: "2026-05-26", distanceKm: 5.44, paceMinPerKm: "6:53", durationMmSs: "37:27" },
      { date: "2026-05-30", distanceKm: 8.26, paceMinPerKm: "7:12", durationMmSs: "59:33" },
    ],
  },
  {
    month: "June 2026",
    totalDistanceKm: 29.74,
    medianPace: "6:54",
    runCount: 5,
    totalTime: "3:30:36",
    runs: [
      { date: "2026-06-02", distanceKm: 3.72, paceMinPerKm: "6:31", durationMmSs: "24:14" },
      { date: "2026-06-06", distanceKm: 5.04, paceMinPerKm: "7:03", durationMmSs: "35:34" },
      { date: "2026-06-07", distanceKm: 5.65, paceMinPerKm: "6:54", durationMmSs: "39:01" },
      { date: "2026-06-10", distanceKm: 10.32, paceMinPerKm: "7:31", durationMmSs: "1:17:42" },
      { date: "2026-06-23", distanceKm: 5.01, paceMinPerKm: "6:48", durationMmSs: "34:05" },
    ],
  },
  {
    month: "July 2026",
    totalDistanceKm: 9.44,
    medianPace: "7:07",
    runCount: 3,
    totalTime: "1:12:57",
    runs: [
      { date: "2026-07-10", distanceKm: 3.44, paceMinPerKm: "6:23", durationMmSs: "21:55" },
      { date: "2026-07-14", distanceKm: 3.16, paceMinPerKm: "7:07", durationMmSs: "22:28" },
      { date: "2026-07-21", distanceKm: 2.85, paceMinPerKm: "10:02", durationMmSs: "28:34" },
    ],
  },
  {
    month: "August 2026",
    totalDistanceKm: 5.98,
    medianPace: "7:34",
    runCount: 2,
    totalTime: "44:47",
    runs: [
      { date: "2026-08-15", distanceKm: 0.82, paceMinPerKm: "7:40", durationMmSs: "6:16" },
      { date: "2026-08-30", distanceKm: 5.16, paceMinPerKm: "7:28", durationMmSs: "38:31" },
    ],
  },
  {
    month: "September 2026",
    totalDistanceKm: 8.46,
    medianPace: "6:54",
    runCount: 2,
    totalTime: "58:55",
    runs: [
      { date: "2026-09-06", distanceKm: 5.12, paceMinPerKm: "7:14", durationMmSs: "37:05" },
      { date: "2026-09-20", distanceKm: 3.33, paceMinPerKm: "6:33", durationMmSs: "21:50" },
    ],
  },
  {
    month: "October 2026",
    totalDistanceKm: 2.27,
    medianPace: "6:12",
    runCount: 1,
    totalTime: "14:04",
    runs: [
      { date: "2026-10-17", distanceKm: 2.27, paceMinPerKm: "6:12", durationMmSs: "14:04" },
    ],
  },
  {
    month: "November 2026",
    totalDistanceKm: 20.18,
    medianPace: "7:25",
    runCount: 3,
    totalTime: "2:37:08",
    runs: [
      { date: "2026-11-15", distanceKm: 10.02, paceMinPerKm: "8:16", durationMmSs: "1:22:54" },
      { date: "2026-11-22", distanceKm: 5.02, paceMinPerKm: "7:11", durationMmSs: "36:08" },
      { date: "2026-11-29", distanceKm: 5.14, paceMinPerKm: "7:25", durationMmSs: "38:06" },
    ],
  },
  {
    month: "December 2026",
    totalDistanceKm: 15.65,
    medianPace: "7:16",
    runCount: 4,
    totalTime: "1:57:26",
    runs: [
      { date: "2026-12-02", distanceKm: 5.06, paceMinPerKm: "7:17", durationMmSs: "36:49" },
      { date: "2026-12-04", distanceKm: 0.89, paceMinPerKm: "6:39", durationMmSs: "5:57" },
      { date: "2026-12-04", distanceKm: 4.50, paceMinPerKm: "8:14", durationMmSs: "37:05" },
      { date: "2026-12-06", distanceKm: 5.19, paceMinPerKm: "7:14", durationMmSs: "37:35" },
    ],
  },
];
