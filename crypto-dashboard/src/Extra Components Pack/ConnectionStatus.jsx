export default function ConnectionStatus({ status }) {
    return (
        <div>
            Socket: {status ? "Connected" : "offline"}

        </div>
    );

}