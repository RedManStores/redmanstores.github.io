// Prices and reviews. Change the numbers and words here, save, and the page follows.

// The lowest price for each step, numbers only, for example 15000.
// 0 means no price yet: the page shows "Ask for the price" and opens WhatsApp.
const PRICES = {
  page: 0,     // One page
  website: 0,  // Full website
  sells: 0,    // A site that sells
  app: 0,      // Your own app
  system: 0    // The whole system
};

// Looking after a site, per month
const CARE = 0;

// Real clients only, in their own words, after they said yes to showing it.
// Send them https://redmanstores.github.io/review.html and copy what comes back.
// This part of the page stays hidden until there is one review here. Example:
//   { name: 'Jane W.', business: 'Salon in Kitale', words: 'What she wrote.', link: 'https://her-site.co.ke' },
const REVIEWS = [
];
