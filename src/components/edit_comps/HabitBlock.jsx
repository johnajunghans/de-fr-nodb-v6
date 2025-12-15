import { useState } from 'react';
import styles from './HabitBlock.module.css';
import salt from '../../icons/Salt Icon.svg';
import mercury from '../../icons/Murcury Icon.svg';
import sulfur from '../../icons/Sulfur Icon.svg';
import habitShow from '../../icons/triangle.svg';
import Stable from '../../icons/Stable.svg';
import Unstable from '../../icons/Unstable.svg';
import editHabit from '../../icons/Edit Habit.svg';
import AddHabitForm from './AddHabitForm';
import trash from '../../icons/trash.svg';
import { Emoji } from 'emoji-picker-react';

const HabitBlock = ({ habit, handleDeleteHabit, index, setShowEditForm, showEditForm }) => {

    console.log("HabitBlock rendered")

    const [showDescription, setShowDescription] = useState(false);
    const [showEdit, setShowEdit] = useState(false);
    const [showDelete, setShowDelete] = useState(false);
    const habitStringLength = habit.description.what.length+habit.description.where.length+habit.description.why.length;

    return ( 
        <div className={styles.wrapper}>
            <div style={{borderRadius: showDescription || showDelete ? '10px 10px 0px 0px' : '10px'}} className={styles.header}>
                <div className={styles.nameTypeStable}>
                    <Emoji unified={habit.symbol} />
                    <span>{habit.name}</span>
                    {/* <img src={habit.type === 'salt' ? salt : habit.type === 'mercury' ? mercury : habit.type === 'sulfur' ? sulfur : null} alt="Habit Type" /> */}
                    {/* <img src={habit.stability ? Stable : Unstable} alt="Habit Stability" /> */}
                </div>
                <div className={styles.editAndTriWrapper}>
                    <img className={styles.editHabit} src={editHabit} onClick={() => {setShowEditForm(habit); setShowEdit(!showEdit); setShowDescription(false); setShowDelete(false)}} style={{border: showEditForm ? '2px solid white' : '2px solid transparent'}} alt="Edit Habit" />
                    <img src={trash} width={32} className={styles.editHabit} onClick={() => {setShowDelete(!showDelete); setShowEdit(false); setShowDescription(false)}} style={{border: showDelete ? '2px solid white' : '2px solid transparent'}} alt="trash" />
                    <img width={25} className={styles.triangle} onClick={() => {setShowDescription(!showDescription); setShowEdit(false); setShowDelete(false)}} style={{transform: showDescription ? 'rotate(-90deg)' : 'rotate(0deg)'}} src={habitShow} alt="Habit Show" />
                </div>
            </div>
            <div className={styles.description} style={showDescription ? {height: `${80+habitStringLength*0.5}px`, padding: '1em'} : {height: '0', padding: '0'}}>
                {showDescription && <div>
                    <span><strong>What: </strong>{habit.description.what}</span><br></br>
                    <span><strong>Where: </strong>{habit.description.where}</span><br></br>
                    <span><strong>Why: </strong>{habit.description.why}</span>
                </div>}
            </div>
            {/* <div className={styles.description} style={showEdit ? {height: '600px', padding: '1em'} : {height: '0', padding: '0'}}>
                {showEdit && <AddHabitForm edit={habit} handleEditHabit={handleEditHabit} />}
            </div> */}
            <div className={styles.description} style={showDelete ? {height: '75px', padding: '1em'} : {height: '0', padding: '0'}}>
                {showDelete && <button onClick={() => {handleDeleteHabit(habit, index)}}>Delete Habit</button>}
            </div>
        </div>
     );
}
 
export default HabitBlock;