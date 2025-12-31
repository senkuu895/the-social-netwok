
import React, { useState, useRef, useEffect } from 'react';
import { SOUNDTRACKS } from '../constants';

interface AudioPlayerProps {
  autoPlayTrigger?: boolean;
}

const AudioPlayer: React.FC<AudioPlayerProps> = ({ autoPlayTrigger }) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [showPlaylist, setShowPlaylist] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  
  const currentTrack = SOUNDTRACKS[currentTrackIndex];

  useEffect(() => {
    if (autoPlayTrigger && !isPlaying) {
      handleToggle(true);
    }
  }, [autoPlayTrigger]);

  const handleToggle = (forcePlay?: boolean) => {
    if (!audioRef.current) return;
    
    const shouldPlay = typeof forcePlay === 'boolean' ? forcePlay : !isPlaying;
    
    if (shouldPlay) {
      audioRef.current.play().catch(e => console.log("Audio play blocked. Click play manually."));
      setIsPlaying(true);
    } else {
      audioRef.current.pause();
      setIsPlaying(false);
    }
  };

  const selectTrack = (index: number) => {
    setCurrentTrackIndex(index);
    setIsPlaying(true);
  };

  useEffect(() => {
    if (audioRef.current && isPlaying) {
      audioRef.current.load();
      audioRef.current.play().catch(e => console.log("Play interrupted or blocked."));
    }
  }, [currentTrackIndex]);

  return (
    <div className="border border-[#D8DFEA] bg-[#F7F7F7] mt-4 overflow-hidden shadow-sm">
      <div className="bg-[#3B5998] text-white font-bold text-[10px] p-1.5 uppercase flex justify-between items-center">
        <span>Kirkland Audio</span>
        <button 
          onClick={() => setShowPlaylist(!showPlaylist)}
          className="text-[9px] bg-white/10 px-1.5 py-0.5 rounded hover:bg-white/20 transition-colors border border-white/20"
        >
          {showPlaylist ? 'Hide' : 'Playlist'}
        </button>
      </div>
      
      {/* Current Track Controls */}
      <div className="p-2.5 flex items-center space-x-3 bg-white">
        <button 
          onClick={() => handleToggle()}
          className="bg-[#F7F7F7] border border-gray-300 p-1 hover:bg-gray-100 flex items-center justify-center w-8 h-8 flex-shrink-0 transition-colors"
        >
          {isPlaying ? (
            <div className="w-2.5 h-2.5 bg-[#3B5998]"></div>
          ) : (
            <div className="w-0 h-0 border-t-[5.5px] border-t-transparent border-l-[9px] border-l-[#3B5998] border-b-[5.5px] border-b-transparent ml-0.5"></div>
          )}
        </button>
        <div className="overflow-hidden flex-1">
          <p className="text-[10px] font-bold text-[#3B5998] truncate leading-tight">{currentTrack.title}</p>
          <div className="flex items-center justify-between mt-0.5">
            <p className="text-[9px] text-gray-400 uppercase italic">Now Playing</p>
            {isPlaying && (
              <div className="flex space-x-0.5 items-end h-2">
                <div className="w-0.5 bg-[#3B5998] animate-[bounce_0.6s_infinite]"></div>
                <div className="w-0.5 bg-[#3B5998] animate-[bounce_0.8s_infinite]"></div>
                <div className="w-0.5 bg-[#3B5998] animate-[bounce_0.5s_infinite]"></div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Expandable Playlist Area */}
      {showPlaylist && (
        <div className="border-t border-[#D8DFEA] p-1 bg-[#F7F7F7] max-h-[160px] overflow-y-auto animate-in fade-in slide-in-from-top-1 duration-200">
          {SOUNDTRACKS.map((track, index) => (
            <div 
              key={track.id}
              onClick={() => selectTrack(index)}
              className={`text-[10px] cursor-pointer hover:bg-white p-1.5 px-2 transition-colors flex items-center group border-b border-gray-100 last:border-0 ${
                currentTrackIndex === index ? 'text-[#3B5998] bg-blue-50/50 font-bold' : 'text-gray-600'
              }`}
            >
              <span className="mr-3 opacity-40 text-[9px] w-3">{index + 1}</span>
              <span className="truncate flex-1">
                {track.title}
              </span>
              {currentTrackIndex === index && (
                <span className="text-[#3B5998] text-[8px]">●</span>
              )}
            </div>
          ))}
        </div>
      )}

      <audio 
        ref={audioRef} 
        src={currentTrack.url} 
        loop 
        onPlay={() => setIsPlaying(true)} 
        onPause={() => setIsPlaying(false)} 
      />
    </div>
  );
};

export default AudioPlayer;
