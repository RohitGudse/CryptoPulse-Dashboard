export default function MarketCapCard({ cap }) {
    return (
        <div className="card">
            <p>Market cap</p>
            <h2>${cap}</h2>
        </div>
    );
}