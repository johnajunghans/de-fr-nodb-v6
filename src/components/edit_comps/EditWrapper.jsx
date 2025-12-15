import styles from './EditWrapper.module.css';
import EditHabits from './EditHabits';
import EditWheel from './EditWheel';
import { useEffect, useState } from 'react';


const EditWrapper = () => {

    console.log("EditWrapper rendered")

    // function handleAddHabit(habit) {
    //     //updateDoc(ref, { habits: arrayUnion(habit) })
    //     setHabits(prevHabits => {return [...prevHabits, habit]});
    // }

    // useEffect(() => {
    //     wheelData && setHabits(wheelData.habits)
    //     console.log(wheelData ? "EditWrapper --> setHabits Run" : "Effect skipped");
    // }, [wheelData])

    return (
        <>
        
        <div className={styles.wrapper}>
            <div className={styles.habitsWrapper}>
                <EditHabits />
            </div>
            <div className={styles.dividerWrapper}>
                <div className={styles.divider}></div>
            </div> 
            <EditWheel />
        </div> 
        {/* <div>
            <h1>Loading...</h1>
        </div> */}
        </> 
     );
}
 
export default EditWrapper;