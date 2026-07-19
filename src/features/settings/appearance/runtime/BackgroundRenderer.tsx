import { useEffect, useRef } from "react";
import { useAppearanceStore } from "../store/appearanceStore";

function cv(c: { hex: string; alpha: number }): string {
  if (c.alpha >= 1) return c.hex;
  const r = parseInt(c.hex.slice(1, 3), 16);
  const g = parseInt(c.hex.slice(3, 5), 16);
  const b = parseInt(c.hex.slice(5, 7), 16);
  return `rgba(${r},${g},${b},${c.alpha})`;
}

export function BackgroundRenderer() {
  const bg = useAppearanceStore((s) => s.active.background);
  const videoRef = useRef<HTMLVideoElement>(null);

  const isMedia = bg.mode === "image" || bg.mode === "video";
  const hasMedia = isMedia && !!bg.mediaPath;

  const mediaFilter = [
    bg.blur > 0 ? `blur(${bg.blur}px)` : "",
    bg.saturation !== 100 ? `saturate(${bg.saturation}%)` : "",
    bg.brightness !== 100 ? `brightness(${bg.brightness}%)` : "",
  ]
    .filter(Boolean)
    .join(" ");

  const mediaUrl = hasMedia ? `local-file://${encodeURI(bg.mediaPath!)}` : "";

  useEffect(() => {
    if (bg.mode === "video" && videoRef.current) {
      const v = videoRef.current;
      if (bg.videoAutoplay) {
        v.play().catch(() => {});
      } else {
        v.pause();
      }
    }
  }, [bg.videoAutoplay, bg.mode]);

  return (
    <div className="background-layer">
      {bg.mode === "image" && mediaUrl && (
        <div
          className="background-image"
          style={{
            backgroundImage: `url("${mediaUrl}")`,
            backgroundSize: bg.display === "fill" ? "100% 100%" : bg.display,
            backgroundPosition: bg.position,
            backgroundRepeat: "no-repeat",
            filter: mediaFilter || undefined,
          }}
        />
      )}

      {bg.mode === "video" && mediaUrl && (
        <video
          ref={videoRef}
          className="background-media"
          src={mediaUrl}
          style={{
            objectFit: bg.display as React.CSSProperties["objectFit"],
            objectPosition: bg.position,
            filter: mediaFilter || undefined,
          }}
          autoPlay={bg.videoAutoplay}
          loop={bg.videoLoop}
          muted={bg.videoMute}
          playsInline
        />
      )}

      {bg.mode === "gradient" && (
        <div
          className="background-static"
          style={{
            background: `linear-gradient(${bg.gradientAngle}deg, ${cv(bg.gradientStart)}, ${cv(bg.gradientEnd)})`,
          }}
        />
      )}

      {bg.mode === "solidColor" && (
        <div
          className="background-static"
          style={{ backgroundColor: cv(bg.solidColor) }}
        />
      )}

      {bg.overlayOpacity > 0 && (
        <div
          className="background-overlay"
          style={{
            background: `linear-gradient(${cv(bg.overlayColor)} ${Math.round(bg.overlayOpacity * 100)}%, transparent)`,
          }}
        />
      )}
    </div>
  );
}
