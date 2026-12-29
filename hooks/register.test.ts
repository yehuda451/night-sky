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
