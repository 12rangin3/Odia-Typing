import { useCallback, useEffect, useRef, useState } from 'react';
import { KEYBOARD_ROWS, SHIFTED_TRACKED_KEYS } from '../data/keyboardLayout';

const MIN_SCALE = 0.55;
const MAX_SCALE = 1.3;
const BASE_WIDTH = 740;

function getDefaultPosition() {
  if (typeof window === 'undefined') return { x: 40, y: 360 };
  const initialWidth = BASE_WIDTH * 0.85;
  const x = Math.max(12, Math.round((window.innerWidth - initialWidth) / 2));
  const y = Math.max(355, window.innerHeight - 285);
  return { x, y };
}

export default function OdiaKeyboard({
  visible,
  onClose,
  pressedKey,
  pressedShiftedKey,
  onVirtualKeyPress,
}) {
  const [pos, setPos] = useState(getDefaultPosition);
  const [scale, setScale] = useState(0.85);
  const [dragging, setDragging] = useState(false);
  const [resizing, setResizing] = useState(false);
  const [virtualShift, setVirtualShift] = useState(false);
  const [capsLock, setCapsLock] = useState(false);

  const dragOffsetRef = useRef({ x: 0, y: 0 });
  const resizeStartRef = useRef({ x: 0, scale: 0.85 });

  const handleMouseMove = useCallback(
    (e) => {
      if (dragging) {
        const nextX = Math.max(8, Math.min(window.innerWidth - 180, e.clientX - dragOffsetRef.current.x));
        const nextY = Math.max(58, Math.min(window.innerHeight - 80, e.clientY - dragOffsetRef.current.y));
        setPos({ x: nextX, y: nextY });
      } else if (resizing) {
        const deltaX = e.clientX - resizeStartRef.current.x;
        const nextScale = Math.min(
          MAX_SCALE,
          Math.max(MIN_SCALE, +(resizeStartRef.current.scale + deltaX / BASE_WIDTH).toFixed(2)),
        );
        setScale(nextScale);
      }
    },
    [dragging, resizing],
  );

  const stopInteractions = useCallback(() => {
    setDragging(false);
    setResizing(false);
    document.body.style.userSelect = '';
  }, []);

  useEffect(() => {
    if (dragging || resizing) {
      window.addEventListener('mousemove', handleMouseMove);
      window.addEventListener('mouseup', stopInteractions);
    }
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', stopInteractions);
    };
  }, [dragging, resizing, handleMouseMove, stopInteractions]);

  if (!visible) return null;

  const safeX = typeof window !== 'undefined' ? Math.max(8, Math.min(window.innerWidth - 260, pos.x)) : pos.x;
  const safeY = typeof window !== 'undefined' ? Math.max(58, Math.min(window.innerHeight - 140, pos.y)) : pos.y;
  const effectiveShift = virtualShift !== capsLock;

  const handleKeyClick = (keyItem) => {
    if (keyItem.action === 'shift') {
      setVirtualShift((prev) => !prev);
      return;
    }
    if (keyItem.action === 'caps') {
      setCapsLock((prev) => !prev);
      return;
    }
    if (keyItem.action) {
      onVirtualKeyPress?.({ action: keyItem.action });
      return;
    }
    const charToInsert = effectiveShift ? keyItem.shiftedInput : keyItem.unshiftedInput;
    if (charToInsert) {
      onVirtualKeyPress?.({ char: charToInsert });
    }
    if (virtualShift) {
      setVirtualShift(false);
    }
  };

  return (
    <div
      className="mf-keyboard-window"
      style={{ left: safeX, top: safeY, '--kb-scale': scale }}
      role="dialog"
      aria-label="Virtual Odia Keyboard"
    >
      <div
        className="mf-keyboard-titlebar"
        onMouseDown={(e) => {
          if (e.target.closest('button')) return;
          setDragging(true);
          dragOffsetRef.current = { x: e.clientX - safeX, y: e.clientY - safeY };
          document.body.style.userSelect = 'none';
        }}
      >
        <span className="mf-keyboard-titletext">
          Odia Keyboard {effectiveShift ? '(Shift)' : ''}
        </span>

        <div className="mf-keyboard-controls">
          <div className="mf-kb-size-group" role="group" aria-label="Keyboard size">
            <button
              type="button"
              className={`mf-kb-size-btn ${scale <= 0.72 ? 'active' : ''}`}
              onClick={() => setScale(0.68)}
              title="Small keyboard"
            >
              S
            </button>
            <button
              type="button"
              className={`mf-kb-size-btn ${scale > 0.72 && scale <= 0.92 ? 'active' : ''}`}
              onClick={() => setScale(0.85)}
              title="Medium keyboard"
            >
              M
            </button>
            <button
              type="button"
              className={`mf-kb-size-btn ${scale > 0.92 ? 'active' : ''}`}
              onClick={() => setScale(1.05)}
              title="Large keyboard"
            >
              L
            </button>
          </div>

          <button
            type="button"
            className="mf-kb-dock-btn"
            onClick={() => setPos(getDefaultPosition())}
            title="Move keyboard to bottom"
          >
            Bottom
          </button>

          <button
            type="button"
            className="mf-keyboard-close"
            onClick={onClose}
            title="Close Keyboard"
            aria-label="Close Keyboard"
          >
            ×
          </button>
        </div>
      </div>

      <div className="mf-keyboard-body">
        <div className="mf-odia-keyboard">
          {KEYBOARD_ROWS.map((row, rowIndex) => (
            <div key={rowIndex} className="mf-odia-keyboard-row">
              {row.map((keyItem, keyIdx) => {
                const isShiftPressed =
                  pressedShiftedKey &&
                  pressedShiftedKey === keyItem.en &&
                  SHIFTED_TRACKED_KEYS.has(keyItem.en);
                const isPressed =
                  pressedKey &&
                  keyItem.en &&
                  pressedKey.toUpperCase() === keyItem.en &&
                  !isShiftPressed;

                const isToggleActive =
                  (keyItem.action === 'shift' && virtualShift) ||
                  (keyItem.action === 'caps' && capsLock);

                const classNames = [
                  'mf-odia-keyboard-key',
                  keyItem.wide ? 'mf-odia-keyboard-key-wide' : '',
                  keyItem.isHalantKey ? 'mf-odia-keyboard-key-blink-heart' : '',
                  isShiftPressed ? 'mf-odia-keyboard-key-pressed-shift-a' : '',
                  isPressed ? 'mf-odia-keyboard-key-pressed' : '',
                  isToggleActive ? 'mf-odia-keyboard-key-active' : '',
                ]
                  .filter(Boolean)
                  .join(' ');

                return (
                  <button
                    key={`${rowIndex}-${keyIdx}-${keyItem.en || keyItem.odShift}`}
                    type="button"
                    className={classNames}
                    onClick={() => handleKeyClick(keyItem)}
                    title={
                      keyItem.action
                        ? keyItem.odShift
                        : `Normal: ${keyItem.odShift} | Shift: ${keyItem.od}`
                    }
                  >
                    <div className="mf-odia-keyboard-odia">{keyItem.od}</div>
                    <div className="mf-odia-keyboard-en">{keyItem.en}</div>
                    <div className="mf-odia-keyboard-odia-shift">{keyItem.odShift}</div>
                    <div className="mf-odia-keyboard-en-shift">{keyItem.enShift}</div>
                    {(isPressed || isShiftPressed) && (
                      <span
                        className={
                          isShiftPressed
                            ? 'mf-odia-keyboard-key-anim mf-odia-keyboard-key-pressed-shift-a'
                            : 'mf-odia-keyboard-key-anim'
                        }
                      >
                        {isShiftPressed ? keyItem.od : keyItem.odShift || keyItem.od}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          ))}
        </div>
      </div>

      <div
        className="mf-keyboard-resize-handle"
        title="Drag to resize keyboard"
        onMouseDown={(e) => {
          e.preventDefault();
          e.stopPropagation();
          setResizing(true);
          resizeStartRef.current = { x: e.clientX, scale };
          document.body.style.userSelect = 'none';
        }}
      >
        ◢
      </div>
    </div>
  );
}
