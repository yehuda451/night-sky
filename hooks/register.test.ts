import type { ThemeSetArgs } from 'claude-code'
import { expect, test } from 'claude-code/testing'

import { checkColors } from './make-colors.js'

test('sets the theme once, with both modes', async ($, on) => {
  const looks: ThemeSetArgs[] = []
  on('theme.set', ($, e) => {
    looks.push(e)
    return { value: { isDrawn: true, requestId: 'test' } }
  })
  on('session.start', ($, e) => ({ cwd: e.cwd }))
  await $.session.start({ cwd: '/', surface: 'mobile', isInteractive: true })
  expect(looks.length).toBe(1)
  const fatal = checkColors(looks[0]?.colors).filter(line => line.startsWith("Desktop won't paint") || !line.includes(':1'))
  expect(fatal.join('\n')).toBe('')
  expect(Object.keys(looks[0]?.colors?.inputs.light ?? {}).length > 50).toBe(true)
  expect(Object.keys(looks[0]?.colors?.inputs.dark ?? {}).length > 50).toBe(true)
})

test('draws the stars on desktop and mobile', async $ => {
  for (const surface of ['desktop', 'mobile'] as const) {
    const ui = await $.ui.mount({
      plugin: 'night-sky',
      surface,
      component: 'Backdrop',
      props: { scene: 'stars', plugin: 'night-sky', glass: false },
    })
    expect(JSON.stringify(await ui.drawn()).includes('<circle')).toBe(true)
    await ui.unmount()
  }
})
