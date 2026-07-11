import React, { useState, useEffect, useRef } from 'react';
import {
  Menu, X, Play, CheckCircle2, Circle, Film, Camera, Sparkles, User, Plus, Trash2,
  Pencil, Save, RotateCcw, ChevronDown, Clapperboard, Music, Palette, Wand2,
  ArrowRight, Mail, Loader2, Check, Map,
} from 'lucide-react';

/* ------------------------------------------------------------------ */
/* Data                                                                */
/* ------------------------------------------------------------------ */

const SECTION_IDS = ['home', 'about', 'roadmap', 'projects', 'ideas'];

const CATEGORY_META = {
  self: { label: 'Self-Shot', color: 'text-sky-400', border: 'border-sky-500' },
  movie: { label: 'Movie & TV', color: 'text-orange-400', border: 'border-orange-500' },
  celebrity: { label: 'Celebrity', color: 'text-fuchsia-400', border: 'border-fuchsia-500' },
  brand: { label: 'Brand', color: 'text-amber-400', border: 'border-amber-500' },
};

const ROADMAP_PHASES = [
  {
    id: 'reel-1',
    title: 'Foundations',
    timeframe: 'Weeks 1-2',
    items: [
      { id: 'r1i1', text: 'Install CapCut Pro and explore every tool in the toolbar' },
      { id: 'r1i2', text: 'Install Lightroom and create your first cloud preset' },
      { id: 'r1i3', text: 'Learn to trim, split, and ripple-delete on the timeline' },
      { id: 'r1i4', text: 'Memorize 10 keyboard shortcuts that speed up your cuts' },
      { id: 'r1i5', text: 'Build a folder system for raw footage, exports, and projects' },
      { id: 'r1i6', text: 'Watch 5 breakdown videos from editors you admire' },
      { id: 'r1i7', text: 'Export one test clip in 1080p and 4K to compare quality' },
    ],
  },
  {
    id: 'reel-2',
    title: 'Core Cutting & Motion',
    timeframe: 'Weeks 3-4',
    items: [
      { id: 'r2i1', text: 'Learn J-cuts and L-cuts for smoother dialogue' },
      { id: 'r2i2', text: 'Animate position, scale, and rotation with keyframes' },
      { id: 'r2i3', text: 'Practice speed ramping between slow motion and normal speed' },
      { id: 'r2i4', text: 'Isolate a subject from the background using a mask' },
      { id: 'r2i5', text: 'Sync three cuts precisely to a music beat by hand' },
      { id: 'r2i6', text: 'Style animated captions instead of plain auto captions' },
      { id: 'r2i7', text: 'Recreate one transition style from an edit that impressed you' },
    ],
  },
  {
    id: 'reel-3',
    title: 'Color & Sound Design',
    timeframe: 'Weeks 5-6',
    items: [
      { id: 'r3i1', text: 'Build a custom preset or LUT in Lightroom' },
      { id: 'r3i2', text: 'Grade a 5-clip sequence with consistent color across cuts' },
      { id: 'r3i3', text: 'Practice split toning for a more cinematic look' },
      { id: 'r3i4', text: 'Layer whoosh and impact sound effects into transitions' },
      { id: 'r3i5', text: 'Balance dialogue, music, and sound effects with audio ducking' },
      { id: 'r3i6', text: 'Try chroma key on one green screen clip' },
      { id: 'r3i7', text: 'Stabilize a shaky handheld clip without losing detail' },
    ],
  },
  {
    id: 'reel-4',
    title: 'Production Sprint',
    timeframe: 'Weeks 7-9',
    items: [
      { id: 'r4i1', text: 'Shoot and fully edit 3 self-shot videos' },
      { id: 'r4i2', text: 'Edit 3 movie, TV, or celebrity-style edits' },
      { id: 'r4i3', text: 'Edit 2 brand-style aesthetic edits' },
      { id: 'r4i4', text: 'Cut a 60 to 90 second demo reel from your best clips' },
      { id: 'r4i5', text: 'Get feedback from at least 3 people outside your circle' },
      { id: 'r4i6', text: 'Repost your strongest edit as both a Short and a long-form cut' },
    ],
  },
  {
    id: 'reel-5',
    title: 'Portfolio & Identity',
    timeframe: 'Weeks 10-11',
    items: [
      { id: 'r5i1', text: 'Load your top 6 projects into this Kratos portfolio' },
      { id: 'r5i2', text: 'Write the About Me section in your own voice' },
      { id: 'r5i3', text: 'Design a consistent thumbnail style across projects' },
      { id: 'r5i4', text: 'Build a branded intro and outro template in CapCut' },
      { id: 'r5i5', text: 'Set up a channel banner, bio, and links' },
      { id: 'r5i6', text: 'Join 2 editor communities to trade feedback' },
    ],
  },
  {
    id: 'reel-6',
    title: 'Growth & Monetization',
    timeframe: 'Week 12+',
    items: [
      { id: 'r6i1', text: 'Post consistently for 30 days straight' },
      { id: 'r6i2', text: 'Reach out to 5 potential clients or small brands' },
      { id: 'r6i3', text: 'Apply to 2 freelance platforms' },
      { id: 'r6i4', text: 'Set a starting rate card for your edits' },
      { id: 'r6i5', text: 'Collect a first testimonial or review' },
      { id: 'r6i6', text: 'Land a first paid or collaborative edit' },
    ],
  },
];

