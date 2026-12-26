import { useRef, useState, type PointerEvent as ReactPointerEvent } from 'react'

export interface Point {
  x: number
  y: number
}

/** Convierte coordenadas de pantalla a las del SVG, a cualquier tamaño. */
export function toSvgPoint(svg: SVGSVGElement, clientX: number, clientY: number): Point {
  const matrix = svg.getScreenCTM()
  if (!matrix) return { x: clientX, y: clientY }
  const { x, y } = new DOMPoint(clientX, clientY).matrixTransform(matrix.inverse())
  return { x, y }
}

export const isNear = (a: Point, b: Point, radius: number) =>
  Math.hypot(a.x - b.x, a.y - b.y) < radius

interface Options {
  onDrop: (id: string, point: Point) => void
  /** Tocar sin arrastrar: para quien todavía no sabe arrastrar. */
  onTap: (id: string) => void
}

/**
 * Arrastre con Pointer Events sobre un SVG. Un dedo cada vez: los demás se ignoran.
 * El puntero lo captura el <svg>, así React puede reordenar los objetos sin perderlo.
 */
/** Menos que esto (en unidades del dibujo) es un toque, no un arrastre. */
const TAP_DISTANCE = 16

export function useDrag({ onDrop, onTap }: Options) {
  const pointer = useRef<{ id: string; pointerId: number; from: Point } | null>(null)
  const [dragged, setDragged] = useState<({ id: string } & Point) | null>(null)

  const start = (id: string, event: ReactPointerEvent<SVGElement>) => {
    if (pointer.current) return
    const svg = event.currentTarget.ownerSVGElement
    if (!svg) return
    const from = toSvgPoint(svg, event.clientX, event.clientY)
    pointer.current = { id, pointerId: event.pointerId, from }
    svg.setPointerCapture?.(event.pointerId)
    setDragged({ id, ...from })
  }

  const move = (event: ReactPointerEvent<SVGSVGElement>) => {
    const active = pointer.current
    if (active?.pointerId !== event.pointerId) return
    setDragged({ id: active.id, ...toSvgPoint(event.currentTarget, event.clientX, event.clientY) })
  }

  const end = (event: ReactPointerEvent<SVGSVGElement>, cancelled: boolean) => {
    const active = pointer.current
    if (active?.pointerId !== event.pointerId) return
    pointer.current = null
    setDragged(null)
    if (cancelled) return
    const point = toSvgPoint(event.currentTarget, event.clientX, event.clientY)
    if (isNear(point, active.from, TAP_DISTANCE)) onTap(active.id)
    else onDrop(active.id, point)
  }

  return {
    dragged,
    start,
    svgHandlers: {
      onPointerMove: move,
      onPointerUp: (e: ReactPointerEvent<SVGSVGElement>) => end(e, false),
      onPointerCancel: (e: ReactPointerEvent<SVGSVGElement>) => end(e, true),
    },
  }
}
