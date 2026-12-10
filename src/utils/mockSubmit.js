// MOCK submission: nothing is sent or stored.
export function mockSubmitEnquiry() {
  const reference = `PM-DEMO-${Math.floor(100000 + Math.random() * 900000)}`
  return new Promise((resolve) => setTimeout(() => resolve({ reference }), 1200))
}
