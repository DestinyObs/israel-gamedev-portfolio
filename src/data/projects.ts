export interface Project {
  title: string;
  genre: string;
  engine: string;
  platform: string;
  desc: string;
  tech: string[];
  thumb: 'violet' | 'emerald' | 'cyan' | 'crimson';
  emoji: string;
}

export const projects: Project[] = [
  {
    title: 'Void Protocol',
    genre: 'Action RPG · Sci-Fi · Multiplayer',
    engine: 'Unreal Engine 5',
    platform: 'PC · PS5 · Xbox',
    desc: 'A dark sci-fi action RPG set in a fractured universe. Features procedurally generated sectors, 32-player co-op raids, and a dynamic narrative engine powered by custom dialogue AI.',
    tech: ['C++', 'Lumen', 'Nanite', 'EOS', 'Chaos Physics'],
    thumb: 'violet',
    emoji: '⚡',
  },
  {
    title: "Ember's Edge",
    genre: 'Action Platformer · Dark Fantasy',
    engine: 'Unity DOTS',
    platform: 'PC · Switch · Mobile',
    desc: 'A brutal 2.5D platformer with hand-crafted combat and procedurally generated levels. Achieves locked 60fps across all platforms via Unity DOTS and a custom spatial audio system.',
    tech: ['C#', 'DOTS', 'Burst', 'FMOD', 'Shader Graph'],
    thumb: 'emerald',
    emoji: '🔥',
  },
  {
    title: 'Nexus Grid',
    genre: 'Real-Time Strategy · Competitive',
    engine: 'Unity + Mirror',
    platform: 'PC · WebGL',
    desc: 'A competitive 8v8 real-time strategy game with a custom networking stack. Server-authoritative gameplay, spectator mode, and a full replay system with <50ms global latency.',
    tech: ['C#', 'Mirror', 'Photon', 'PlayFab', 'WebGL'],
    thumb: 'cyan',
    emoji: '🌐',
  },
  {
    title: 'Phantasm VR',
    genre: 'Horror · VR Immersive Experience',
    engine: 'Unreal Engine 5',
    platform: 'Quest 3 · SteamVR · PSVR2',
    desc: 'A psychological horror VR experience with full-body IK, biometric-adaptive difficulty, and spatial audio that uses real room acoustics for unique soundscapes. Featured at GDC 2025.',
    tech: ['C++', 'OpenXR', 'Wwise', 'MetaSounds', 'Full-Body IK'],
    thumb: 'crimson',
    emoji: '👁️',
  },
];
