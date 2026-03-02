export default function SearchBar({ setSearch }) {
    return (
        <input
            placeholder="Search coin..."
            onChange={(e) => setSearch(e.target.value)}
        />
    )
}