import { useEffect, useState } from "react";

/**
 * true, только если устройство умеет в точный указатель (мышь/трекпад).
 * На touch-устройствах все hover-эффекты отключаются.
 */
export function useFinePointer(): boolean {
  const [fine, setFine] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(hover: hover) and (pointer: fine)");
    const update = () => setFine(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  return fine;
}
