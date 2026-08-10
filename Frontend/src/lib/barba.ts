import barba, { type ITransitionData } from "@barba/core";
import { mountHome, unmountHome } from "../mount/home";
import { mountForecast, unmountForecast } from "../mount/forecast";

let initialized = false;

function getWrapper(): HTMLElement | null {
  return document.querySelector('[data-barba="wrapper"]');
}

/**
 * Fades the current container out, then fades the incoming container in.
 * Real DOM elements are used so the transition times align with Barba's
 * enter/leave lifecycle (React itself is mounted fresh per namespace).
 */
function fadeOut(el: HTMLElement): Promise<void> {
  return new Promise((resolve) => {
    el.style.transition = "opacity 380ms ease, transform 380ms ease";
    el.style.opacity = "1";
    requestAnimationFrame(() => {
      el.style.opacity = "0";
      el.style.transform = "translateY(12px)";
    });
    setTimeout(resolve, 380);
  });
}

function fadeIn(el: HTMLElement): Promise<void> {
  return new Promise((resolve) => {
    el.style.opacity = "0";
    el.style.transform = "translateY(12px)";
    el.style.transition = "opacity 420ms ease, transform 420ms ease";
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        el.style.opacity = "1";
        el.style.transform = "translateY(0)";
      });
    });
    setTimeout(resolve, 420);
  });
}

/**
 * Initializes Barba.js for smooth transitions between the Home and
 * Forecast pages. Because each page mounts its own React tree, the
 * previous tree is unmounted on "leave" and the new one is mounted on
 * "enter" so React state stays consistent with the swapped DOM.
 */
export function initBarba(): void {
  if (initialized) return;
  initialized = true;

  barba.init({
    transitions: [
      {
        name: "fade-transition",
        async leave(data: ITransitionData) {
          // Taking the leaving container out of flow (see global.scss)
          // during the swap is what stops the page height — and the
          // vertical scrollbar it produced — from jumping mid-animation.
          getWrapper()?.classList.add("is-transitioning");
          await fadeOut(data.current.container as HTMLElement);
          if (data.current.namespace === "home") unmountHome();
          if (data.current.namespace === "forecast") unmountForecast();
        },
        async enter(data: ITransitionData) {
          const container = data.next.container as HTMLElement;
          window.scrollTo(0, 0);
          if (data.next.namespace === "home") mountHome(container);
          if (data.next.namespace === "forecast") mountForecast(container);
          await fadeIn(container);
          getWrapper()?.classList.remove("is-transitioning");
        },
      },
    ],
  });
}
