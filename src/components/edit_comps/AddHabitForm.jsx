import { useState, useEffect } from 'react';
import styles from './AddHabitForm.module.css';
import plusSign from '../../icons/Add Habit.svg';
import minusSign from '../../icons/minus-circle.svg';
import checkmark from '../../icons/Checkmark.svg';
import habitType from '../../icons/Type-Triangle.svg';
import emojiIcon from '../../icons/Symbol-Selector.svg';
import EmojiPicker from 'emoji-picker-react';
import { Emoji } from 'emoji-picker-react';

const AddHabitForm = ({AddHabit, handleEditHabit, edit, header, setShowEditForm}) => {

    // Form State
    const [name, setName] = useState("");
    const [what, setWhat] = useState("");
    const [where, setWhere] = useState("");
    const [why, setWhy] = useState("");
    const [emoji, setEmoji] = useState(null);

    // UI State
    const [showEmoji, setShowEmoji] = useState(false);
    const [addHabitSelected, setAddHabitSelected] = useState(false);

    // Clear Form
    function clearForm() {
        setName("");
        setWhat("");
        setWhere("");
        setWhy("");
        setEmoji(null);
    }

    // Handle Form Close
    function handleClose() {
        if(edit) {
            setShowEditForm(null);
            setAddHabitSelected(false);
        } else {
            setAddHabitSelected(!addHabitSelected);
        }
        clearForm();
    }

    function formSubmit(e) {
        e.preventDefault();

        // Ensure that the form has been changed before submitting
        if (edit && name === edit.name && what === edit.description.what && where === edit.description.where && why === edit.description.why && emoji === edit.symbol) {
            handleClose();
            return;
        }

        const habit = {
            id: edit ? edit.id : Math.round(Math.random()*100000000),
            name: name,
            symbol: emoji,
            description: {
                what: what,
                where: where,
                why: why
            }
        }
        edit ?  handleEditHabit(habit) : AddHabit(habit);
        handleClose();
        clearForm();
    }

    // Use Effect to set form state to edit state
    useEffect(() => {
        if(edit) {
            setName(edit.name);
            setWhat(edit.description.what);
            setWhere(edit.description.where);
            setWhy(edit.description.why);
            setEmoji(edit.symbol);
        }
    }, [edit])

    return (
        <form onSubmit={formSubmit}>
            <div className={edit ? styles.containerEdit : styles.container}>
            {/* Form Header and Buttons */}
            {header && <div className={styles.addHabitHeader}  style={{borderRadius: addHabitSelected || edit ? '15px 15px 0 0' : '15px'}} >
                <img className={styles.headerButtons} src={addHabitSelected || edit ? minusSign : plusSign } alt="Add Habit" onClick={handleClose} />
                <h3>{edit ? `Edit Habit: ${edit.name}` : "Add New Habit"}</h3>
                <button type='submit' className={styles.headerButtons} style={{visibility: addHabitSelected || edit ? "visible" : 'hidden'}}>
                    <img role='button'  src={checkmark} alt="Save Changes" style={{ pointerEvents: 'none' }} />
                </button>
            </div>}
            {/* Form Body */}
            <div className={header && styles.addHabitWrapper} style={ header && {height: addHabitSelected || edit ? '600px' : '0px'}}>
                <div className={styles.wrapper}>
                    <div className={styles.form}>
                        {/* Name */}
                        <div className={styles.nameWrapper}>
                            <div onClick={() => setShowEmoji(!showEmoji)} className={styles.nameWrapperEndButtons}>{emoji ? <Emoji unified={emoji}/> : <img src={emojiIcon}  alt="Emoji Selector" />}</div>
                            <input type="text" className={styles.nameInput} value={name} onChange={e => setName(e.target.value)} placeholder="Habit Name" required></input>
                            <div className={styles.nameWrapperEndButtons}><img src={habitType} alt="Habit Type Selector" /></div>
                        </div>
                        {/* Emoji Picker */}
                        <div style={{height: showEmoji ? '452px' : '0'}} className={styles.emojiWrapper}>
                            {showEmoji && <EmojiPicker onEmojiClick={emoji => setEmoji(emoji.unified)} skinTonesDisabled={true} theme="auto" lazyLoadEmojis={true} previewConfig={{ showPreview: false }} />}
                        </div>
                        {/* Description - What */}
                        <div className={styles.descriptionWrapper}>
                            <div className={styles.descriptionHeader}>What</div>
                            <textarea className={styles.descriptionInput} name="What" value={what} onChange={e => setWhat(e.target.value)} placeholder="What specific action patterns constitute this habit?"></textarea>
                        </div>
                        {/* Description - Where */}
                        <div className={styles.descriptionWrapper}>
                            <div className={styles.descriptionHeader}>Where</div>
                            <textarea className={styles.descriptionInput} name="Where" value={where} onChange={e => setWhere(e.target.value)} placeholder="Where will you perform this habit?" ></textarea>
                        </div>
                        {/* Description - Why */}
                        <div className={styles.descriptionWrapper}>
                            <div className={styles.descriptionHeader}>Why</div>
                            <textarea className={styles.descriptionInput} name="Why" value={why} onChange={e => setWhy(e.target.value)} placeholder="Why does this habit matter to you and what purpose does it serve your higher order goals?"></textarea>
                        </div>
                    </div>
                </div>
            </div>
            </div>
        </form>
     );
}
 
export default AddHabitForm;