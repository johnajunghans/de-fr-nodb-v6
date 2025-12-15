import styles from './AddWheelHabit.module.css';
import { useState, useContext } from 'react';
import { HabitsContext } from '../../context/HabitsContext';
import trash from '../../icons/trash.svg';
import minus from '../../icons/minus-circle.svg';
import checkmark from '../../icons/Checkmark.svg';
import plus from '../../icons/Add Habit.svg'

const AddWheelHabit = ({ handleFormSubmit, day }) => {
    // State and context
    const { habitsContext, editingHabit } = useContext(HabitsContext);
    const [selectedHabit, setSelectedHabit] = useState(null);
    const [startTime, setStartTime] = useState(editingHabit ? editingHabit.start : '');
    const [endTime, setEndTime] = useState(editingHabit ? editingHabit.end : '');
    const [showDelete, setShowDelete] = useState(false);

    // Clear form state
    const clearForm = () => {
        setSelectedHabit(null);
        setStartTime('');
        setEndTime('');
    };

    // Handle habit selection
    const handleHabitSelect = (e) => {
        if (e.target.value) {
            setSelectedHabit(JSON.parse(e.target.value));
        } else {
            setSelectedHabit(null);
        }
    };

    // Handle form submission
    const handleSubmit = (e) => {
        e.preventDefault();

        // Ensure that habit has been updated before submitting
        if (editingHabit && editingHabit.start === startTime && editingHabit.end === endTime) return;
           
        const habit = {
            id: editingHabit ? editingHabit.id : selectedHabit.id,
            name: editingHabit ? editingHabit.name : selectedHabit.name,
            symbol: editingHabit ? editingHabit.emoji : selectedHabit.symbol,
            start: startTime,
            end: endTime,
        };

        handleFormSubmit(habit, day, editingHabit ? 'EDIT' : 'ADD');
        clearForm();
    };

    return ( 
        <div className={styles.wrapper}>
            {editingHabit ? <h3>Edit Habit: <br></br> {editingHabit.name}</h3> : <h3>Add New Habit</h3>}
            <form className={styles.form} onSubmit={handleSubmit}>
                {/* Select Habit */}
                {!editingHabit && <select name='habits' onChange={handleHabitSelect} value={selectedHabit ? JSON.stringify(selectedHabit) : ''} required>
                    <option value="">Select Habit</option>
                    {habitsContext?.length > 0 ? (
                        habitsContext.map((habit) => (
                            <option key={habit.id} value={JSON.stringify(habit)}>{habit.name}</option>
                        ))
                    ) : (
                        <option disabled>No habits available</option>
                    )}
                </select>}
                {/* Start Time */}
                <div className={styles.timeWrappers}>
                    <span>Start</span>
                    <input type="time" value={startTime} onChange={(e) => setStartTime(e.target.value)} required />
                </div>
                {/* End Time */}
                <div className={styles.timeWrappers}>
                    <span>End</span>
                    <input type="time" value={endTime} onChange={(e) => setEndTime(e.target.value)} required />
                </div>
                {/* Button Wrapper */}
                <div className={styles.buttonWrapper}>
                    <button type='submit' className={styles.formSubmitButton}><img src={editingHabit ? checkmark : plus} alt="Add or Update" /></button>
                    {editingHabit && <div className={styles.deleteButtonWrapper}>
                    <img width={20} onClick={() => setShowDelete(!showDelete)} style={{cursor: 'pointer'}} src={showDelete ? minus : trash} alt="Delete Habit" />
                    <div onClick={() => handleFormSubmit(editingHabit, day, 'DELETE')} style={{width: showDelete ? '90px' : '0px', transition: 'width 0.5s'}}>{showDelete && <span>Delete Habit</span>}</div>
                    </div>}
                </div>
            </form>
        </div>
     );
}

export default AddWheelHabit;