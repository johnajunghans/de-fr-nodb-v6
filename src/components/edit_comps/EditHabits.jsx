import { useState } from 'react';
import styles from './EditHabits.module.css';
// ICONS
import Import from '../../icons/Import Habit.svg'; 
// COMP
import HabitBlock from './HabitBlock';
import AddHabitForm from './AddHabitForm';
// FIRESTORE
// import { db } from '../../firebase/config';
// import { doc, updateDoc, arrayUnion, arrayRemove, deleteField } from 'firebase/firestore';
// CONTEXT
import { useHabitsContext } from '../../context/HabitsContext';
import { useWheelContext } from '../../context/WheelContext';

const EditHabits = () => {

    console.log('Edit-Habits Rendered')
    // const wheelDataRef = doc(db, 'users', 'user-0', 'active-routine', 'wheel-data');
    const [showEditForm, setShowEditForm] = useState(null);
    const { habitsContext, setHabitsContext } = useHabitsContext(); // Habits Context
    const { dayHabits, setDayHabits } = useWheelContext(); // Wheel Context for syncing

    function handleAddHabit(habit) {
        setHabitsContext(prevHabits => {return [...prevHabits, habit]});
        // updateDoc(wheelDataRef, { [`habits.${habit.id}`]: habit })
    }

    // Delete Habit
    function handleDeleteHabit(habit, index) {
        const filteredHabits = habitsContext.filter(habit => {return index !== habitsContext.indexOf(habit)})
        setHabitsContext(filteredHabits);
        // Sync with dayHabits in WheelContext if necessary
        const updatedDayHabits = {};
        Object.keys(dayHabits).forEach(day => {
            updatedDayHabits[day] = dayHabits[day].filter(dayHabit => dayHabit.id !== habit.id);
        });
        setDayHabits(updatedDayHabits);
        // updateDoc(wheelDataRef, {[`habits.${habit.id}`]: deleteField()})
    }

    // Edit Habit
    function handleEditHabit(newHabit) {
        const editedHabits = [];
        let nameChanged = true; // Variable to check if the name has changed
        habitsContext.forEach(habit => {
            if (newHabit.id === habit.id) {
                editedHabits.push(newHabit);
                // Check if the name has changed
                if (newHabit.name === habit.name) {
                    nameChanged = false;
                }
            } else {
                editedHabits.push(habit);
            }
        });
        setHabitsContext(editedHabits);
        // Sync with dayHabits in WheelContext only if the name has changed
        if (nameChanged) {
            const updatedDayHabits = {};
            Object.keys(dayHabits).forEach(day => {
                updatedDayHabits[day] = dayHabits[day].map(dayHabit => 
                    dayHabit.id === newHabit.id ? { ...dayHabit, name: newHabit.name, symbol: newHabit.symbol } : dayHabit
                );
            });
            setDayHabits(updatedDayHabits);
        }
        // updateDoc(wheelDataRef, { [`habits.${newHabit.id}`]: newHabit })
    }

    return (
        <>
        <div className={styles.wrapper}>
            <div className={`${styles.navWrapper} flex`}>
                <div className={`${styles.addAndImportWrapper}`}>
                    {/* <img onClick={() => {setAddHabitSelected(!addHabitSelected)}} src={!addHabitSelected ? plusSign : minusSign} alt="Add Habit" width={40} /> */}
                    <img src={Import} alt="Import" width={40} />
                </div>
                <h3 className={styles.habitsText}>Rituals</h3>
            </div>
            <div className={styles.content}>
                {habitsContext && habitsContext.map( habit => (<HabitBlock key={habitsContext.indexOf(habit)} habit={habit} showEditForm={showEditForm} setShowEditForm={setShowEditForm} handleDeleteHabit={handleDeleteHabit} handleEditHabit={handleEditHabit} index={habitsContext.indexOf(habit)} />))}
            </div>
        </div>
        <AddHabitForm AddHabit={handleAddHabit} handleEditHabit={handleEditHabit} header={true} edit={showEditForm} setShowEditForm={setShowEditForm} />  
        </>
     );
}
 
export default EditHabits;