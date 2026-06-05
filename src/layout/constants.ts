export type LayerItem = {
  id: string
  name: string
  swatchClass: string
  gridHint: string
  tooltip: string
  selected?: boolean
}

export const LAYERS: LayerItem[] = [
  {
    id: 'footer',
    name: 'Footer',
    swatchClass: 'layer-item__swatch--footer',
    gridHint: '4–13 / 7',
    tooltip: 'Footer — нижняя зона макета. Занимает колонки 4–13, строку 7.',
  },
  {
    id: 'content',
    name: 'Content',
    swatchClass: 'layer-item__swatch--content',
    gridHint: '4–13 / 2–7',
    tooltip: 'Content — основная область контента. Колонки 4–13, строки 2–7.',
  },
  {
    id: 'sidebar',
    name: 'Sidebar',
    swatchClass: 'layer-item__swatch--sidebar',
    gridHint: '1–4 / 2–8',
    tooltip: 'Sidebar — боковая панель. Колонки 1–4, строки 2–8.',
  },
  {
    id: 'header',
    name: 'Header',
    swatchClass: 'layer-item__swatch--header',
    gridHint: '1–13 / 1',
    tooltip: 'Header — верхняя полоса на всю ширину. Колонки 1–13, строка 1. Сейчас выбран.',
    selected: true,
  },
]

export const SAMPLE_CSS = `.layout {
  display: grid;
  grid-template-columns: repeat(12, 1fr);
  grid-template-rows: 48px 1fr 1fr 1fr 1fr 1fr 32px;
  gap: 16px;
  max-width: 960px;
}

.header {
  grid-column: 1 / 13;
  grid-row: 1 / 2;
  background: #dbeafe;
}

.sidebar {
  grid-column: 1 / 4;
  grid-row: 2 / 8;
  background: #dcfce7;
}

.content {
  grid-column: 4 / 13;
  grid-row: 2 / 7;
  background: #fef3c7;
}

.footer {
  grid-column: 4 / 13;
  grid-row: 7 / 8;
  background: #ede9fe;
}`
