import { LineChart, Line, XAxis, YAxis } from "recharts";

export default function ChartPanel({ data }) {
    return (
        <LineChart width={400} height={200} data={data}>
            <XAxis dataKey="time" />
            <YAxis />
            <Line dataKey="price" />
        </LineChart>
    );
}