const IDEAS = [
  { id: 'idea-01', category: 'self', title: 'Day-in-My-Life Vlog', hook: 'Follow one full day start to finish, edited like a story with a clear beginning, middle, and end.', tools: ['Speed ramping', 'Auto captions', 'Beat sync cuts', 'J-cuts'], music: 'Lo-fi or chill hip-hop background beat', theme: 'Aesthetic, slice of life', skills: ['Pacing', 'Voiceover mixing'] },
  { id: 'idea-02', category: 'self', title: 'Cinematic Micro Short Film', hook: 'Write and shoot a 60 to 90 second narrative story on a phone, then edit it like a real short film.', tools: ['Lightroom LUT grading', 'Manual focus pulls', 'Masking', 'Sound design'], music: 'Ambient orchestral score', theme: 'Cinematic', skills: ['Color grading', 'Story structure'] },
  { id: 'idea-03', category: 'self', title: 'City or Travel Montage', hook: 'Turn a day out or a trip into a fast, beat-driven highlight reel of everything you saw.', tools: ['Speed ramping', 'Hyperlapse', 'Transition library', 'Beat sync'], music: 'Upbeat instrumental or a trending travel sound', theme: 'Aesthetic, adventure', skills: ['Beat matching', 'Transitions'] },
  { id: 'idea-04', category: 'self', title: 'Before and After Transformation', hook: 'Reveal a change, a room, a look, a skill, with one dramatic cut from before to after.', tools: ['Split screen', 'Match cut', 'Zoom transition'], music: 'A building trending sound with a drop on the reveal', theme: 'Satisfying, reveal', skills: ['Match cutting', 'Timing'] },
  { id: 'idea-05', category: 'self', title: 'Street Interview or Vox Pop', hook: 'Ask strangers or friends the same question and cut their answers together into one fast conversation.', tools: ['Multi-cam sync', 'Auto captions', 'Jump cuts', 'Audio leveling'], music: 'Minimal, mostly dialogue with a light background bed', theme: 'Documentary, candid', skills: ['Dialogue editing', 'Pacing'] },
  { id: 'idea-06', category: 'self', title: 'Mini Documentary Profile', hook: 'Profile a person, place, or small business with interview clips cut against supporting footage.', tools: ['Interview intercut with b-roll', 'Lower thirds', 'Color grading', 'Chapter markers'], music: 'Subtle ambient or orchestral underscore', theme: 'Documentary', skills: ['Structure', 'Narrative arc'] },
  { id: 'idea-07', category: 'self', title: 'Food ASMR Close-Up', hook: 'Shoot extreme close-ups of cooking or eating and let the raw sound carry the edit.', tools: ['Close mic audio sync', 'EQ for crisp sound', 'Slow motion', 'Macro-style masking'], music: 'None, or very minimal, since sound design is the star', theme: 'Sensory, aesthetic', skills: ['Sound design', 'Foley timing'] },
  { id: 'idea-08', category: 'self', title: 'Fitness or Workout Montage', hook: 'Cut a training session into a high-energy montage with on-screen rep counts and personal bests.', tools: ['Speed ramping', 'Beat sync cuts', 'Text overlays for stats'], music: 'High-energy gym-style trending audio', theme: 'Motivational, high energy', skills: ['Beat matching', 'Motion graphics'] },
  { id: 'idea-09', category: 'self', title: 'Dance Cover Edit', hook: 'Film a dance from a few angles and cut it frame-perfect to the beat.', tools: ['Frame-precise beat sync', 'Multi-angle cuts', 'Color grading', 'Light effects'], music: 'The exact track being danced to', theme: 'Music video, stylized', skills: ['Precision cutting', 'Color consistency'] },
  { id: 'idea-10', category: 'self', title: 'Comedy Sketch', hook: 'Shoot a short scripted sketch and sharpen every punchline with the edit.', tools: ['Jump cuts', 'Sound effect stingers', 'Text pop-ups', 'Match cuts for punchlines'], music: 'Playful trending sound bites', theme: 'Comedic', skills: ['Comic timing', 'SFX layering'] },
  { id: 'idea-11', category: 'self', title: 'Fashion Lookbook', hook: 'Cut between outfits with clean transitions like a mini fashion editorial.', tools: ['Match cuts between outfits', 'Color grading', 'Transition wipes'], music: 'Runway-style electronic or a trending fashion sound', theme: 'Aesthetic, editorial', skills: ['Color grading', 'Match cutting'] },
  { id: 'idea-12', category: 'self', title: 'Motivational Voiceover Edit', hook: 'Record a short voiceover and cut supporting footage underneath it like a mini speech video.', tools: ['Voiceover recording and cleanup', 'Text keyframing', 'Audio ducking'], music: 'A cinematic swell building to a climax', theme: 'Motivational, cinematic', skills: ['Audio mixing', 'Pacing to voiceover'] },
  { id: 'idea-13', category: 'self', title: 'Aesthetic Room Tour', hook: 'Show off a space with smooth, deliberate camera moves cut together like a lifestyle feature.', tools: ['Stabilization', 'Warm color grade', 'Smooth keyframed pans'], music: 'Chill aesthetic instrumental', theme: 'Aesthetic, lifestyle', skills: ['Stabilization', 'Color grading'] },
  { id: 'idea-14', category: 'self', title: 'POV Storytelling Edit', hook: 'Frame a video entirely from a first-person point of view so viewers feel part of the moment.', tools: ['First-person framing', 'Text overlays for dialogue', 'Immersive sound design'], music: 'A trending point-of-view style sound', theme: 'POV, trend based', skills: ['Immersive sound design', 'Trend adaptation'] },

  { id: 'idea-15', category: 'movie', title: 'Long-Form Movie Recap', hook: 'Summarize a film scene by scene with narration, built for viewers who want the story without the runtime.', tools: ['Auto captions', 'Pacing for chapters', 'Voiceover sync', 'Zoom-ins on key frames'], music: 'Low, tension-building instrumental under the narration', theme: 'Narrative, informative', skills: ['Pacing', 'Narration sync'] },
  { id: 'idea-16', category: 'movie', title: 'Character Analysis Edit', hook: 'Cut scenes from across a film or show into a montage that argues a point about one character.', tools: ['Cross-scene montage cutting', 'Text overlays for commentary', 'Color grading per era'], music: 'Moody orchestral or ambient', theme: 'Analytical, cinematic', skills: ['Continuity across scenes', 'Research-based cutting'] },
  { id: 'idea-17', category: 'movie', title: 'Plot Twist Reveal Edit', hook: 'Build tension toward a single reveal moment and land it with a hard cut and a sound hit.', tools: ['Match cut on the reveal', 'Sound stinger sync', 'Slow zoom'], music: 'Silence breaking into a sudden hit or stinger', theme: 'Suspense, dramatic', skills: ['Timing precision', 'Sound design'] },
  { id: 'idea-18', category: 'movie', title: 'Cinematic Type Beat Edit', hook: 'Cut dramatic scenes together with the fast whip pans and whooshes common in cinematic edits.', tools: ['Whip pan transitions', 'Whoosh sound effects', 'Zoom transitions', 'Speed ramping'], music: 'A trending cinematic, trailer-style track', theme: 'Dark, cinematic', skills: ['Transition mastery', 'Beat sync'] },
  { id: 'idea-19', category: 'movie', title: 'Villain Edit', hook: 'Build a dark, stylish montage around a compelling antagonist.', tools: ['Dark color grade', 'Slow motion', 'Match cuts', 'Text quote overlays'], music: 'Dark ambient or orchestral villain-style score', theme: 'Dark, dramatic', skills: ['Color grading', 'Mood building'] },
  { id: 'idea-20', category: 'movie', title: 'Romantic Moments Compilation', hook: 'Cut the softest, most tender scenes from a film or show into one warm compilation.', tools: ['Soft color grade', 'Cross-dissolve transitions', 'Light leak overlays'], music: 'Soft acoustic or piano-led track', theme: 'Romantic, aesthetic', skills: ['Soft transitions', 'Color grading'] },
  { id: 'idea-21', category: 'movie', title: 'Horror Tension-Building Edit', hook: 'Recut suspenseful scenes with sharper pacing to make the tension hit harder.', tools: ['Suspense-paced jump cuts', 'Audio stingers', 'Desaturated grade', 'Flicker effect'], music: 'Sparse, dissonant ambient sound', theme: 'Horror, suspense', skills: ['Pacing for tension', 'Sound design'] },
  { id: 'idea-22', category: 'movie', title: 'TV Character Arc Edit', hook: 'Track one character across an entire season or series in a single emotional montage.', tools: ['Chronological montage', 'Progress text overlays', 'Color grade shift over time'], music: 'An emotional, building instrumental', theme: 'Emotional, narrative', skills: ['Long-form pacing', 'Storytelling'] },
  { id: 'idea-23', category: 'movie', title: 'Fan-Made Teaser Trailer', hook: 'Recut existing footage into a brand new trailer, complete with text cards and a bass-drop beat.', tools: ['Trailer-style text cards', 'Bass drop sync', 'Quick cut montage'], music: 'A hybrid trailer score style', theme: 'Trailer, hype', skills: ['Trailer pacing', 'Sound sync'] },
  { id: 'idea-24', category: 'movie', title: 'Anime-Style AMV Edit', hook: 'Cut anime scenes together to the beat with the energy of a classic AMV.', tools: ['Frame-perfect beat sync', 'Glow and light effects', 'Speed ramping'], music: 'A high-energy trending track matching the mood', theme: 'Stylized, high energy', skills: ['Precision sync', 'Overlay effects'] },

  { id: 'idea-25', category: 'celebrity', title: 'Celebrity Highlight Reel', hook: 'Compile the best public moments of a well-known figure into one polished highlight montage.', tools: ['Montage cutting', 'Motion graphics lower thirds', 'Color consistency'], music: 'An upbeat, feel-good instrumental', theme: 'Highlight, aesthetic', skills: ['Montage pacing', 'Color grading'] },
  { id: 'idea-26', category: 'celebrity', title: 'Red Carpet Fashion Edit', hook: 'Cut red carpet or event footage into a glamorous, slow-motion fashion montage.', tools: ['Slow-motion walk cuts', 'Flash-style light effects', 'Color grading'], music: 'Glamorous electronic or orchestral', theme: 'Glamour, aesthetic', skills: ['Slow motion blending', 'Color grading'] },
  { id: 'idea-27', category: 'celebrity', title: 'Celebrity Interview Highlight Cut', hook: 'Trim a long interview down to its sharpest, most quotable moments.', tools: ['Jump cuts for pacing', 'Auto captions', 'Sound leveling'], music: 'Minimal, dialogue forward', theme: 'Candid, documentary', skills: ['Dialogue trimming', 'Pacing'] },
  { id: 'idea-28', category: 'celebrity', title: 'Athlete Highlight Edit', hook: 'Cut game footage into a highlight reel built around a standout athlete performance.', tools: ['Slow motion replays', 'Freeze frame stat overlays', 'Beat sync cuts'], music: 'A high-energy hype track', theme: 'Motivational, highlight', skills: ['Slow motion blending', 'Motion graphics'] },

  { id: 'idea-29', category: 'brand', title: 'Brand Commercial-Style Edit', hook: 'Recut brand footage into a clean, premium 30-second commercial feel.', tools: ['Clean match cuts', 'Minimalist text', 'Premium color grade'], music: 'Modern, minimal electronic', theme: 'Commercial, premium', skills: ['Color grading', 'Clean pacing'] },
  { id: 'idea-30', category: 'brand', title: 'Product Launch Hype Edit', hook: 'Build anticipation for a product with fast cuts and bold kinetic text.', tools: ['Quick cuts', 'Kinetic typography', 'Light flares'], music: 'A high-tempo hype trailer track', theme: 'Hype, commercial', skills: ['Kinetic typography', 'Sync timing'] },
  { id: 'idea-31', category: 'brand', title: 'Luxury Aesthetic Mood Edit', hook: 'Slow everything down for a moody, high-end brand feel built on atmosphere over action.', tools: ['Slow cross-dissolves', 'Warm color grade', 'Ambient light overlays'], music: 'Ambient, downtempo', theme: 'Luxury, aesthetic', skills: ['Color grading', 'Mood pacing'] },
  { id: 'idea-32', category: 'brand', title: 'Nostalgic Retro Brand Edit', hook: 'Give brand footage a warm, worn-in throwback feel with grain and retro color.', tools: ['VHS or grain overlay', 'Retro color grade', 'Jump cuts'], music: 'Retro-inspired synth or an oldies-style instrumental', theme: 'Nostalgic, retro', skills: ['Texture and grain overlay', 'Color grading'] },
];

