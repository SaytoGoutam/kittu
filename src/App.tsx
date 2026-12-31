import { useCallback, useEffect, useState } from 'react';
import { DEFAULT_PIANO_FALLBACK, PLAYLIST, SongTrack } from './data/content';
import { AudioSourceKind, sharedAudioEngine } from './audio/romanticAudioEngine';
import { AmbientBackdrop } from './components/AmbientBackdrop';
import { FloatingNavAndAudio } from './components/FloatingNavAndAudio';
import { HeroIntro } from './components/HeroIntro';
import { CinematicStory } from './components/CinematicStory';
import { LettersSection } from './components/LettersSection';
import { HinglishLoveSection } from './components/HinglishLoveSection';
import { MemoriesGallery } from './components/MemoriesGallery';
import { ShayariCorner } from './components/ShayariCorner';
import { ReasonsSection } from './components/ReasonsSection';
import { MusicRoom } from './components/MusicRoom';
import { SurprisesSection } from './components/SurprisesSection';
import { CountdownSection } from './components/CountdownSection';
import { PromisesAndFuture } from './components/PromisesAndFuture';
import { KittuFormSection } from './components/KittuFormSection';
import { FinalLetterSection } from './components/FinalLetterSection';

export function App() {
  const [activeTrackIndex, setActiveTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [sourceKind, setSourceKind] = useState<AudioSourceKind>('piano');
  const [elapsed, setElapsed] = useState(0);
  const [duration, setDuration] = useState(96);
  const [visualizerBars, setVisualizerBars] = useState<number[]>(() =>
    Array.from({ length: 24 }, () => 0.12)
  );
  const [previewStatus, setPreviewStatus] = useState<string | null>(null);
  const [audioEnabledByUser, setAudioEnabledByUser] = useState(false);

  const [discoveredIds, setDiscoveredIds] = useState<string[]>([]);
  const [activeToast, setActiveToast] = useState<{ label: string; message: string } | null>(
    null
  );

  const activeTrack = PLAYLIST[activeTrackIndex] ?? DEFAULT_PIANO_FALLBACK;

  const startTrackPlayback = useCallback(async (index: number) => {
    const track = PLAYLIST[index] ?? DEFAULT_PIANO_FALLBACK;
    setAudioEnabledByUser(true);
    setPreviewStatus(null);

    if (track.audioSrc) {
      const ok = await sharedAudioEngine.playAudioUrl(track.audioSrc, 'local');
      if (ok) {
        setSourceKind('local');
        setIsPlaying(true);
        return;
      }
    }

    sharedAudioEngine.configureTrack(track.scaleNotes, track.tempoBpm);
    sharedAudioEngine.startPianoSynth(true);
    setSourceKind('piano');
    setIsPlaying(true);
  }, []);

  useEffect(() => {
    sharedAudioEngine.setCallbacks(
      (cur, dur) => {
        setElapsed(cur);
        setDuration(dur);
      },
      () => {
        if (PLAYLIST.length === 0) {
          void startTrackPlayback(0);
          return;
        }
        setActiveTrackIndex((prev) => {
          const next = (prev + 1) % PLAYLIST.length;
          void startTrackPlayback(next);
          return next;
        });
      }
    );

    return () => {
      sharedAudioEngine.destroy();
    };
  }, [startTrackPlayback]);

  useEffect(() => {
    if (!isPlaying) {
      setVisualizerBars(Array.from({ length: 24 }, () => 0.1));
      return;
    }

    let raf = 0;
    const updateBars = () => {
      setVisualizerBars(sharedAudioEngine.getFrequencyBars(24));
      raf = window.requestAnimationFrame(updateBars);
    };
    raf = window.requestAnimationFrame(updateBars);
    return () => window.cancelAnimationFrame(raf);
  }, [isPlaying]);

  const handleTogglePlay = async () => {
    setAudioEnabledByUser(true);
    if (isPlaying) {
      sharedAudioEngine.pause();
      setIsPlaying(false);
      return;
    }

    const kind = sharedAudioEngine.getSourceKind();
    if (kind === 'local' || kind === 'preview') {
      const resumed = await sharedAudioEngine.resumeMediaIfPaused();
      if (resumed) {
        setIsPlaying(true);
        return;
      }
    }

    await startTrackPlayback(activeTrackIndex);
  };

  const handleSelectTrack = (index: number) => {
    setActiveTrackIndex(index);
    void startTrackPlayback(index);
  };

  const handleNext = () => {
    if (PLAYLIST.length === 0) {
      void startTrackPlayback(0);
      return;
    }
    const next = (activeTrackIndex + 1) % PLAYLIST.length;
    setActiveTrackIndex(next);
    void startTrackPlayback(next);
  };

  const handlePrev = () => {
    if (PLAYLIST.length === 0) {
      void startTrackPlayback(0);
      return;
    }
    const prev = (activeTrackIndex - 1 + PLAYLIST.length) % PLAYLIST.length;
    setActiveTrackIndex(prev);
    void startTrackPlayback(prev);
  };

  const handleSeek = (seconds: number) => {
    sharedAudioEngine.seek(seconds);
  };

  const handleLoadOfficialPreview = async (track: SongTrack) => {
    setAudioEnabledByUser(true);
    setPreviewStatus(`Searching Apple Music licensed preview for “${track.title}”...`);
    try {
      const resp = await fetch(
        `https://itunes.apple.com/search?term=${encodeURIComponent(
          track.searchQuery
        )}&entity=song&limit=1`
      );
      if (!resp.ok) {
        throw new Error('Preview lookup unavailable');
      }
      const data = (await resp.json()) as {
        results?: Array<{ previewUrl?: string; trackName?: string; artistName?: string }>;
      };
      const match = data.results?.[0];
      if (!match?.previewUrl) {
        setPreviewStatus(
          `No official 30s preview returned for “${track.title}” — playing built-in piano score instead.`
        );
        void startTrackPlayback(activeTrackIndex);
        return;
      }

      const played = await sharedAudioEngine.playOfficialPreview(match.previewUrl);
      if (played) {
        setSourceKind('preview');
        setIsPlaying(true);
        setPreviewStatus(
          `Now playing official 30s preview: ${match.trackName ?? track.title} — ${
            match.artistName ?? track.artist
          }`
        );
      } else {
        setPreviewStatus(
          'Browser blocked preview playback; switched back to live built-in piano arrangement.'
        );
        void startTrackPlayback(activeTrackIndex);
      }
    } catch {
      setPreviewStatus(
        'Offline or network restricted — playing live built-in romantic piano arrangement.'
      );
      void startTrackPlayback(activeTrackIndex);
    }
  };

  const handleOpenSurprise = () => {
    const el = document.getElementById('story');
    el?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleStartMusicOptional = () => {
    setAudioEnabledByUser(true);
    if (!isPlaying) {
      void startTrackPlayback(activeTrackIndex);
    }
    const el = document.getElementById('story');
    el?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleDiscoverNote = (id: string, message: string, label: string) => {
    setDiscoveredIds((prev) => (prev.includes(id) ? prev : [...prev, id]));
    setActiveToast({ label, message });
  };

  const handlePlayCelebrationChime = useCallback(() => {
    sharedAudioEngine.playCelebrationChime();
  }, []);

  return (
    <div className="relative min-h-screen overflow-x-hidden text-[#fff6f2]">
      <AmbientBackdrop />

      <FloatingNavAndAudio
        currentTrack={activeTrack}
        isPlaying={isPlaying}
        onToggleMusic={() => {
          void handleTogglePlay();
        }}
        discoveredIds={discoveredIds}
        activeToast={activeToast}
        onDismissToast={() => setActiveToast(null)}
      />

      <main className="relative z-10">
        <HeroIntro
          onOpenSurprise={handleOpenSurprise}
          onStartMusicOptional={handleStartMusicOptional}
          discoveredIds={discoveredIds}
          onDiscoverNote={handleDiscoverNote}
        />

        <CinematicStory
          discoveredIds={discoveredIds}
          onDiscoverNote={handleDiscoverNote}
        />

        <LettersSection />

        <HinglishLoveSection />

        <MemoriesGallery />

        <ShayariCorner
          discoveredIds={discoveredIds}
          onDiscoverNote={handleDiscoverNote}
        />

        <ReasonsSection />

        <MusicRoom
          tracks={PLAYLIST}
          activeIndex={activeTrackIndex}
          isPlaying={isPlaying}
          sourceKind={sourceKind}
          elapsed={elapsed}
          duration={duration}
          visualizerBars={visualizerBars}
          previewStatus={previewStatus}
          onSelectTrack={handleSelectTrack}
          onTogglePlay={() => {
            void handleTogglePlay();
          }}
          onNext={handleNext}
          onPrev={handlePrev}
          onSeek={handleSeek}
          onLoadOfficialPreview={(track) => {
            void handleLoadOfficialPreview(track);
          }}
        />

        <SurprisesSection />

        <CountdownSection
          audioEnabledByUser={audioEnabledByUser}
          onPlayCelebrationChime={handlePlayCelebrationChime}
          discoveredIds={discoveredIds}
          onDiscoverNote={handleDiscoverNote}
        />

        <PromisesAndFuture />

        <KittuFormSection />

        <FinalLetterSection
          discoveredIds={discoveredIds}
          onDiscoverNote={handleDiscoverNote}
        />
      </main>
    </div>
  );
}

export default App;
