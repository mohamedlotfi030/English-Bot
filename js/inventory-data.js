/* ==========================================================================
   Consistency English — مقتنياتك (Inventory)
   صفحة واحدة فيها الشخصيات والأطقم مع بعض.

   كل اللي هنا عرض بس: الاسم، الصورة، الألوان، الترتيب.
   الأسعار ومين معاه إيه جايين من السيرفر (outfitList) — عشان تغيير سعر
   يبقى سطر واحد في Apps Script، مش تعديل في الموقع.

   شخصية جديدة = صف هنا + صف على السيرفر.
   طقم جديد     = صف هنا + صف على السيرفر.
   ========================================================================== */
(function () {
  'use strict';

  var CHARACTERS = [
    {
      id: 'nour',
      name: { ar: 'نور', en: 'Nour' },
      desc: {
        ar: 'الأنيسة الافتراضية: بتشجعك، بتفتح التحدي، وبتفرح معاك لما تنجح.',
        en: 'The default companion: she cheers you on, opens the challenge, and celebrates with you.'
      },
      art: './assets/nour/nour-poster.png',
      accent: '#5FD3A6',
      outfits: ['nour-default', 'nour-sport', 'nour-evening']
    }
  ];

  /* الأطقم: الشكل والاسم بس. السعر والسعر النوعي على السيرفر. */
  var OUTFITS = [
    {
      id: 'nour-default',
      name: { ar: 'طقم نور الأساسي', en: "Nour's default kit" },
      palette: ['#17234C', '#FFFFFF', '#0E1730']
    },
    {
      id: 'nour-sport',
      name: { ar: 'طقم رياضي', en: 'Sport kit' },
      palette: ['#0F3D2E', '#5FD3A6', '#0B2A20']
    },
    {
      id: 'nour-evening',
      name: { ar: 'طقم سهرة', en: 'Evening kit' },
      palette: ['#2A1030', '#F0B45C', '#160A1A']
    }
  ];

  window.CEInventoryData = { characters: CHARACTERS, outfits: OUTFITS };
})();
