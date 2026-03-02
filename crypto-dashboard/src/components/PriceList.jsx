import PriceCard from "./PriceCard";

export default function ({ prices }) {
    return (
        <div>
            {Object.keys(prices).slice(0, 10).map(sym => (
                <PriceCard key={sym} symbol={sym} price={prices[sym]} />
            ))}
        </div>
    );
}
