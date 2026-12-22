// Home images and case images are deliberately separate. Add gallery entries only
// after exporting original case material. Relative paths work on GitHub Pages.
window.PORTFOLIO = {
  author: "Anna Slepchenko",
  about: "My practice brings visual communication together with science and human experience. I explore ideas through research, image-making and material experimentation.",
  education: [
    { degree: "MA / Communication Design", institution: "Central University, School of Design · Human Experience Design", period: "Ongoing" },
    { degree: "BSc / Astrophysics", institution: "" }
  ],
  practice: ["Visual systems", "Editorial design", "Image-making", "Creative research"],
  contact: [
    { label: "Email", value: "slepchenko.am@yandex.ru", href: "mailto:slepchenko.am@yandex.ru" },
    { label: "Instagram", value: "@desanniko", href: "https://www.instagram.com/desanniko/" },
    { label: "Behance", value: "slepchenko_am", href: "https://www.behance.net/slepchenko_am" },
    { label: "Telegram", value: "@slepchenko_am", href: "https://t.me/slepchenko_am" }
  ],
  projects: [
    {
      slug: "vinyl", title: "Vinyl artwork", shortTitle: "Vinyl artwork",
      category: "Experimental graphics",
      format: "Record artwork", focus: "Typography · Collage",
      description: "An exploration of music through typography, collage and visual rhythm, translated into the format of a vinyl record.",
      cover: "vinyl.png", coverAlt: "Yellow illustrated record sleeve and vinyl",
      gallery: [
        {
          "slot": 0, "src": "slide-vinyl-label.jpg",
          "caption": "Record artwork / centre label",
          "alt": "Turquoise, yellow and orange abstract record label"
        }
      ]
    },
    {
      slug: "reflection", title: "Reflection / ОКО", shortTitle: "Reflection / ОКО",
      category: "Editorial design",
      format: "Publication", focus: "Editorial layout · Photography",
      description: "An editorial exploration of reflection through image-making, typography and visual narrative.",
      cover: "reflection.png", coverAlt: "Open publication with red and grey pages",
      gallery: [
        {
          "slot": 1, "src": "slide-oko-original.png",
          "caption": "Cover / ОКО",
          "alt": "The printed magazine placed on a woven chair"
        },
        {
          "slot": 2, "src": "slide-reflection-spread.jpg",
          "caption": "Cover spread",
          "alt": "Front and back cover in an editorial mockup"
        },
        {
          "slot": 3, "src": "slide-reflection-layout.jpg",
          "caption": "Editorial spread",
          "alt": "Open magazine featuring black and cream editorial layouts"
        },
        {
          "slot": 4, "src": "slide-reflection-details.jpg",
          "caption": "Image-making and typography",
          "alt": "Red and black editorial spreads with experimental photography"
        }
      ]
    },
    {
      slug: "figurnyi-tsekh", title: "Figurnyi Tsekh", shortTitle: "Figurnyi Tsekh",
      category: "Visual communication", type: "Client project", status: "Ongoing collaboration",
      format: "Print · Digital · Merchandise", focus: "Visual systems · Graphic design",
      description: "An evolving visual language for a figure skating studio, developed across print, digital communication and merchandise.",
      cover: "figurnyi-tsekh.png", coverAlt: "Blue hoodie with custom lettering",
      gallery: [
        {
          "slot": 5, "src": "slide-figurnyi-hoodie.jpg",
          "caption": "Merchandise / hoodie",
          "alt": "Dark blue hoodie with Figurnyi Tsekh custom lettering"
        },
        {
          "slot": 6, "src": "slide-figurnyi-rink.jpg",
          "caption": "Rink signage",
          "alt": "Figure skating rink with branded signage installed"
        },
        {
          "slot": 7, "src": "slide-figurnyi-stickers.jpg",
          "caption": "Sticker set",
          "alt": "Blue-grey sticker set with a skate, heart and lettering"
        },
        {
          "slot": 8, "src": "slide-figurnyi-mug.jpg",
          "caption": "Merchandise / mug",
          "alt": "White mug with studio typography"
        },
        {
          "slot": 9, "src": "slide-figurnyi-certificate.jpg",
          "caption": "Printed certificate",
          "alt": "Photograph of a printed studio certificate"
        },
        {
          "slot": 10, "src": "slide-figurnyi-schedule.jpg",
          "caption": "Digital communication / schedule",
          "alt": "Figure skating studio schedule with ice rink photography"
        }
      ]
    },
    {
      slug: "planetarium", title: "St. Petersburg Planetarium", shortTitle: "Planetarium",
      category: "Visual concept / Illustration", type: "Academic project",
      format: "Illustrated digital experience", focus: "Illustration · Visual concept",
      description: "A visual concept for the St. Petersburg Planetarium, bringing astronomical imagery into an illustrated digital experience.",
      cover: "planetarium.png", coverAlt: "Laptop displaying the planetarium landing page",
      gallery: [
        {
          "slot": 11, "src": "slide-planetarium-hero.jpg",
          "caption": "Opening screen",
          "alt": "Opening screen of the planetarium landing page"
        },
        {
          "slot": 12, "src": "slide-planetarium-halls.jpg",
          "caption": "Illustrations / planetarium halls",
          "alt": "Original warm orange and black illustrations of planetarium halls"
        },
        {
          "slot": 13, "src": "slide-planetarium-landing.jpg",
          "caption": "Full landing page",
          "alt": "Full original planetarium landing page design"
        }
      ]
    },
    {
      slug: "visual-experiments", title: "Visual experiments", shortTitle: "Visual experiments",
      category: "Collage / Poster design",
      format: "Poster series", focus: "Collage · Typography",
      description: "A collection of graphic experiments with composition, imagery and typography.",
      cover: "visual-experiments.png", coverAlt: "Experimental collage poster",
      gallery: [
        {
          "slot": 14, "src": "slide-poster-collage-2.jpg",
          "caption": "Macbeth / poster",
          "alt": "Experimental black and red Macbeth poster"
        },
        {
          "slot": 15, "src": "slide-poster-lady-bird.jpg",
          "caption": "Lady Bird / poster",
          "alt": "Pink and cream experimental Lady Bird collage poster"
        }
      ]
    }
  ]
};
