import { formatTitle } from "./utils/formatTitle";
import { formatPrice } from "./utils/formatPrice";

export interface ListingItem {
    listing_id: number;
    title: string;
    price: string;
    currency_code: string;
    quantity: number;
    state: 'active'; // принимает только активные листинги
    MainImage: {
      url_570xN: string;
      url_170x135: string;
    };
}

function getStockClass(quantity: number): string {
    if (quantity <= 10) return 'stock-low';
    if (quantity <= 20) return 'stock-medium';
    return 'stock-high';
}

function Listing({ items }: { items: ListingItem[] }) {
    return (
        <div className="product-grid">
            {items.map((item: ListingItem) => (
                <div className="product-card" key={item.listing_id}>
                    <picture>
                        <source
                            media="(max-width: 768px)"
                            srcSet={item.MainImage.url_170x135}
                        />
                        <source
                            media="(min-width: 769px)"
                            srcSet={item.MainImage.url_570xN}
                        />
                        <img
                            src={item.MainImage.url_570xN}
                            alt={item.title}
                            className="product-image"
                        />
                    </picture>
                    <div className="product-info">
                        <h3 className="product-title">{formatTitle(item.title)}</h3>    
                        <div className="price-container">
                            <div className="product-price">
                                {formatPrice(item.price, item.currency_code)}
                            </div>
                            <span className={`stock-badge ${getStockClass(item.quantity)}`}>
                                {item.quantity} left
                            </span> 
                        </div>
                    </div>
                </div>
            ))}
        </div>
    )
}

export default Listing;