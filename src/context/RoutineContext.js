import { createContext, useReducer, useEffect, useState, useRef } from "react";
import { db } from '../firebase/config';
import { doc, updateDoc, getDoc, arrayUnion} from 'firebase/firestore';

export const RoutineContext = createContext();

export function RoutineProvider({ children }) {

    console.log('context run');

    const wheelDataRef = doc(db, 'users', 'user-0', 'active-routine', 'wheel-data');
    const [initialState, setInitialState] = useState({});

    useEffect(() => {
        console.log('useEffect Ran')
        getDoc(wheelDataRef).then( snapshot => {
            const data = snapshot.data();
            setInitialState({habits: data.habits, dayHabits: data.dayHabits, wakeAndSleep: data.wakeAndSleep})
            console.log('function run')
        }) 
    }, [])

    console.log(initialState)

    const routineReducer = (state, action) => {
        switch(action.type) {
            case 'LOAD_DATA': 
                return action.payload
            default: 
                return state
        }
    }
    
    const [state, dispatch] = useReducer(routineReducer, {
        wheelData:
        {
            habits: [],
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
                Sunday: {wake: "", sleep: ""}, 
                Monday: {wake: "", sleep: ""},
                Tuesday: {wake: "", sleep: ""},
                Wednesday: {wake: "", sleep: ""},
                Thursday: {wake: "", sleep: ""},
                Friday: {wake: "", sleep: ""},
                Saturday: {wake: "", sleep: ""} 
            } 
        }
    })

    function loadData() {
        dispatch({type: 'LOAD_DATA', payload: initialState})
        console.log('data loaded')
    }

    useEffect(() => {
        loadData()
    }, [initialState])

    const count = useRef(0);
    count.current++;
    console.log(count);

    return(
        <RoutineContext.Provider value={state}>

            { children }

        </RoutineContext.Provider>
    )
}