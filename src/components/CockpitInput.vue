<script setup lang="ts">
import { computed, ref, useId, useAttrs } from 'vue'
import { useLedCanvasLoop } from '@/composables/useLedCanvasLoop'

export type CockpitInputType =
  | 'text'
  | 'email'
  | 'number'
  | 'password'
  | 'search'
  | 'tel'
  | 'url'

const props = withDefaults(
  defineProps<{
    label?: string
    error?: string
    placeholder?: string
    disabled?: boolean
    type?: CockpitInputType
    /** để ghi rõ ngữ nghĩa field; đi kèm `label` sẽ giúp screen reader tốt hơn */
    name?: string
    /** dùng cho input number */
    step?: string | number
    /** dùng cho input number */
    min?: string | number
    /** dùng cho input number */
    max?: string | number
  }>(),
  {
    label: undefined,
    error: undefined,
    type: 'text',
    disabled: false,
    placeholder: '',
    name: undefined,
    step: undefined,
    min: undefined,
    max: undefined,
  },
)

const modelValue = defineModel<string | number | null>({ default: '' })

const uid = useId()
const attrs = useAttrs()

const inputId = computed(() =>
  props.label ? `cockpit-input-${uid}` : `cockpit-input-${uid}`,
)

const inputEl = ref<HTMLInputElement | null>(null)
const wrapEl = ref<HTMLDivElement | null>(null)
const ledCanvasEl = ref<HTMLCanvasElement | null>(null)

let cssW = 0
let cssH = 0
let cornerRadius = 0

const strokeWidth = 1.2

const parsePxRadius = (value: string) => {
  // "12px" hoặc "12px 12px 12px 12px"
  const m = value.match(/(\d+(\.\d+)?)/)
  return m ? Number(m[1]) : 0
}

const calcRoundedRectPerimeter = (w: number, h: number, r: number) => {
  const rr = Math.max(0, Math.min(r, Math.min(w, h) / 2))
  const straight = 2 * (w + h - 4 * rr)
  const arc = 2 * Math.PI * rr
  return straight + arc
}

const drawRoundedRectPath = (
  context: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number,
) => {
  const rr = Math.max(0, Math.min(r, Math.min(w, h) / 2))
  if (typeof context.roundRect === 'function') {
    context.beginPath()
    context.roundRect(x, y, w, h, rr)
    return
  }

  context.beginPath()
  context.moveTo(x + rr, y)
  context.arcTo(x + w, y, x + w, y + h, rr)
  context.arcTo(x + w, y + h, x, y + h, rr)
  context.arcTo(x, y + h, x, y, rr)
  context.arcTo(x, y, x + w, y, rr)
  context.closePath()
}

const renderLed = (now: number) => {
  if (!cssW || !cssH) return

  const elapsed = now
  const perimeter = calcRoundedRectPerimeter(
    cssW - strokeWidth,
    cssH - strokeWidth,
    cornerRadius - strokeWidth / 2,
  )
  const segmentLength = Math.min(200, perimeter * 0.65)

  const loopDurationMs = 2600
  const offset = ((elapsed % loopDurationMs) / loopDurationMs) * perimeter

  const x = strokeWidth / 2
  const y = strokeWidth / 2
  const w = cssW - strokeWidth
  const h = cssH - strokeWidth
  const r = Math.max(
    0,
    Math.min(cornerRadius - strokeWidth / 2, Math.min(w, h) / 2),
  )

  const okColor = 'rgba(0, 168, 255, 0.95)'
  const errColor = 'rgba(248, 113, 113, 0.95)'
  const ledColor = props.error ? errColor : okColor

  return { ledColor, offset, perimeter, x, y, w, h, r, segmentLength }
}

useLedCanvasLoop({
  hostRef: wrapEl,
  canvasRef: ledCanvasEl,
  onResize: ({ width, height }) => {
    cssW = Math.max(0, width)
    cssH = Math.max(0, height)
    const input = inputEl.value
    if (!input) return
    const br = getComputedStyle(input).borderRadius
    cornerRadius = parsePxRadius(br)
  },
  draw: ({ ctx, now, reducedMotion }) => {
    const frame = renderLed(now)
    if (!frame) return

    const { ledColor, offset, perimeter, x, y, w, h, r, segmentLength } = frame

    ctx.clearRect(0, 0, cssW, cssH)
  ctx.save()
  ctx.lineWidth = strokeWidth

  // Base (rất mờ) để nhìn thấy viền kỹ thuật ngay cả lúc LED chạy.
  ctx.strokeStyle = props.error
    ? 'rgba(248, 113, 113, 0.18)'
    : 'rgba(0, 168, 255, 0.14)'
  ctx.setLineDash([])
  ctx.shadowBlur = 0
  drawRoundedRectPath(ctx, x, y, w, h, r)
  ctx.stroke()

  // LED chạy 1 đoạn theo chu vi.
  ctx.strokeStyle = ledColor
  ctx.shadowColor = props.error
    ? 'rgba(248, 113, 113, 0.75)'
    : 'rgba(0, 168, 255, 0.65)'
  ctx.shadowBlur = reducedMotion ? 8 : 12
  ctx.setLineDash([segmentLength, Math.max(0, perimeter - segmentLength)])
  ctx.lineDashOffset = -offset
  drawRoundedRectPath(ctx, x, y, w, h, r)
  ctx.stroke()
  ctx.restore()
  },
})

const displayValue = computed(() => {
  if (modelValue.value === null || modelValue.value === undefined) return ''
  return modelValue.value
})

const onInput = (event: Event) => {
  const target = event.target as HTMLInputElement
  const raw = target.value

  if (props.type === 'number') {
    if (raw === '') {
      modelValue.value = ''
      return
    }
    const n = Number(raw)
    modelValue.value = Number.isNaN(n) ? raw : n
    return
  }

  modelValue.value = raw
}
</script>

<template>
  <div class="cockpit-input flex flex-col gap-2">
    <label
      v-if="label"
      :for="inputId"
      class="text-cockpit-textMuted text-xs font-semibold uppercase tracking-wider"
    >
      {{ label }}
    </label>

    <div ref="wrapEl" class="relative overflow-hidden rounded-xl">
      <canvas
        ref="ledCanvasEl"
        class="pointer-events-none absolute inset-0 z-10"
        aria-hidden="true"
      />
      <input
        :id="inputId"
        ref="inputEl"
        v-bind="attrs"
        class="cockpit-input-control shadow-cockpit-inset ease-cockpit placeholder:text-cockpit-textMuted/70 focus-visible:border-cockpit-primary/85 focus-visible:ring-cockpit-primary/55 focus-visible:ring-offset-cockpit-bg relative z-0 w-full rounded-xl border border-white/[0.12] px-3 py-2.5 text-sm outline-none transition-all duration-200 focus-visible:ring-2 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-60"
        :style="{ backgroundColor: '#0B0F14', color: '#EAF2FF' }"
        :class="error ? 'border-red-400/45' : ''"
        :type="type"
        :name="name"
        :disabled="disabled"
        :placeholder="placeholder"
        :value="displayValue"
        :step="step"
        :min="min"
        :max="max"
        :aria-invalid="error ? true : undefined"
        :aria-describedby="error ? `${inputId}-error` : undefined"
        @input="onInput"
      />
    </div>

    <p v-if="error" :id="`${inputId}-error`" class="text-xs text-red-300/90">
      {{ error }}
    </p>
  </div>
</template>
