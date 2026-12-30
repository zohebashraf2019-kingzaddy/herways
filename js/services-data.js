/* HM Studio service menu. Edit prices, times, deposits and text here only.
   price: starting price in dollars. plus: true shows "$55+".
   photo: a file in assets/img (no photo = the drawn parting map in `map` is shown instead). */
window.HM_BOOK = 'https://hayleymyers.glossgenius.com/services';

window.HM_CATEGORIES = [
  { id: 'cuts',     name: 'Haircuts & grooming',     note: 'Fades, tapers and full cuts with clippers, shears or both.', search: 'fade taper barber line-up' },
  { id: 'cornrows', name: 'Cornrows & braids',       note: 'Dutch-style braids. Detangling, parting and an edge finish are included.' },
  { id: 'box',      name: 'Men’s box braids',        note: 'Top only or full head. The price depends on length, braid size and how much hair you have.' },
  { id: 'twists',   name: 'Men’s twists',            note: 'Top only or full head. The price depends on length, twist size and how much hair you have.' },
  { id: 'womens',   name: 'Women’s braids',          note: 'Braiding hair is provided in your choice of length and color.' },
  { id: 'care',     name: 'Hair care & maintenance', note: 'Final price depends on braid size, length and the time required.' }
];

(function () {
  var braidPrep = ['Detangling, parting and clean sections'];
  var braidEnd = ['Shine and edge finish with product', 'Complimentary drink or snack'];
  var mens = function (kind, size) {
    return ['Detangling, clean parting and scalp care', 'Neat ' + kind + ', ' + size + ' size, top or full head',
      'Straight, zig-zag or custom parting'].concat(braidEnd);
  };
  var womens = ['Detangling, parting and scalp care', 'Braiding hair provided in your choice of length and color',
    'Box braids tailored to your size and style', 'Lightweight technique that protects your edges'].concat(braidEnd);
  var care = ['Gentle braid removal', 'Detangling and a thorough scalp cleanse', 'Moisturizing shampoo and deep condition',
    'Blow-dry and prep for your next style', 'Complimentary drink or snack'];

  window.HM_SERVICES = [
    { cat: 'cuts', name: 'Standard haircut', price: 55, plus: true, min: 45, minPlus: true, options: 3, photo: 'curly-taper.webp', pos: '50% 38%', alt: 'Low taper with curls left long on top',
      text: 'A quick consultation, then a full cut with a clean line-up.',
      includes: ['Consultation on style and length', 'Full haircut with clippers, shears or both', 'Basic line-up and edge clean-up', 'Neck clean-up', 'Styled finish with product', 'Complimentary drink or snack'] },
    { cat: 'cuts', name: 'Haircut + beard trim', price: 60, min: 55, deposit: 20, photo: 'beard-taper.webp', pos: '40% 30%', alt: 'Taper blended into a shaped beard',
      text: 'Full cut, line-up and a beard shaped to match.',
      includes: ['Full haircut with clippers, shears or both', 'Line-up and edge clean-up', 'Beard trim and shape', 'Beard line-up with trimmer or shaver finish', 'Neck clean-up', 'Hair and beard styled with product', 'Complimentary drink or snack'] },
    { cat: 'cuts', name: 'Premium cut: brows, beard, cut', price: 65, min: 60, deposit: 25, photo: 'at-the-chair.webp', pos: '50% 56%', alt: 'Hayley working on a client in a green cape',
      text: 'The full hour: cut, sculpted beard, brows and a wash.',
      includes: ['Full haircut with clippers, shears or both', 'Detailed beard sculpting', 'Detailed eyebrow clean-up', 'Hair wash with deep-clean shampoo and conditioner', 'Styled finish with premium products', 'Neck and full skin clean-up', 'Complimentary drink or snack'] },
    { cat: 'cuts', name: 'Duo cuts', price: 110, plus: true, min: 90, minPlus: true, options: 3, photo: 'mens-cut.webp', pos: '50% 56%', alt: 'Hayley cutting hair in front of the hedge wall',
      text: 'Two haircuts back to back in one booking.',
      includes: ['Two haircuts in the same time slot', 'For two clients, booked together', 'Come together or within 20 minutes of each other'] },
    { cat: 'cuts', name: 'Kids cut (ages 1–12)', price: 45, plus: true, min: 30, minPlus: true, options: 3, photo: 'kids-braids.webp', pos: '50% 38%', alt: 'Hayley blow-drying a laughing little girl’s braided hair',
      text: 'Patient, comfortable, with extra time if they need it.',
      includes: ['Full haircut with clippers, shears or both', 'Simple line-up and edge clean-up', 'Styled finish with product, if wanted', 'Extra time if needed', 'Complimentary snack or drink'] },

    { cat: 'cornrows', name: '2 braids', price: 60, plus: true, min: 60, minPlus: true, options: 4, map: ['rows', 2], text: 'Two sleek Dutch braids.', includes: braidPrep.concat('Two sleek Dutch braids', braidEnd) },
    { cat: 'cornrows', name: '4 cornrows', price: 75, plus: true, min: 60, minPlus: true, options: 4, map: ['rows', 4], text: 'Four sleek braids, front to back.', includes: braidPrep.concat('Four sleek Dutch braids', braidEnd) },
    { cat: 'cornrows', name: '6 cornrows', price: 90, plus: true, min: 90, minPlus: true, options: 4, map: ['rows', 6], text: 'Six sleek braids with tighter parts.', includes: braidPrep.concat('Six sleek Dutch braids', braidEnd) },
    { cat: 'cornrows', name: '8 cornrows', price: 130, plus: true, min: 120, minPlus: true, options: 4, map: ['rows', 8], text: 'Eight sleek braids, the most detailed set.', includes: braidPrep.concat('Eight sleek Dutch braids', braidEnd) },

    { cat: 'box', name: 'Box braids, XS / small', price: 190, plus: true, min: 180, minPlus: true, options: 4, map: ['box', 19], text: 'Fine, detailed sections.', includes: mens('box braids', 'XS to small') },
    { cat: 'box', name: 'Box braids, medium', price: 130, plus: true, min: 120, minPlus: true, options: 4, map: ['box', 28], text: 'A balanced section size.', includes: mens('box braids', 'medium') },
    { cat: 'box', name: 'Box braids, large', price: 90, plus: true, min: 60, minPlus: true, options: 4, map: ['box', 42], text: 'Bigger sections, less time in the chair.', includes: mens('box braids', 'large') },

    { cat: 'twists', name: 'Twists, XS / small', price: 190, plus: true, min: 180, minPlus: true, options: 4, map: ['twist', 19], text: 'Fine, detailed twists.', includes: mens('twists', 'XS to small') },
    { cat: 'twists', name: 'Twists, medium', price: 130, plus: true, min: 120, minPlus: true, options: 4, map: ['twist', 28], text: 'A balanced twist size.', includes: mens('twists', 'medium') },
    { cat: 'twists', name: 'Twists, large', price: 90, plus: true, min: 60, minPlus: true, options: 4, map: ['twist', 42], text: 'Bigger twists, less time in the chair.', includes: mens('twists', 'large') },

    { cat: 'womens', name: 'Box braids, medium', price: 260, plus: true, min: 210, deposit: 125, map: ['long', 26], text: 'Long-lasting medium box braids, hair included.', includes: womens },
    { cat: 'womens', name: 'Box braids, large', price: 210, plus: true, min: 150, deposit: 100, map: ['long', 40], text: 'Long-lasting large box braids, hair included.', includes: womens },
    { cat: 'womens', name: 'Boho braids, medium', price: 430, plus: true, min: 240, deposit: 200, map: ['boho', 26], text: 'Medium braids with loose, curly pieces left out.', includes: womens },
    { cat: 'womens', name: 'Boho braids, large', price: 310, plus: true, min: 180, deposit: 150, map: ['boho', 40], text: 'Large braids with loose, curly pieces left out.', includes: womens },

    { cat: 'care', name: 'Braid takeout, wash & blow-dry', price: 60, plus: true, min: 60, deposit: 20, photo: 'wash.webp', pos: '50% 45%', alt: 'Hayley washing a client’s hair at the bowl', text: 'The 60-minute appointment.', includes: care },
    { cat: 'care', name: 'Extended braid takeout, wash & blow-dry', price: 110, plus: true, min: 90, deposit: 20, photo: 'wash.webp', pos: '50% 78%', alt: 'Lather in the shampoo bowl', text: 'The 90-minute appointment, for bigger takedowns.', includes: care }
  ];
})();
