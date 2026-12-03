"use client";

import {
  forwardRef,
  useCallback,
  useEffect,
  useImperativeHandle,
  useId,
  useRef,
  type CSSProperties,
  type CompositionEvent,
  type FormEvent,
  type KeyboardEvent,
  type PointerEvent,
} from "react";

import styles from "./FlowerGarden.module.css";
import {
  DEFAULT_FLOWER_GARDEN_SETTINGS,
  FLOWER_GARDEN_PALETTES,
  FLOWER_GARDEN_PRESETS,
  FlowerGardenEngine,
  type DeepPartial,
  type FlowerGardenColors,
  type FlowerGardenPalette,
  type FlowerGardenSettings,
  type FlowerGardenMode,
  type FlowerGardenPreset,
} from "./flower-garden-engine";

export interface FlowerGardenConfig {
  /** One of the ten palettes included with the original Type Garden source. */
  palette?: FlowerGardenPalette;
  /** Overrides for the selected palette. */
  colors?: Partial<FlowerGardenColors>;
  font?: DeepPartial<FlowerGardenSettings["font"]>;
  layout?: DeepPartial<FlowerGardenSettings["layout"]>;
  growth?: DeepPartial<FlowerGardenSettings["growth"]>;
  animation?: DeepPartial<FlowerGardenSettings["animation"]>;
  interaction?: DeepPartial<FlowerGardenSettings["interaction"]>;
  performance?: DeepPartial<FlowerGardenSettings["performance"]>;
  input?: {
    /** Disable typing while leaving the garden visible. Defaults to true. */
    enabled?: boolean;
    /** Focus the hidden typing input when the component mounts. Defaults to false. */
    autoFocus?: boolean;
    /** Accessible name for the typing input. */
    accessibleLabel?: string;
  };
}

export interface FlowerGardenProps {
  /** Text to populate once when the component mounts. */
  initialText?: string;
  /** Component-level settings. All nested settings are optional. */
  settings?: FlowerGardenConfig;
  /** Optional class applied to the component's outer container. */
  className?: string;
  /** Inline styles for sizing and positioning the component. */
  style?: CSSProperties;
  /** Called whenever the active text changes. */
  onTextChange?: (text: string) => void;
  /** Called when Space ends a word. The completed word is supplied without spaces. */
  onWordComplete?: (word: string) => void;
  /** Called when Enter clears the garden or the imperative clear() method is used. */
  onClear?: () => void;
  /** Called whenever a non-space character is added. */
  onCharacterAdd?: (character: string, text: string) => void;
}

export interface FlowerGardenHandle {
  /** Focus the hidden input and open the mobile keyboard where supported. */
  focus: () => void;
  /** Clear the text and all generated botanical elements immediately. */
  clear: () => void;
  /** Replace the composition with new text and regrow its garden. */
  setText: (text: string) => void;
  /** Get the currently active text. */
  getText: () => string;
}

const SENTINEL = "\u200B";

function toEngineSettings(
  config?: FlowerGardenConfig,
): DeepPartial<FlowerGardenSettings> {
  const palette = config?.palette ?? "rose-noir";
  const paletteColors = FLOWER_GARDEN_PALETTES[palette];
  return {
    font: { ...DEFAULT_FLOWER_GARDEN_SETTINGS.font, ...config?.font },
    colors: { ...paletteColors, ...config?.colors },
    layout: { ...DEFAULT_FLOWER_GARDEN_SETTINGS.layout, ...config?.layout },
    growth: { ...DEFAULT_FLOWER_GARDEN_SETTINGS.growth, ...config?.growth },
    animation: {
      ...DEFAULT_FLOWER_GARDEN_SETTINGS.animation,
      ...config?.animation,
    },
    interaction: {
      ...DEFAULT_FLOWER_GARDEN_SETTINGS.interaction,
      ...config?.interaction,
    },
    performance: {
      ...DEFAULT_FLOWER_GARDEN_SETTINGS.performance,
      ...config?.performance,
    },
  };
}

