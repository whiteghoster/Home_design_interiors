type CollectionTile = {
  id: string
  name: string
  deal: string
  image: string
  alt: string
  href: string
}

const SHOP = '#'

const TILES: CollectionTile[] = [
  {
    id: 'wallpapers',
    name: 'Wallpapers',
    deal: 'Upto 31% Discount',
    image: '/images/home/category-wallpapers.png',
    alt: 'Textured wallpaper swatches in earthy tones',
    href: `${SHOP}/collections/wallpapers`,
  },
  {
    id: 'hobs',
    name: 'Hobs',
    deal: 'Upto 24% Discount',
    image: '/images/home/category-hobs.png',
    alt: 'Built-in gas hob with steel cookware',
    href: `${SHOP}/collections/hobs`,
  },
  {
    id: 'clocks',
    name: 'Clocks',
    deal: 'Upto 50% Discount',
    image: '/images/home/category-clocks.png',
    alt: 'Minimal wall clock on a blush wall',
    href: `${SHOP}/collections/clocks`,
  },
  {
    id: 'chimneys',
    name: 'Chimneys',
    deal: 'Upto 35% Discount',
    image: '/images/home/category-chimneys.png',
    alt: 'Modern kitchen chimney above a cooktop',
    href: `${SHOP}/collections/chimneys`,
  },
  {
    id: 'coffee-tables',
    name: 'Coffee Tables',
    deal: 'Upto 46% Discount',
    image: '/images/home/category-coffee-tables.png',
    alt: 'Round wooden coffee table beside a lounge chair',
    href: `${SHOP}/collections/coffee-tables`,
  },
  {
    id: 'special-offer',
    name: 'Explore More Deals',
    deal: 'Shop Now',
    image: '/images/home/special-offer.png',
    alt: 'Special offer promotion',
    href: SHOP,
  },
]

export function DiscoverCollection() {
  return (
    <section className="discover-section" aria-labelledby="discover-title">
      <img
        className="discover-section__bg"
        src="/images/home/discover-bg.svg"
        alt=""
        aria-hidden="true"
        loading="lazy"
        decoding="async"
      />
      <img
        className="discover-section__circle"
        src="/images/home/discover-circle.svg"
        alt=""
        aria-hidden="true"
        loading="lazy"
        decoding="async"
      />

      <div className="main-container">
        <h2 id="discover-title" className="discover-title">
          Discover Your Dream Home:
          <br />
          Dive into Our Decor &amp; Furniture Collection!
        </h2>

        <ul className="discover-grid">
          {TILES.map((tile) => (
            <li key={tile.id} className="discover-tile">
              <a className="discover-tile__link" href={tile.href} target="_blank" rel="noopener noreferrer">
                <div className="discover-tile__media">
                  <img src={tile.image} alt={tile.alt} width={200} height={200} loading="lazy" decoding="async" />
                </div>
                <div className="discover-tile__info">
                  <span className="discover-tile__text">
                    <span className="discover-tile__name">{tile.name}</span>
                    <span className="discover-tile__deal">{tile.deal}</span>
                  </span>
                  <img
                    className="discover-tile__arrow"
                    src="/images/home/black-arrow.svg"
                    alt=""
                    width={16}
                    height={16}
                    aria-hidden="true"
                  />
                </div>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
