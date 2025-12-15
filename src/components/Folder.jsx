import { useState, lazy, Suspense } from 'react';
import styles from './Folder.module.css';
import EditWrapper from './edit_comps/EditWrapper';
// import JournalWrapper from './journal_comps/JournalWrapper';

import DFC from '../icons/Dark Folder Curve.svg';

const Folder = () => {  

    
    const [journalSelected, setJournalSelected] = useState(false);

    const JournalWrapper = lazy(() => import('./journal_comps/JournalWrapper'))

    return (
        <div className={styles.container}>
            <div style={{width: '95vw'}} className={styles.wrapper}>
                <div className={styles.tabWrapper}>
                    {/* <img className={styles.folderCurves} style={{top: '30px', left: '50px'}} src={DFC} alt="Dark Folder Curve" /> */}
                    <div style={{left: '40px', top: '30px', boxShadow: journalSelected ? "0px 10px 0 0 #E7C9A9BF" : "0px 10px 0 0 var(--theme-manilla)"}} className={styles.folderCurves}></div>
                    <div
                    style={{backgroundColor: journalSelected ? "#E7C9A9BF" : "var(--theme-manilla)", left: '50px'}} 
                    onClick={() => {setJournalSelected(false)}}
                    className={styles.tab}
                    >Primary Routine [edit]</div>
                    <div style={{left: journalSelected ? '290px' : '300px', top: '30px', boxShadow: "0px 10px 0 0 var(--theme-manilla)", transform: journalSelected ? "scaleX(1)" : "scaleX(-1)"}} className={styles.folderCurves}></div>
                    <div 
                    style={{backgroundColor: journalSelected ? "var(--theme-manilla)" : "#E7C9A9BF", left: '300px'}} 
                    onClick={() => {setJournalSelected(true)}}
                    className={styles.tab}
                    >Primary Routine [journal]</div>
                    <div style={{left: '550px', top: '30px', boxShadow: journalSelected ? "0px 10px 0 0 var(--theme-manilla)" : "0px 10px 0 0 #E7C9A9BF", transform: "scaleX(-1)"}} className={styles.folderCurves}></div>
                </div>
                <div className={styles.content}>
                    <div style={{display: journalSelected ? 'none' : 'flex', width: '100%', height: '100%', alignItems: 'center', justifyContent: 'center'}}>  
                        <EditWrapper />                 
                    </div>
                    <div className={styles.journalWrapper} style={{display: journalSelected ? 'block' : 'none'}}>
                        <Suspense fallback={<h1>Loading...</h1>}>
                            {/* <JournalWrapper /> */}
                        </Suspense>
                    </div>
                </div>
            </div>
        </div> 
     );
}
 
export default Folder;