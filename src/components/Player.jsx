import React, { useContext } from "react";
import { assets } from "../assets/assets";
import { PlayerContext } from "../context/PlayerContext";


const Player = () => {

  const {track,seekBar, seekBg, playStatus, play, pause, time, previous, next, seekSong } = useContext(PlayerContext);

  return (
    <div className="h-[10%] bg-black flex items-center text-white px-4">
      {/* LEFT — Song Info */}
      <div className="hidden lg:flex items-center gap-4 w-[25%]">
        <img src={track.image} className="w-12 rounded" alt="song" />
        <div>
          <p className="text-sm font-medium">{track.name}</p>
          <p className="text-xs text-gray-400">
            {track?.desc?.slice(0, 18)}
          </p>
        </div>
      </div>

      {/* CENTER — Controls + Progress */}
      <div className="flex flex-col items-center gap-2 w-[50%]">
        {/* Controls */}
        <div className="flex items-center gap-4">
          <img className="w-4 cursor-pointer" src={assets.shuffle_icon} alt="shuffle"/>
          <img onClick={previous} className="w-4 cursor-pointer" src={assets.prev_icon} alt="prev"/>
          {playStatus ?
           <img onClick ={pause} className="w-5 cursor-pointer" src={assets.pause_icon} alt="pause"/> 
           :<img onClick ={play} className="w-5 cursor-pointer" src={assets.play_icon} alt="play"/>}
          
          <img onClick={next} className="w-4 cursor-pointer" src={assets.next_icon} alt="next"/>
          <img className="w-4 cursor-pointer" src={assets.loop_icon} alt="loop"/>
        </div>

        {/* Progress Bar */}
        <div className="flex items-center gap-3 w-full">
          <p className="text-xs text-gray-400">{time.currentTime.minute}:{time.currentTime.second}</p>

          <div ref={seekBg} onClick={seekSong} className="flex-1 bg-gray-300 rounded-full h-1 cursor-pointer">
            <div ref={seekBar} className="bg-green-800 h-1 w-[30%] rounded-full"></div>
          </div>

          <p className="text-xs text-gray-400">{time.totalTime.minute}:{time.totalTime.second}</p>
        </div>
      </div>
      <div className="hidden lg:flex items-center justify-end gap-3 w-[25%] opacity-75">
        <img className="w-4 cursor-pointer" src={assets.play_icon} alt="" />
        <img className="w-4 cursor-pointer" src={assets.mic_icon} alt="" />
        <img className="w-4 cursor-pointer" src={assets.queue_icon} alt="" />
        <img className="w-4 cursor-pointer" src={assets.speaker_icon} alt="" />
        <img className="w-4 cursor-pointer" src={assets.volume_icon} alt="" />
        <div className="w-20 bg-slate-50 h-1 rounded"></div>
        <img
          className="w-4 cursor-pointer"
          src={assets.mini_player_icon}
          alt=""
        />
        <img className="w-4 cursor-pointer" src={assets.zoom_icon} alt="" />
      </div>
    </div>
  );
};

export default Player;
