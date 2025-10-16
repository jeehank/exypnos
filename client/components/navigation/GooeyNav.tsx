import { useEffect, useMemo, useRef, useState } from "react";
import { Link } from "react-router-dom";
import "./gooey-nav.css";

interface GooeyNavItem {
  label: string;
  href: string;
}

export interface GooeyNavProps {
  items: GooeyNavItem[];
  animationTime?: number;
  particleCount?: number;
  particleDistances?: [number, number];
  particleR?: number;
  timeVariance?: number;
  colors?: number[];
  initialActiveIndex?: number;
  activeHref?: string;
}

type ParticleProperties = {
  start: [number, number];
  end: [number, number];
  time: number;
  scale: number;
  color: number;
  rotate: number;
};

const GooeyNav: React.FC<GooeyNavProps> = ({
  items,
  animationTime = 600,
  particleCount = 15,
  particleDistances = [90, 10],
  particleR = 100,
  timeVariance = 300,
  colors = [1, 2, 3, 1, 2, 3, 1, 4],
  initialActiveIndex = 0,
  activeHref,
}) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const navRef = useRef<HTMLUListElement | null>(null);
  const filterRef = useRef<HTMLDivElement | null>(null);
  const textRef = useRef<HTMLDivElement | null>(null);
  const [activeIndex, setActiveIndex] = useState(initialActiveIndex);

  const noise = (n = 1) => n / 2 - Math.random() * n;

  const getXY = (
    distance: number,
    pointIndex: number,
    totalPoints: number,
  ): [number, number] => {
    const angle = ((360 + noise(8)) / totalPoints) * pointIndex * (Math.PI / 180);
    return [distance * Math.cos(angle), distance * Math.sin(angle)];
  };

  const createParticle = (
    index: number,
    duration: number,
    distances: [number, number],
    radius: number,
  ): ParticleProperties => {
    let rotate = noise(radius / 10);
    return {
      start: getXY(distances[0], particleCount - index, particleCount),
      end: getXY(distances[1] + noise(7), particleCount - index, particleCount),
      time: duration,
      scale: 1 + noise(0.2),
      color: colors[Math.floor(Math.random() * colors.length)],
      rotate: rotate > 0 ? (rotate + radius / 20) * 10 : (rotate - radius / 20) * 10,
    };
  };

  const makeParticles = (element: HTMLElement) => {
    if (!filterRef.current) return;
    const distances: [number, number] = particleDistances;
    const radius = particleR;
    const bubbleTime = animationTime * 2 + timeVariance;
    element.style.setProperty("--time", `${bubbleTime}ms`);

    for (let i = 0; i < particleCount; i += 1) {
      const duration = animationTime * 2 + noise(timeVariance * 2);
      const particle = createParticle(i, duration, distances, radius);
      element.classList.remove("active");

      setTimeout(() => {
        if (!filterRef.current) return;
        const particleElement = document.createElement("span");
        const point = document.createElement("span");
        particleElement.classList.add("particle");
        particleElement.style.setProperty("--start-x", `${particle.start[0]}px`);
        particleElement.style.setProperty("--start-y", `${particle.start[1]}px`);
        particleElement.style.setProperty("--end-x", `${particle.end[0]}px`);
        particleElement.style.setProperty("--end-y", `${particle.end[1]}px`);
        particleElement.style.setProperty("--time", `${particle.time}ms`);
        particleElement.style.setProperty("--scale", `${particle.scale}`);
        particleElement.style.setProperty("--color", `var(--color-${particle.color}, white)`);
        particleElement.style.setProperty("--rotate", `${particle.rotate}deg`);
        point.classList.add("point");
        particleElement.appendChild(point);
        filterRef.current.appendChild(particleElement);
        requestAnimationFrame(() => {
          element.classList.add("active");
        });
        setTimeout(() => {
          try {
            filterRef.current?.removeChild(particleElement);
          } catch (error) {
            console.warn("Failed to remove particle", error);
          }
        }, duration);
      }, 30);
    }
  };

  const updateEffectPosition = (element: HTMLElement) => {
    if (!containerRef.current || !filterRef.current || !textRef.current) return;
    const containerRect = containerRef.current.getBoundingClientRect();
    const pos = element.getBoundingClientRect();
    const styles: Partial<CSSStyleDeclaration> = {
      left: `${pos.x - containerRect.x}px`,
      top: `${pos.y - containerRect.y}px`,
      width: `${pos.width}px`,
      height: `${pos.height}px`,
    };
    Object.assign(filterRef.current.style, styles);
    Object.assign(textRef.current.style, styles);
    filterRef.current.classList.add("active");
    textRef.current.classList.add("active");
    textRef.current.innerText = element.innerText;
  };

  const handleClick = (liElement: HTMLElement, index: number) => {
    if (activeIndex === index) return;
    setActiveIndex(index);
    updateEffectPosition(liElement);
    if (filterRef.current) {
      const particles = filterRef.current.querySelectorAll(".particle");
      particles.forEach((particle) => filterRef.current?.removeChild(particle));
    }
    if (textRef.current) {
      textRef.current.classList.remove("active");
      void textRef.current.offsetWidth;
      textRef.current.classList.add("active");
    }
    if (filterRef.current) {
      makeParticles(filterRef.current);
    }
  };

  const currentIndexFromHref = useMemo(() => {
    if (!activeHref) return -1;
    return items.findIndex((item) => activeHref.startsWith(item.href));
  }, [activeHref, items]);

  useEffect(() => {
    if (currentIndexFromHref >= 0 && currentIndexFromHref !== activeIndex) {
      const liElement = navRef.current?.querySelectorAll<HTMLLIElement>("li")[
        currentIndexFromHref
      ];
      if (liElement) {
        handleClick(liElement, currentIndexFromHref);
      } else {
        setActiveIndex(currentIndexFromHref);
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentIndexFromHref]);

  useEffect(() => {
    if (!navRef.current || !containerRef.current) return;
    const activeLi = navRef.current.querySelectorAll<HTMLLIElement>("li")[
      activeIndex
    ];
    if (activeLi) {
      updateEffectPosition(activeLi);
      textRef.current?.classList.add("active");
    }
    const resizeObserver = new ResizeObserver(() => {
      const currentActiveLi = navRef.current?.querySelectorAll<HTMLLIElement>(
        "li",
      )[activeIndex];
      if (currentActiveLi) {
        updateEffectPosition(currentActiveLi);
      }
    });
    resizeObserver.observe(containerRef.current);
    return () => resizeObserver.disconnect();
  }, [activeIndex]);

  return (
    <div className="gooey-nav-container" ref={containerRef}>
      <svg className="gooey-nav-svg" width="0" height="0">
        <defs>
          <filter id="gooey-nav-filter">
            <feGaussianBlur in="SourceGraphic" stdDeviation="8" result="blur" />
            <feColorMatrix
              in="blur"
              mode="matrix"
              values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 18 -7"
              result="goo"
            />
            <feBlend in="SourceGraphic" in2="goo" />
          </filter>
        </defs>
      </svg>
      <div className="gooey-nav-highlight" ref={filterRef} />
      <div className="gooey-nav-text" ref={textRef} />
      <ul className="gooey-nav" ref={navRef} role="menubar">
        {items.map((item, index) => (
          <li key={item.label} className="gooey-nav__item">
            <Link
              to={item.href}
              className="gooey-nav__link"
              role="menuitem"
              tabIndex={0}
              onClick={(event) => {
                if (event.currentTarget.parentElement) {
                  handleClick(event.currentTarget.parentElement, index);
                }
              }}
              onKeyDown={(event) => {
                if (event.key === "Enter" || event.key === " ") {
                  event.preventDefault();
                  if (event.currentTarget.parentElement) {
                    handleClick(event.currentTarget.parentElement, index);
                  }
                }
              }}
            >
              {item.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default GooeyNav;
