import React, { useState, useRef, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "./Podcast.css";

const playlist = [
  { title: "Ondra Renda", img: "https://i.pinimg.com/736x/69/9c/0e/699c0e2816c262dd5f5656e111ac6cca.jpg", audio: "/audio1mp3mp4.mp3" },
  { title: "Pirai Thedum", img: "https://i.pinimg.com/736x/df/b2/36/dfb23696b9a5e12d10ecd268ee95d074.jpg", audio: "/audio2mp3mp4.mp3" },
  { title: "Un Vizhigalil ", img: "https://www.cinejosh.com/gallereys/movies/normal/darling_tamil_movie_stills_0212141044/darling_tamil_movie_stills_0212141044_008.jpg", audio: "/audio3mp3mp4.mp3" },
  { title: "Visiri", img: "https://i.pinimg.com/736x/86/f3/6a/86f36a894d13a9e3473aeab5b383a6da.jpg", audio: "/audio4mp3mp4.mp3" },
  { title: "Raasave Unna Nambi", img: "https://c.saavncdn.com/201/Muthal-Mariyathai-Tamil-2021-20230407025918-500x500.jpg", audio: "/audio5mp3mp4.mp3" },
  { title: "Idhu Varai", img: "https://i.pinimg.com/236x/bd/95/78/bd95784949e469c21b9055a7cb54eca5.jpg", audio: "/audio6mp3mp4.mp3" },
  { title: "Un Vizhigalil", img: "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEjFSMAE4JOXBsqgUsJ5A_6OyxkY4M1SMEiQVS-bG_-AK-JfglNHAyYSMhZE4vtt2XZ4kd4FU4CJWIR8PMXMUHS5nCud_u7WYpPJKNKgtansfCPIqaO83qkr3k3O3hF7a8Nn4JIHLF9ycrc/w1200-h630-p-k-no-nu/23879313-MaanKarate.jpg", audio: "/audio7mp3mp4.mp3" },
  { title: "En Nanbane", img: "https://sund-images.sunnxt.com/75736/1000x1500_a660c491-4aa0-4838-b093-8ef8295635a5.jpg", audio: "/audio8mp3mp4.mp3" }
];

function Podcast() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [currentTime, setCurrentTime] = useState("0:00");
  const [duration, setDuration] = useState("0:00");

  const audioRef = useRef(null);
  const navigate = useNavigate();

  const formatTime = (time) => {
    if (!time) return "0:00";
    const minutes = Math.floor(time / 60);
    const seconds = Math.floor(time % 60);
    return `${minutes}:${seconds < 10 ? "0" + seconds : seconds}`;
  };

  const togglePlay = () => {
    if (!audioRef.current) return;

    if (isPlaying) {
      audioRef.current.pause();
    } else {
      audioRef.current.play();
    }
    setIsPlaying(!isPlaying);
  };

  const nextSong = () => {
    if (currentIndex < playlist.length - 1) {
      setCurrentIndex(currentIndex + 1);
      setIsPlaying(false);
    }
  };

  const prevSong = () => {
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1);
      setIsPlaying(false);
    }
  };

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const updateTime = () => {
      setCurrentTime(formatTime(audio.currentTime));
      setProgress((audio.currentTime / audio.duration) * 100);
    };

    const setAudioDuration = () => {
      setDuration(formatTime(audio.duration));
    };

    audio.addEventListener("timeupdate", updateTime);
    audio.addEventListener("loadedmetadata", setAudioDuration);

    return () => {
      audio.removeEventListener("timeupdate", updateTime);
      audio.removeEventListener("loadedmetadata", setAudioDuration);
    };
  }, [currentIndex]);

  return (
    <div className="spotify-container">
      <h1 className="playlist-title">Our Playlist!💖 </h1>

      <div className="music-card">

        <img
          src={playlist[currentIndex].img}
          alt="album"
          className="album-cover"
        />

        <div className="song-info">
          <p className="song-title">
            {playlist[currentIndex].title}
          </p>
        </div>

        <div className="progress-bar">
          <div
            className="progress"
            style={{ width: `${progress}%` }}
          ></div>
        </div>

        {/* 🔥 TIME DISPLAY */}
        <div className="time-display">
          <span>{currentTime}</span>
          <span>{duration}</span>
        </div>

        <div className="controls">
          <button className="control-btn" onClick={prevSong}>⏮</button>

          <button className="play-btn" onClick={togglePlay}>
  {isPlaying ? (
    <div className="pause-icon">
      <span></span>
      <span></span>
    </div>
  ) : (
    <div className="play-triangle"></div>
  )}
</button>

          <button className="control-btn" onClick={nextSong}>⏭</button>
        </div>

        {currentIndex === playlist.length - 1 && (
          <button
            className="surprise-btn"
            onClick={() => navigate("/birthday")}
          >
            Click Here💖
          </button>
        )}

      </div>

      <audio ref={audioRef} src={playlist[currentIndex].audio} />
    </div>
  );
}

export default Podcast;