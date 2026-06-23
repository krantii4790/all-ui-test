import { useRef } from "react";

export default function MagneticButton({
  children,
}: {
  children: React.ReactNode;
}) {

  const ref = useRef<HTMLButtonElement>(null);

  const move = (
    e: React.MouseEvent<HTMLButtonElement>
  ) => {

    const btn = ref.current;

    if (!btn) return;

    const rect = btn.getBoundingClientRect();

    const x =
      e.clientX -
      rect.left -
      rect.width / 2;

    const y =
      e.clientY -
      rect.top -
      rect.height / 2;

    btn.style.transform =
      `translate(${x * 0.15}px, ${y * 0.15}px)`;
  };

  const leave = () => {

    if (!ref.current) return;

    ref.current.style.transform =
      "translate(0px,0px)";
  };

  return (
    <button
      ref={ref}
      onMouseMove={move}
      onMouseLeave={leave}
      className="
      px-8
      py-4
      bg-indigo-500
      rounded-full
      "
    >
      {children}
    </button>
  );
}