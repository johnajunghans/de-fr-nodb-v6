import { useState, useEffect } from 'react';

export default function useDimensions(ref) {
    const [dim, setDim] = useState({width: 0, height: 0});

    useEffect(() => {
        function handleResize() { setDim({width: ref.current.offsetWidth, height: ref.current.offsetHeight}) };
        window.addEventListener('resize', handleResize);
        handleResize();
        return () => window.removeEventListener("resize", handleResize);
    }, [])

    return dim;
}