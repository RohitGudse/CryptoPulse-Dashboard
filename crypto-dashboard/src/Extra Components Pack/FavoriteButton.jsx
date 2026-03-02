export default function FavoriteButton({ active, onclick }) {
    return (
        <button onclick={onclick}>
            {active ? " " : ""}
        </button>
    )
}