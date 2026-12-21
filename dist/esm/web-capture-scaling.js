/** Source and destination rects for scaling a video frame into the capture canvas. */
export function getWebCaptureImageDrawRects(videoWidth, videoHeight, captureWidth, captureHeight) {
    return {
        sx: 0,
        sy: 0,
        sWidth: videoWidth,
        sHeight: videoHeight,
        dx: 0,
        dy: 0,
        dWidth: captureWidth,
        dHeight: captureHeight,
    };
}
//# sourceMappingURL=web-capture-scaling.js.map