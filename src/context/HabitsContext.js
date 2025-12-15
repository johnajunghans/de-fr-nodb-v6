import { createContext, useState, useContext, useEffect } from "react";

export const HabitsContext = createContext();

export function HabitsProvider({children}) {

    // State for editing habit
    const [editingHabit, setEditingHabit] = useState(null);

    // Get saved data from localStorage 
    const savedWheelData = localStorage.getItem('wheelData')
    let initialHabits = []

    // If wheelData exists, use it instead of the separate localStorage items
    if (savedWheelData) {
        try {
            const parsedData = JSON.parse(savedWheelData);
            if (parsedData.habits) {
                initialHabits = parsedData.habits;
            }
        } catch (e) {
            console.error('Error parsing wheelData:', e);
        }
    }

    // State for habits
    const [habitsContext, setHabitsContext] = useState(initialHabits);

    // Update the wheelData localStorage item
    useEffect(() => {
        // Get current wheelData
        const savedWheelData = localStorage.getItem('wheelData');
        let wheelData = savedWheelData ? JSON.parse(savedWheelData) : { 
            dayHabits: {
                Sunday: [],
                Monday: [],
                Tuesday: [],
                Wednesday: [],
                Thursday: [],
                Friday: [],
                Saturday: []
            },
            wakeAndSleep: {
                Sunday: { wake: '', sleep: '' },
                Monday: { wake: '', sleep: '' },
                Tuesday: { wake: '', sleep: '' },
                Wednesday: { wake: '', sleep: '' },
                Thursday: { wake: '', sleep: '' },
                Friday: { wake: '', sleep: '' },
                Saturday: { wake: '', sleep: '' }
            } 
        };
        
        // Update with current wakeAndSleep and dayHabits
        wheelData.habits = habitsContext;
        
        // Save back to localStorage
        localStorage.setItem('wheelData', JSON.stringify(wheelData));
    }, [habitsContext]);
    

    return(
        <HabitsContext.Provider value={{ habitsContext, editingHabit, setEditingHabit, setHabitsContext}}>
            { children }
        </HabitsContext.Provider>
    )

}

export function useHabitsContext() {
    const context = useContext(HabitsContext);
    if (!context) {
        throw new Error('useHabitsContext must be used within a HabitsProvider');
    }
    return context;
}