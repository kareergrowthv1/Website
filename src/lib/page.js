// "page ready" gate: entrance animations wait for the cover to lift.
let ready = false
const subs = new Set()

export function setPageReady(value) {
  ready = value
  if (!value) return
  document.body.dataset.pageReady = 'true'
  const list = [...subs]
  subs.clear()
  list.forEach((fn) => fn())
}

/** run cb now if the page is ready, else once it is. Returns an unsubscribe. */
export function whenPageReady(cb) {
  if (ready) {
    cb()
    return () => {}
  }
  subs.add(cb)
  return () => subs.delete(cb)
}
