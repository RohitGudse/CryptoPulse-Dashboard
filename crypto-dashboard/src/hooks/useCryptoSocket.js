import { useEffect, useState } from "react";

export default function useCrytoSocket() {
    const [prices, setPrices] = useState({});

    useEffect(() => {
        const ws = new WebSocket("wss://stream.binance.com:9443/ws/!ticker@arr");

        ws.onmessage = (event) => {
            const data = JSON.parse(event.data);
            const formatted = {};
            data.forEach(c => {
                formatted[c.s] = c.c;

            });

            setPrices(formatted);

        };

        return () => ws.close();

    }, []);
}