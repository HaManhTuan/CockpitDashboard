# Design System - Mercedes Cockpit

## Color Palette

```js
cockpit: {
  bg: '#0B0F14',
  panel: '#121821',
  surface: '#1A2230',
  border: '#2A3445',
  primary: '#00A8FF',
  secondary: '#A259FF',
  accent: '#00FFB2',
  warning: '#FFD166',
  textPrimary: '#EAF2FF',
  textSecondary: '#A8B3C7',
  textMuted: '#5B6575'
}
```

Spacing & Radius

Base unit: 4px
Radius: 12px (button/small), 16px (card), 20px (modal/large panel), 24px (KPI hero)

Effects (Signature)

.cockpit-glow: 0 0 20px rgba(0, 168, 255, 0.35)
.cockpit-inset: inset shadow (physical pressed look)
Ambient background gradient nhẹ với primary và secondary

Typography

Headings: Semi-bold, tracking tight
Text: Inter hoặc system sans-serif
Neon text shadow cho số liệu quan trọng
