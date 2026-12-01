export const STATUS = { UPCOMING: "À venir", LIVE: "En cours", DONE: "Terminé" };

export const nextId = (list) => (list.length ? Math.max(...list.map((i) => i.id)) + 1 : 1);

export const findById = (list, id) => list.find((i) => String(i.id) === String(id));

export const nameOf = (list, id) => findById(list, id)?.name || "—";

export const sumGoals = (goals) => Object.values(goals || {}).reduce((a, b) => a + b, 0);

export const isDone = (m) => m.status === STATUS.DONE;

// id du club gagnant (null si match nul ou non terminé)
export const winnerId = (m) => {
  if (!isDone(m)) return null;
  if (m.homeScore > m.awayScore) return m.homeClubId;
  if (m.awayScore > m.homeScore) return m.awayClubId;
  return null;
};

export const clubStats = (club, matchs, players) => {
  const played = matchs.filter((m) => isDone(m) && (m.homeClubId === club.id || m.awayClubId === club.id));
  return {
    players: players.filter((p) => p.clubId === club.id).length,
    played: played.length,
    won: played.filter((m) => winnerId(m) === club.id).length,
  };
};

export const playerStats = (player, matchs) => ({
  played: matchs.filter((m) => isDone(m) && (m.homeClubId === player.clubId || m.awayClubId === player.clubId)).length,
  goals: matchs.reduce((s, m) => s + (m.homeGoals?.[player.id] || 0) + (m.awayGoals?.[player.id] || 0), 0),
});

export const formatDate = (d) => (d ? d.replace("T", " ") : "");
