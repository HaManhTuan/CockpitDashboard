<script setup lang="ts">
import { computed, useSlots, ref } from 'vue'

import type {
  CockpitTableHeader,
  CockpitTableRow,
  LedDirection,
  LedGlow,
  LedPreset,
  LedSize,
  LedSpeed,
  LedTrail,
  RowId,
} from '@/components/cockpit-table/types'
import { useLedCanvasLoop } from '@/composables/useLedCanvasLoop'

// ─── LED config maps ────────────────────────────────────────────────────────

const PRESET_MAP: Record<
  LedPreset,
  { head: [number, number, number]; tail: [number, number, number] } | null
> = {
  // Palette Mercedes/Maybach (head -> tail gradient)
  cyan: { head: [0, 168, 255], tail: [123, 60, 255] }, // Electric Blue -> Luxury Purple
  fire: { head: [255, 77, 141], tail: [255, 209, 102] }, // Rose/Magenta -> Soft Gold
  matrix: { head: [0, 255, 178], tail: [0, 209, 160] }, // Emerald -> Emerald (darker)
  aurora: { head: [162, 89, 255], tail: [0, 168, 255] }, // Luxury Purple -> Electric Blue
  gold: { head: [255, 209, 102], tail: [255, 179, 71] }, // Soft Gold -> Deeper Gold
  rose: { head: [255, 46, 99], tail: [255, 133, 161] }, // Magenta -> Rose
  ice: { head: [102, 204, 255], tail: [0, 255, 178] }, // Soft Blue -> Emerald
  none: null,
}

const SPEED_MAP: Record<LedSpeed, number> = {
  slow: 0.0012,
  medium: 0.0028,
  fast: 0.0055,
  turbo: 0.0095,
}

const TRAIL_MAP: Record<LedTrail, number> = {
  short: 0.08,
  medium: 0.18,
  long: 0.36,
}

const SIZE_MAP: Record<LedSize, number> = {
  sm: 1.8,
  md: 3.2,
  lg: 5.2,
}

const GLOW_MAP: Record<LedGlow, number> = {
  none: 0,
  subtle: 8,
  medium: 20,
  strong: 42,
}

const DIR_MAP: Record<LedDirection, number> = {
  cw: 1,
  ccw: -1,
}

// ─── Emits & Props ──────────────────────────────────────────────────────────

const emit = defineEmits<{
  (e: 'update:modelValue', value: RowId[]): void
  (e: 'update:rows', value: CockpitTableRow[]): void
}>()

const props = withDefaults(
  defineProps<{
    // Table
    headers?: CockpitTableHeader[]
    rows?: CockpitTableRow[]
    /** Field dùng làm key cho hàng */
    rowKey?: string
    /** Hiển thị sọc xen kẽ */
    striped?: boolean
    /** Hiển thị cột checkbox để chọn hàng */
    selectable?: boolean
    /** Danh sách row id đang được chọn */
    modelValue?: RowId[]
    /** Các key cột cho phép edit cell */
    editableKeys?: string[]
    /** Text khi không có dữ liệu */
    emptyText?: string

    // LED — Preset (ưu tiên hơn ledColorHead / ledColorTail nếu cả hai được truyền)
    /**
     * Preset màu LED. Khi set preset, ledColorHead & ledColorTail bị bỏ qua.
     * 'none' = tắt hiệu ứng LED.
     * @default 'cyan'
     */
    ledPreset?: LedPreset

    // LED — Fine-grained color override (chỉ dùng khi KHÔNG set ledPreset hoặc ledPreset = undefined)
    /** Màu đầu LED [R, G, B] */
    ledColorHead?: [number, number, number]
    /** Màu đuôi LED [R, G, B] */
    ledColorTail?: [number, number, number]

    // LED — Motion & Style
    /** @default 'medium' */
    ledSpeed?: LedSpeed
    /** @default 'medium' */
    ledTrail?: LedTrail
    /** @default 'md' */
    ledSize?: LedSize
    /** @default 'medium' */
    ledGlow?: LedGlow
    /** @default 'cw' */
    ledDirection?: LedDirection
    /** Số orb chạy song song @default 1 */
    ledCount?: 1 | 2 | 3
  }>(),
  {
    rowKey: 'id',
    headers: () => [],
    rows: () => [],
    striped: false,
    selectable: false,
    modelValue: () => [],
    editableKeys: () => [],
    emptyText: 'No data',

    ledPreset: 'cyan',
    ledColorHead: () => [0, 168, 255],
    ledColorTail: () => [123, 60, 255],
    ledSpeed: 'medium',
    ledTrail: 'medium',
    ledSize: 'md',
    ledGlow: 'medium',
    ledDirection: 'cw',
    ledCount: 1,
  },
)

