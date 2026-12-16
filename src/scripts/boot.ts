import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import type { ThoughtField } from "./thought-field";

gsap.registerPlugin(ScrollTrigger);

type Bridge = {
  field: ThoughtField | null;
  progress: number;
};

export function boot(): void {
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const bridge: Bridge = { field: null, progress: 0 };

  if (!reduce) {
    document.documentElement.dataset.motion = "on";
    mountMotion(bridge);
  }

  const canvas = document.querySelector<HTMLCanvasElement>("[data-thought]");
  if (!canvas) return;

  void import("./thought-field")
    .then(({ mountThoughtField }) => {
      const field = mountThoughtField(canvas, { motion: !reduce });
      bridge.field = field;
      field.setProgress(bridge.progress);
      watchCanvas(canvas, field, reduce);
      if (window.matchMedia("(pointer: fine)").matches && !reduce) {
        window.addEventListener(
          "pointermove",
          (event) => {
            const x = (event.clientX / window.innerWidth) * 2 - 1;
            const y = -((event.clientY / window.innerHeight) * 2 - 1);
            field.setPointer(x, y);
          },
          { passive: true },
        );
      }
    })
    .catch((error: unknown) => {
      console.error(error);
      canvas.hidden = true;
    });
}

function mountMotion(bridge: Bridge): void {
  try {
    ScrollTrigger.config({ ignoreMobileResize: true });
    gsap.context(() => {
      gsap.utils.toArray<HTMLElement>("[data-rise]").forEach((el, index) => {
        gsap.fromTo(
          el,
          { autoAlpha: 0, y: 16 },
          {
            autoAlpha: 1,
            y: 0,
            duration: 1.15,
            delay: 0.08 + index * 0.07,
            ease: "power3.out",
          },
        );
      });

      gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((el) => {
        gsap.fromTo(
          el,
          { autoAlpha: 0, y: 22 },
          {
            autoAlpha: 1,
            y: 0,
            duration: 1,
            ease: "power3.out",
            scrollTrigger: {
              trigger: el,
              start: "top 86%",
              once: true,
            },
          },
        );
      });

      gsap.utils.toArray<HTMLElement>("[data-rule]").forEach((el) => {
        gsap.fromTo(
          el,
          { scaleX: 0 },
          {
            scaleX: 1,
            duration: 1.05,
            ease: "power2.inOut",
            scrollTrigger: {
              trigger: el,
              start: "top 90%",
              once: true,
            },
          },
        );
      });

      ScrollTrigger.create({
        start: 0,
        end: "max",
        scrub: 0.5,
        onUpdate: (self) => {
          bridge.progress = self.progress;
          bridge.field?.setProgress(self.progress);
        },
      });

      const fixed = document.querySelector<HTMLElement>("[data-pin='fixed']");
      const record = document.querySelector("#record");
      if (fixed && record) {
        gsap.to(fixed, {
          opacity: 0,
          ease: "none",
          scrollTrigger: {
            trigger: record,
            start: "top 78%",
            end: "top 28%",
            scrub: true,
            onUpdate: (self) => {
              bridge.field?.setRunning(1 - self.progress > 0.05);
            },
            onLeave: () => bridge.field?.setRunning(false),
            onEnterBack: () => bridge.field?.setRunning(true),
          },
        });
      }
    }, document.body);

    void document.fonts.ready.then(() => {
      ScrollTrigger.refresh();
    });
  } catch (error) {
    console.error(error);
    document.documentElement.classList.add("motion-off");
  }
}

function watchCanvas(canvas: HTMLCanvasElement, field: ThoughtField, reduce: boolean): void {
  if (reduce || canvas.dataset.pin !== "flow") return;
  const observer = new IntersectionObserver(([entry]) => {
    field.setRunning(entry?.isIntersecting ?? false);
  });
  observer.observe(canvas);
}
