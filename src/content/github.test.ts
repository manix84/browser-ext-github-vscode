import { beforeEach, describe, expect, it, vi } from "vitest";
import { BUTTON_ATTRIBUTE, injectCloneButton, scheduleInjectCloneButton } from "./github";

function setUrl(url: string): void {
  window.history.replaceState({}, "", url);
}

function button(): HTMLAnchorElement | null {
  return document.querySelector<HTMLAnchorElement>(`[${BUTTON_ATTRIBUTE}="true"]`);
}

describe("injectCloneButton", () => {
  beforeEach(() => {
    document.body.innerHTML = `
      <main>
        <div class="file-navigation">
          <button class="btn btn-sm" aria-label="Code">Code</button>
        </div>
      </main>
    `;
    setUrl("https://github.com/owner/repo");
  });

  it("injects a Clone in VS Code button on a repository page", () => {
    const injected = injectCloneButton();

    expect(injected).not.toBeNull();
    expect(button()?.textContent).toBe("Clone in VS Code");
    expect(button()?.getAttribute("href")).toBe(
      "vscode://vscode.git/clone?url=https%3A%2F%2Fgithub.com%2Fowner%2Frepo.git"
    );
    expect(button()?.classList.contains("btn")).toBe(true);
    expect(button()?.classList.contains("btn-sm")).toBe(true);
    expect(button()?.getAttribute(BUTTON_ATTRIBUTE)).toBe("true");
  });

  it("does not duplicate the button", () => {
    injectCloneButton();
    injectCloneButton();

    expect(document.querySelectorAll(`[${BUTTON_ATTRIBUTE}="true"]`)).toHaveLength(1);
  });

  it("does not inject on ignored GitHub pages", () => {
    setUrl("https://github.com/settings/profile");

    expect(injectCloneButton()).toBeNull();
    expect(button()).toBeNull();
  });

  it("removes a stale button after navigation to a non-repository page", () => {
    injectCloneButton();
    setUrl("https://github.com/notifications");
    injectCloneButton();

    expect(button()).toBeNull();
  });

  it("falls back to another GitHub-like button when a semantic Code target is unavailable", () => {
    document.body.innerHTML = `<div data-view-component="true"><a class="btn">Star</a></div>`;

    expect(injectCloneButton()).not.toBeNull();
    expect(button()).not.toBeNull();
  });
});

describe("scheduleInjectCloneButton", () => {
  beforeEach(() => {
    vi.useFakeTimers();
    document.body.innerHTML = `<button class="btn btn-sm" aria-label="Code">Code</button>`;
    setUrl("https://github.com/owner/repo");
  });

  it("debounces injection", () => {
    scheduleInjectCloneButton();
    scheduleInjectCloneButton();

    expect(button()).toBeNull();
    vi.advanceTimersByTime(100);
    expect(button()).not.toBeNull();
  });
});
