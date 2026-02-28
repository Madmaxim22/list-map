import './App.css'
import data from "./data/etsy.json";
import Listing, { type ListingItem } from "./Listing";

const items = (data as ListingItem[]).filter(
  (item): item is ListingItem =>
    item.state === 'active'
);

function App() {
  return (
    <div className="container">
      <Listing items={items} />
    </div>
  )
}

export default App
