import { createContext, useState, useContext, useEffect } from "react";

export const WheelContext = createContext();

export function WheelProvider({ children }) {

    // State for editing habit
    const [editingHabit, setEditingHabit] = useState(null);

    // Get saved data from localStorage 
    const savedWheelData = localStorage.getItem('wheelData')
    let initialWakeAndSleep = {
        Sunday: { wake: '', sleep: '' },
        Monday: { wake: '', sleep: '' },
        Tuesday: { wake: '', sleep: '' },
        Wednesday: { wake: '', sleep: '' },
        Thursday: { wake: '', sleep: '' },
        Friday: { wake: '', sleep: '' },
        Saturday: { wake: '', sleep: '' }
    };
    
    let initialDayHabits = {
        Sunday: [],
        Monday: [],
        Tuesday: [],
        Wednesday: [],
        Thursday: [],
        Friday: [],
        Saturday: []
    };

    // If wheelData exists, use it instead of the separate localStorage items
    if (savedWheelData) {
        try {
            const parsedData = JSON.parse(savedWheelData);
            if (parsedData.wakeAndSleep) {
                initialWakeAndSleep = parsedData.wakeAndSleep;
            }
            if (parsedData.dayHabits) {
                initialDayHabits = parsedData.dayHabits;
            }
        } catch (e) {
            console.error('Error parsing wheelData:', e);
        }
    }

    // State for wake and sleep times and day habits
    const [wakeAndSleep, setWakeAndSleep] = useState(initialWakeAndSleep);
    const [dayHabits, setDayHabits] = useState(initialDayHabits);

    // Update the wheelData localStorage item
    useEffect(() => {
        // Get current wheelData
        const savedWheelData = localStorage.getItem('wheelData');
        let wheelData = savedWheelData ? JSON.parse(savedWheelData) : { habits: [] };
        
        // Update with current wakeAndSleep and dayHabits
        wheelData.wakeAndSleep = wakeAndSleep;
        wheelData.dayHabits = dayHabits;
        
        // Save back to localStorage
        localStorage.setItem('wheelData', JSON.stringify(wheelData));
    }, [wakeAndSleep, dayHabits]);

    return(
        <WheelContext.Provider value={{editingHabit, setEditingHabit, wakeAndSleep, setWakeAndSleep, dayHabits, setDayHabits}}>
            { children }
        </WheelContext.Provider>
    )
}

// Custom hook to access the WheelContext
export function useWheelContext() {
    const context = useContext(WheelContext);
    if (!context) {
        throw new Error('useWheelContext must be used within a WheelProvider');
    }
    return context;
}