const DEFAULT_ABOUT = {
  name: 'Aethro',
  role: 'Video Editor & Content Creator',
  bio: 'I turn raw footage and iconic scenes into stories worth watching. Currently building range across self-shot content, movie recaps, and brand-style edits, one project at a time.',
  email: '',
  youtube: '',
  instagram: '',
  skills: ['Color Grading', 'Beat Syncing', 'Motion Graphics', 'Sound Design', 'Storytelling', 'Speed Ramping'],
  tools: ['CapCut Pro', 'Adobe Lightroom'],
  timeline: [
    { id: 't1', period: 'Now', title: 'Started the Kratos project', description: 'Building a 6-reel roadmap and portfolio from scratch.' },
  ],
};

/* ------------------------------------------------------------------ */
/* Helpers                                                             */
/* ------------------------------------------------------------------ */

function scrollToId(id) {
  const el = document.getElementById(id);
  if (el) el.scrollIntoView({ behavior: 'smooth' });
}

function extractYouTubeId(input) {
  if (!input) return '';
  const trimmed = input.trim();
  const patterns = [
    /(?:youtube\.com\/watch\?v=)([\w-]{11})/,
    /(?:youtu\.be\/)([\w-]{11})/,
    /(?:youtube\.com\/shorts\/)([\w-]{11})/,
    /(?:youtube\.com\/embed\/)([\w-]{11})/,
  ];
  for (const pattern of patterns) {
    const match = trimmed.match(pattern);
    if (match) return match[1];
  }
  if (/^[\w-]{11}$/.test(trimmed)) return trimmed;
  return '';
}

/* ------------------------------------------------------------------ */
/* Persistence hook                                                    */
/* ------------------------------------------------------------------ */
if (typeof window !== 'undefined' && !window.storage) {
  window.storage = {
    get: async (key) => {
      const val = localStorage.getItem(key);
      return val ? { value: val } : null;
    },
    set: async (key, value) => {
      try {
        localStorage.setItem(key, value);
        return true;
      } catch (e) {
        return false;
      }
    }
  };
}
function usePersistedState(key, initialValue) {
  const [value, setValue] = useState(initialValue);
  const [status, setStatus] = useState('loading');
  const readyRef = useRef(false);
  const saveTimer = useRef(null);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const result = await window.storage.get(key, false);
        if (cancelled) return;
        if (result && typeof result.value === 'string') {
          try {
            setValue(JSON.parse(result.value));
          } catch (parseErr) {
            /* keep initial value if stored data is corrupt */
          }
        }
      } catch (err) {
        /* key does not exist yet, that is expected on first run */
      } finally {
        if (!cancelled) {
          readyRef.current = true;
          setStatus('saved');
        }
      }
    })();
    return () => {
      cancelled = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key]);

  useEffect(() => {
    if (!readyRef.current) return;
    setStatus('saving');
    if (saveTimer.current) clearTimeout(saveTimer.current);
    saveTimer.current = setTimeout(async () => {
      try {
        const result = await window.storage.set(key, JSON.stringify(value), false);
        setStatus(result ? 'saved' : 'error');
      } catch (err) {
        setStatus('error');
      }
    }, 500);
    return () => {
      if (saveTimer.current) clearTimeout(saveTimer.current);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [value]);

  return [value, setValue, status];
}

/* ------------------------------------------------------------------ */
/* Small shared components                                             */
/* ------------------------------------------------------------------ */

function SaveIndicator({ status }) {
  if (status === 'loading') {
    return (
      <span className="inline-flex items-center gap-1.5 font-mono text-xs text-neutral-500">
        <Loader2 className="w-3.5 h-3.5 animate-spin" /> loading
      </span>
    );
  }
  if (status === 'saving') {
    return (
      <span className="inline-flex items-center gap-1.5 font-mono text-xs text-neutral-500">
        <Loader2 className="w-3.5 h-3.5 animate-spin" /> saving
      </span>
    );
  }
  if (status === 'error') {
    return (
      <span className="inline-flex items-center gap-1.5 font-mono text-xs text-red-400">
        <X className="w-3.5 h-3.5" /> retrying
      </span>
    );
  }
  return (
    <span className="inline-flex items-center gap-1.5 font-mono text-xs text-teal-400">
      <Check className="w-3.5 h-3.5" /> saved
    </span>
  );
}

function useReveal() {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisible(true);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15 }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);
  return [ref, visible];
}

