export default function PriceChangeBadge({ change }) {
    const color = change > 0 ? "green" : "red";
    return <span style={{ color }}>{change}%</span>
}