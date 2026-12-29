import type { Register, ThemeSetArgs } from 'claude-code'

import { makeColors } from './make-colors.js'

// Early dawn by day, deep indigo by night, with Claude's warm orange as the accent.
const { theme } = makeColors({
  label: 'Night Sky',
  roles: { accent: '#d97757', danger: '#c23a5e', success: '#3b8a6e', warning: '#b8921e', pro: '#8a5cc7' },
  light: {
    gray: {
      anchors: {
        'surface-0': '#eceef8',
        'surface-1': '#f2f3fb',
        'surface-2': '#f8f9fd',
        'text-primary': '#1c2038',
        'text-secondary': '#414766',
        'text-muted': '#565c7c',
      },
    },
  },
  dark: {
    gray: {
      anchors: {
        'surface-0': '#11142a',
        'surface-1': '#181c36',
        'surface-2': '#1f2442',
        'surface-3': '#262b4c',
        'text-primary': '#e8eafa',
        'text-secondary': '#c0c5e2',
        'text-muted': '#9da4c8',
      },
    },
  },
})

const LOOK: ThemeSetArgs = {
  colors: theme,
  backdrop: { gradient: { stops: ['surface-0', 'surface-2'] } },
}

export const register: Register = on => {
  on('session.start', async ($, e, next) => {
    const set = await $.theme.set(LOOK)

    if (!set.isDrawn) {
      $.ui.log(set.reason)
    }

    return next(e)
  })
}