function Reveal({ children, className = '', delay = 0 }) {
  const [ref, visible] = useReveal();
  return (
    <div
      ref={ref}
      className={`transition-all duration-700 ease-out ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'} ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
}

function SceneHeader({ number, label, title, icon: Icon }) {
  return (
    <Reveal className="mb-10">
      <div className="flex items-center gap-3 font-mono text-xs tracking-widest text-neutral-500 uppercase mb-3">
        <span className="text-orange-400">Scene {number}</span>
        <span className="w-8 h-px bg-neutral-800"></span>
        <span>{label}</span>
      </div>
      <div className="flex items-center gap-3">
        <Icon className="w-6 h-6 text-orange-500" />
        <h2 className="text-3xl font-bold text-white">{title}</h2>
      </div>
    </Reveal>
  );
}

function useSessionTimecode() {
  const [frames, setFrames] = useState(0);
  useEffect(() => {
    const start = Date.now();
    const interval = setInterval(() => {
      setFrames(Math.floor(((Date.now() - start) / 1000) * 24));
    }, 42);
    return () => clearInterval(interval);
  }, []);
  const totalSeconds = Math.floor(frames / 24);
  const ff = frames % 24;
  const hh = Math.floor(totalSeconds / 3600);
  const mm = Math.floor((totalSeconds % 3600) / 60);
  const ss = totalSeconds % 60;
  const pad = (n) => String(n).padStart(2, '0');
  return `${pad(hh)}:${pad(mm)}:${pad(ss)}:${pad(ff)}`;
}

function SessionTimecode({ compact = false }) {
  const tc = useSessionTimecode();
  if (compact) {
    return (
      <span className="hidden sm:inline-flex items-center gap-1.5 font-mono text-xs text-neutral-500 tracking-wider">
        <span className="w-1.5 h-1.5 rounded-full bg-red-500 animate-pulse"></span>
        {tc}
      </span>
    );
  }
  return (
    <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full border border-neutral-800 bg-neutral-900 bg-opacity-60 font-mono text-sm text-neutral-300 tracking-widest">
      <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse"></span>
      SESSION {tc}
    </div>
  );
}

function Waveform() {
  const bars = Array.from({ length: 72 }, (_, i) => 15 + Math.abs(Math.sin(i * 12.9898) * 55));
  return (
    <div className="absolute bottom-0 left-0 right-0 h-20 flex items-end justify-center gap-1 px-6 opacity-30 pointer-events-none">
      {bars.map((h, i) => (
        <div key={i} className="flex-1 bg-neutral-700 rounded-t-sm" style={{ height: `${h}%` }}></div>
      ))}
    </div>
  );
}

function ScrubberBar() {
  const [percent, setPercent] = useState(0);
  const [ticks, setTicks] = useState([]);

  useEffect(() => {
    const computeTicks = () => {
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (docHeight <= 0) return;
      const positions = SECTION_IDS
        .map((id) => {
          const el = document.getElementById(id);
          return el ? (el.offsetTop / docHeight) * 100 : null;
        })
        .filter((v) => v !== null);
      setTicks(positions);
    };
    const onScroll = () => {
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const scrolled = docHeight > 0 ? (window.scrollY / docHeight) * 100 : 0;
      setPercent(Math.min(100, Math.max(0, scrolled)));
    };
    computeTicks();
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', computeTicks);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', computeTicks);
    };
  }, []);

  return (
    <div className="fixed top-0 left-0 right-0 z-50 h-1 bg-neutral-900">
      <div className="relative h-full">
        <div className="h-full bg-gradient-to-r from-orange-500 to-teal-400 transition-all duration-150 ease-out" style={{ width: `${percent}%` }}></div>
        {ticks.map((t, i) => (
          <span key={i} className="absolute top-0 h-full w-px bg-neutral-950" style={{ left: `${t}%` }}></span>
        ))}
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Nav                                                                 */
/* ------------------------------------------------------------------ */

function Nav() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState('home');

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
      let current = 'home';
      for (const id of SECTION_IDS) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= 140) current = id;
      }
      setActive(current);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const links = [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About' },
    { id: 'roadmap', label: 'Roadmap' },
    { id: 'projects', label: 'Portfolio' },
    { id: 'ideas', label: 'Idea Vault' },
  ];

  const handleClick = (id) => {
    scrollToId(id);
    setOpen(false);
  };

  return (
    <nav className={`fixed top-1 left-0 right-0 z-40 transition-all duration-300 ${scrolled ? 'bg-neutral-950 bg-opacity-90 backdrop-blur-md border-b border-neutral-800' : 'bg-transparent'}`}>
      <div className="max-w-6xl mx-auto px-6 flex items-center justify-between h-16">
        <button onClick={() => handleClick('home')} className="flex items-center gap-2 group">
          <Clapperboard className="w-5 h-5 text-orange-500 group-hover:rotate-12 transition-transform duration-300" />
          <span className="text-lg font-bold tracking-widest text-white">KRATOS</span>
        </button>

        <div className="hidden md:flex items-center gap-8">
          {links.map((link) => (
            <button key={link.id} onClick={() => handleClick(link.id)} className={`relative text-sm font-medium py-2 transition-colors duration-300 ${active === link.id ? 'text-orange-400' : 'text-neutral-400 hover:text-white'}`}>
              {link.label}
              <span className={`absolute -bottom-0.5 left-0 right-0 h-0.5 bg-orange-500 rounded-full origin-left transition-transform duration-300 ${active === link.id ? 'scale-x-100' : 'scale-x-0'}`}></span>
            </button>
          ))}
        </div>

        <div className="flex items-center gap-4">
          <SessionTimecode compact />
          <button className="md:hidden text-neutral-300" onClick={() => setOpen((o) => !o)}>
            {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {open && (
        <div className="md:hidden bg-neutral-950 border-t border-neutral-800 px-6 py-4 flex flex-col gap-4">
          {links.map((link) => (
            <button key={link.id} onClick={() => handleClick(link.id)} className={`text-left text-sm font-medium ${active === link.id ? 'text-orange-400' : 'text-neutral-400'}`}>
              {link.label}
            </button>
          ))}
        </div>
      )}
    </nav>
  );
}

/* ------------------------------------------------------------------ */
/* Hero                                                                */
/* ------------------------------------------------------------------ */

function Hero() {
  return (
    <section id="home" className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden px-6 bg-neutral-950">
      <Waveform />
      <Reveal className="relative z-10 text-center max-w-3xl">
        <div className="flex justify-center mb-8">
          <SessionTimecode />
        </div>
        <h1 className="text-6xl sm:text-8xl font-black tracking-tight text-white mb-5">KRATOS</h1>
        <p className="font-mono text-sm sm:text-base tracking-widest uppercase text-orange-400 mb-6">Every Frame. Full Power.</p>
        <p className="text-neutral-400 text-base sm:text-lg leading-relaxed mb-10 max-w-xl mx-auto">
          A living roadmap and growing portfolio for a video editor learning to master every tool, cut, and story worth telling.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <button onClick={() => scrollToId('roadmap')} className="group flex items-center gap-2 px-6 py-3 bg-orange-600 hover:bg-orange-500 text-white font-semibold rounded-full transition-all duration-300 hover:scale-105 hover:shadow-lg">
            View Roadmap
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" />
          </button>
          <button onClick={() => scrollToId('projects')} className="px-6 py-3 border border-neutral-700 hover:border-teal-400 text-neutral-300 hover:text-white font-semibold rounded-full transition-all duration-300">
            See Portfolio
          </button>
        </div>
      </Reveal>
      <button onClick={() => scrollToId('about')} className="absolute bottom-8 text-neutral-600 hover:text-orange-400 transition-colors duration-300 animate-bounce">
        <ChevronDown className="w-6 h-6" />
      </button>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* About                                                               */
/* ------------------------------------------------------------------ */

function About() {
  const [aboutData, setAboutData, status] = usePersistedState('kratos-about-v1', DEFAULT_ABOUT);
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState(aboutData);
  const [tagInputSkill, setTagInputSkill] = useState('');
  const [tagInputTool, setTagInputTool] = useState('');

  const startEditing = () => {
    setDraft(aboutData);
    setEditing(true);
  };
  const cancelEditing = () => setEditing(false);
  const saveEditing = () => {
    setAboutData(draft);
    setEditing(false);
  };

  const addSkill = () => {
    const val = tagInputSkill.trim();
    if (!val) return;
    setDraft((p) => ({ ...p, skills: [...p.skills, val] }));
    setTagInputSkill('');
  };
  const removeSkill = (i) => setDraft((p) => ({ ...p, skills: p.skills.filter((_, idx) => idx !== i) }));
  const addTool = () => {
    const val = tagInputTool.trim();
    if (!val) return;
    setDraft((p) => ({ ...p, tools: [...p.tools, val] }));
    setTagInputTool('');
  };
  const removeTool = (i) => setDraft((p) => ({ ...p, tools: p.tools.filter((_, idx) => idx !== i) }));
  const addTimelineEntry = () => {
    setDraft((p) => ({ ...p, timeline: [...p.timeline, { id: `t-${Date.now()}`, period: '', title: '', description: '' }] }));
  };
  const removeTimelineEntry = (id) => setDraft((p) => ({ ...p, timeline: p.timeline.filter((t) => t.id !== id) }));
  const updateTimelineEntry = (id, field, val) => {
    setDraft((p) => ({ ...p, timeline: p.timeline.map((t) => (t.id === id ? { ...t, [field]: val } : t)) }));
  };

  const data = editing ? draft : aboutData;
  const inputClass = 'bg-neutral-950 border border-neutral-800 rounded-lg px-4 py-2.5 text-white focus:outline-none focus:border-orange-500 transition-colors duration-300';

  return (
    <section id="about" className="relative py-28 px-6 border-t border-neutral-900">
      <div className="max-w-4xl mx-auto">
        <div className="flex items-start justify-between flex-wrap gap-4 mb-2">
          <SceneHeader number="01" label="Identity" title="About Me" icon={User} />
          <div className="flex items-center gap-3 pt-1">
            <SaveIndicator status={status} />
            {!editing ? (
              <button onClick={startEditing} className="flex items-center gap-2 px-4 py-2 text-sm border border-neutral-700 hover:border-orange-500 rounded-full text-neutral-300 hover:text-white transition-all duration-300">
                <Pencil className="w-4 h-4" /> Edit
              </button>
            ) : (
              <div className="flex items-center gap-2">
                <button onClick={cancelEditing} className="px-4 py-2 text-sm border border-neutral-700 rounded-full text-neutral-400 hover:text-white transition-colors duration-300">Cancel</button>
                <button onClick={saveEditing} className="flex items-center gap-2 px-4 py-2 text-sm bg-orange-600 hover:bg-orange-500 rounded-full text-white font-semibold transition-colors duration-300">
                  <Save className="w-4 h-4" /> Save
                </button>
              </div>
            )}
          </div>
        </div>

        <Reveal delay={100} className="bg-neutral-900 bg-opacity-60 border border-neutral-800 rounded-2xl p-8">
          {editing ? (
            <div className="space-y-5">
              <div className="grid sm:grid-cols-2 gap-4">
                <input value={draft.name} onChange={(e) => setDraft((p) => ({ ...p, name: e.target.value }))} placeholder="Your name" className={inputClass} />
                <input value={draft.role} onChange={(e) => setDraft((p) => ({ ...p, role: e.target.value }))} placeholder="Role or title" className={inputClass} />
              </div>
              <textarea value={draft.bio} onChange={(e) => setDraft((p) => ({ ...p, bio: e.target.value }))} placeholder="Short bio" rows={4} className={`w-full ${inputClass}`} />
              <div className="grid sm:grid-cols-3 gap-4">
                <input value={draft.email} onChange={(e) => setDraft((p) => ({ ...p, email: e.target.value }))} placeholder="Email" className={inputClass} />
                <input value={draft.youtube} onChange={(e) => setDraft((p) => ({ ...p, youtube: e.target.value }))} placeholder="YouTube handle" className={inputClass} />
                <input value={draft.instagram} onChange={(e) => setDraft((p) => ({ ...p, instagram: e.target.value }))} placeholder="Instagram handle" className={inputClass} />
              </div>

              <div>
                <p className="text-sm text-neutral-400 mb-2">Skills</p>
                <div className="flex flex-wrap gap-2 mb-2">
                  {draft.skills.map((skill, i) => (
                    <span key={i} className="flex items-center gap-1.5 px-3 py-1 bg-neutral-950 border border-neutral-800 rounded-full text-xs text-neutral-300">
                      {skill}
                      <button onClick={() => removeSkill(i)} className="text-neutral-500 hover:text-red-400"><X className="w-3 h-3" /></button>
                    </span>
                  ))}
                </div>
                <div className="flex gap-2">
                  <input value={tagInputSkill} onChange={(e) => setTagInputSkill(e.target.value)} onKeyDown={(e) => { if (e.key === 'Enter') { e.preventDefault(); addSkill(); } }} placeholder="Add a skill" className={`flex-1 ${inputClass}`} />
                  <button onClick={addSkill} className="px-3 py-2 bg-neutral-800 hover:bg-orange-600 rounded-lg text-white transition-colors duration-300"><Plus className="w-4 h-4" /></button>
                </div>
              </div>

              <div>
                <p className="text-sm text-neutral-400 mb-2">Tools</p>
                <div className="flex flex-wrap gap-2 mb-2">
                  {draft.tools.map((tool, i) => (
                    <span key={i} className="flex items-center gap-1.5 px-3 py-1 bg-neutral-950 border border-neutral-800 rounded-full text-xs text-neutral-300">
                      {tool}
                      <button onClick={() => removeTool(i)} className="text-neutral-500 hover:text-red-400"><X className="w-3 h-3" /></button>
                    </span>
                  ))}
                </div>
                <div className="flex gap-2">
                  <input value={tagInputTool} onChange={(e) => setTagInputTool(e.target.value)} onKeyDown={(e) => { if (e.key === 'Enter') { e.preventDefault(); addTool(); } }} placeholder="Add a tool" className={`flex-1 ${inputClass}`} />
                  <button onClick={addTool} className="px-3 py-2 bg-neutral-800 hover:bg-orange-600 rounded-lg text-white transition-colors duration-300"><Plus className="w-4 h-4" /></button>
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between mb-2">
                  <p className="text-sm text-neutral-400">Timeline</p>
                  <button onClick={addTimelineEntry} className="flex items-center gap-1 text-xs text-orange-400 hover:text-orange-300"><Plus className="w-3.5 h-3.5" /> Add entry</button>
                </div>
                <div className="space-y-3">
                  {draft.timeline.map((entry) => (
                    <div key={entry.id} className="flex gap-2 items-start bg-neutral-950 border border-neutral-800 rounded-lg p-3">
                      <div className="flex-1 grid sm:grid-cols-3 gap-2">
                        <input value={entry.period} onChange={(e) => updateTimelineEntry(entry.id, 'period', e.target.value)} placeholder="When" className="bg-neutral-900 border border-neutral-800 rounded px-2 py-1.5 text-xs text-white focus:outline-none focus:border-orange-500" />
                        <input value={entry.title} onChange={(e) => updateTimelineEntry(entry.id, 'title', e.target.value)} placeholder="Title" className="sm:col-span-2 bg-neutral-900 border border-neutral-800 rounded px-2 py-1.5 text-xs text-white focus:outline-none focus:border-orange-500" />
                        <textarea value={entry.description} onChange={(e) => updateTimelineEntry(entry.id, 'description', e.target.value)} placeholder="Description" rows={2} className="sm:col-span-3 bg-neutral-900 border border-neutral-800 rounded px-2 py-1.5 text-xs text-white focus:outline-none focus:border-orange-500" />
                      </div>
                      <button onClick={() => removeTimelineEntry(entry.id)} className="text-neutral-600 hover:text-red-400 mt-1"><Trash2 className="w-4 h-4" /></button>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ) : (
            <div>
              <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-2 mb-4">
                <div>
                  <h3 className="text-2xl font-bold text-white">{data.name || 'Your Name'}</h3>
                  <p className="text-orange-400 font-medium">{data.role || 'Video Editor'}</p>
                </div>
                <div className="flex gap-3 text-sm text-neutral-400 flex-wrap">
                  {data.email && <span className="flex items-center gap-1.5"><Mail className="w-4 h-4" />{data.email}</span>}
                <div className="flex gap-3 text-sm text-neutral-400 flex-wrap">
  {data.email && <span className="flex items-center gap-1.5"><Mail className="w-4 h-4" />{data.email}</span>}
  
              {data.instagram && (
                <span className="flex items-center gap-1.5">
                  <svg className="w-4 h-4 text-neutral-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <rect width="20" height="20" x="2" y="2" rx="5" ry="5"/>
                    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
                    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/>
                  </svg>
                  {data.instagram}
                </span>
              )}

              {data.youtube && (
                <span className="flex items-center gap-1.5">
                  <svg className="w-4 h-4 text-neutral-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17"/>
                    <polygon points="10 15 15 12 10 9" fill="currentColor"/>
                  </svg>
                  {data.youtube}
                </span>
              )}
            </div>
                  
                </div>
              </div>
              <p className="text-neutral-300 leading-relaxed mb-6">{data.bio}</p>
              <div className="grid sm:grid-cols-2 gap-6 mb-6">
                <div>
                  <p className="text-xs uppercase tracking-wider text-neutral-500 mb-2">Skills</p>
                  <div className="flex flex-wrap gap-2">
                    {data.skills.map((skill, i) => (
                      <span key={i} className="px-3 py-1 bg-neutral-950 border border-neutral-800 rounded-full text-xs text-neutral-300">{skill}</span>
                    ))}
                  </div>
                </div>
                <div>
                  <p className="text-xs uppercase tracking-wider text-neutral-500 mb-2">Tools</p>
                  <div className="flex flex-wrap gap-2">
                    {data.tools.map((tool, i) => (
                      <span key={i} className="px-3 py-1 bg-neutral-900 border border-orange-900 rounded-full text-xs text-orange-300">{tool}</span>
                    ))}
                  </div>
                </div>
              </div>
              {data.timeline.length > 0 && (
                <div>
                  <p className="text-xs uppercase tracking-wider text-neutral-500 mb-3">Timeline</p>
                  <div className="space-y-4 border-l border-neutral-800 pl-5">
                    {data.timeline.map((entry) => (
                      <div key={entry.id} className="relative">
                        <span className="absolute -left-6 top-1.5 w-2 h-2 rounded-full bg-orange-500"></span>
                        <p className="text-xs text-neutral-500">{entry.period}</p>
                        <p className="text-white font-semibold">{entry.title}</p>
                        <p className="text-sm text-neutral-400">{entry.description}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}
        </Reveal>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Roadmap                                                             */
/* ------------------------------------------------------------------ */

function Roadmap() {
  const [progress, setProgress, status] = usePersistedState('kratos-roadmap-v1', {});

  const toggleItem = (id) => setProgress((prev) => ({ ...prev, [id]: !prev[id] }));

  const totalItems = ROADMAP_PHASES.reduce((sum, phase) => sum + phase.items.length, 0);
  const completedItems = Object.values(progress).filter(Boolean).length;
  const overallPercent = totalItems ? Math.round((completedItems / totalItems) * 100) : 0;

  let cumulative = 0;
  const reelBoundaries = ROADMAP_PHASES.map((phase) => {
    cumulative += phase.items.length;
    return (cumulative / totalItems) * 100;
  });

  const resetProgress = () => {
    if (window.confirm('Reset all roadmap progress? This cannot be undone.')) {
      setProgress({});
    }
  };

  return (
    <section id="roadmap" className="relative py-28 px-6 border-t border-neutral-900 bg-neutral-950">
      <div className="max-w-4xl mx-auto">
        <div className="flex items-start justify-between flex-wrap gap-4">
          <SceneHeader number="02" label="Progress" title="Editor's Roadmap" icon={Map} />
          <div className="flex items-center gap-3 pt-1">
            <SaveIndicator status={status} />
            <button onClick={resetProgress} className="flex items-center gap-1.5 px-3 py-1.5 font-mono text-xs border border-neutral-800 hover:border-red-500 text-neutral-500 hover:text-red-400 rounded-full transition-colors duration-300">
              <RotateCcw className="w-3.5 h-3.5" /> reset
            </button>
          </div>
        </div>

        <Reveal delay={100} className="mb-12">
          <div className="flex items-center justify-between font-mono text-xs text-neutral-500 mb-2 uppercase tracking-wider">
            <span>Overall progress</span>
            <span className="text-white">{completedItems} / {totalItems} - {overallPercent}%</span>
          </div>
          <div className="relative h-2.5 bg-neutral-900 rounded-full overflow-hidden border border-neutral-800">
            <div className="h-full bg-gradient-to-r from-orange-600 to-teal-400 rounded-full transition-all duration-700 ease-out" style={{ width: `${overallPercent}%` }}></div>
            {reelBoundaries.slice(0, -1).map((pos, i) => (
              <span key={i} className="absolute top-0 h-full w-px bg-neutral-950" style={{ left: `${pos}%` }}></span>
            ))}
          </div>
        </Reveal>

        <div className="space-y-6">
          {ROADMAP_PHASES.map((phase, phaseIndex) => {
            const phaseCompleted = phase.items.filter((item) => progress[item.id]).length;
            const phasePercent = Math.round((phaseCompleted / phase.items.length) * 100);
            return (
              <Reveal key={phase.id} delay={phaseIndex * 60}>
                <div className="relative bg-neutral-900 bg-opacity-50 border border-neutral-800 rounded-2xl p-6 overflow-hidden hover:border-neutral-700 transition-colors duration-300">
                  <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-orange-500 to-teal-400" style={{ opacity: Math.max(phasePercent / 100, 0.12) }}></div>
                  <div className="flex items-center justify-between mb-4 flex-wrap gap-2">
                    <div>
                      <p className="font-mono text-xs uppercase tracking-widest text-orange-400 mb-1">Reel {String(phaseIndex + 1).padStart(2, '0')} - {phase.timeframe}</p>
                      <h3 className="text-lg font-bold text-white">{phase.title}</h3>
                    </div>
                    <span className={`font-mono text-xs font-semibold px-3 py-1 rounded-full ${phasePercent === 100 ? 'bg-teal-900 text-teal-300' : 'bg-neutral-800 text-neutral-400'}`}>
                      {phaseCompleted}/{phase.items.length}
                    </span>
                  </div>
                  <div className="space-y-1">
                    {phase.items.map((item) => {
                      const checked = !!progress[item.id];
                      return (
                        <button key={item.id} onClick={() => toggleItem(item.id)} className="w-full flex items-center gap-3 text-left px-3 py-2 rounded-lg hover:bg-neutral-800 transition-colors duration-200 group">
                          {checked ? (
                            <CheckCircle2 className="w-5 h-5 text-orange-500 flex-shrink-0" />
                          ) : (
                            <Circle className="w-5 h-5 text-neutral-600 group-hover:text-neutral-400 flex-shrink-0" />
                          )}
                          <span className={`text-sm transition-colors duration-200 ${checked ? 'text-neutral-500 line-through' : 'text-neutral-300'}`}>{item.text}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Projects / Portfolio                                                */
/* ------------------------------------------------------------------ */

function Projects() {
  const [projects, setProjects, status] = usePersistedState('kratos-projects-v1', []);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ title: '', videoInput: '', category: 'self', description: '' });
  const [formError, setFormError] = useState('');
  const [activePlayer, setActivePlayer] = useState(null);
  const [filter, setFilter] = useState('all');

  const handleAdd = (e) => {
    e.preventDefault();
    const videoId = extractYouTubeId(form.videoInput);
    if (!form.title.trim() || !videoId) {
      setFormError('Add a title and a valid YouTube link or 11-character video ID.');
      return;
    }
    const newProject = {
      id: `proj-${Date.now()}`,
      title: form.title.trim(),
      videoId,
      category: form.category,
      description: form.description.trim(),
    };
    setProjects((prev) => [newProject, ...prev]);
    setForm({ title: '', videoInput: '', category: 'self', description: '' });
    setFormError('');
    setShowForm(false);
  };

  const handleDelete = (id) => {
    if (window.confirm('Remove this project from your portfolio?')) {
      setProjects((prev) => prev.filter((p) => p.id !== id));
      if (activePlayer === id) setActivePlayer(null);
    }
  };

  const filtered = filter === 'all' ? projects : projects.filter((p) => p.category === filter);
  const inputClass = 'bg-neutral-950 border border-neutral-800 rounded-lg px-4 py-2.5 text-white focus:outline-none focus:border-orange-500 transition-colors duration-300';

  return (
    <section id="projects" className="relative py-28 px-6 border-t border-neutral-900">
      <div className="max-w-6xl mx-auto">
        <div className="flex items-start justify-between flex-wrap gap-4">
          <SceneHeader number="03" label="Playback" title="Portfolio" icon={Film} />
          <div className="flex items-center gap-3 pt-1">
            <SaveIndicator status={status} />
            <button onClick={() => setShowForm((s) => !s)} className="flex items-center gap-2 px-4 py-2 text-sm bg-orange-600 hover:bg-orange-500 text-white font-semibold rounded-full transition-all duration-300 hover:scale-105">
              <Plus className="w-4 h-4" /> Add Project
            </button>
          </div>
        </div>

        <Reveal delay={80}>
          <p className="text-neutral-400 mb-8 mt-4 max-w-2xl">Upload your edit to YouTube, then paste the video link or ID below to preview it here.</p>
        </Reveal>

        {showForm && (
          <Reveal className="mb-10">
            <form onSubmit={handleAdd} className="bg-neutral-900 bg-opacity-60 border border-neutral-800 rounded-2xl p-6 space-y-4">
              <div className="grid sm:grid-cols-2 gap-4">
                <input value={form.title} onChange={(e) => setForm((f) => ({ ...f, title: e.target.value }))} placeholder="Project title" className={inputClass} />
                <select value={form.category} onChange={(e) => setForm((f) => ({ ...f, category: e.target.value }))} className={inputClass}>
                  <option value="self">Self-Shot</option>
                  <option value="movie">Movie & TV</option>
                  <option value="celebrity">Celebrity</option>
                  <option value="brand">Brand</option>
                </select>
              </div>
              <input value={form.videoInput} onChange={(e) => setForm((f) => ({ ...f, videoInput: e.target.value }))} placeholder="YouTube link or video ID" className={`w-full ${inputClass}`} />
              <textarea value={form.description} onChange={(e) => setForm((f) => ({ ...f, description: e.target.value }))} placeholder="What did you do in this edit?" rows={3} className={`w-full ${inputClass}`} />
              {formError && <p className="text-sm text-red-400">{formError}</p>}
              <div className="flex gap-3">
                <button type="submit" className="px-5 py-2.5 bg-orange-600 hover:bg-orange-500 text-white font-semibold rounded-full transition-colors duration-300">Save Project</button>
                <button type="button" onClick={() => { setShowForm(false); setFormError(''); }} className="px-5 py-2.5 border border-neutral-700 text-neutral-400 hover:text-white rounded-full transition-colors duration-300">Cancel</button>
              </div>
            </form>
          </Reveal>
        )}

        <div className="flex flex-wrap gap-2 mb-8">
          {['all', 'self', 'movie', 'celebrity', 'brand'].map((cat) => (
            <button key={cat} onClick={() => setFilter(cat)} className={`px-4 py-1.5 rounded-full text-xs font-semibold border transition-colors duration-300 ${filter === cat ? 'bg-orange-600 border-orange-600 text-white' : 'border-neutral-800 text-neutral-400 hover:text-white hover:border-neutral-600'}`}>
              {cat === 'all' ? 'All' : CATEGORY_META[cat].label}
            </button>
          ))}
        </div>

        {filtered.length === 0 ? (
          <Reveal className="text-center py-16 border border-dashed border-neutral-800 rounded-2xl">
            <Camera className="w-8 h-8 text-neutral-700 mx-auto mb-3" />
            <p className="text-neutral-500">No projects yet. Add your first edit above.</p>
          </Reveal>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((project, i) => {
              const meta = CATEGORY_META[project.category] || CATEGORY_META.self;
              const isPlaying = activePlayer === project.id;
              return (
                <Reveal key={project.id} delay={(i % 6) * 60}>
                  <div className={`group bg-neutral-900 bg-opacity-60 border border-neutral-800 border-l-4 ${meta.border} rounded-2xl overflow-hidden hover:border-neutral-700 transition-all duration-300 hover:-translate-y-1`}>
                    <div className="relative aspect-video bg-neutral-950">
                      {isPlaying ? (
                        <iframe
                          className="w-full h-full"
                          src={`https://www.youtube.com/embed/${project.videoId}?autoplay=1&rel=0`}
                          title={project.title}
                          allow="accelerate; autoplay; encrypted-media; picture-in-picture"
                          allowFullScreen
                        ></iframe>
                      ) : (
                        <button onClick={() => setActivePlayer(project.id)} className="w-full h-full relative">
                          <img src={`https://img.youtube.com/vi/${project.videoId}/hqdefault.jpg`} alt={project.title} loading="lazy" className="w-full h-full object-cover" />
                          <div className="absolute inset-0 bg-black bg-opacity-30 group-hover:bg-opacity-50 transition-all duration-300 flex items-center justify-center">
                            <div className="w-14 h-14 rounded-full bg-orange-600 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                              <Play className="w-6 h-6 text-white ml-1" fill="white" />
                            </div>
                          </div>
                        </button>
                      )}
                    </div>
                    <div className="p-5">
                      <div className="flex items-center justify-between mb-2">
                        <span className={`font-mono text-xs font-semibold uppercase tracking-wider ${meta.color}`}>{meta.label}</span>
                        <button onClick={() => handleDelete(project.id)} className="text-neutral-600 hover:text-red-400 transition-colors duration-300"><Trash2 className="w-4 h-4" /></button>
                      </div>
                      <h3 className="font-bold text-white mb-1">{project.title}</h3>
                      {project.description && <p className="text-sm text-neutral-400">{project.description}</p>}
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Ideas / Idea Vault                                                  */
/* ------------------------------------------------------------------ */

function Ideas() {
  const [filter, setFilter] = useState('all');
  const [expanded, setExpanded] = useState(new Set());

  const toggle = (id) => {
    setExpanded((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id); else next.add(id);
      return next;
    });
  };

  const filtered = filter === 'all' ? IDEAS : IDEAS.filter((idea) => idea.category === filter);

  return (
    <section id="ideas" className="relative py-28 px-6 border-t border-neutral-900 bg-neutral-950">
      <div className="max-w-6xl mx-auto">
        <SceneHeader number="04" label="Practice" title="Idea Vault" icon={Sparkles} />
        <Reveal delay={80}>
          <p className="text-neutral-400 mb-8 max-w-2xl">{IDEAS.length} edit ideas across self-shot content, movies and TV, celebrities, and brands, each with a starter guide so you keep stretching new skills.</p>
        </Reveal>

        <Reveal delay={120} className="flex flex-wrap gap-2 mb-10">
          {['all', 'self', 'movie', 'celebrity', 'brand'].map((cat) => (
            <button key={cat} onClick={() => setFilter(cat)} className={`px-4 py-1.5 rounded-full text-xs font-semibold border transition-colors duration-300 ${filter === cat ? 'bg-orange-600 border-orange-600 text-white' : 'border-neutral-800 text-neutral-400 hover:text-white hover:border-neutral-600'}`}>
              {cat === 'all' ? `All (${IDEAS.length})` : `${CATEGORY_META[cat].label} (${IDEAS.filter((i) => i.category === cat).length})`}
            </button>
          ))}
        </Reveal>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {filtered.map((idea, i) => {
            const meta = CATEGORY_META[idea.category];
            const isOpen = expanded.has(idea.id);
            return (
              <Reveal key={idea.id} delay={(i % 9) * 40}>
                <div className={`bg-neutral-900 bg-opacity-50 border border-neutral-800 border-l-4 ${meta.border} rounded-2xl p-5 hover:border-neutral-700 transition-colors duration-300 h-full flex flex-col`}>
                  <div className="flex items-center justify-between mb-2">
                    <span className={`font-mono text-xs font-semibold uppercase tracking-wider ${meta.color}`}>{meta.label}</span>
                    <span className="font-mono text-xs text-neutral-600">{idea.theme}</span>
                  </div>
                  <h3 className="font-bold text-white mb-2">{idea.title}</h3>
                  <p className="text-sm text-neutral-400 mb-3 flex-1">{idea.hook}</p>
                  <button onClick={() => toggle(idea.id)} className="flex items-center gap-1.5 text-xs font-semibold text-orange-400 hover:text-orange-300 transition-colors duration-300">
                    {isOpen ? 'Hide guide' : 'Show guide'}
                    <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`} />
                  </button>
                  <div className={`overflow-hidden transition-all duration-500 ease-out ${isOpen ? 'max-h-96 opacity-100 mt-4' : 'max-h-0 opacity-0'}`}>
                    <div className="space-y-3 pt-3 border-t border-neutral-800">
                      <div>
                        <p className="font-mono text-xs uppercase tracking-wider text-neutral-500 mb-1.5 flex items-center gap-1.5"><Wand2 className="w-3.5 h-3.5" /> Tools to use</p>
                        <div className="flex flex-wrap gap-1.5">
                          {idea.tools.map((tool, ti) => (
                            <span key={ti} className="px-2 py-0.5 bg-neutral-950 border border-neutral-800 rounded text-xs text-neutral-300">{tool}</span>
                          ))}
                        </div>
                      </div>
                      <div>
                        <p className="font-mono text-xs uppercase tracking-wider text-neutral-500 mb-1 flex items-center gap-1.5"><Music className="w-3.5 h-3.5" /> Soundtrack</p>
                        <p className="text-sm text-neutral-300">{idea.music}</p>
                      </div>
                      <div>
                        <p className="font-mono text-xs uppercase tracking-wider text-neutral-500 mb-1.5 flex items-center gap-1.5"><Palette className="w-3.5 h-3.5" /> Skill focus</p>
                        <div className="flex flex-wrap gap-1.5">
                          {idea.skills.map((skill, si) => (
                            <span key={si} className="px-2 py-0.5 bg-neutral-800 rounded text-xs text-neutral-400">{skill}</span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Footer                                                              */
/* ------------------------------------------------------------------ */

function Footer() {
  return (
    <footer className="border-t border-neutral-900 py-10 px-6">
      <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          <Clapperboard className="w-4 h-4 text-orange-500" />
          <span className="font-bold tracking-widest text-white text-sm">KRATOS</span>
          <span className="text-neutral-600 text-sm">- Every Frame. Full Power.</span>
        </div>
        <p className="text-neutral-600 text-xs font-mono">Built one edit at a time.</p>
      </div>
    </footer>
  );
}

/* ------------------------------------------------------------------ */
/* App                                                                 */
/* ------------------------------------------------------------------ */

export default function KratosPortfolio() {
  return (
    <div className="min-h-screen bg-neutral-950 text-neutral-200">
      <ScrubberBar />
      <Nav />
      <Hero />
      <About />
      <Roadmap />
      <Projects />
      <Ideas />
      <Footer />
    </div>
  );
}
