// No confirmed prices yet: every value is a '--' placeholder.
// Checkout is never wired.
export const REGIONAL = true
export const plans = {
  solo: {
    yearly: { month: '--', struck: '--', billed: 'Price to be confirmed', free: 'Offer TBC' },
    quarterly: { month: '--', struck: null, billed: 'Price to be confirmed', free: null },
  },
  // per seat
  studio: {
    yearly: { month: '--', struck: '--', billed: 'Price to be confirmed', free: 'Offer TBC' },
    quarterly: { month: '--', struck: null, billed: 'Price to be confirmed', free: null },
  },
  kit: { price: '--', struck: '--', note: 'Price TBC' },
}

/** Studio per-seat monthly price for other seat counts: placeholder until pricing is confirmed */
export function studioMonthly() {
  return '--'
}
