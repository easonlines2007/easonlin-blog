export const writingSections = ['fragments', 'essays'] as const
export type WritingSection = (typeof writingSections)[number]

export const sectionTitles: Record<WritingSection, string> = {
  fragments: '短笺',
  essays: '长谈'
}

export const sectionUrl = (section: WritingSection) => `/blog/${section}`
