export default function PriceCard({ symbol, price }) {
    return (
        <div className="card">
            <h3>{symbol}</h3>
            <p>${price}</p>

        </div>
    );
}