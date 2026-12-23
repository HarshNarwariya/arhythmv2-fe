import type { PlayContext, PlayerTrack, RepeatMode } from "@/features/player/types";

const STORAGE_KEY = "arhythm_player_session";
const SESSION_VERSION = 1;

export type PlayerSessionDisplay = {
  title: string;
  artistLine: string;
  artworkUrl?: string;
  durationSeconds: number | null;
};

/** Resume pointer. The queue is not stored — it is rebuilt from this source. */
export type PlayerPlaybackPointer = {
  context: PlayContext;
  songId: number;
  positionSeconds: number;
  display: PlayerSessionDisplay;
};

export type PlayerSession = {
  v: typeof SESSION_VERSION;
  volume: number;
  muted: boolean;
  shuffle: boolean;
  recommendationMode?: boolean;
  repeat: RepeatMode;
  playback: PlayerPlaybackPointer | null;
};

export type PlayerSessionSource = {
  volume: number;
  muted: boolean;
  shuffle: boolean;
  recommendationMode: boolean;
  repeat: RepeatMode;
  queue: PlayerTrack[];
  queueIndex: number;
  positionSeconds: number;
  playContext: PlayContext | null;
  isPlaying: boolean;
};

const REPEAT_MODES: RepeatMode[] = ["off", "all", "one"];

export function readPlayerSession(): PlayerSession | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return null;
    }
    return parsePlayerSession(JSON.parse(raw));
  } catch {
    return null;
  }
}

export function writePlayerSession(session: PlayerSession) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(session));
  } catch {
    // Ignore quota and private-mode failures. Playback still works in memory.
  }
}

export function sessionFromPlayerState(state: PlayerSessionSource): PlayerSession {
  const track = state.queue[state.queueIndex];
  return {
    v: SESSION_VERSION,
    volume: clampVolume(state.volume),
    muted: state.muted,
    shuffle: state.shuffle,
    recommendationMode: state.recommendationMode,
    repeat: state.repeat,
    playback: track
      ? {
          context: state.playContext ?? { type: "single" },
          songId: track.id,
          positionSeconds: clampPosition(state.positionSeconds),
          display: {
            title: track.title,
            artistLine: track.artistLine,
            artworkUrl: track.artworkUrl,
            durationSeconds: track.durationSeconds,
          },
        }
      : null,
  };
}

export function previewTrackFromPointer(playback: PlayerPlaybackPointer): PlayerTrack {
  return {
    id: playback.songId,
    title: playback.display.title,
    artistLine: playback.display.artistLine,
    artworkUrl: playback.display.artworkUrl,
    durationSeconds: playback.display.durationSeconds,
    streamUrl: "",
  };
}

function parsePlayerSession(value: unknown): PlayerSession | null {
  if (!value || typeof value !== "object") {
    return null;
  }
  const record = value as Record<string, unknown>;
  if (record.v !== SESSION_VERSION) {
    return null;
  }
  const repeat = REPEAT_MODES.includes(record.repeat as RepeatMode)
    ? (record.repeat as RepeatMode)
    : "off";
  return {
    v: SESSION_VERSION,
    volume: clampVolume(record.volume),
    muted: record.muted === true,
    shuffle: record.shuffle === true,
    recommendationMode: record.recommendationMode === true,
    repeat,
    playback: parsePlayback(record.playback),
  };
}

function parsePlayback(value: unknown): PlayerPlaybackPointer | null {
  if (!value || typeof value !== "object") {
    return null;
  }
  const record = value as Record<string, unknown>;
  const context = parseContext(record.context);
  const songId = record.songId;
  const display = parseDisplay(record.display);
  if (!context || typeof songId !== "number" || !Number.isFinite(songId) || !display) {
    return null;
  }
  return {
    context,
    songId,
    positionSeconds: clampPosition(record.positionSeconds),
    display,
  };
}

function parseDisplay(value: unknown): PlayerSessionDisplay | null {
  if (!value || typeof value !== "object") {
    return null;
  }
  const record = value as Record<string, unknown>;
  if (typeof record.title !== "string" || typeof record.artistLine !== "string") {
    return null;
  }
  const duration = record.durationSeconds;
  return {
    title: record.title,
    artistLine: record.artistLine,
    artworkUrl: typeof record.artworkUrl === "string" ? record.artworkUrl : undefined,
    durationSeconds: typeof duration === "number" && Number.isFinite(duration) ? duration : null,
  };
}

function parseContext(value: unknown): PlayContext | null {
  if (!value || typeof value !== "object") {
    return null;
  }
  const record = value as Record<string, unknown>;
  switch (record.type) {
    case "single":
    case "recommendations":
    case "liked_songs":
      return { type: record.type };
    case "album":
      if (typeof record.albumId === "number" && typeof record.title === "string") {
        return { type: "album", albumId: record.albumId, title: record.title };
      }
      return null;
    case "artist":
      if (typeof record.artistId === "number" && typeof record.name === "string") {
        return { type: "artist", artistId: record.artistId, name: record.name };
      }
      return null;
    case "playlist":
      if (typeof record.playlistId === "string" && typeof record.title === "string") {
        return { type: "playlist", playlistId: record.playlistId, title: record.title };
      }
      return null;
    default:
      return null;
  }
}

function clampVolume(value: unknown) {
  const volume = typeof value === "number" ? value : 72;
  return Math.max(0, Math.min(100, volume));
}

function clampPosition(value: unknown) {
  if (typeof value !== "number" || !Number.isFinite(value) || value < 0) {
    return 0;
  }
  return Math.min(value, 60 * 60 * 6);
}
