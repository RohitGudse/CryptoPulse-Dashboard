export default function VolumeCard({vol}){
    return (
        <div className="card">
            <p>24h Volume</p>
            <h2>${vol}</h2>
        </div>
    )
}