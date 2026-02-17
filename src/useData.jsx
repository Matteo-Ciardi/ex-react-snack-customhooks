import { useState, useEffect } from 'react'

function useData() {
    const [currentTime, setCurrentTime] = useState(new Date())

    useEffect(() => {
        const intervalID = setInterval(() => {
            setCurrentTime(new Date());
        }, 100)
        return () => clearInterval(intervalID);
    }, []);

    return currentTime
}

export default useData