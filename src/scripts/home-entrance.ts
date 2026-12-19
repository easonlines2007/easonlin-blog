const timing = {
  outlineSpacing: 160,
  outlineDuration: 600,
  colorStart: 280,
  colorDuration: 1300,
  blendDuration: 360,
  moveDuration: 560
}
const ease = 'cubic-bezier(0.22, 1, 0.36, 1)'

/** Animate the actual hero elements so the final layout never swaps or jumps. */
export async function startHomeEntrance() {
  const root = document.documentElement
  if (root.dataset.homeEntrance !== 'pending') return
  // Drawing, blending, and moving into place follow one another without a hold.
  const blendStart = timing.colorStart + timing.colorDuration
  const moveStart = blendStart + timing.blendDuration
  const duration = moveStart + timing.moveDuration
  const settleAt = moveStart / duration

  const avatar = document.querySelector<HTMLElement>('[data-intro-avatar]')
  const name = document.querySelector<HTMLElement>('[data-intro-name]')
  const motion = matchMedia('(prefers-reduced-motion: reduce)')
  const animations: Animation[] = []
  const events = new AbortController()
  let finished = false

  function finish() {
    if (finished) return
    finished = true
    delete root.dataset.homeEntrance
    delete root.dataset.homeRevealing
    animations.forEach((animation) => animation.cancel())
    events.abort()
  }

  if (!avatar || !name || motion.matches || window.scrollY > 0) {
    finish()
    return
  }

  window.addEventListener(
    'pointerdown',
    (event) => {
      if (event.pointerType === 'touch' && !root.dataset.homeRevealing) {
        // Touch browsers hit-test the synthetic click again after the page is
        // revealed. Consume only this tap, leaving native scrolling untouched.
        const tap = new AbortController()
        const end = () => tap.abort()
        const options = { signal: tap.signal, passive: false }
        window.addEventListener(
          'touchend',
          (touch) => {
            if (touch.cancelable) touch.preventDefault()
            end()
          },
          options
        )
        window.addEventListener('touchcancel', end, options)
        window.addEventListener('pagehide', end, options)
      }
      finish()
    },
    { passive: true, signal: events.signal }
  )
  for (const event of ['wheel', 'touchstart', 'keydown', 'pagehide']) {
    window.addEventListener(event, finish, { passive: true, signal: events.signal })
  }
  motion.addEventListener('change', finish, { signal: events.signal })

  try {
    const picture = avatar.querySelector('img')
    const drawing = avatar.querySelector<SVGElement>('.avatar-drawing')
    const texture = new Image()
    texture.src = drawing?.dataset.introTexture ?? ''
    let textureReady = false
    const decodeTexture = texture
      .decode()
      .then(() => {
        textureReady = true
      })
      .catch(() => {})
    // Measure the name in its display font before moving it into place.
    await Promise.race([
      Promise.all([document.fonts.ready, picture?.decode().catch(() => {}), decodeTexture]),
      new Promise((resolve) => setTimeout(resolve, 800))
    ])
    if (finished || root.dataset.homeEntrance !== 'pending') return
    if (!textureReady) {
      finish()
      return
    }
    try {
      sessionStorage.setItem('notes-intro-seen', 'true')
    } catch {}

    const avatarScale = 1.12
    const nameScale = 1.06
    const gap = 28
    const avatarHeight = avatar.offsetHeight * avatarScale
    const nameHeight = name.offsetHeight * nameScale
    const groupTop = (window.innerHeight - avatarHeight - gap - nameHeight) / 2
    const centerX = window.innerWidth / 2
    // Mobile browsers can fire an initial resize while the images decode.
    // Only invalidate the geometry once it has actually been measured.
    window.addEventListener('resize', finish, { signal: events.signal })

    function moveIntoPlace(element: HTMLElement, centerY: number, scale: number, rotation: number) {
      const box = element.getBoundingClientRect()
      const x = centerX - (box.left + box.width / 2)
      const y = centerY - (box.top + box.height / 2)
      const start = `translate3d(${x}px, ${y}px, 0) scale(${scale}) rotate(${rotation}deg)`
      animations.push(
        element.animate(
          [
            { opacity: 0, transform: start, offset: 0, easing: 'ease-out' },
            { opacity: 1, transform: start, offset: 0.08 },
            { opacity: 1, transform: start, offset: settleAt, easing: ease },
            { opacity: 1, transform: `rotate(${rotation}deg)`, offset: 1 }
          ],
          { duration, fill: 'both' }
        )
      )
    }

    moveIntoPlace(avatar, groupTop + avatarHeight / 2, avatarScale, 0)
    moveIntoPlace(name, groupTop + avatarHeight + gap + nameHeight / 2, nameScale, 0)

    function drawPaths(selector: string, spacing: number, strokeDuration: number, startAt = 100) {
      document.querySelectorAll<SVGPathElement>(selector).forEach((path, index) => {
        const length = path.getTotalLength()
        animations.push(
          path.animate(
            [
              { opacity: 1, strokeDasharray: `${length} ${length}`, strokeDashoffset: length },
              { opacity: 1, strokeDasharray: `${length} ${length}`, strokeDashoffset: 0 }
            ],
            {
              duration: strokeDuration,
              delay: startAt + Number(path.dataset.introStroke ?? index) * spacing,
              easing: 'linear',
              fill: 'both'
            }
          )
        )
      })
    }

    drawPaths('[data-intro-name] [data-intro-ink]', 180, 280)
    drawPaths(
      '[data-intro-avatar] [data-intro-outline]',
      timing.outlineSpacing,
      timing.outlineDuration
    )
    const colorSweep = avatar.querySelector<SVGGraphicsElement>('[data-intro-smooth-shading]')
    if (colorSweep) {
      animations.push(
        colorSweep.animate(
          [
            { opacity: 1, transform: 'translateY(0px)' },
            { opacity: 1, transform: 'translateY(1500px)' }
          ],
          {
            duration: timing.colorDuration,
            delay: timing.colorStart,
            easing: 'linear',
            fill: 'both'
          }
        )
      )
    }

    if (picture && drawing) {
      animations.push(
        picture.animate([{ opacity: 0 }, { opacity: 1 }], {
          duration: timing.blendDuration,
          delay: blendStart,
          easing: 'ease-in-out',
          fill: 'both'
        }),
        drawing.animate([{ opacity: 1 }, { opacity: 1, offset: 0.8 }, { opacity: 0 }], {
          duration: timing.blendDuration,
          delay: blendStart,
          easing: 'ease-in-out',
          fill: 'both'
        })
      )
    }

    // Keep every other element hidden until both moving elements have landed.
    // Sequencing on completion also holds if rendering is delayed or interrupted.
    await Promise.all(animations.map((animation) => animation.finished))
    if (finished) return
    root.dataset.homeRevealing = 'true'

    const remaining = document.querySelectorAll<HTMLElement>(
      '.site-header, [data-intro-reveal], .site-footer'
    )
    remaining.forEach((element, index) => {
      animations.push(
        element.animate(
          [
            { opacity: 0, transform: 'translateY(14px)' },
            { opacity: 1, transform: 'translateY(0)' }
          ],
          {
            duration: 720,
            delay: Math.min(index * 28, 168),
            easing: ease,
            fill: 'both'
          }
        )
      )
    })

    await Promise.all(animations.map((animation) => animation.finished))
  } catch {
    // Interrupted animations and unsupported APIs must always leave a usable homepage.
  } finally {
    finish()
  }
}
