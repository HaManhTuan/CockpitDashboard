# Component Rules - Mercedes Cockpit UI Kit

## Quy tắc chung (bắt buộc tuân thủ)

1. Tất cả component phải dùng class `cockpit-*`
2. Luôn dùng Tailwind + custom colors từ design-system
3. Mọi card đều có class `cockpit-card` + hover glow
4. Button primary phải có neon glow khi hover
5. Input focus phải có border + ring màu primary
6. Active state trong sidebar phải có glow bar bên trái + text neon
7. Không dùng màu ngoài palette (trừ status: green, red, amber)
8. Tất cả transition dùng `cubic-bezier(0.4, 0, 0.2, 1)`
9. Shadow và glow phải tinh tế, sang trọng, không rẻ tiền

## Tên component chuẩn

- CockpitLayout
- CockpitCard
- CockpitButton
- KpiCard
- SidebarNav
- CockpitTable
- CockpitInput
