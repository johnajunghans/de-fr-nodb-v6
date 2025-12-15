import styles from './WakeAndSleep.module.css';
import Sunrise from '../../icons/sunrise.svg';
import Sunset from '../../icons/sunset.svg';
import Checkmark from '../../icons/Checkmark.svg';
import Minus from '../../icons/minus-circle.svg';
import { useState } from 'react';

const WakeAndSleep = ({wakeORsleep, handleWakeAndSleep}) => {

    const [time, setTime] = useState('');
    const [inputExpanded, setInputExpanded] = useState(false)

    function handleClick() {
        handleWakeAndSleep(wakeORsleep, time);
        setInputExpanded(false);
        // setTime('');
    }

    return ( 
        <div className={inputExpanded ? styles.wakeAndSleepExp : styles.wakeAndSleep}>
            <img width={24} src={inputExpanded ? Minus : wakeORsleep==='wake' ? Sunrise : Sunset} alt="Wake or Sleep" onClick={() => {setInputExpanded(!inputExpanded)}} />
            <div className={styles.inputWrapper} style={inputExpanded ? {borderLeft: '2px solid var(--theme-yellow)', width: '140px'} : {borderLeft: 'none', width: '0px'}}>
                <img width={inputExpanded ? 24 : 0} src={Checkmark} alt="Checkmark" onClick={handleClick} />
                <input type="time" value={time} onChange={e => {setTime(e.target.value)}} style={inputExpanded ? {width: '106px', padding: '0.5em'}: {width: '0px', padding:'0px'}}></input>
            </div>
        </div>
     );
}
 
export default WakeAndSleep;