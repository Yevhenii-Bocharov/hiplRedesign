import React, { useState, useEffect, useRef } from "react";
import styles from "./BigPic.module.scss";
import video from "../../../static/video.mp4";
import video2 from "../../../static/video2.mp4";
import video3 from "../../../static/video3.mp4";
import arrowIcon from "../../../static/right-arrow.png";
const videos = [video, video2, video3];

interface PicDescProps {
  title: string;
  video: number;
  link: string;
}

export function BigPic(props: PicDescProps) {
  const [showScrollBtn, setShowScrollBtn] = useState(true);
  const [hasAnimated, setHasAnimated] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const currentVideo = videos[props.video - 1];

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY;
      setShowScrollBtn(scrollPosition <= 500);

      const rect = containerRef.current?.getBoundingClientRect();
      if (rect && rect.top <= window.innerHeight && !hasAnimated) {
        setHasAnimated(true);
      }
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll();

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, [hasAnimated]);

  return (
    <div className={styles.container} ref={containerRef}>
      <a href={props.link}>
        <div className={styles.videoContainer}>
          <video autoPlay loop muted className={styles.video}>
            <source src={currentVideo} type="video/mp4" />
          </video>

          <div className={styles.contentContainer}>
            <div className={styles.contentTextBox}>
              <h1
                className={`${styles.title} ${hasAnimated ? styles.visibleTitle : ""}`}
              >
                {props.title}
                {/* If you ever want the arrow back, just leave it as an img tag like this: */}
                {/* <img src={arrowIcon} alt="arrow" className={styles.arrow} /> */}
              </h1>
            </div>
          </div>
        </div>
      </a>
    </div>
  );
}
