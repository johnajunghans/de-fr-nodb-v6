import { HabitsProvider } from "../context/HabitsContext";
import { WheelProvider } from "../context/WheelContext";
import Folder from "./Folder";
import { useState, useEffect, useRef } from "react";

const RoutineData = () => {

    //Firestore Path Refs
    // const wheelDataRef = doc(db, 'users', 'user-0', 'active-routine', 'wheel-data');


    // Remove Firebase fetch logic since we're using localStorage
    /*
    useEffect(() => {
        console.log('useEffect Run')
        getDoc(wheelDataRef).then( snapshot => {
            const data = snapshot.data();
            setWheelData({habits: data.habits, dayHabits: data.dayHabits, wakeAndSleep: data.wakeAndSleep})
        }) 
    }, [])
    */

    // console.log(wheelData);

    const count = useRef(0);
    count.current++;
    console.log(count);

    return ( 
        <HabitsProvider>
            <WheelProvider>
                <Folder />
            </WheelProvider>
        </HabitsProvider>
     );
}
 
export default RoutineData;