import { getHttpsCloneUrl, parseGitHubRepoUrl } from "../shared/repo-url";
import { getVsCodeCloneUrl } from "../shared/vscode-url";

export const BUTTON_ATTRIBUTE = "data-browser-ext-github-vscode-button";
const BUTTON_SELECTOR = `[${BUTTON_ATTRIBUTE}="true"]`;
const NAVIGATION_EVENT = "browser-ext-github-vscode:navigation";

let observer: MutationObserver | null = null;
let scheduledInjection: number | null = null;
let lastHref = "";
let navigationPatched = false;

export function startGitHubCloneButton(): void {
  injectCloneButton();
  observeDomChanges();
  patchHistoryNavigation();
  window.addEventListener("popstate", scheduleInjectCloneButton);
  window.addEventListener(NAVIGATION_EVENT, scheduleInjectCloneButton);
}

export function injectCloneButton(documentRef: Document = document): HTMLAnchorElement | null {
  const repo = parseGitHubRepoUrl(documentRef.location.href);

  if (!repo) {
    removeInjectedButtons(documentRef);
    return null;
  }

  const existingButton = documentRef.querySelector<HTMLAnchorElement>(BUTTON_SELECTOR);

  if (existingButton) {
    return existingButton;
  }

  const target = findInsertionTarget(documentRef);

  if (!target) {
    return null;
  }

  const button = documentRef.createElement("a");
  button.href = getVsCodeCloneUrl(getHttpsCloneUrl(repo));
  button.textContent = "Clone in VS Code";
  button.className = "btn btn-sm";
  button.setAttribute(BUTTON_ATTRIBUTE, "true");
  button.setAttribute("role", "button");
  button.style.marginLeft = "8px";

  target.insertAdjacentElement("afterend", button);
  return button;
}

export function scheduleInjectCloneButton(): void {
  if (scheduledInjection !== null) {
    window.clearTimeout(scheduledInjection);
  }

  scheduledInjection = window.setTimeout(() => {
    scheduledInjection = null;
    injectCloneButton();
  }, 100);
}

function observeDomChanges(): void {
  if (observer) {
    return;
  }

  observer = new MutationObserver(() => {
    if (window.location.href !== lastHref) {
      lastHref = window.location.href;
      scheduleInjectCloneButton();
      return;
    }

    if (!document.querySelector(BUTTON_SELECTOR)) {
      scheduleInjectCloneButton();
    }
  });

  lastHref = window.location.href;
  observer.observe(document.documentElement, { childList: true, subtree: true });
}

function patchHistoryNavigation(): void {
  if (navigationPatched) {
    return;
  }

  navigationPatched = true;
  const originalPushState = window.history.pushState;
  const originalReplaceState = window.history.replaceState;

  window.history.pushState = function pushState(
    data: unknown,
    unused: string,
    url?: string | URL | null
  ): void {
    originalPushState.call(this, data, unused, url);
    window.dispatchEvent(new Event(NAVIGATION_EVENT));
  };

  window.history.replaceState = function replaceState(
    data: unknown,
    unused: string,
    url?: string | URL | null
  ): void {
    originalReplaceState.call(this, data, unused, url);
    window.dispatchEvent(new Event(NAVIGATION_EVENT));
  };
}

function removeInjectedButtons(documentRef: Document): void {
  documentRef.querySelectorAll(BUTTON_SELECTOR).forEach((button) => button.remove());
}

function findInsertionTarget(documentRef: Document): Element | null {
  const codeButton = findCodeButton(documentRef);

  if (codeButton) {
    return codeButton;
  }

  return (
    documentRef.querySelector("[data-testid='code-button']") ??
    documentRef.querySelector("get-repo details") ??
    documentRef.querySelector("details[id='code-button']") ??
    documentRef.querySelector("[data-view-component='true'] .btn")
  );
}

function findCodeButton(documentRef: Document): Element | null {
  const candidates = Array.from(
    documentRef.querySelectorAll<HTMLElement>("a, button, summary, details")
  );

  return (
    candidates.find((element) => {
      const label = [
        element.getAttribute("aria-label"),
        element.getAttribute("title"),
        element.textContent
      ]
        .filter(Boolean)
        .join(" ")
        .replace(/\s+/g, " ")
        .trim();

      return /\bCode\b/i.test(label);
    }) ?? null
  );
}
