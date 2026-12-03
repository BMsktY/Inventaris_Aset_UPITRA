import { BrowserCodeReader } from "@zxing/browser";
import { Code39Reader } from "@zxing/library";

const recoverableDecodeErrors = new Set([
  "NotFoundException",
  "ChecksumException",
  "FormatException",
  "ReaderException"
]);

window.Code39Scanner = {
  async start(video, onResult, onError) {
    const reader = new BrowserCodeReader(new Code39Reader(), new Map(), {
      delayBetweenScanAttempts: 80,
      delayBetweenScanSuccess: 500
    });
    let stopped = false;
    let reportedDecodeError = false;
    let timeoutId = null;
    const controls = {
      stop() {
        stopped = true;
        clearTimeout(timeoutId);
      }
    };
    const scanFrame = () => {
      if (stopped) return;
      let delay = 80;
      if (video.readyState >= 2) {
        try {
          const result = reader.decode(video);
          reportedDecodeError = false;
          delay = 500;
          onResult(result.getText());
        } catch (error) {
          if (!recoverableDecodeErrors.has(error.getKind?.())) {
            if (!reportedDecodeError) onError(error);
            reportedDecodeError = true;
            delay = 500;
          }
        }
      }
      if (!stopped) timeoutId = setTimeout(scanFrame, delay);
    };
    scanFrame();
    return controls;
  },

  async decodeImage(dataUrl) {
    const src = String(dataUrl || "").startsWith("data:") || /^(https?|file|content):/i.test(String(dataUrl || ""))
      ? String(dataUrl)
      : `data:image/jpeg;base64,${dataUrl}`;
    const image = new Image();
    await new Promise((resolve, reject) => {
      image.onload = resolve;
      image.onerror = () => reject(new Error("Foto tidak dapat dibaca."));
      image.src = src;
    });
    const reader = new BrowserCodeReader(new Code39Reader(), new Map());
    const result = await reader.decodeFromImageElement(image);
    return result.getText();
  }
};
