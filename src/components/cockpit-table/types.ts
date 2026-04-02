export type RowId = string | number

export type CockpitTableHeader = {
  key: string
  label: string
  /** class cho <th> */
  thClass?: string
  /** class cho <td> */
  tdClass?: string
}

export type CockpitTableRow = Record<string, unknown>

export type LedPreset =
  | 'cyan'
  | 'fire'
  | 'matrix'
  | 'aurora'
  | 'gold'
  | 'rose'
  | 'ice'
  | 'none'

export type LedSpeed = 'slow' | 'medium' | 'fast' | 'turbo'
export type LedTrail = 'short' | 'medium' | 'long'
export type LedSize = 'sm' | 'md' | 'lg'
export type LedGlow = 'none' | 'subtle' | 'medium' | 'strong'
export type LedDirection = 'cw' | 'ccw'

