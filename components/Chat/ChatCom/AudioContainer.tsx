import React, { Suspense, useEffect, useRef, useState } from "react";
import { GrDownload } from "react-icons/gr";
// import { AudioVisualizer } from "react-audio-visualize";
import { FaPlay } from "react-icons/fa";
import { FaPause } from "react-icons/fa";
import styles from "./todaychat.module.scss";
const AudioVisualizer = React.lazy(() =>
  import("react-audio-visualize").then((module) => ({
    default: module.AudioVisualizer,
  })),
);

const AudioContainer = ({
  media,
  baseUrl,
}: {
  media: any;
  baseUrl: string;
}) => {
  const fileUrl = `${baseUrl}/${media}`;
  const [audioBlob, setAudioBlob] = useState<Blob | null>(null);
  const audioRef = useRef<HTMLAudioElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);

  useEffect(() => {
    const fetchAudio = async () => {
      try {
        const response = await fetch(fileUrl);
        const blob = await response.blob();
        setAudioBlob(blob);
      } catch (error) {
        console.error("Error fetching audio:", error);
      }
    };
    fetchAudio();
  }, [fileUrl]);

  useEffect(() => {
    const audio = audioRef.current;

    const handleTimeUpdate = () => {
      if (audio) {
        setCurrentTime(audio.currentTime);
      }
    };

    const handleLoadedMetadata = () => {
      if (audio) {
        setDuration(audio.duration);
      }
    };

    if (audio) {
      audio.addEventListener("timeupdate", handleTimeUpdate);
      audio.addEventListener("loadedmetadata", handleLoadedMetadata);

      return () => {
        audio.removeEventListener("timeupdate", handleTimeUpdate);
        audio.removeEventListener("loadedmetadata", handleLoadedMetadata);
      };
    }
  }, [audioRef]);

  const handlePlayPause = () => {
    if (!audioRef.current) return;

    if (isPlaying) {
      audioRef.current.pause();
      setIsPlaying(false);
    } else {
      document.querySelectorAll("audio").forEach((audio) => {
        if (audio !== audioRef.current) {
          audio.pause();
        }
      });
      document.querySelectorAll(".playPauseButton").forEach((button) => {
        if (
          button !==
          audioRef.current?.parentElement?.querySelector(".playPauseButton")
        ) {
          button.classList.remove("playing");
        }
      });

      audioRef.current.play();
      setIsPlaying(true);
    }
  };

  const handleSeek = (event: React.MouseEvent<HTMLDivElement>) => {
    if (!audioRef.current) return;

    const rect = event.currentTarget.getBoundingClientRect();
    const clickX = event.clientX - rect.left;
    const percentage = clickX / rect.width;

    if (audioRef.current.duration) {
      audioRef.current.currentTime = percentage * audioRef.current.duration;
      setCurrentTime(audioRef.current.currentTime);
    }
  };

  // const formatTime = (timeInSeconds: number) => {
  //   const minutes = Math.floor(timeInSeconds / 60);
  //   const seconds = Math.floor(timeInSeconds % 60);
  //   return `${minutes}:${seconds < 10 ? "0" + seconds : seconds}`;
  // };

  const formatTime = (timeInSeconds?: number) => {
    if (!timeInSeconds || !isFinite(timeInSeconds)) return "0:00";
    const minutes = Math.floor(timeInSeconds / 60);
    const seconds = Math.floor(timeInSeconds % 60);
    return `${minutes}:${seconds < 10 ? "0" + seconds : seconds}`;
  };

  const handleDownload = async (event: React.MouseEvent) => {
    event.preventDefault();

    try {
      const response = await fetch(fileUrl);
      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);
      const anchor = document.createElement("a");
      anchor.href = url;
      anchor.download = media.url || "audio.mp3";
      document.body.appendChild(anchor);
      anchor.click();
      try {
        if (document.body.contains(anchor)) {
          document.body.removeChild(anchor);
        } else {
          anchor.remove();
        }
      } catch (e) {
        anchor.remove();
      }
      window.URL.revokeObjectURL(url);
    } catch (error) {
      console.error("Error downloading audio:", error);
    }
  };

  return (
    <div className={styles.audiomessageFile}>
      <div className={styles.audiofileContainer}>
        <audio
          ref={audioRef}
          className={styles.audioPlayer}
          onLoadedMetadata={(e: any) => {
            // console.log("duration", e.target.duration);
            setDuration(e.target.duration);
          }}
          onEnded={() => {
            setIsPlaying(false);
            setCurrentTime(0);
          }}
          style={{ display: "none" }}
        >
          <source src={fileUrl} type={media.mime || "audio/mp3"} />
        </audio>

        <div className={styles.visualizerContainer}>
          <button onClick={handlePlayPause} className={styles.playPauseButton}>
            {isPlaying ? (
              <FaPause className={styles.visual} />
            ) : (
              <FaPlay className={styles.visual} />
            )}
          </button>

          <div className={styles.waveformAndTimeContainer}>
            <Suspense fallback={<div>Loading Slider...</div>}>
              {audioBlob && (
                <div className={styles.waveformContainer} onClick={handleSeek}>
                  <AudioVisualizer
                    blob={audioBlob}
                    width={150}
                    height={30}
                    barWidth={2}
                    gap={3}
                    style={{ cursor: "pointer" }}
                    barColor="#aaa"
                    barPlayedColor="black"
                    currentTime={currentTime}
                  />
                </div>
              )}
            </Suspense>

            <div className={styles.timeDisplay}>
              <span className={styles.currentTime}>
                {formatTime(currentTime)}
              </span>
              <span className={styles.totalTime}>{formatTime(duration)}</span>
            </div>

            <button onClick={handleDownload} className={styles.downloadBtn}>
              <GrDownload className={styles.filedownlaodIcon} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AudioContainer;
