import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { guardBodyFromWasmStyles } from '#/lib/wasm_styles.ts';

const BOOT_SEQUENCE = [
  { text: 'ALLOCATING VIRTUAL MEMORY...', delay: 0, progress: 0 },
  { text: 'FETCHING WASM MODULES...', delay: 800, progress: 20 },
  { text: 'DECRYPTING ASSETS...', delay: 1000, progress: 45 },
  { text: 'MOUNTING WEBGPU SURFACE...', delay: 800, progress: 65 },
  { text: 'COMPILING SHADERS...', delay: 1000, progress: 85 },
  { text: 'ESTABLISHING ENGINE CONTEXT...', delay: 600, progress: 95 },
  { text: 'SYSTEM READY. INITIATING...', delay: 400, progress: 100 },
];

/** The event the engine sends the window when it stops over a fatal error, the message its `detail`. */
const FATAL_EVENT = 'redixel-fatal';

export function useWasmEngine(gameId: string) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const runRef = useRef(0);

  const [isBooting, setIsBooting] = useState(true);
  const [isError, setIsError] = useState(false);

  const [bootStep, setBootStep] = useState(0);
  const [progress, setProgress] = useState(0);

  const initWASM = useCallback(
    async (isCurrent: () => boolean) => {
      try {
        const gameFolder = gameId.toLowerCase();
        const cacheBuster = Date.now();

        const basePath = `/static/${gameFolder}/${gameFolder}`;
        const wasmModule = await import(`${basePath}.js?t=${cacheBuster}`);
        if (!isCurrent()) return;
        await wasmModule.default(`${basePath}_bg.wasm?t=${cacheBuster}`);

        if (isCurrent()) {
          setIsBooting(false);
          if (canvasRef.current) canvasRef.current.focus();
        }
      } catch (err) {
        console.error(`Failed to initialize WASM module:`, err);
        if (isCurrent()) setIsError(true);
      }
    },
    [gameId],
  );

  const runBootSequence = useCallback(
    async (isCurrent: () => boolean) => {
      for (let i = 0; i < BOOT_SEQUENCE.length; i++) {
        if (!isCurrent()) return;

        const step = BOOT_SEQUENCE[i];

        if (step.delay > 0) {
          await new Promise((r) => setTimeout(r, step.delay));
        }

        if (!isCurrent()) return;

        setBootStep(i);
        setProgress(step.progress);
      }

      await new Promise((r) => setTimeout(r, 400));
      if (!isCurrent()) return;

      await initWASM(isCurrent);
    },
    [initWASM],
  );

  useLayoutEffect(() => guardBodyFromWasmStyles(), []);

  useEffect(() => {
    const run = ++runRef.current;
    const isCurrent = () => runRef.current === run;
    const controller = new AbortController();

    const fail = () => {
      if (isCurrent()) {
        setIsError(true);
        setIsBooting(false);
      }
    };

    window.addEventListener(
      FATAL_EVENT,
      (event: Event) => {
        console.error('Engine stopped:', (event as CustomEvent<string>).detail);
        fail();
      },
      { signal: controller.signal },
    );
    window.addEventListener(
      'error',
      (event: ErrorEvent) => {
        if (event.error instanceof WebAssembly.RuntimeError) fail();
      },
      { signal: controller.signal },
    );

    runBootSequence(isCurrent);

    return () => {
      runRef.current++;
      controller.abort();
    };
  }, [runBootSequence]);

  return {
    canvasRef,
    isBooting,
    isError,
    bootStep,
    progress,
    bootSequenceText: BOOT_SEQUENCE[bootStep].text,
  };
}
