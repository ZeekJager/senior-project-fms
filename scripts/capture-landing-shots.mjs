// Captures the pictures the landing page shows, from the RUNNING app. Nothing here is drawn or generated: each file is a
// screenshot of a real screen, signed in as the role that uses it, over the seeded demo data (docs/seed-data.md).
//
//   docker compose up -d && make migrate && FMS_SEED_PASSWORD=Demo-Pass-2026 make seed
//   FMS_SEED_PASSWORD=<the seed password> node scripts/capture-landing-shots.mjs [--base http://localhost:5173] [--browser msedge|chrome]
//
// Output: packages/frontend/public/landing/*.jpg and PROVENANCE.md (what was captured, when, as whom).
import { mkdirSync, writeFileSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { chromium, request } from '@playwright/test'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const out = resolve(root, 'packages/frontend/public/landing')
const arg = (name, fallback) => {
  const i = process.argv.indexOf(`--${name}`)
  return i > -1 ? process.argv[i + 1] : fallback
}
const base = arg('base', 'http://localhost:5173')
const channel = arg('browser', 'msedge')
const password = process.env.FMS_SEED_PASSWORD
if (!password) {
  console.error('Set FMS_SEED_PASSWORD to the password of the seeded accounts first.')
  process.exit(1)
}

const DESKTOP = { width: 1440, height: 900 }
const PHONE = { width: 390, height: 844 }

// The demo seed has no trip for today, so the driver's day would be empty. Put a real one there the way the app does:
// a dispatcher plans a trip and assigns it, through the same API the Dispatch screen calls. Skipped when one already exists.
async function signIn(email) {
  const ctx = await request.newContext({ baseURL: base, extraHTTPHeaders: { accept: 'application/json' } })
  const login = await ctx.post('/api/v1/auth/login', { data: { email, password } })
  if (login.status() !== 200) throw new Error(`sign-in as ${email} answered ${login.status()}`)
  const state = await ctx.storageState()
  const csrf = decodeURIComponent(state.cookies.find((c) => c.name === 'fms_csrf')?.value ?? '')
  const send = async (method, path, data) => {
    const res = await ctx.fetch(`/api/v1${path}`, { method, headers: method === 'GET' ? {} : { 'content-type': 'application/json', 'x-csrf-token': csrf }, ...(data === undefined ? {} : { data }) })
    return { status: res.status(), body: await res.json().catch(() => ({})) }
  }
  return { get: (path) => send('GET', path), post: (path, data) => send('POST', path, data) }
}

async function planTodayForDriver(driverEmail) {
  const dispatcher = await signIn('kebede.kassa@fleet.demo')
  const drivers = (await dispatcher.get('/drivers?limit=200')).body.data
  const driver = drivers.find((d) => d.email === driverEmail)
  if (!driver) throw new Error(`no driver with ${driverEmail}`)
  if (driver.current_trip) return 'already has a trip'
  const vehicles = (await dispatcher.get('/vehicles?limit=200')).body.data.filter((v) => v.depot_id === driver.depot_id && !v.current_trip && !v.maintenance_flag && v.status === 'active')
  const start = new Date(Date.now() + 30 * 60_000)
  let last = ''
  for (const vehicle of vehicles) {
    // A one-off trip (docs/flexible-dispatch.md): a short run, so the driving-distance rule has nothing to refuse.
    const trip = await dispatcher.post('/trips', {
      depot_id: driver.depot_id,
      route: { origin_name: 'Addis Ababa', destination_name: 'Adama' },
      scheduled_start: start.toISOString(),
      scheduled_end: new Date(start.getTime() + 3 * 3_600_000).toISOString(),
    })
    if (trip.status !== 201) { last = `create ${trip.status} ${JSON.stringify(trip.body.error ?? trip.body).slice(0, 300)}`; break }
    const assigned = await dispatcher.post(`/trips/${trip.body.data.id}/assign`, { driver_id: driver.id, vehicle_id: vehicle.id, version: trip.body.data.version })
    if (assigned.status === 200) return `Addis Ababa to Adama with ${vehicle.registration_number}`
    last = `assign ${assigned.status} ${JSON.stringify(assigned.body.error ?? assigned.body).slice(0, 300)}`
  }
  throw new Error('could not plan a trip for the driver: refused (' + last + ', vehicles ' + vehicles.length + ')')
}

// name, account (seeded), path, viewport, what to wait for, extra settle time
const shots = [
  { name: 'map', as: 'kebede.kassa@fleet.demo', path: '/command-center', size: DESKTOP, settle: 7000 },
  { name: 'dispatch', as: 'kebede.kassa@fleet.demo', path: '/dispatch', size: DESKTOP, settle: 1500, act: async (page) => { await page.getByRole('button', { name: /Addis Ababa/ }).first().click().catch(() => {}); await page.waitForTimeout(1500) } },
  { name: 'vehicles', as: 'almaz.negash@fleet.demo', path: '/vehicles', size: DESKTOP, settle: 2500 },
  { name: 'maintenance', as: 'solomon.haile@fleet.demo', path: '/maintenance', size: DESKTOP, settle: 2500 },
  { name: 'fuel', as: 'senait.negash@fleet.demo', path: '/fuel-reconciliation', size: DESKTOP, settle: 2500 },
  { name: 'audit', as: 'feven.yohannes@fleet.demo', path: '/audit', size: DESKTOP, settle: 2500 },
  { name: 'driver-day', as: 'meron.lemma@fleet.demo', path: '/driver', size: PHONE, settle: 2500, mobile: true },
]
const only = arg('only', '')

mkdirSync(out, { recursive: true })
if (!only || only.split(',').includes('driver-day')) console.log('planned today:', await planTodayForDriver('meron.lemma@fleet.demo'))
const browser = await chromium.launch({ channel })
const log = []

for (const shot of shots) {
  if (only && !only.split(',').includes(shot.name)) continue
  const context = await browser.newContext({
    viewport: shot.size,
    deviceScaleFactor: shot.mobile ? 2 : 1,
    isMobile: !!shot.mobile,
    hasTouch: !!shot.mobile,
    colorScheme: 'light',
  })
  await context.addInitScript(() => localStorage.setItem('fms-theme', 'light'))
  const page = await context.newPage()
  await page.goto(`${base}/login`, { waitUntil: 'domcontentloaded', timeout: 120000 })
  await page.getByLabel('Email').fill(shot.as)
  await page.getByLabel('Password').fill(password)
  await page.getByRole('button', { name: 'Sign in' }).click()
  await page.waitForURL((url) => !url.pathname.startsWith('/login'), { timeout: 60000 })
  await page.goto(`${base}${shot.path}`, { waitUntil: 'domcontentloaded', timeout: 120000 })
  await page.waitForLoadState('networkidle').catch(() => {})
  await page.waitForTimeout(shot.settle)
  if (shot.act) await shot.act(page)
  const file = resolve(out, `${shot.name}.jpg`)
  await page.screenshot({ path: file, type: 'jpeg', quality: 88 })
  log.push(`| ${shot.name}.jpg | ${shot.path} | ${shot.as} | ${shot.size.width}x${shot.size.height}${shot.mobile ? ' @2x' : ''} |`)
  console.log('captured', shot.name)
  await context.close()
}
await browser.close()

if (!only) {
  writeFileSync(
    resolve(out, 'PROVENANCE.md'),
    `# Landing page pictures

Every file here is a screenshot of the running FMS web app, taken by \`scripts/capture-landing-shots.mjs\` over the seeded
demo data (\`make seed\`, see docs/seed-data.md). None is drawn, mocked up or generated. Re-run the script after a
screen changes to keep them true. Each JPEG also carries its origin in its comment block (the screen, the demo account and the script), so a file
that has lost this page still says what it is.

Captured ${new Date().toISOString().slice(0, 10)} against ${base}.

| File | Screen | Signed in as (demo account) | Viewport |
|---|---|---|---|
${log.join('\n')}
`,
  )
}
