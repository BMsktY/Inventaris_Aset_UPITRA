import {
  BarcodeFormat,
  BinaryBitmap,
  Code39Reader,
  DecodeHintType,
  GlobalHistogramBinarizer,
  HybridBinarizer
} from "@zxing/library";
import { HTMLCanvasElementLuminanceSource } from "@zxing/browser";

const recoverableDecodeErrors = new Set([
  "NotFoundException",
  "ChecksumException",
  "FormatException",
  "ReaderException"
]);

function createCode39Reader() {
  return new Code39Reader(false, false);
}

function createDecodeHints() {
  const hints = new Map();
  hints.set(DecodeHintType.TRY_HARDER, true);
  hints.set(DecodeHintType.POSSIBLE_FORMATS, [BarcodeFormat.CODE_39]);
  return hints;
}

function decodeCanvas(reader, canvas, hints, useHybrid = false) {
  const source = new HTMLCanvasElementLuminanceSource(canvas);
  const binarizer = useHybrid
    ? new HybridBinarizer(source)
    : new GlobalHistogramBinarizer(source);
  const bitmap = new BinaryBitmap(binarizer);
  return reader.decode(bitmap, hints);
}

function drawRegionToCanvas(canvas, ctx, sourceEl, srcX, srcY, srcW, srcH, maxWidth) {
  const scale = srcW > maxWidth ? maxWidth / srcW : 1;
  const targetW = Math.max(1, Math.round(srcW * scale));
  const targetH = Math.max(1, Math.round(srcH * scale));
  if (canvas.width !== targetW) canvas.width = targetW;
  if (canvas.height !== targetH) canvas.height = targetH;
  ctx.drawImage(sourceEl, srcX, srcY, srcW, srcH, 0, 0, targetW, targetH);
}

window.Code39Scanner = {
  async start(video, onResult, onError) {
    const reader = createCode39Reader();
    const hints = createDecodeHints();
    const canvas = document.createElement("canvas");
    const ctx = canvas.getContext("2d", { willReadFrequently: true });
    if (!ctx) {
      throw new Error("Canvas 2D tidak tersedia untuk pemindai.");
    }

    let stopped = false;
    let reportedDecodeError = false;
    let timeoutId = null;
    let attemptIndex = 0;

    const controls = {
      stop() {
        stopped = true;
        clearTimeout(timeoutId);
      }
    };

    const scanFrame = () => {
      if (stopped) return;
      let delay = 55;
      const vw = video.videoWidth || 0;
      const vh = video.videoHeight || 0;
      if (video.readyState >= 2 && vw > 0 && vh > 0) {
        try {
          attemptIndex += 1;
          const isFullFramePass = attemptIndex % 5 === 0;
          if (isFullFramePass) {
            drawRegionToCanvas(canvas, ctx, video, 0, 0, vw, vh, 960);
          } else {
            // Focus on central scan area around the laser line for faster, sharper 1D detection
            const roiW = Math.round(vw * 0.88);
            const roiH = Math.round(vh * 0.52);
            const roiX = Math.max(0, Math.round((vw - roiW) / 2));
            const roiY = Math.max(0, Math.round((vh - roiH) / 2));
            drawRegionToCanvas(canvas, ctx, video, roiX, roiY, roiW, roiH, 960);
          }

          const useHybrid = attemptIndex % 3 === 0;
          const result = decodeCanvas(reader, canvas, hints, useHybrid);
          reportedDecodeError = false;
          delay = 450;
          onResult(result.getText());
        } catch (error) {
          const kind = typeof error?.getKind === "function" ? error.getKind() : null;
          if (kind && !recoverableDecodeErrors.has(kind)) {
            if (!reportedDecodeError) onError(error);
            reportedDecodeError = true;
            delay = 400;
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

    const w = image.naturalWidth || image.width;
    const h = image.naturalHeight || image.height;
    if (!w || !h) throw new Error("Dimensi foto tidak valid.");

    const canvas = document.createElement("canvas");
    const ctx = canvas.getContext("2d", { willReadFrequently: true });
    if (!ctx) throw new Error("Canvas 2D tidak tersedia.");
    drawRegionToCanvas(canvas, ctx, image, 0, 0, w, h, 1400);

    const reader = createCode39Reader();
    const hints = createDecodeHints();
    try {
      return decodeCanvas(reader, canvas, hints, false).getText();
    } catch (firstError) {
      return decodeCanvas(reader, canvas, hints, true).getText();
    }
  }
};
