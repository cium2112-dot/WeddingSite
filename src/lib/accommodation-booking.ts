// Private: the shared onsite accommodation booking details, the same for every
// main-house household (see the accommodation API route for who qualifies).
// Import this from server code only. Anything a client component imports,
// such as wedding-config.ts, is visible to every visitor.
export const accommodationBooking = {
  bookingUrl: "https://mywedding.tyndwrhall.co.uk/?token=2hfAP6oW9Lyq",
  pin: "5938",
} as const;