/**
 * Transparent, interactive botanical typography rendered with Canvas 2D.
 *
 * In typing mode, characters grow the botanical composition as the user types.
 * In preset mode, the original seven poster animations play against fixed text.
 * The Canvas remains transparent in both modes.
 */
const FlowerGarden = forwardRef<FlowerGardenHandle, FlowerGardenProps>(
  function FlowerGarden(
    {
      initialText = "",
      settings,
      className,
      style,
      onTextChange,
      onWordComplete,
      onClear,
      onCharacterAdd,
    },
    forwardedRef,
  ) {
    const accessibilityId = useId();
    const hostRef = useRef<HTMLDivElement>(null);
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const inputRef = useRef<HTMLInputElement>(null);
    const accessibleTextRef = useRef<HTMLSpanElement>(null);
    const engineRef = useRef<FlowerGardenEngine | null>(null);
    const composingRef = useRef(false);

    // Keep callbacks fresh without rebuilding the Canvas engine on parent renders.
    const callbacksRef = useRef({
      onTextChange,
      onWordComplete,
      onClear,
      onCharacterAdd,
    });
    callbacksRef.current = {
      onTextChange,
      onWordComplete,
      onClear,
      onCharacterAdd,
    };

    const configRef = useRef(settings);
    configRef.current = settings;
    // A stable serialised dependency prevents inline settings objects from
    // triggering font reloads and canvas relayouts on unrelated parent renders.
    const settingsSignature = JSON.stringify(settings ?? {});
    const isPresetMode = settings?.animation?.mode === "preset";
    const inputEnabled = isPresetMode
      ? false
      : (settings?.input?.enabled ?? true);
    const accessibleLabel =
      settings?.input?.accessibleLabel ?? "Type to grow a flower garden";
    const initialTextRef = useRef(initialText);

    const publishText = useCallback((): string => {
      const text = engineRef.current?.getText() ?? "";
      if (accessibleTextRef.current)
        accessibleTextRef.current.textContent = text;
      callbacksRef.current.onTextChange?.(text);
      return text;
    }, []);

    const focusInput = useCallback(() => {
      if (!inputEnabled) return;
      inputRef.current?.focus({ preventScroll: true });
    }, [inputEnabled]);

    const clearGarden = useCallback(() => {
      engineRef.current?.clear();
      if (inputRef.current) inputRef.current.value = SENTINEL;
      publishText();
      callbacksRef.current.onClear?.();
    }, [publishText]);

    const setGardenText = useCallback(
      (text: string) => {
        engineRef.current?.seedText(text);
        if (inputRef.current) inputRef.current.value = SENTINEL;
        publishText();
      },
      [publishText],
    );

    useImperativeHandle(
      forwardedRef,
      () => ({
        focus: focusInput,
        clear: clearGarden,
        setText: setGardenText,
        getText: () => engineRef.current?.getText() ?? "",
      }),
      [clearGarden, focusInput, setGardenText],
    );

    useEffect(() => {
      const host = hostRef.current;
      const canvas = canvasRef.current;
      const input = inputRef.current;
      if (!host || !canvas || !input) return;

      let engine: FlowerGardenEngine;
      try {
        engine = new FlowerGardenEngine(
          canvas,
          host,
          toEngineSettings(configRef.current),
        );
      } catch (error) {
        // A missing 2D context is an unrecoverable browser/canvas capability issue.
        console.error(
          "FlowerGarden could not initialise its Canvas renderer.",
          error,
        );
        return;
      }
      engineRef.current = engine;

      const resize = (): void => {
        const rect = host.getBoundingClientRect();
        engine.resize(rect.width, rect.height, window.devicePixelRatio || 1);
      };

      const reducedMotionQuery = window.matchMedia?.(
        "(prefers-reduced-motion: reduce)",
      );
      const updateReducedMotion = (): void => {
        engine.setReducedMotion(
          Boolean(reducedMotionQuery?.matches) &&
            (configRef.current?.animation?.respectReducedMotion ?? true),
        );
      };
      updateReducedMotion();
      reducedMotionQuery?.addEventListener?.("change", updateReducedMotion);

      resize();
      const resizeObserver = new ResizeObserver(resize);
      resizeObserver.observe(host);
      window.addEventListener("resize", resize, { passive: true });

      let animationFrame = 0;
      let isRunning = true;
      const frame = (time: number): void => {
        if (!isRunning) return;
        engine.frame(time);
        animationFrame = window.requestAnimationFrame(frame);
      };
      animationFrame = window.requestAnimationFrame(frame);

      input.value = SENTINEL;
      engine.configureAnimation(initialTextRef.current);
      if (accessibleTextRef.current)
        accessibleTextRef.current.textContent = engine.getText();

      if (
        configRef.current?.input?.autoFocus &&
        configRef.current?.animation?.mode !== "preset" &&
        configRef.current?.input?.enabled !== false
      ) {
        requestAnimationFrame(() => input.focus({ preventScroll: true }));
      }

      return () => {
        isRunning = false;
        window.cancelAnimationFrame(animationFrame);
        resizeObserver.disconnect();
        window.removeEventListener("resize", resize);
        reducedMotionQuery?.removeEventListener?.(
          "change",
          updateReducedMotion,
        );
        engineRef.current = null;
      };
    }, []);

    // Applying a new settings object changes future growth and live rendering
    // without resetting the existing typed composition. Re-load a changed font
    // before recalculating existing character measurements.
    useEffect(() => {
      const engine = engineRef.current;
      const host = hostRef.current;
      if (!engine || !host) return;

      const resolved = toEngineSettings(configRef.current);
      engine.setOptions(resolved);
      engine.configureAnimation(engine.getText());
      const rect = host.getBoundingClientRect();
      engine.resize(rect.width, rect.height, window.devicePixelRatio || 1);
      const reducedMotion =
        window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ??
        false;
      engine.setReducedMotion(
        reducedMotion && resolved.animation?.respectReducedMotion !== false,
      );
      let cancelled = false;

      const loadConfiguredFont = async (): Promise<void> => {
        if (!document.fonts) return;
        try {
          const family =
            resolved.font?.family ?? "'Playfair Display', Georgia, serif";
          const weight = resolved.font?.weight ?? 700;
          const resolvedFamily = family.replace(
            /var\((--[\w-]+)(?:\s*,\s*[^)]*)?\)/g,
            (_match, variable: string) =>
              getComputedStyle(host).getPropertyValue(variable).trim() ||
              "'Playfair Display'",
          );
          await document.fonts.load(`${weight} 100px ${resolvedFamily}`);
          if (!cancelled) engine.refreshFont();
        } catch {
          // The configured fallback font stack remains usable if loading fails.
        }
      };
      void loadConfiguredFont();

      return () => {
        cancelled = true;
      };
    }, [settingsSignature]);

    const addCharacter = useCallback(
      (character: string) => {
        const engine = engineRef.current;
        if (!engine) return;
        const before = engine.getText();
        if (character === " ") {
          const completedWord = before.trimEnd().split(/\s+/).pop() ?? "";
          const endsCurrentWord = before.length > 0 && !/\s$/.test(before);
          engine.add(" ");
          const after = engine.getText();
          if (after !== before && endsCurrentWord && completedWord) {
            callbacksRef.current.onWordComplete?.(completedWord);
          }
        } else {
          engine.add(character);
          const after = engine.getText();
          if (after !== before)
            callbacksRef.current.onCharacterAdd?.(character, after);
        }
        publishText();
      },
      [publishText],
    );

    const processInputValue = useCallback(
      (element: HTMLInputElement, inputType = "") => {
        if (composingRef.current || !inputEnabled) return;

        const current = element.value;
        const inserted = current.replace(SENTINEL, "");
        if (
          inputType.startsWith("delete") ||
          (!inserted && current.length === 0)
        ) {
          engineRef.current?.witherLast();
        }
        for (const character of Array.from(inserted)) {
          if (character === "\n" || character === "\r") {
            clearGarden();
            break;
          }
          addCharacter(character);
        }

        element.value = SENTINEL;
        publishText();
      },
      [addCharacter, clearGarden, inputEnabled, publishText],
    );

    const handleKeyDown = useCallback(
      (event: KeyboardEvent<HTMLInputElement>) => {
        if (
          !inputEnabled ||
          event.nativeEvent.isComposing ||
          composingRef.current
        )
          return;
        if (event.metaKey || event.ctrlKey || event.altKey) return;

        if (event.key === "Backspace") {
          event.preventDefault();
          engineRef.current?.witherLast();
          if (inputRef.current) inputRef.current.value = SENTINEL;
          publishText();
          return;
        }
        if (event.key === "Enter") {
          event.preventDefault();
          clearGarden();
          return;
        }
        if (event.key === " ") {
          event.preventDefault();
          addCharacter(" ");
          return;
        }
        if (event.key.length === 1) {
          event.preventDefault();
          addCharacter(event.key);
        }
      },
      [addCharacter, clearGarden, inputEnabled, publishText],
    );

    const handleInput = useCallback(
      (event: FormEvent<HTMLInputElement>) => {
        const inputEvent = event.nativeEvent as InputEvent;
        processInputValue(event.currentTarget, inputEvent.inputType ?? "");
      },
      [processInputValue],
    );

    const handleCompositionStart = useCallback(
      (_event: CompositionEvent<HTMLInputElement>) => {
        composingRef.current = true;
      },
      [],
    );

    const handleCompositionEnd = useCallback(
      (event: CompositionEvent<HTMLInputElement>) => {
        composingRef.current = false;
        const input = event.currentTarget;
        window.requestAnimationFrame(() =>
          processInputValue(input, "insertCompositionText"),
        );
      },
      [processInputValue],
    );

    const handlePointerDown = useCallback(
      (event: PointerEvent<HTMLDivElement>) => {
        engineRef.current?.handlePointerDown(event.clientX, event.clientY);
      },
      [],
    );

    const handlePointerMove = useCallback(
      (event: PointerEvent<HTMLDivElement>) => {
        engineRef.current?.setPointer(event.clientX, event.clientY);
      },
      [],
    );

    const handlePointerLeave = useCallback(() => {
      engineRef.current?.clearPointer();
    }, []);

    const handlePointerUp = useCallback(
      (event: PointerEvent<HTMLDivElement>) => {
        if (event.pointerType !== "mouse") engineRef.current?.clearPointer();
      },
      [],
    );

    const rootClassName = [styles.root, className].filter(Boolean).join(" ");

    return (
      <div
        ref={hostRef}
        className={rootClassName}
        style={style}
        onClick={focusInput}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        data-flower-garden="true"
        data-mode={isPresetMode ? "preset" : "typing"}
      >
        <canvas ref={canvasRef} className={styles.canvas} aria-hidden="true" />
        <input
          ref={inputRef}
          className={styles.input}
          type="text"
          defaultValue={SENTINEL}
          autoCapitalize="off"
          autoComplete="off"
          autoCorrect="off"
          spellCheck={false}
          inputMode="text"
          aria-label={accessibleLabel}
          aria-describedby={`${accessibilityId}-text`}
          tabIndex={inputEnabled ? 0 : -1}
          onKeyDown={handleKeyDown}
          onInput={handleInput}
          onCompositionStart={handleCompositionStart}
          onCompositionEnd={handleCompositionEnd}
          disabled={!inputEnabled}
        />
        <span
          ref={accessibleTextRef}
          id={`${accessibilityId}-text`}
          className={styles.srOnly}
          aria-live="polite"
          aria-atomic="true"
        >
          {initialText}
        </span>
      </div>
    );
  },
);

FlowerGarden.displayName = "FlowerGarden";

export default FlowerGarden;
export {
  FlowerGarden,
  DEFAULT_FLOWER_GARDEN_SETTINGS,
  FLOWER_GARDEN_PALETTES,
  FLOWER_GARDEN_PRESETS,
};
export type {
  FlowerGardenColors,
  FlowerGardenPalette,
  FlowerGardenSettings,
  FlowerGardenMode,
  FlowerGardenPreset,
};
