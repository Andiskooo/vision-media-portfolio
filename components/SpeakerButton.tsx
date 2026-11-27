"use client";

import { useEffect, useState, type RefObject } from "react";

type AudioAwareVideo = HTMLVideoElement & {
  audioTracks?: { length: number };
  mozHasAudio?: boolean;
  webkitAudioDecodedByteCount?: number;
};

function SpeakerOnIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path
        d="M2 6v4h2.5L8 13.5v-11L4.5 6H2Z"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
      <path
        d="M10.5 6c1 1 1 3 0 4M12.5 4.5c1.8 1.8 1.8 5.2 0 7"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
    </svg>
  );
}

function SpeakerOffIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path
        d="M2 6v4h2.5L8 13.5v-11L4.5 6H2Z"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
      <path
        d="M10.5 6.5l3 3M13.5 6.5l-3 3"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
    </svg>
  );
}

/**
 * Round glass mute toggle for one card video. Cards autoplay muted (browsers
 * block autoplay with sound); this unmutes a single video and mutes every
 * other playing video via the `vm:mute-others` event. Mute state always
 * follows the element itself (`volumechange`), so/pauses and re-mutes applied
 * by the card stay in sync automatically.
 */
export default function SpeakerButton({
  videoRef,
}: {
  videoRef: RefObject<HTMLVideoElement | null>;
}) {
  const [muted, setMuted] = useState(true);
  const [noAudio, setNoAudio] = useState(false);

  useEffect(() => {
    const el = videoRef.current;
    if (!el) return;
    const sync = () => setMuted(el.muted);
    const onOthers = (e: Event) => {
      if ((e as CustomEvent<HTMLVideoElement>).detail !== el && !el.muted) {
        el.muted = true;
      }
    };
    const checkTracks = () => {
      const v = el as AudioAwareVideo;
      // Only hide on positive proof of "no audio". When detection is
      // inconclusive, the button stays (spec: show it anyway).
      if (v.audioTracks) {
        if (v.audioTracks.length === 0) setNoAudio(true);
        return;
      }
      if (v.mozHasAudio === true) return;
      if (
        typeof v.webkitAudioDecodedByteCount === "number" &&
        v.webkitAudioDecodedByteCount > 0
      ) {
        return;
      }
    };
    const onTime = () => {
      const v = el as AudioAwareVideo;
      if (
        typeof v.webkitAudioDecodedByteCount === "number" &&
        v.webkitAudioDecodedByteCount > 0
      ) {
        setNoAudio(false);
      }
    };
    el.addEventListener("volumechange", sync);
    el.addEventListener("loadedmetadata", checkTracks);
    el.addEventListener("timeupdate", onTime);
    window.addEventListener("vm:mute-others", onOthers);
    sync();
    return () => {
      el.removeEventListener("volumechange", sync);
      el.removeEventListener("loadedmetadata", checkTracks);
      el.removeEventListener("timeupdate", onTime);
      window.removeEventListener("vm:mute-others", onOthers);
    };
  }, [videoRef]);

  if (noAudio) return null;

  return (
    <button
      type="button"
      className="speaker-btn"
      aria-label={muted ? "Unmute video" : "Mute video"}
      aria-pressed={!muted}
      onClick={(e) => {
        e.preventDefault();
        e.stopPropagation();
        const el = videoRef.current;
        if (!el) return;
        if (el.muted) {
          el.muted = false;
          window.dispatchEvent(
            new CustomEvent("vm:mute-others", { detail: el }),
          );
        } else {
          el.muted = true;
        }
      }}
    >
      {muted ? <SpeakerOffIcon /> : <SpeakerOnIcon />}
    </button>
  );
}
