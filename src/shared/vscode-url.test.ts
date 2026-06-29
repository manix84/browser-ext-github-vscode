import { describe, expect, it } from "vitest";
import { getVsCodeCloneUrl } from "./vscode-url";

describe("getVsCodeCloneUrl", () => {
  it("builds a VS Code clone protocol URL", () => {
    expect(getVsCodeCloneUrl("https://github.com/manix84/ha-tv-pip.git")).toBe(
      "vscode://vscode.git/clone?url=https%3A%2F%2Fgithub.com%2Fmanix84%2Fha-tv-pip.git"
    );
  });
});
