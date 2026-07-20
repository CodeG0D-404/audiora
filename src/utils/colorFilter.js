/**
 * Generates CSS filter string to tint a grayscale/dark headphone image
 * toward a given hex accent color.
 *
 * The base image (x1-pro-black.png) is treated as the reference.
 * For non-X1-Pro products we apply hue-rotate + saturate to approximate
 * the product's accent color, preserving lighting and form.
 *
 * Values precomputed for each product:
 */
export const PRODUCT_IMAGE_FILTERS = {
  // X1 Pro — base images, no filter needed
  'x1-pro': {
    'Midnight Black': 'none',
    'Arctic White': 'none',
    'Deep Navy': 'none',
    'Cosmic Blue': 'none',
  },
  // AUDIORA Air — purple/violet accent (#8b5cf6 → hue ~262°, BT hue ~220°)
  air: {
    'Matte Black':    'brightness(0.85) saturate(0.4)',
    'Pearl White':    'brightness(1.35) saturate(0.3) invert(0.08)',
    'Soft Lilac':     'hue-rotate(215deg) saturate(1.6) brightness(1.1)',
    'Rose Gold':      'hue-rotate(330deg) saturate(1.1) brightness(1.15) sepia(0.2)',
  },
  // Studio S — teal accent (#14b8a6 → hue ~174°)
  'studio-s': {
    'Studio Black':   'brightness(0.8) saturate(0.3)',
    'Graphite':       'brightness(0.9) saturate(0.2) contrast(0.9)',
    'Teal':           'hue-rotate(124deg) saturate(1.8) brightness(1.0)',
  },
  // Sport X — orange accent (#f97316 → hue ~25°)
  'sport-x': {
    'Carbon Black':   'brightness(0.8) saturate(0.3)',
    'Blaze Orange':   'hue-rotate(-35deg) saturate(2.2) brightness(1.1)',
    'Electric Green': 'hue-rotate(80deg) saturate(2.0) brightness(1.05)',
  },
  // Noir — gold/obsidian (#fbbf24)
  noir: {
    'Obsidian':       'brightness(0.6) saturate(0.2) contrast(1.1)',
    'Champagne':      'hue-rotate(-25deg) saturate(0.9) brightness(1.2) sepia(0.35)',
  },
  // Sport Lite — green accent (#22c55e → hue ~142°)
  'sport-lite': {
    'Stealth Black':  'brightness(0.8) saturate(0.3)',
    'Lime':           'hue-rotate(90deg) saturate(2.2) brightness(1.15)',
    'Sky Blue':       'hue-rotate(175deg) saturate(1.7) brightness(1.1)',
  },
  // Void — deep purple (#a78bfa → hue ~261°)
  void: {
    'Infinite Black': 'brightness(0.55) saturate(0.15) contrast(1.15)',
  },
  // Air Lite — light blue accent (#60a5fa → hue ~213°)
  'air-lite': {
    'Matte Black':    'brightness(0.85) saturate(0.4)',
    'White':          'brightness(1.4) saturate(0.25) invert(0.05)',
    'Powder Blue':    'hue-rotate(160deg) saturate(1.5) brightness(1.2)',
    'Blush Pink':     'hue-rotate(320deg) saturate(1.3) brightness(1.2) sepia(0.1)',
  },
}

/**
 * Returns the right CSS filter string for a product + color combination.
 */
export function getImageFilter(productId, colorName) {
  const productFilters = PRODUCT_IMAGE_FILTERS[productId]
  if (!productFilters) return 'none'
  return productFilters[colorName] ?? 'none'
}
