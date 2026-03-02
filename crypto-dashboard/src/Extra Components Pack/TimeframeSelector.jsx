export default function TimeframeSelector({ set }) {
    return (
        <select onChange={e => set(e.target.value)}>
            <option value="1m">1M</option>
            <option value="1h">1H</option>
            <option value="1d">1D</option>
        </select>
    );
}