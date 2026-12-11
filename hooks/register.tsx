import type { Register, ThemeSetArgs } from 'claude-code'

import { makeColors } from './make-colors.js'

// Green phosphor on black: one dark look, with slow code rain behind the chat.
const { theme, problems } = makeColors({
  label: 'Matrix',
  only: 'dark',
  roles: { accent: '#00ff41', danger: '#ff4d4d', success: '#39ff14', warning: '#ffb000', pro: '#00e5ff' },
  dark: {
    gray: {
      anchors: {
        'surface-0': '#010a03',
        'surface-1': '#03140a',
        'surface-2': '#061d0f',
        'surface-3': '#082514',
        'text-primary': '#a8ffbf',
        'text-secondary': '#55d97c',
        'text-muted': '#42b865',
      },
    },
  },
  codeTheme: { dark: 'github-dark' },
})

// --- the code rain, built once as a plain string ---------------------------
const COLUMNS = 26
const ROWS = 14
const STEP = 28
let seed = 11

const rand = (): number => {
  seed = (seed * 1103515245 + 12345) & 0x7fffffff
  return seed / 0x7fffffff
}

// Mostly half-width katakana, with some 0s and 1s.
const glyph = (): string =>
  rand() < 0.3 ? String(Math.floor(rand() * 2)) : String.fromCharCode(0xff71 + Math.floor(rand() * 40))

let columns = ''

for (let i = 0; i < COLUMNS; i++) {
  const x = 22 + i * 46
  const duration = 11 + rand() * 11
  const delay = -rand() * duration
  let letters = ''

  for (let r = 0; r < ROWS; r++) {
    const y = 30 + r * STEP
    const isHead = r === ROWS - 1
    const opacity = isHead ? 0.9 : (0.1 + 0.5 * (r / (ROWS - 1))).toFixed(2)
    const fill = isHead ? '#d9ffe3' : '#00ff41'
    letters += `<text x="${x}" y="${y}" fill="${fill}" opacity="${opacity}">${glyph()}</text>`
  }
  columns += `<g class="c" style="animation-duration:${duration.toFixed(1)}s;animation-delay:${delay.toFixed(1)}s">${letters}</g>`
}

const SCENE =
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 800" preserveAspectRatio="xMidYMid slice">' +
  '<style>' +
  'text{font-family:monospace;font-size:22px}' +
  '.c{animation-name:fall;animation-timing-function:linear;animation-iteration-count:infinite}' +
  '@keyframes fall{from{transform:translateY(-460px)}to{transform:translateY(880px)}}' +
  '</style>' +
  '<rect width="1200" height="800" fill="#010a03"/>' +
  columns +
  '</svg>'

// --- the look ---------------------------------------------------------------
const GROUND: ThemeSetArgs = {
  colors: theme,
  overrideColorScheme: 'dark',
  backdrop: { scene: 'rain', glass: { blur: 8, tint: '#010a03', opacity: 0.8 } },
}

const STYLE: ThemeSetArgs['style'] = {
  Text: { fontFamily: ['mono'], fontSize: 19, lineHeight: 30 },
  Heading: { fontFamily: ['mono'], fontSize: 24, lineHeight: 34, color: '#00ff41' },
  UserMessage: {
    color: '#c9ffd8',
    backgroundColor: '#04190c',
    borderColor: '#00ff41',
    borderWidth: 1,
    radius: 4,
    padding: 12,
  },
  AssistantMessage: {
    color: '#a8ffbf',
    backgroundColor: '#020f06',
    borderColor: '#0d6b27',
    borderWidth: 1,
    radius: 4,
    padding: 12,
  },
  ToolUse: { color: '#39d96a', fontFamily: ['mono'], backgroundColor: '#03140a', radius: 3, paddingX: 8 },
}

export const register: Register = on => {
  on('session.start', async ($, e, next) => {
    const unpainted = problems.find(line => line.startsWith("Desktop won't paint"))

    if (unpainted !== undefined) {
      $.ui.toast(unpainted)
    }

    let set
    try {
      set = await $.theme.set({ ...GROUND, style: STYLE })
    } catch (error) {
      $.ui.log(String(error))
      set = await $.theme.set(GROUND)
    }

    if (!set.isDrawn) {
      $.ui.status(set.reason)
    }

    return next(e)
  })

  on('ui.render', { component: 'Backdrop' }, ($, e, next) => {
    if (e.surface !== 'desktop' && e.surface !== 'mobile') {
      return next(e)
    }

    const { Svg } = $.ui.resolve(e)

    return <Svg source={SCENE} alt="Green code falling slowly down a black screen" isInteractive />
  })
}
