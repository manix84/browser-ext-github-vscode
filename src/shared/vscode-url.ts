export function getVsCodeCloneUrl(cloneUrl: string): string {
  return `vscode://vscode.git/clone?url=${encodeURIComponent(cloneUrl)}`;
}
