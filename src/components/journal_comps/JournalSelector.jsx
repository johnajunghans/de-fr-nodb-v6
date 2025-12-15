//NOT CURRENTLY BEING USED
import styles from './JournalSelector.module.css';

const JournalSelector = ({ journalEntries, handleJournalSelect, journalSelected }) => {

    return ( 
        <>
            <div className={styles.navWrapper}></div>
            <div className={styles.entriesWrapper}>
                {journalEntries.map( entry => (
                    <div className={journalSelected===entry ? styles.journalSelected : styles.journalUnselected} 
                    onClick={handleJournalSelect(entry)}>{entry}</div>
                ))}
            </div>
        </>
     );
}
 
export default JournalSelector;