// БАА ЖАНА ЖӨНДӨӨЛӨР. Азыркы баалар МИСАЛ.
// Чыныгы бааларды кардардан алып, whatsapp номерин жазып, demo: false кылыңыз.
window.CONFIG = {
  name: "Glass House",
  demo: true,
  whatsapp: "",      // мисалы "996XXXXXXXXX". Бош болсо, WhatsApp кимге жөнөтөрдү сурайт

  // Айнектин бир чарчы метри, сом
  glass: { clear: 4500, fluted: 6500, matte: 5500, bronze: 5500 },
  // Фурнитура топтому жана орнотуу, сом
  hardware: { corner: 7000, niche: 5000, screen: 2500 },
  // Фурнитуранын түсү үчүн кошумча
  finish: { chrome: 0, black: 1500, gold: 3000 },

  mirror: { perM2: 3500, light: 3000, shape: { rect: 0, round: 500, oval: 1000 } },
  roundTo: 500,

  // Өлчөм чеги: [эң азы, эң көбү, баштапкы], сантиметр
  limits: {
    corner: { w: [70, 160, 100], d: [70, 140, 90], h: [180, 220, 200] },
    niche:  { w: [60, 180, 110], h: [180, 220, 200] },
    screen: { w: [50, 140, 90],  h: [180, 220, 200] },
    mirror: { w: [40, 200, 80],  h: [40, 200, 100] }
  }
};