// ─── Slots ──────────────────────────────────────────────────────────────────

const slots = useSlots()

const hasCustomHeader = computed(() => Boolean(slots.header))
const hasCustomBody = computed(() => Boolean(slots.body))
const hasCustomCell = computed(() => Boolean(slots.cell))
const hasActions = computed(() => Boolean(slots.actions))

// ─── Table helpers ───────────────────────────────────────────────────────────

const safeRows = computed(() => props.rows ?? [])

const displayValue = (value: unknown) => {
  if (value === null || value === undefined) return '-'
  return String(value)
}

const getCellValue = (row: CockpitTableRow, key: string): unknown =>
  (row as Record<string, unknown>)[key]

const getRowId = (row: CockpitTableRow, idx: number): RowId => {
  const v = (row as Record<string, unknown>)[props.rowKey]
  if (typeof v === 'string' || typeof v === 'number') return v
  return idx
}

// ─── Selection ───────────────────────────────────────────────────────────────

const selectedSet = computed(() => new Set(props.modelValue ?? []))

const selectedCount = computed(() => {
  if (!props.selectable) return 0
  return safeRows.value.reduce(
    (acc, row, idx) =>
      acc + (selectedSet.value.has(getRowId(row, idx)) ? 1 : 0),
    0,
  )
})

const allSelected = computed(
  () =>
    props.selectable &&
    safeRows.value.length > 0 &&
    selectedCount.value === safeRows.value.length,
)

const toggleAll = (checked: boolean) => {
  if (!props.selectable) return
  emit(
    'update:modelValue',
    checked ? safeRows.value.map((r, i) => getRowId(r, i)) : [],
  )
}

const toggleRow = (row: CockpitTableRow, idx: number, checked: boolean) => {
  if (!props.selectable) return
  const next = new Set(props.modelValue ?? [])
  const id = getRowId(row, idx)
  if (checked) next.add(id)
  else next.delete(id)
  emit(
    'update:modelValue',
    safeRows.value.map((r, i) => getRowId(r, i)).filter((id2) => next.has(id2)),
  )
}

const onToggleAllChange = (e: Event) =>
  toggleAll((e.target as HTMLInputElement).checked)
const onToggleRowChange = (e: Event, row: CockpitTableRow, idx: number) =>
  toggleRow(row, idx, (e.target as HTMLInputElement).checked)

// ─── Editable cells ──────────────────────────────────────────────────────────

const toInputString = (value: unknown): string => {
  if (value === null || value === undefined) return ''
  return String(value)
}

const inferTypedValue = (current: unknown, raw: string): unknown => {
  if (typeof current === 'number') {
    const n = Number(raw)
    return Number.isNaN(n) ? current : n
  }
  if (typeof current === 'boolean') {
    const v = raw.trim().toLowerCase()
    if (v === 'true' || v === '1' || v === 'yes') return true
    if (v === 'false' || v === '0' || v === 'no') return false
    return current
  }
  return raw
}

const updateCellValue = (
  row: CockpitTableRow,
  rowIdx: number,
  key: string,
  nextValue: unknown,
) => {
  const targetId = getRowId(row, rowIdx)
  const nextRows = (props.rows ?? []).map((r, idx) =>
    getRowId(r, idx) !== targetId ? r : { ...r, [key]: nextValue },
  )
  emit('update:rows', nextRows)
}

const slotUpdateCellValue =
  (row: CockpitTableRow, rowIdx: number, key: string) => (nextValue: unknown) =>
    updateCellValue(row, rowIdx, key, nextValue)

const onCellInput = (
  e: Event,
  row: CockpitTableRow,
  rowIdx: number,
  key: string,
) => {
  const raw = (e.target as HTMLInputElement).value
  updateCellValue(
    row,
    rowIdx,
    key,
    inferTypedValue(getCellValue(row, key), raw),
  )
}

// ─── LED animation ───────────────────────────────────────────────────────────

const tableWrap = ref<HTMLElement | null>(null)
const ledCanvas = ref<HTMLCanvasElement | null>(null)

// Derived LED config (reactive to prop changes)
const ledEnabled = computed(() => props.ledPreset !== 'none')

const ledHead = computed<[number, number, number]>(() => {
  const preset = props.ledPreset ? PRESET_MAP[props.ledPreset] : null
  return preset ? preset.head : props.ledColorHead
})

const ledTail = computed<[number, number, number]>(() => {
  const preset = props.ledPreset ? PRESET_MAP[props.ledPreset] : null
  return preset ? preset.tail : props.ledColorTail
})

const CORNER_R = 16
let t = 0
let W = 0
let H = 0
let peri = 0

