import Link from "next/link";
import { notFound } from "next/navigation";
import {
  getMockListingById,
  getSimilarListings,
  getMoreFromSeller,
  conditionLabels,
  type MockListing,
} from "@/lib/mock-listings";
import ItemGallery from "./gallery";

export default async function ListingDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const listing = getMockListingById(id);
  if (!listing) notFound();

  const similar = getSimilarListings(listing);
  const moreFromSeller = getMoreFromSeller(listing);
  const isSale = listing.disposalType === "sale";

  return (
    <>
      <header>
        <nav>
          <Link href="/" className="logo">
            <span className="dot"></span>ReLoop
          </Link>
          <div className="navlinks">
            <Link href="/#shop">Shop</Link>
            <Link href="/#how">How it works</Link>
            <Link href="/#impact">Impact</Link>
          </div>
          <div className="navcta">
            <Link href="/login" className="btn btn-outline btn-sm">
              Log in
            </Link>
            <a href="#" className="btn btn-ochre btn-sm">
              List an item
            </a>
          </div>
        </nav>
      </header>

      <div className="trim"></div>

      <div className="wrap detail-page">
        {/* BREADCRUMB */}
        <div className="crumb">
          <Link href="/">Home</Link>
          <span className="sep">›</span>
          <Link href="/#shop">{listing.category.parent}</Link>
          <span className="sep">›</span>
          <span className="crumb-current">{listing.category.name}</span>
        </div>

        {/* MAIN PANEL: gallery + info */}
        <div className="detail-panel">
          <div className="detail-grid">
            <ItemGallery
              images={listing.images}
              title={listing.title}
              badgeLabel={isSale ? "For sale" : "Donation"}
              badgeClass={isSale ? "badge-sale" : "badge-give"}
            />

            <div className="detail-info">
              <div className="detail-top-row">
                <span className="detail-cat-tag">
                  {listing.category.parent} · {listing.category.name}
                </span>
              </div>

              <h1 className="detail-title">{listing.title}</h1>

              <div className="detail-seller-line">
                <span className="mini-avatar">{listing.seller.initials}</span>
                <span>
                  Listed by{" "}
                  <Link href={`/seller/${listing.seller.id}`}>
                    <strong>{listing.seller.name}</strong>
                  </Link>
                </span>
                <span className="stars-inline" aria-hidden="true">
                  {"★".repeat(Math.round(listing.seller.rating))}
                </span>
                <span>· {listing.createdAt}</span>
              </div>

              <div className="fact-chips">
                <span className="chip">{conditionLabels[listing.condition]}</span>
                {listing.size && <span className="chip">Size {listing.size}</span>}
                {listing.color && <span className="chip">{listing.color}</span>}
              </div>

              <p className="detail-desc">{listing.description}</p>

              <div className="detail-price-block">
                {isSale ? (
                  <>
                    <div>
                      <span className="detail-price-label">Price</span>
                      <span className="detail-price">
                        {listing.price?.toLocaleString()} RWF
                      </span>
                    </div>
                    <span className="detail-shipping">Free shipping</span>
                  </>
                ) : (
                  <>
                    <div>
                      <span className="detail-price-label">This item is a donation</span>
                      <span className="detail-price give">
                        Going to {listing.charityPartner}
                      </span>
                    </div>
                    <span className="detail-shipping charity">100% free to receive</span>
                  </>
                )}
              </div>

              <div className="detail-ctas">
                {isSale ? (
                  <a href="#" className="btn btn-ochre btn-block">
                    🛍️ Buy now
                  </a>
                ) : (
                  <a href="#" className="btn btn-teal btn-block">
                    🤝 Reserve for donation
                  </a>
                )}
                <a href="#" className="btn btn-outline btn-block">
                  💬 Message seller
                </a>
              </div>

              <div className="trust-note">
                <span className="trust-icon">🛡️</span>
                <div>
                  <strong>Shop and give safely</strong>
                  <p>
                    Every purchase is covered by ReLoop&apos;s buyer protection —
                    payment is only released once you confirm the item matches
                    the listing.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* SELLER CARD */}
        <div className="seller-card">
          <div className="seller-card-top">
            <div className="seller-avatar">{listing.seller.initials}</div>
            <div>
              <div className="seller-name">{listing.seller.name}</div>
              <div className="seller-rating">
                <span className="stars" aria-hidden="true">
                  {"★".repeat(Math.round(listing.seller.rating))}
                  {"☆".repeat(5 - Math.round(listing.seller.rating))}
                </span>
                <span>
                  {listing.seller.rating.toFixed(1)} · {listing.seller.reviewCount} reviews
                </span>
              </div>
            </div>
          </div>
          <ul className="seller-meta-list">
            <li>
              <span>Member since</span>
              <span>{listing.seller.memberSince}</span>
            </li>
            <li>
              <span>Items listed</span>
              <span>{listing.seller.itemsListed}</span>
            </li>
            <li>
              <span>Last seen</span>
              <span>{listing.seller.lastSeen}</span>
            </li>
          </ul>
          <Link href={`/seller/${listing.seller.id}`} className="btn btn-outline btn-block btn-sm">
            View profile
          </Link>
        </div>

        {/* MORE FROM SELLER */}
        {moreFromSeller.length > 0 && (
          <section className="detail-section">
            <div className="section-head">
              <div className="eyebrow">More to explore</div>
              <h2>More from {listing.seller.name}</h2>
            </div>
            <div className="listings listings-scroll">
              {moreFromSeller.map((item) => (
                <ListingCard key={item.id} item={item} />
              ))}
            </div>
          </section>
        )}

        {/* SIMILAR ITEMS */}
        {similar.length > 0 && (
          <section className="detail-section">
            <div className="section-head">
              <div className="eyebrow">You might also like</div>
              <h2>Similar items</h2>
            </div>
            <div className="listings">
              {similar.map((item) => (
                <ListingCard key={item.id} item={item} />
              ))}
            </div>
          </section>
        )}
      </div>

      <div className="trim" style={{ marginTop: "64px" }}></div>

      <footer>
        <div className="wrap">
          <div className="footer-bottom" style={{ borderTop: "none", padding: "32px 0" }}>
            <div>© 2026 ReLoop. Made in Kigali.</div>
          </div>
        </div>
      </footer>
    </>
  );
}

function ListingCard({ item }: { item: MockListing }) {
  return (
    <Link href={`/listings/${item.id}`} className="item-card">
      <div className="item-photo" style={{ background: item.images[0].gradient }}>
        <img className="item-img" src={item.images[0].url} alt={item.title} />
        <span
          className={`item-badge ${
            item.disposalType === "sale" ? "badge-sale" : "badge-give"
          }`}
        >
          {item.disposalType === "sale" ? "For sale" : "Donation"}
        </span>
        <span className="item-tag">{item.title}</span>
      </div>
      <div className="item-info">
        <div className="title">{item.title}</div>
        <div className="meta">
          {item.size ? `Size ${item.size} · ` : ""}
          {conditionLabels[item.condition]}
        </div>
        <div className="row">
          {item.disposalType === "sale" ? (
            <span className="price">{item.price?.toLocaleString()} RWF</span>
          ) : (
            <span className="price give">Given to {item.charityPartner}</span>
          )}
          <span className="heart">♡</span>
        </div>
      </div>
    </Link>
  );
}
