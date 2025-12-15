import styles from './JournalWrapper.module.css';
// import Editor from './Editor';
import JournalSelector from './JournalSelector';
import { useState } from 'react';

const JournalWrapper = () => {

const [journalEntries, setJournalEntries] = useState(['January 15th, 2023', 'January 22nd, 2023']);
const [journalSelected, setJournalSelected] = useState('');

    return (        
        <div className={styles.wrapper}>
            <div className={styles.sideNavWrapper}>
                <div className={styles.navWrapper}></div>
                <div className={styles.entriesWrapper}>
                    {journalEntries.map( entry => (
                        <div key={journalEntries.indexOf(entry)} className={journalSelected===entry ? styles.journalSelected : styles.journalUnselected} 
                        onClick={() => setJournalSelected(entry)}>{entry}</div>
                    ))}
                </div>
                {/* <JournalSelector journalEntries={journalEntries} handleJournalSelect={handleJournalSelect} journalSelected={journalSelected} /> */}
            </div>
            <div className={styles.editorWrapper}>
                {/* <Editor journalSelected={journalSelected} /> */}
            </div>
        </div>
     );
}
 
export default JournalWrapper;