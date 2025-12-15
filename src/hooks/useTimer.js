import { useState, useEffect } from "react";

export default function useTimer(time) {
    const [event, setEvent] = useState(false);

    useEffect(() => {
        const timer = setTimeout(() => {
            setEvent(true);
        }, time);
        return () => clearTimeout(timer);
    }, [time]);

    return event;
}