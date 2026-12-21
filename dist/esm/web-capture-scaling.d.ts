/** Source and destination rects for scaling a video frame into the capture canvas. */
export declare function getWebCaptureImageDrawRects(videoWidth: number, videoHeight: number, captureWidth: number, captureHeight: number): {
    sx: number;
    sy: number;
    sWidth: number;
    sHeight: number;
    dx: number;
    dy: number;
    dWidth: number;
    dHeight: number;
};
