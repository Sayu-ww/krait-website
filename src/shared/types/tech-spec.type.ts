export type TechSpecItem = {
  label: string[]
  values: string[]
}

export type TechSpecSection = {
  title?: string
  items: TechSpecItem[]
}
