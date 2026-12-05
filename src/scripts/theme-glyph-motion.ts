const shapes = {
  'sun-disc': {
    hidden: 'scale(0.32, 0.55)',
    spread: 'scale(1.14, 0.91)',
    moving: 'scale(0.70, 1.20)'
  },
  'sun-rays': {
    hidden: 'rotate(-38deg) scale(0.36)',
    spread: 'rotate(7deg) scale(1.12)',
    moving: 'rotate(-18deg) scale(0.68)'
  },
  crescent: {
    hidden: 'rotate(-36deg) scale(0.35, 0.72)',
    spread: 'rotate(8deg) scale(1.13, 0.91)',
    moving: 'rotate(-22deg) scale(0.71, 1.17)'
  },
  screen: {
    hidden: 'scale(0.58, 0.10)',
    spread: 'scale(1.07, 1.13)',
    moving: 'scale(1.15, 0.62)'
  },
  stand: {
    hidden: 'translateY(-3.8px) scale(0.29, 0.16)',
    spread: 'scale(1.20, 1.04)',
    moving: 'translateY(-2.2px) scale(0.69, 0.49)'
  }
} as const

type ThemePart = keyof typeof shapes
type PartFrame = { element: SVGElement; part: ThemePart; transform: string }

export function captureThemeParts(icon: HTMLElement): PartFrame[] {
  return [...icon.querySelectorAll<SVGElement>('[data-theme-part]')].map((element) => ({
    element,
    part: element.dataset.themePart as ThemePart,
    transform: getComputedStyle(element).transform
  }))
}

export function animateThemeParts(
  parts: PartFrame[],
  effect: 'appear' | 'travel' | 'settle',
  duration: number,
  delay = 0,
  source = parts
) {
  const ease = 'cubic-bezier(0.3, 0, 0.25, 1)'
  return parts.flatMap(({ element, part, transform }) => {
    const shape = shapes[part]
    const from = source.find((frame) => frame.part === part)?.transform ?? transform
    const rest = { transform: 'none' }
    let frames: Keyframe[]
    if (effect === 'appear') {
      frames = [
        { transform: shape.hidden, easing: ease },
        { transform: shape.spread, offset: part === 'stand' ? 0.78 : 0.65, easing: ease },
        rest
      ]
    } else if (effect === 'travel') {
      frames = [
        { transform: from, easing: ease },
        { transform: shape.moving, offset: 0.32, easing: ease },
        rest
      ]
    } else {
      if (from === 'none') return []
      frames = [{ transform: from, easing: ease }, rest]
    }
    return element.animate(frames, { duration, delay, fill: 'both' })
  })
}
