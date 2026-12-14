import { CatalogueEntry } from '../data/games';
import { ResilientImage } from './ResilientImage';

interface CatalogueArtworkProps {
  entry: CatalogueEntry;
  className?: string;
  eager?: boolean;
}

function BlockCrushSvg() {
  return (
    <svg viewBox="0 0 640 360" className="w-full h-full object-cover" role="img" aria-label="Block Crush Challenge 16:9 promotional artwork">
      <rect width="640" height="360" fill="#181B22" />
      <rect x="0" y="0" width="640" height="360" fill="#1E232D" opacity="0.5" />
      {/* Board frame */}
      <rect x="170" y="34" width="300" height="292" rx="6" fill="#12141A" stroke="#303644" strokeWidth="2" />
      {/* Subtle 6x6 puzzle grid */}
      {[0, 1, 2, 3, 4, 5].map((row) =>
        [0, 1, 2, 3, 4, 5].map((col) => (
          <rect
            key={`${row}-${col}`}
            x={188 + col * 44}
            y={52 + row * 44}
            width="40"
            height="40"
            rx="4"
            fill="#1A1E26"
            stroke="#262B36"
            strokeWidth="1"
          />
        ))
      )}
      {/* Placed colourful geometric blocks */}
      {/* Row 2 amber L-shape */}
      <rect x="188" y="96" width="40" height="40" rx="4" fill="#E5A93B" />
      <rect x="188" y="140" width="40" height="40" rx="4" fill="#E5A93B" />
      <rect x="232" y="140" width="40" height="40" rx="4" fill="#E5A93B" />
      {/* Center teal 2x2 square */}
      <rect x="276" y="96" width="40" height="40" rx="4" fill="#38BDF8" />
      <rect x="320" y="96" width="40" height="40" rx="4" fill="#38BDF8" />
      <rect x="276" y="140" width="40" height="40" rx="4" fill="#38BDF8" />
      <rect x="320" y="140" width="40" height="40" rx="4" fill="#38BDF8" />
      {/* Right coral vertical 3-bar */}
      <rect x="408" y="52" width="40" height="40" rx="4" fill="#F87171" />
      <rect x="408" y="96" width="40" height="40" rx="4" fill="#F87171" />
      <rect x="408" y="140" width="40" height="40" rx="4" fill="#F87171" />
      {/* Bottom emerald row nearly cleared */}
      <rect x="188" y="272" width="40" height="40" rx="4" fill="#34D399" />
      <rect x="232" y="272" width="40" height="40" rx="4" fill="#34D399" />
      <rect x="276" y="272" width="40" height="40" rx="4" fill="#34D399" />
      <rect x="364" y="272" width="40" height="40" rx="4" fill="#34D399" />
      <rect x="408" y="272" width="40" height="40" rx="4" fill="#34D399" />
      {/* Incoming block tray hint */}
      <rect x="52" y="128" width="84" height="104" rx="6" fill="#12141A" stroke="#2D323E" strokeWidth="1.5" />
      <rect x="74" y="148" width="20" height="20" rx="3" fill="#A78BFA" />
      <rect x="96" y="148" width="20" height="20" rx="3" fill="#A78BFA" />
      <rect x="74" y="170" width="20" height="20" rx="3" fill="#A78BFA" />
      <rect x="74" y="192" width="20" height="20" rx="3" fill="#A78BFA" />
    </svg>
  );
}

function SnakeGameSvg() {
  return (
    <svg viewBox="0 0 640 360" className="w-full h-full object-cover" role="img" aria-label="Snake Game 16:9 promotional artwork">
      <rect width="640" height="360" fill="#141816" />
      {/* Clean arcade arena frame */}
      <rect x="70" y="34" width="500" height="292" rx="6" fill="#101412" stroke="#2A332D" strokeWidth="2" />
      {/* Subtle grid lines */}
      {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((i) => (
        <line key={`v-${i}`} x1={70 + i * 50} y1="34" x2={70 + i * 50} y2="326" stroke="#1B221E" strokeWidth="1" />
      ))}
      {[1, 2, 3, 4, 5].map((i) => (
        <line key={`h-${i}`} x1="70" y1={34 + i * 48.6} x2="570" y2={34 + i * 48.6} stroke="#1B221E" strokeWidth="1" />
      ))}
      {/* Snake body path */}
      <rect x="148" y="218" width="34" height="34" rx="4" fill="#229954" />
      <rect x="186" y="218" width="34" height="34" rx="4" fill="#27AE60" />
      <rect x="224" y="218" width="34" height="34" rx="4" fill="#27AE60" />
      <rect x="262" y="218" width="34" height="34" rx="4" fill="#2ECC71" />
      <rect x="262" y="180" width="34" height="34" rx="4" fill="#2ECC71" />
      <rect x="262" y="142" width="34" height="34" rx="4" fill="#2ECC71" />
      <rect x="300" y="142" width="34" height="34" rx="4" fill="#34D399" />
      <rect x="338" y="142" width="34" height="34" rx="4" fill="#34D399" />
      {/* Snake Head */}
      <rect x="376" y="142" width="34" height="34" rx="6" fill="#6EE7B7" />
      <circle cx="399" cy="152" r="3" fill="#101412" />
      <circle cx="399" cy="166" r="3" fill="#101412" />
      {/* Crisp Apple / Pickup */}
      <circle cx="486" cy="159" r="14" fill="#E5534B" />
      <path d="M486 144 C488 136, 496 135, 498 140" stroke="#4ADE80" strokeWidth="3" strokeLinecap="round" fill="none" />
      {/* Obstacle stone blocks */}
      <rect x="148" y="84" width="34" height="34" rx="3" fill="#3F4441" stroke="#525855" strokeWidth="1.5" />
      <rect x="469" y="238" width="34" height="34" rx="3" fill="#3F4441" stroke="#525855" strokeWidth="1.5" />
    </svg>
  );
}

export function CatalogueArtwork({ entry, className = 'w-full h-full object-cover', eager = false }: CatalogueArtworkProps) {
  if (entry.keyArt) {
    return (
      <ResilientImage
        src={entry.keyArt}
        alt={`${entry.title} promotional artwork`}
        fallbackTitle={entry.title}
        eager={eager}
        className={className}
      />
    );
  }

  if (entry.svgArtId === 'block-crush') {
    return <BlockCrushSvg />;
  }
  if (entry.svgArtId === 'snake-game') {
    return <SnakeGameSvg />;
  }

  return (
    <div className="w-full h-full flex items-center justify-center bg-[#181a1f] text-sm font-medium text-zinc-400">
      {entry.title}
    </div>
  );
}
