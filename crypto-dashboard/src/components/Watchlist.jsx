import WatchItem from "./WatchItem";

export default function Watchlist({ list }) {
    return (
        <div>
            <h3>Watchlist</h3>
            {list.map(c => <WatchItem key={c} coin={c} />)}
        </div>
    );
}