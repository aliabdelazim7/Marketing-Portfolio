type Box = [left: number, top: number, right: number, bottom: number];

/**
 * The part of each capture that a card shows, and the figures it marks, in pixels of the original.
 * Every `view` has the same shape (about 2.15:1), so cards line up.
 */
export const crops: Record<string, { size: [number, number]; view: Box; marks: Box[] }> = {
  'google-ads-q4': { size: [1022, 361], view: [0, 0, 770, 358], marks: [[384, 20, 744, 128]] },
  'google-ads-saudi': { size: [1260, 434], view: [6, 0, 939, 434], marks: [[480, 15, 931, 151]] },
  'meta-coffee-gear-store': { size: [1804, 498], view: [615, 104, 1350, 446], marks: [[1058, 110, 1204, 184], [1058, 366, 1204, 442]] },
  'meta-ecommerce-web-design': { size: [1804, 616], view: [760, 370, 1288, 616], marks: [[885, 570, 1084, 612]] },
  'meta-equipment-supplier': { size: [2045, 769], view: [680, 440, 1180, 673], marks: [[690, 533, 1145, 590]] },
  'meta-software-company': { size: [2152, 731], view: [840, 498, 1340, 731], marks: [[850, 588, 1226, 648]] },
  'meta-statistics-academy': { size: [1804, 613], view: [780, 370, 1296, 610], marks: [[930, 560, 1160, 608]] },
  'meta-web-app-agency': { size: [2142, 734], view: [1110, 0, 1680, 265], marks: [[1165, 50, 1590, 105], [1165, 210, 1590, 262]] },
  'salla-ecommerce': { size: [1068, 441], view: [120, 0, 1068, 441], marks: [[592, 138, 790, 212]] },
  'shopify-usd-scale': { size: [1600, 512], view: [10, 0, 1010, 465], marks: [[345, 20, 545, 98], [660, 20, 915, 98]] },
  'snap-car-brokerage-leads': { size: [1871, 631], view: [760, 330, 1240, 553], marks: [[940, 424, 1184, 512]] },
  'snap-digital-subscriptions': { size: [1871, 430], view: [1235, 138, 1863, 430], marks: [[1255, 372, 1857, 414]] },
  'snap-home-services-app': { size: [1871, 582], view: [780, 310, 1270, 538], marks: [[950, 476, 1180, 516]] },
  'snap-nfc-car-hanger': { size: [1873, 478], view: [1235, 186, 1863, 478], marks: [[1255, 420, 1857, 460]] },
};
