import { useEffect, useRef, useState, type ComponentRef } from 'react';
import {
  Platform,
  Pressable,
  View,
  type GestureResponderEvent,
  type PointerEvent,
} from 'react-native';
import { AppText, IconButton, useColors } from '@/src/ui';
import { gesture, initialZoom, mapViewport, maxZoom, type Touch } from './zoom';
import { FigureView, type Mark } from './FigureView';
import type { Figure, Viewpoint } from './regions';
import silhouettes from './silhuetas.json';

const height = 314;

export function MapZoom({
  figure,
  view,
  mark,
  onSelect,
  onMoving,
}: {
  figure: Figure;
  view: Viewpoint;
  mark?: Mark;
  onSelect?: (mark: Mark) => void;
  onMoving: (moving: boolean) => void;
}) {
  const c = useColors();
  const frame = useRef<ComponentRef<typeof View>>(null);
  const center = useRef({ x: 0, y: 0 });
  const last = useRef<ReturnType<typeof gesture> | null>(null);
  const moved = useRef(false);
  const [width, setWidth] = useState(320);
  const [zoom, setZoom] = useState(initialZoom);
  const viewport = mapViewport(silhouettes[`${figure}${view}`].viewBox, {
    width,
    height,
  });
  const enlarged = zoom.scale > 1;

  useEffect(() => () => onMoving(false), [onMoving]);

  function start(touches: readonly Touch[]) {
    moved.current = touches.length > 1;
    last.current = gesture(touches);
    onMoving(enlarged || moved.current);
    frame.current?.measureInWindow((x, y, w, h) => {
      center.current = { x: x + w / 2, y: y + h / 2 };
    });
  }

  function move(touches: readonly Touch[]) {
    const from = last.current;
    if (!from || !touches.length) return;
    const to = gesture(touches);
    const dx = to.x - from.x;
    const dy = to.y - from.y;
    if (!moved.current && Math.hypot(dx, dy) < 6) return;
    moved.current = true;
    last.current = to;
    const factor = from.distance ? to.distance / from.distance : 1;
    const focus = {
      x: from.x - center.current.x,
      y: from.y - center.current.y,
    };
    setZoom((z) => viewport.move(z, z.scale * factor, dx, dy, focus));
  }

  function end() {
    last.current = null;
    onMoving(false);
  }

  function lift(e: GestureResponderEvent) {
    const { touches } = e.nativeEvent;
    if (!touches.length) end();
    else last.current = gesture(touches);
  }

  const mouse =
    Platform.OS === 'web'
      ? {
          onPointerDown(e: PointerEvent) {
            const p = e.nativeEvent;
            if (p.pointerType !== 'mouse' || p.button !== 0) return;
            if (e.target instanceof Element)
              e.target.setPointerCapture(p.pointerId);
            start([p]);
          },
          onPointerMove(e: PointerEvent) {
            if (e.nativeEvent.pointerType === 'mouse') move([e.nativeEvent]);
          },
          onPointerUp(e: PointerEvent) {
            if (e.nativeEvent.pointerType === 'mouse') end();
          },
          onPointerCancel: end,
        }
      : {};

  function stepButton(step: -1 | 1) {
    const disabled = step === -1 ? !enlarged : zoom.scale === maxZoom;
    return (
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={step === -1 ? 'Reduzir mapa' : 'Ampliar mapa'}
        accessibilityState={{ disabled }}
        disabled={disabled}
        onPress={() => setZoom((z) => viewport.move(z, z.scale + step))}
        style={({ pressed }) => ({
          alignItems: 'center',
          justifyContent: 'center',
          width: 44,
          height: 44,
          opacity: disabled ? 0.38 : pressed ? 0.65 : 1,
        })}
      >
        <AppText color={c.primary} weight="medium" size={24}>
          {step === -1 ? '−' : '+'}
        </AppText>
      </Pressable>
    );
  }

  return (
    <View
      style={{ backgroundColor: c.muted, borderRadius: 16, overflow: 'hidden' }}
    >
      <View
        ref={frame}
        collapsable={false}
        style={{
          height,
          overflow: 'hidden',
          ...(Platform.OS === 'web' && {
            touchAction: enlarged ? 'none' : 'pan-y',
          }),
        }}
        onLayout={({ nativeEvent: { layout } }) => {
          if (layout.width > 0 && layout.width !== width) {
            setWidth(layout.width);
            setZoom(initialZoom);
          }
        }}
        onTouchStart={(e) => start(e.nativeEvent.touches)}
        onTouchMove={(e) => move(e.nativeEvent.touches)}
        onTouchEnd={lift}
        onTouchCancel={end}
        {...mouse}
      >
        <FigureView
          figure={figure}
          view={view}
          mark={mark}
          viewBox={viewport.viewBox(zoom)}
          onSelect={(point) => {
            if (Platform.OS === 'web' && !last.current) return;
            if (!moved.current) onSelect?.(point);
          }}
        />
      </View>
      <View
        style={{
          flexDirection: 'row',
          justifyContent: 'center',
          alignItems: 'center',
          borderTopColor: c.line,
          borderTopWidth: 1,
          gap: 4,
        }}
      >
        {stepButton(-1)}
        <AppText
          weight="semibold"
          accessibilityLiveRegion="polite"
          style={{
            minWidth: 56,
            textAlign: 'center',
            fontVariant: ['tabular-nums'],
          }}
        >
          {Math.round(zoom.scale * 100)}%
        </AppText>
        {stepButton(1)}
        <IconButton
          name="solar:restart-bold"
          label="Restaurar zoom"
          disabled={!enlarged}
          onPress={() => setZoom(initialZoom)}
          color={c.primary}
        />
      </View>
    </View>
  );
}
