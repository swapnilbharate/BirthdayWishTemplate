import { createContext, useContext, useState, useEffect } from 'react';
import { Howl, Howler } from 'howler';

const MusicContext = createContext();

export const useMusic = () => useContext(MusicContext);

export const MusicProvider = ({ children }) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [volume, setVolume] = useState(0.5);
  const [sound, setSound] = useState(null);

  useEffect(() => {
    // In a real scenario, you'd place a file in public/assets/music/bgm.mp3
    // For now, we use a placeholder online instrumental track or just initialize Howl ready
    const bgMusic = new Howl({
      src: ['/assets/music/happy-childrens-tunes.mp3'], // Happy Children's Tunes
      autoplay: true, // Attempt to autoplay
      html5: true, // Force HTML5 audio to allow playing before full download
      loop: true,
      volume: 0.5,
      onloaderror: () => console.log('Error loading music'),
      onplayerror: () => {
        bgMusic.once('unlock', function() {
          bgMusic.play();
        });
      },
      onplay: () => setIsPlaying(true)
    });

    // Try playing manually as well on mount
    if (!bgMusic.playing()) {
      bgMusic.play();
    }

    setSound(bgMusic);

    return () => {
      bgMusic.unload();
    };
  }, []);

  const togglePlay = () => {
    if (!sound) return;
    
    if (isPlaying) {
      sound.pause();
      setIsPlaying(false);
    } else {
      sound.play();
      setIsPlaying(true);
    }
  };

  const changeVolume = (newVolume) => {
    if (sound) {
      sound.volume(newVolume);
      setVolume(newVolume);
    }
  };

  return (
    <MusicContext.Provider value={{ isPlaying, togglePlay, volume, changeVolume, setIsPlaying, sound }}>
      {children}
    </MusicContext.Provider>
  );
};
