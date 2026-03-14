import { useRef, useState } from "react";

export default function useDragSlider() {
  const trackRef = useRef(null);
  const [progress, setProgress] = useState(0);

  const isDown = useRef(false);
  const startX = useRef(0);
  const scrollLeft = useRef(0);

  const updateProgress = () => {
    const el = trackRef.current;

    const percent = el.scrollLeft / (el.scrollWidth - el.clientWidth);

    setProgress(percent * 100);
  };

  const onMouseDown = (e) => {
    isDown.current = true;

    startX.current = e.pageX;
    scrollLeft.current = trackRef.current.scrollLeft;
  };

  const onMouseLeave = () => {
    isDown.current = false;
  };

  const onMouseUp = () => {
    isDown.current = false;
  };

  const onMouseMove = (e) => {
    if (!isDown.current) return;

    e.preventDefault();

    const walk = (e.pageX - startX.current) * 1.2;

    trackRef.current.scrollLeft = scrollLeft.current - walk;

    updateProgress();
  };

  const onScroll = () => {
    updateProgress();
  };

  return {
    trackRef,
    progress,
    onMouseDown,
    onMouseLeave,
    onMouseUp,
    onMouseMove,
    onScroll,
  };
}