const pointAt = (prog: number) => {
  const d = (((prog % 1) + 1) % 1) * peri
  const arc = 0.5 * Math.PI * CORNER_R
  const segs = [
    {
      len: arc,
      fn: (p: number) => ({
        x: CORNER_R - CORNER_R * Math.cos(Math.PI / 2 - ((p / arc) * Math.PI) / 2),
        y: CORNER_R - CORNER_R * Math.sin(Math.PI / 2 - ((p / arc) * Math.PI) / 2),
      }),
    },
    { len: W - 2 * CORNER_R, fn: (p: number) => ({ x: CORNER_R + p, y: 0 }) },
    {
      len: arc,
      fn: (p: number) => ({
        x: W - CORNER_R + CORNER_R * Math.sin(((p / arc) * Math.PI) / 2),
        y: CORNER_R - CORNER_R * Math.cos(((p / arc) * Math.PI) / 2),
      }),
    },
    { len: H - 2 * CORNER_R, fn: (p: number) => ({ x: W, y: CORNER_R + p }) },
    {
      len: arc,
      fn: (p: number) => ({
        x: W - CORNER_R + CORNER_R * Math.cos(((p / arc) * Math.PI) / 2),
        y: H - CORNER_R + CORNER_R * Math.sin(((p / arc) * Math.PI) / 2),
      }),
    },
    { len: W - 2 * CORNER_R, fn: (p: number) => ({ x: W - CORNER_R - p, y: H }) },
    {
      len: arc,
      fn: (p: number) => ({
        x: CORNER_R - CORNER_R * Math.sin(((p / arc) * Math.PI) / 2),
        y: H - CORNER_R + CORNER_R * Math.cos(((p / arc) * Math.PI) / 2),
      }),
    },
    { len: H - 2 * CORNER_R, fn: (p: number) => ({ x: 0, y: H - CORNER_R - p }) },
  ]
  let acc = 0
  for (const s of segs) {
    if (d <= acc + s.len) return s.fn(d - acc)
    acc += s.len
  }
  return { x: 0, y: CORNER_R }
}

const lerp = (a: number[], b: number[], ratio: number) => {
  return a.map((v, i) => Math.round(v + (b[i] - v) * ratio))
}

useLedCanvasLoop({
  hostRef: tableWrap,
  canvasRef: ledCanvas,
  enabled: ledEnabled,
  onResize: ({ width, height }) => {
    W = width
    H = height
    peri = 2 * (W - 2 * CORNER_R + (H - 2 * CORNER_R)) + 2 * Math.PI * CORNER_R
  },
  draw: ({ ctx }) => {
    ctx.clearRect(0, 0, W, H)
    if (!ledEnabled.value || !W || !H || !peri) return

    const speed = SPEED_MAP[props.ledSpeed]
    const trail = TRAIL_MAP[props.ledTrail]
    const ledSize = SIZE_MAP[props.ledSize]
    const glow = GLOW_MAP[props.ledGlow]
    const dir = DIR_MAP[props.ledDirection]
    const count = props.ledCount
    const head = ledHead.value
    const tail = ledTail.value
    const STEPS = 110
    ctx.shadowBlur = 0
    ctx.shadowColor = 'transparent'

    for (let orb = 0; orb < count; orb++) {
      const offset = orb / count
      for (let i = STEPS; i >= 0; i--) {
        const frac = i / STEPS
        const prog = t * dir + offset - frac * trail
        const pt = pointAt(prog)
        const alpha = (1 - frac) * (frac < 0.15 ? frac / 0.15 : 1)
        const col = lerp(tail, head, 1 - frac)

        if (i === STEPS && glow > 0) {
          const glowBase = (glow / GLOW_MAP.strong) * 0.06
          for (let g = 3; g >= 1; g--) {
            ctx.beginPath()
            ctx.arc(pt.x, pt.y, ledSize * (1 + g * 0.8), 0, Math.PI * 2)
            ctx.fillStyle = `rgba(${head[0]},${head[1]},${head[2]},${glowBase / g})`
            ctx.fill()
          }
        }

        ctx.beginPath()
        ctx.arc(pt.x, pt.y, ledSize * (0.4 + 0.6 * (1 - frac)), 0, Math.PI * 2)
        ctx.fillStyle = `rgba(${col[0]},${col[1]},${col[2]},${alpha})`
        ctx.fill()
      }
    }
    t += speed
  },
})
</script>

