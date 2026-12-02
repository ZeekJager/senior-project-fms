// The public landing page at `/`: visitors see it, signed-in users go straight to their portal, and every picture on it is
// a capture of the running app that exists in public/landing (scripts/capture-landing-shots.mjs).
import { existsSync } from 'node:fs'
import { resolve } from 'node:path'
import { screen, waitFor, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { beforeEach, describe, expect, it } from 'vitest'
import { currentUser, renderApp, signedInAs, signedOut } from '@/test/auth'
import { features, shots, stats } from './content'

const location = () => screen.getByTestId('location').textContent

beforeEach(() => {
  // The loader plays once per session; these tests are about the page behind it.
  sessionStorage.setItem('fms-landing-seen', '1')
})

describe('landing page', () => {
  it('shows the landing page at / without a session, with a way to sign in', async () => {
    signedOut()
    renderApp('/')

    expect(await screen.findByRole('heading', { level: 1, name: /Fleet operations, built around your day/ })).toBeInTheDocument()
    expect(location()).toBe('/')
    const signIn = screen.getAllByRole('link', { name: /Sign in/ })
    expect(signIn.length).toBeGreaterThan(0)
    for (const link of signIn) expect(link).toHaveAttribute('href', '/login')
  })

  it('does not offer a demo request', async () => {
    signedOut()
    renderApp('/')
    await screen.findByRole('heading', { level: 1 })
    expect(screen.queryByText(/request a demo/i)).not.toBeInTheDocument()
  })

  it('sends a signed-in user to their own portal instead', async () => {
    signedInAs(currentUser(['driver'], ['trip:execute']))
    renderApp('/')
    await waitFor(() => expect(location()).toBe('/driver'))
  })

  it('states the real figures: roles, permissions and the breakdown forecast window', async () => {
    signedOut()
    renderApp('/')
    const band = await screen.findByRole('region', { name: 'The system in numbers' })
    for (const stat of stats) expect(within(band).getByLabelText(stat.value)).toBeInTheDocument()
  })

  it('lists the product areas as tabs and switches the visible one', async () => {
    signedOut()
    renderApp('/')
    const tabs = await screen.findAllByRole('tab')
    expect(tabs.map((t) => t.textContent)).toEqual(features.map((f) => f.label))
    expect(tabs[0]).toHaveAttribute('aria-selected', 'true')

    await userEvent.setup().click(screen.getByRole('tab', { name: 'Driver app' }))
    expect(screen.getByRole('tab', { name: 'Driver app' })).toHaveAttribute('aria-selected', 'true')
    expect(screen.getByRole('tab', { name: 'Dispatch' })).toHaveAttribute('aria-selected', 'false')
  })

  it('opens and closes the role accordion', async () => {
    signedOut()
    renderApp('/')
    const dispatcher = await screen.findByRole('button', { name: 'Dispatcher' })
    expect(dispatcher).toHaveAttribute('aria-expanded', 'true')
    await userEvent.setup().click(dispatcher)
    expect(dispatcher).toHaveAttribute('aria-expanded', 'false')
  })

  it('only shows pictures that are real captures present in public/landing', () => {
    for (const shot of Object.values(shots)) {
      expect(shot.src.startsWith('/landing/')).toBe(true)
      expect(existsSync(resolve(__dirname, '../../../public', shot.src.slice(1))), shot.src).toBe(true)
    }
  })
})
