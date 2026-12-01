// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
/** Save `content` as a file download in the browser. */
export function downloadFile(content: string, type: string, filename: string): void {
  const blob = new Blob([content], { type });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}
