export type FeaturedBlog = {
  image: string
  category: string
  categoryHref: string
  title: string
  titleHref: string
  desc?: string
  date?: string
}

export const FEATURED_BLOGS: { left: FeaturedBlog; center: FeaturedBlog[]; right: FeaturedBlog[] } = {
  "left": {
    "image": "/images/home/blogs/blog-left.webp",
    "category": "Home Decor",
    "categoryHref": "/in/trends/category/furniture-and-decor/home-decor",
    "title": "22+ Best Marble Flooring Designs That Look Good Long After Move-In Day",
    "titleHref": "/in/trends/marble-flooring-designs-for-home",
    "desc": "A marble flooring design is the mix of stone, colour, pattern and finish you choose for a floor. It covers everything from a plain white Makrana floor to a bookmatched Italian slab with a brass border"
  },
  "center": [
    {
      "image": "/images/home/blogs/blog-center-1.webp",
      "category": "Modular Kitchen",
      "categoryHref": "/in/trends/category/modular-solution/modular-kitchen",
      "title": "15+ Different Types of Tiles and Where Each One Works Best at Home",
      "titleHref": "/in/trends/types-of-tiles-with-features-uses-and-tips"
    },
    {
      "image": "/images/home/blogs/blog-center-2.webp",
      "category": "Home Decor",
      "categoryHref": "/in/trends/category/furniture-and-decor/home-decor",
      "title": "20+ Best Hall Arch Designs to Give Your Living Room a Graceful Curve",
      "titleHref": "/in/trends/hall-arch-designs"
    },
    {
      "image": "/images/home/blogs/blog-center-3.webp",
      "category": "Bathroom",
      "categoryHref": "/in/trends/category/room/bathroom",
      "title": "35+ Smart Small Bathroom Design Ideas That Make Every Inch Count",
      "titleHref": "/in/trends/small-bathroom-design-ideas"
    }
  ],
  "right": [
    {
      "image": "/images/home/blogs/blog-right-1.webp",
      "category": "Home Decor",
      "categoryHref": "/in/trends/category/furniture-and-decor/home-decor",
      "title": "Contemporary Interior Design: Spaces That Feel Modern And Effortless",
      "titleHref": "/in/trends/contemporary-interior-design",
      "date": "Dec 21, 2026"
    },
    {
      "image": "/images/home/blogs/blog-right-2.webp",
      "category": "Paint and Color",
      "categoryHref": "/in/trends/category/furniture-and-decor/paint-and-color",
      "title": "35+ Indian Wall Colour Combinations for Living Room That Tell A Unique Story",
      "titleHref": "/in/trends/living-room-colour-combinations",
      "date": "Dec 21, 2026"
    },
    {
      "image": "/images/home/blogs/blog-right-3.webp",
      "category": "Paint and Color",
      "categoryHref": "/in/trends/category/furniture-and-decor/paint-and-color",
      "title": "32+ Gorgeous Wall Colour Combinations For Your Modern Home",
      "titleHref": "/in/trends/home-colour-combinations",
      "date": "Dec 21, 2026"
    }
  ]
}
