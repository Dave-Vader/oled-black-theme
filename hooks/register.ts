import type { Register, ThemeSetArgs } from 'claude-code'

import { makeColors } from './make-colors.js'

// True black page for OLED screens; cards and menus only a hair lighter.
const { theme, problems } = makeColors({
  label: 'OLED Black',
  only: 'dark',
  roles: { accent: '#d97757', danger: '#e5534b', success: '#57ab5a', warning: '#c69026', pro: '#986ee2' },
  dark: {
    gray: {
      anchors: {
        'surface-0': '#000000',
        'surface-1': '#000000', // also the strip behind the message box
        'surface-2': '#111111',
        'surface-3': '#1a1a1a',
        'text-primary': '#f2f2f2',
        'text-secondary': '#c8c8c8',
        'text-muted': '#a0a0a0',
      },
    },
  },
})

const LOOK: ThemeSetArgs = { colors: theme, backdrop: { color: '#000000' } }

export const register: Register = on => {
  on('session.start', async ($, e, next) => {
    const unpainted = problems.find(line => line.startsWith("Desktop won't paint"))

    if (unpainted !== undefined) {
      $.ui.toast(unpainted)
    }
    const set = await $.theme.set(LOOK)

    if (!set.isDrawn) {
      $.ui.status(set.reason)
    }

    return next(e)
  })
}
