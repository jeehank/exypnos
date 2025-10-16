import { useMemo, useRef } from "react";
import { gsap } from "gsap";
import "./flowing-menu.css";

export interface FlowingMenuItem {
  link: string;
  text: string;
  image: string;
}

interface FlowingMenuProps {
  items?: FlowingMenuItem[];
}

const animationDefaults = { duration: 0.6, ease: "expo.out" } as const;

const FlowingMenu: React.FC<FlowingMenuProps> = ({ items = [] }) => {
  if (!items.length) return null;
  return (
    <div className="flowing-menu">
      {items.map((item) => (
        <MenuItem key={item.text} {...item} />
      ))}
    </div>
  );
};

const MenuItem: React.FC<FlowingMenuItem> = ({ link, text, image }) => {
  const itemRef = useRef<HTMLAnchorElement | null>(null);
  const marqueeRef = useRef<HTMLDivElement | null>(null);
  const marqueeInnerRef = useRef<HTMLDivElement | null>(null);
  const previewRef = useRef<HTMLDivElement | null>(null);

  const repeatedMarqueeContent = useMemo(
    () =>
      Array.from({ length: 4 }).map((_, index) => (
        <span key={index} className="flowing-menu__marquee-segment">
          <span>{text}</span>
          <span className="flowing-menu__dot" aria-hidden="true">
            •
          </span>
        </span>
      )),
    [text],
  );

  const findClosestEdge = (
    mouseX: number,
    mouseY: number,
    width: number,
    height: number,
  ): "top" | "bottom" => {
    const topEdgeDist = (mouseX - width / 2) ** 2 + mouseY ** 2;
    const bottomEdgeDist = (mouseX - width / 2) ** 2 + (mouseY - height) ** 2;
    return topEdgeDist < bottomEdgeDist ? "top" : "bottom";
  };

  const handleMouseEnter = (event: React.MouseEvent<HTMLAnchorElement>) => {
    if (!itemRef.current || !marqueeRef.current || !marqueeInnerRef.current) return;
    const rect = itemRef.current.getBoundingClientRect();
    const edge = findClosestEdge(
      event.clientX - rect.left,
      event.clientY - rect.top,
      rect.width,
      rect.height,
    );

    const tl = gsap.timeline({ defaults: animationDefaults });
    tl.set(marqueeRef.current, { y: edge === "top" ? "-101%" : "101%" })
      .set(marqueeInnerRef.current, { y: edge === "top" ? "101%" : "-101%" })
      .to([marqueeRef.current, marqueeInnerRef.current], { y: "0%" }, 0);

    if (previewRef.current) {
      gsap.fromTo(
        previewRef.current,
        { opacity: 0, y: 18, scale: 0.95 },
        { opacity: 1, y: 0, scale: 1, overwrite: "auto", ...animationDefaults },
      );
    }
  };

  const handleMouseLeave = (event: React.MouseEvent<HTMLAnchorElement>) => {
    if (!itemRef.current || !marqueeRef.current || !marqueeInnerRef.current) return;
    const rect = itemRef.current.getBoundingClientRect();
    const edge = findClosestEdge(
      event.clientX - rect.left,
      event.clientY - rect.top,
      rect.width,
      rect.height,
    );

    const tl = gsap.timeline({ defaults: animationDefaults });
    tl.to(marqueeRef.current, { y: edge === "top" ? "-101%" : "101%" })
      .to(
        marqueeInnerRef.current,
        { y: edge === "top" ? "101%" : "-101%" },
        "<",
      );

    if (previewRef.current) {
      gsap.to(previewRef.current, {
        opacity: 0,
        y: -18,
        scale: 0.96,
        ease: "expo.inOut",
        duration: 0.5,
      });
    }
  };

  return (
    <a
      ref={itemRef}
      href={link}
      className="flowing-menu__item"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      <div className="flowing-menu__label">{text}</div>
      <div ref={previewRef} className="flowing-menu__preview">
        <img src={image} alt="Encrypted destination" />
      </div>
      <div ref={marqueeRef} className="flowing-menu__marquee">
        <div ref={marqueeInnerRef} className="flowing-menu__marquee-inner">
          {repeatedMarqueeContent}
        </div>
      </div>
    </a>
  );
};

export default FlowingMenu;
