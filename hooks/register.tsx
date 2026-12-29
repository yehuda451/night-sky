import type { Register, ThemeColors, ThemeSetArgs } from 'claude-code'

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
        'surface-1': '#120c09',
        'surface-2': '#1c130f',
        'surface-3': '#251914',
        'text-primary': '#f5efe9',
        'text-secondary': '#d3c6bc',
        'text-muted': '#b3a499',
      },
    },
  },
})

// The person's own messages sit in a warm bubble, in both modes.
const colors: ThemeColors = {
  ...theme,
  inputs: {
    light: { ...theme.inputs.light, 'bg-user-message': '#f8dccf', 'text-user-message': '#3a1f14' },
    dark: { ...theme.inputs.dark, 'bg-user-message': '#3a1f14', 'text-user-message': '#f9e9df' },
  },
}

const LOOK: ThemeSetArgs = {
  colors,
  backdrop: { scene: 'stars', glass: { blur: 8, opacity: 0.3 } },
}

const STYLED: ThemeSetArgs = {
  ...LOOK,
  style: { UserMessage: { borderColor: 'border-accent', borderWidth: 1, radius: 18 } },
}

export const register: Register = on => {
  on('session.start', async ($, e, next) => {
    // A build that takes no `style` throws, and gets the look without it.
    const set = await $.theme.set(STYLED).catch(() => $.theme.set(LOOK))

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
