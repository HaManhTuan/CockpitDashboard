import {
  computed,
  onBeforeUnmount,
  onMounted,
  type MaybeRefOrGetter,
  toValue,
  type Ref,
} from 'vue'

type DrawContext = {
  ctx: CanvasRenderingContext2D
  now: number
  width: number
  height: number
  dpr: number
  reducedMotion: boolean
}

type ResizeContext = {
  width: number
  height: number
  dpr: number
}

type UseLedCanvasLoopOptions = {
  hostRef: Ref<HTMLElement | null>
  canvasRef: Ref<HTMLCanvasElement | null>
  enabled?: MaybeRefOrGetter<boolean>
  draw: (ctx: DrawContext) => void
  onResize?: (ctx: ResizeContext) => void
}

export function useLedCanvasLoop(options: UseLedCanvasLoopOptions) {
  let rafId = 0
  let resizeObserver: ResizeObserver | null = null
  let intersectionObserver: IntersectionObserver | null = null
  let ctx: CanvasRenderingContext2D | null = null
  let width = 0
  let height = 0
  let dpr = 1
  let isVisible = true
  let isIntersecting = true
  let onVisibilityChange: (() => void) | null = null

  const enabled = computed(() => toValue(options.enabled) ?? true)

  const reducedMotion = () =>
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches

  const resizeCanvas = () => {
    const host = options.hostRef.value
    const canvas = options.canvasRef.value
    if (!host || !canvas || !ctx) return

    const rect = host.getBoundingClientRect()
    width = Math.max(0, rect.width)
    height = Math.max(0, rect.height)
    dpr = Math.max(1, Math.min(3, window.devicePixelRatio || 1))

    canvas.width = Math.round(width * dpr)
    canvas.height = Math.round(height * dpr)
    canvas.style.width = `${width}px`
    canvas.style.height = `${height}px`
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0)

    options.onResize?.({ width, height, dpr })
  }

  const stop = () => {
    if (!rafId) return
    cancelAnimationFrame(rafId)
    rafId = 0
  }

  const tick = (now: number) => {
    if (!ctx || !enabled.value || !isVisible || !isIntersecting) {
      stop()
      return
    }

    options.draw({
      ctx,
      now,
      width,
      height,
      dpr,
      reducedMotion: reducedMotion(),
    })
    rafId = requestAnimationFrame(tick)
  }

  const start = () => {
    if (rafId || !ctx) return
    if (!enabled.value || !isVisible || !isIntersecting) return
    rafId = requestAnimationFrame(tick)
  }

  onMounted(() => {
    const host = options.hostRef.value
    const canvas = options.canvasRef.value
    if (!host || !canvas) return

    ctx = canvas.getContext('2d')
    if (!ctx) return

    onVisibilityChange = () => {
      isVisible = !document.hidden
      if (!isVisible) stop()
      else start()
    }

    document.addEventListener('visibilitychange', onVisibilityChange)

    intersectionObserver = new IntersectionObserver(
      ([entry]) => {
        isIntersecting = Boolean(entry?.isIntersecting)
        if (!isIntersecting) stop()
        else start()
      },
      { threshold: 0.01 },
    )
    intersectionObserver.observe(host)

    resizeObserver = new ResizeObserver(() => resizeCanvas())
    resizeObserver.observe(host)
    resizeCanvas()
    start()
  })

  onBeforeUnmount(() => {
    stop()
    if (onVisibilityChange) {
      document.removeEventListener('visibilitychange', onVisibilityChange)
    }
    intersectionObserver?.disconnect()
    resizeObserver?.disconnect()
  })

  return { start, stop }
}

