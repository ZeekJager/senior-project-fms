// What the landing page says. Every claim comes from README.md and docs/ (permissions.md, fms-mvp-spec.md); nothing is invented.
// Every picture is a capture of the running app, taken by scripts/capture-landing-shots.mjs (see public/landing/PROVENANCE.md).

export interface Shot {
  src: string
  alt: string
  width: number
  height: number
}

const desktop = (name: string, alt: string): Shot => ({ src: `/landing/${name}.jpg`, alt, width: 1440, height: 900 })

export const shots = {
  vehicles: desktop('vehicles', 'The Vehicles screen listing the fleet with depot, status and document warnings.'),
  fuel: desktop('fuel', 'The Fuel reconciliation screen with flagged anomalies for the month.'),
  audit: desktop('audit', 'The Audit log screen listing who changed what, and when.'),
  dispatch: desktop('dispatch', 'The Dispatch screen with trips waiting for a driver and a vehicle.'),
  map: desktop('map', 'The Fleet Command Center: every vehicle on a live map with counters and alerts.'),
  maintenance: desktop('maintenance', 'The Repair log screen listing repairs logged against parts and vehicles.'),
  driver: { src: '/landing/driver-day.jpg', alt: 'The driver app on a phone, showing the driver’s day.', width: 390, height: 844 } satisfies Shot,
}

export const nav = [
  { label: 'Product', href: '#product' },
  { label: 'Rules', href: '#rules' },
  { label: 'Roles', href: '#roles' },
  { label: 'Platform', href: '#platform' },
]

export const stats = [
  { value: '9', label: 'Roles, from dispatcher to fleet owner, each seeing only its own screens' },
  { value: '72', label: 'Permissions the server checks before it does anything' },
  { value: '4', label: 'Hours between database backups, with every change archived continuously on top' },
]

export const overview = [
  { title: 'One register for the whole fleet', body: 'Vehicles and drivers with Ethiopian licence classes, depots, documents with expiry warnings, and a full history for every vehicle.', shot: shots.vehicles },
  { title: 'Every litre, accounted for', body: 'Fuel logged is reconciled each month against what each vehicle’s trips needed. Anomalies are flagged, then resolved or dismissed with who did it recorded.', shot: shots.fuel },
  { title: 'A record you can trust', body: 'Every change is written to an append-only audit log, in the same moment it happens. Nothing is edited after the fact.', shot: shots.audit },
]

export interface Feature {
  id: string
  label: string
  title: string
  body: string
  shot: Shot
  phone?: boolean
}

export const features: Feature[] = [
  { id: 'dispatch', label: 'Dispatch', title: 'Assign a trip in a few clicks', body: 'Pick a driver and a vehicle for a planned route or a one-off trip. The server checks the rules before it saves, and shows arrival-time estimates.', shot: shots.dispatch },
  { id: 'map', label: 'Live map', title: 'Every vehicle, right now', body: 'The Fleet Command Center shows each vehicle on a live map, with counters, alerts and incidents beside it, and a focus view for one driver.', shot: shots.map },
  { id: 'driver', label: 'Driver app', title: 'A day that works without signal', body: 'Drivers run their day from an installable phone app: start and end trips, inspections, fuel logs, incident reports. What they send offline waits on the phone and goes out, in order, when signal returns.', shot: shots.driver, phone: true },
  { id: 'maintenance', label: 'Maintenance', title: 'Repairs that count the parts', body: 'Technicians log each repair against the spare parts used, so stock comes down as the work is done and what failed is on record. Preventive service programs, recalls and warranties live beside it.', shot: shots.maintenance },
]

export interface Rule {
  title: string
  body: string
}

export const rules: Rule[] = [
  { title: 'No double-booked driver or vehicle', body: 'A trip that overlaps another is refused when it is saved.' },
  { title: 'No expired licence on the road', body: 'A driver’s licence class has to match the vehicle, and has to be valid.' },
  { title: 'No flagged vehicle dispatched', body: 'A vehicle with an open flag cannot be assigned until it is cleared.' },
  { title: 'Driving limits, weighted by the load', body: 'Daily and weekly distance limits, with approved exceptions on record.' },
  { title: 'Every change in the audit log', body: 'Who, what and when, written in the same transaction as the change.' },
]

export const ruleLead = [
  { title: 'Dispatch rules', body: 'The checks run on the server, so no screen, phone or script can get around them.' },
  { title: 'Audit trail', body: 'The log can be added to and read, never edited or removed.' },
  { title: 'Approved exceptions', body: 'When a rule has to bend, the exception is approved by a person and recorded.' },
]

export const roles = [
  'Admin',
  'Fleet manager',
  'Dispatcher',
  'Depot admin',
  'Technician',
  'Driver',
  'Finance clerk',
  'Compliance officer',
  'Fleet owner',
]

export const trust = [
  { title: 'Works offline', body: 'Driver submissions queue on the phone and send once, in order.' },
  { title: 'Role-based access', body: 'Nine roles, 72 permissions, checked on the server.' },
  { title: 'Append-only audit log', body: 'The database refuses updates and deletes to it.' },
  { title: 'Encrypted personal data', body: 'Licence and phone numbers are encrypted at rest.' },
  { title: 'Backups, and drills to prove them', body: 'Database backups run on a schedule you can see in the app, and restore drills show they work.' },
]

export const byRole = [
  { role: 'Dispatcher', body: 'Assigns trips and watches every vehicle on the live map. The rules stop a bad assignment before it is saved.' },
  { role: 'Driver', body: 'Starts and ends trips, does inspections, logs fuel and reports incidents from a phone, with or without signal.' },
  { role: 'Technician', body: 'Logs repairs against the parts used, so stock comes down as the work is done, and records what failed.' },
  { role: 'Finance clerk', body: 'Reconciles fuel against trips, reviews each flagged anomaly and exports monthly reports.' },
  { role: 'Fleet manager', body: 'Sees utilisation, cost and risk on one dashboard, and the history behind any vehicle.' },
  { role: 'Depot admin', body: 'Runs the depot day: attendance and the check-in code, drivers and their documents, and spare parts.' },
  { role: 'Compliance officer', body: 'Reads the audit log and the sign-in record to see who changed what, and when.' },
  { role: 'Fleet owner', body: 'Follows utilisation, cost and fleet availability on the dashboard.' },
  { role: 'Admin', body: 'Manages users and roles, the settings behind the rules, backups and system health.' },
]

export const footerColumns = [
  { title: 'Product', links: [['Dispatch', '#product'], ['Live map', '#product'], ['Driver app', '#product'], ['Maintenance', '#product']] },
  { title: 'Platform', links: [['Rules', '#rules'], ['Roles', '#roles'], ['Offline and security', '#platform']] },
]
