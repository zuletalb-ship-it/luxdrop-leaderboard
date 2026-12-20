export const FIRST_SHUFFLE_START = "2026-11-19T00:00:00Z";
export const FIRST_SHUFFLE_END = "2026-12-20T00:00:00-08:00";

export function getShuffleCompetition(
  latestFinalizedEnd?: string | null
) {
  if (!latestFinalizedEnd) {
    return {
      start: new Date(FIRST_SHUFFLE_START),
      end: new Date(FIRST_SHUFFLE_END),
    };
  }

  const start = new Date(latestFinalizedEnd);

  const nextMonth = new Date(
    Date.UTC(
      start.getUTCFullYear(),
      start.getUTCMonth() + 1,
      20
    )
  );

  const month = nextMonth.getUTCMonth() + 1;
  const offset = month >= 3 && month <= 10
    ? "-07:00"
    : "-08:00";

  const end = new Date(
    `${nextMonth.toISOString().slice(0, 10)}T00:00:00${offset}`
  );

  return { start, end };
}