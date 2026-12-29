import type { Register, ThemeSetArgs } from 'claude-code'

import { makeColors } from './make-colors.js'
import { STARS } from './stars'

// Early dawn by day, a black, starry sky by night, with Claude's warm orange as the accent.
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
        'surface-0': '#000000',
        'surface-1': '#0e0e0e',
        'surface-2': '#171717',
        'surface-3': '#1f1f1f',
        'text-primary': '#f2f0ed',
        'text-secondary': '#c9c5bf',
        'text-muted': '#a39e97',
      },
    },
  },
})

const LOOK: ThemeSetArgs = {
  colors: theme,
  backdrop: { scene: 'stars', glass: { blur: 8, opacity: 0.3 } },
}

export const register: Register = on => {
  on('session.start', async ($, e, next) => {
    const set = await $.theme.set(LOOK)

    if (!set.isDrawn) {
      $.ui.log(set.reason)
    }

    return next(e)
  })

  on('ui.render', { component: 'Backdrop' }, ($, e, next) => {
    if ((e.surface !== 'desktop' && e.surface !== 'mobile') || e.props.plugin !== $.plugin.name || e.props.scene !== 'stars') {
      return next(e)
    }

    const { Svg } = $.ui.resolve(e)

    return <Svg source={STARS} alt="A quiet field of stars" isInteractive />
  })
}
