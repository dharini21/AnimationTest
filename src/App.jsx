import { useEffect, useRef, useState } from "react";
import Stars from "./components/Stars";
import Clouds from "./components/Clouds";
import Mars from "./components/Mars";
import Moon from "./components/Moon";
import Earth from "./components/Earth";
import Rocket from "./components/Rocket";
import Explosion from "./components/Explosion";
import RefreshButton from "./components/RefreshButton";
import "./App.css";

export default function App() {
  const [rocketPos, setRocketPos] = useState({ x: 300, bottom: 128 });
  const [rocketAngle, setRocketAngle] = useState(0);
  const [launched, setLaunched] = useState(false);
  const [exploded, setExploded] = useState(false);
  const [moonVisible, setMoonVisible] = useState(true);
  const [rocketVisible, setRocketVisible] = useState(true);
  const animRef = useRef(null);
  const startTimeRef = useRef(null);

  const MOON_CX = 190 + 74;
  const MOON_CY = 48 + 71;
  const TARGET_X = MOON_CX - 26;
  const TARGET_BOTTOM = 660 - MOON_CY - 26;
  const START_X = 300;
  const START_BOTTOM = 128;
  const DURATION = 3500;

  function ease(t) {
    return t < 0.5 ? 2 * t * t : -1 + (4 - 2 * t) * t;
  }

  useEffect(() => {
    const timeout = setTimeout(() => {
      setLaunched(true);
      startTimeRef.current = null;

      function animate(ts) {
        if (!startTimeRef.current) startTimeRef.current = ts;
        const elapsed = ts - startTimeRef.current;
        const t = Math.min(elapsed / DURATION, 1);
        const e = ease(t);

        const rx = START_X + (TARGET_X - START_X) * e;
        const rb = START_BOTTOM + (TARGET_BOTTOM - START_BOTTOM) * e;
        const angle =
          (Math.atan2(TARGET_X - START_X, Math.abs(TARGET_BOTTOM - START_BOTTOM)) *
            180 *
            0.45) /
          Math.PI;

        setRocketPos({ x: rx, bottom: rb });
        setRocketAngle(angle);

        if (t < 1) {
          animRef.current = requestAnimationFrame(animate);
        } else {
          setMoonVisible(false);
          setRocketVisible(false);
          setExploded(true);
        }
      }

      animRef.current = requestAnimationFrame(animate);
    }, 1100);

    return () => {
      clearTimeout(timeout);
      if (animRef.current) cancelAnimationFrame(animRef.current);
    };
  }, []);

  return (
    <div id="space">
      <Stars />
      <Clouds />
      <Mars />
      {moonVisible && <Moon />}
      <Earth />
      {rocketVisible && (
        <Rocket
          x={rocketPos.x}
          bottom={rocketPos.bottom}
          angle={rocketAngle}
          launched={launched}
        />
      )}
      {exploded && <Explosion cx={MOON_CX} cy={MOON_CY} />}
      <RefreshButton />
    </div>
  );
}