<template>
  <div
    ref="tableWrap"
    class="cockpit-table-led cockpit-table bg-cockpit-panel ease-cockpit hover:shadow-cockpit-glow-lg relative overflow-hidden rounded-2xl shadow-[inset_0_1px_0_rgba(255,255,255,0.04)] transition-shadow duration-300"
  >
    <!-- LED canvas -->
    <canvas
      v-if="ledEnabled"
      ref="ledCanvas"
      class="pointer-events-none absolute inset-0 z-0 rounded-2xl"
    />

    <table
      class="relative z-10 min-w-full border-collapse border border-white/[0.10]"
    >
      <!-- ── HEAD ── -->
      <thead class="bg-cockpit-surface/40">
        <tr class="border-cockpit-primary/20 border-b">
          <th
            v-if="props.selectable && !hasCustomBody"
            scope="col"
            class="text-cockpit-textMuted w-12 px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider"
          >
            <span class="sr-only">Select</span>
            <input
              type="checkbox"
              class="bg-cockpit-surface/40 text-cockpit-primary accent-cockpit-primary focus-visible:ring-cockpit-primary/55 focus-visible:ring-offset-cockpit-bg h-4 w-4 rounded border-white/[0.15] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2"
              :checked="allSelected"
              :indeterminate="
                !allSelected && selectedCount > 0 ? true : undefined
              "
              @change="onToggleAllChange"
            />
          </th>

          <template v-if="hasCustomHeader">
            <slot name="header" />
          </template>

          <template v-else>
            <th
              v-for="(h, colIdx) in props.headers"
              :key="h.key"
              scope="col"
              class="text-cockpit-textMuted px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider"
              :class="[
                h.thClass,
                colIdx !== props.headers.length - 1
                  ? 'border-r border-white/[0.06]'
                  : '',
              ]"
            >
              {{ h.label }}
            </th>

            <th
              v-if="hasActions"
              scope="col"
              class="text-cockpit-textMuted px-4 py-3 text-right text-xs font-semibold uppercase tracking-wider"
            >
              Actions
            </th>
          </template>
        </tr>
      </thead>

      <!-- ── BODY ── -->
      <tbody v-if="hasCustomBody">
        <slot name="body" :rows="safeRows" />
      </tbody>

      <tbody v-else>
        <!-- Empty state -->
        <tr v-if="safeRows.length === 0">
          <td
            :colspan="
              (props.headers?.length ?? 0) +
              (hasActions ? 1 : 0) +
              (props.selectable ? 1 : 0)
            "
            class="text-cockpit-textSecondary px-4 py-10 text-center text-sm"
          >
            {{ emptyText }}
          </td>
        </tr>

        <!-- Rows -->
        <tr
          v-for="(row, rowIdx) in safeRows"
          :key="getRowId(row, rowIdx)"
          class="ease-cockpit hover:bg-cockpit-surface/45 border-b border-white/[0.07] transition-colors duration-200 hover:shadow-[inset_0_0_0_1px_rgba(0,168,255,0.18)]"
          :class="
            striped
              ? rowIdx % 2 === 0
                ? 'bg-white/[0.02]'
                : 'bg-transparent'
              : 'bg-transparent'
          "
        >
          <!-- Checkbox -->
          <td
            v-if="props.selectable"
            class="border-r border-white/[0.06] px-4 py-3"
          >
            <input
              type="checkbox"
              class="bg-cockpit-surface/40 text-cockpit-primary accent-cockpit-primary focus-visible:ring-cockpit-primary/55 focus-visible:ring-offset-cockpit-bg h-4 w-4 rounded border-white/[0.15] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2"
              :checked="selectedSet.has(getRowId(row, rowIdx))"
              :aria-label="`Select row ${rowIdx + 1}`"
              @change="(e) => onToggleRowChange(e, row, rowIdx)"
            />
          </td>

          <!-- Cells -->
          <td
            v-for="(h, colIdx) in props.headers"
            :key="h.key"
            class="text-cockpit-textPrimary px-4 py-3 text-sm"
            :class="[
              h.tdClass,
              colIdx !== props.headers.length - 1
                ? 'border-r border-white/[0.06]'
                : '',
            ]"
          >
            <slot
              v-if="hasCustomCell"
              name="cell"
              :row="row"
              :header="h"
              :value="getCellValue(row, h.key)"
              :update="slotUpdateCellValue(row, rowIdx, h.key)"
            />

            <template v-else>
              <input
                v-if="props.editableKeys.includes(h.key)"
                type="text"
                class="cockpit-input bg-cockpit-surface/60 text-cockpit-textPrimary focus-visible:ring-cockpit-primary/55 focus-visible:ring-offset-cockpit-bg w-full rounded-lg border border-white/[0.08] px-2 py-1 text-xs outline-none focus-visible:ring-2 focus-visible:ring-offset-2"
                :value="toInputString(getCellValue(row, h.key))"
                @input="onCellInput($event, row, rowIdx, h.key)"
              />
              <span v-else>{{ displayValue(getCellValue(row, h.key)) }}</span>
            </template>
          </td>

          <!-- Actions -->
          <td v-if="hasActions" class="px-4 py-3 text-right">
            <slot name="actions" :row="row" />
          </td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

<style scoped></style>
