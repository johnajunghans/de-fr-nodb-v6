import { useState } from 'react';
import styles from './EditWheel.module.css';
import Wheel from './Wheel';
import WakeAndSleep from './WakeAndSleep';
import { db } from '../../firebase/config';
import { doc, updateDoc, deleteField } from 'firebase/firestore';
import { useWheelContext } from '../../context/WheelContext';
const EditWheel = () => {

    console.log('EditWheel Rendered')
    const wheelDataRef = doc(db, 'users', 'user-0', 'active-routine', 'wheel-data');
    const date = new Date().getDay();
    const days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
    const [daySelected, setDaySelected] = useState(days[date]);

    // Wheel Context
    const { wakeAndSleep, setWakeAndSleep, dayHabits, setDayHabits } = useWheelContext();

    function handleWakeAndSleep(wakeORsleep, time) {
        if(wakeORsleep==='wake'){
            setWakeAndSleep({...wakeAndSleep, [daySelected]: {...wakeAndSleep[daySelected], wake: time}})
            updateDoc(wheelDataRef, { [`wakeAndSleep.${daySelected}.wake`]: time });
        } 
        if(wakeORsleep==='sleep') {
            setWakeAndSleep({...wakeAndSleep, [daySelected]: {...wakeAndSleep[daySelected], sleep: time}})
            updateDoc(wheelDataRef, { [`wakeAndSleep.${daySelected}.sleep`]: time });
        }
    }

    function handleDayHabitSubmit(habit, day, type) {
        if(type==='ADD') {
            console.log("ADD")
        dayHabits[day].push(habit)
        setDayHabits({...dayHabits, [day]: dayHabits[day]} )
        updateDoc(wheelDataRef, { [`dayHabits.${day}.${habit.id}`]: habit }); 
        } 
        if(type==='EDIT') {
            console.log("EDIT")
            const editedHabits = [];
            dayHabits[day].forEach( dayHabit => {
                dayHabit.id === habit.id ? editedHabits.push(habit) : editedHabits.push(dayHabit);
            })
            setDayHabits({...dayHabits, [day]: editedHabits} );
            updateDoc(wheelDataRef, { [`dayHabits.${day}.${habit.id}`]: habit }); 
        }
        if(type==='DELETE') {
            console.log("DELETE")
            const filteredHabits = dayHabits[day].filter(dayHabit => {console.log(dayHabit.id, habit.id, dayHabit.id !== habit.id); return dayHabit.id !== habit.id})
            setDayHabits({...dayHabits, [day]: filteredHabits})
            updateDoc(wheelDataRef, {[`dayHabits.${day}.${habit.id}`]: deleteField()})
        }
    }

    return ( 
        <div className={styles.wrapper}>
            <div className={styles.navWrapper}>
                <div className={styles.daySelectWrapper}>
                    {days.map( day => (
                        <button key={days.indexOf(day)} className={daySelected===day ? styles.daySelectedBtn : styles.dayUnselectedBtn} 
                                onClick={() => {setDaySelected(day)}}>{day.slice(0,2)}</button>
                    ))}
                </div>
                <h3 style={{color: 'var(--theme-yellow)'}}>When</h3>
                <div className={styles.wakeAndSleepWrapper} >
                    <WakeAndSleep wakeORsleep='wake' handleWakeAndSleep={handleWakeAndSleep} />
                    <WakeAndSleep wakeORsleep='sleep' handleWakeAndSleep={handleWakeAndSleep} />
                </div>
            </div>
                {dayHabits && daySelected && (
                    <Wheel 
                        day={{ name: daySelected, id: days.indexOf(daySelected) }} 
                        wakeAndSleep={wakeAndSleep[daySelected]} 
                        dayHabits={dayHabits[daySelected]} 
                        handleDayHabitSubmit={handleDayHabitSubmit} 
                        key={daySelected}
                    />
                )}
        </div>
     );
}
 
export default EditWheel;