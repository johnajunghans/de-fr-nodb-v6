import styles from './Wheel.module.css';
import { useRef, useEffect, useState, useContext } from 'react';
import useTimer from '../../hooks/useTimer';
import plusSign from '../../icons/plusSign.svg';
import minusSign from '../../icons/minus-circle.svg';
import Sunrise from '../../icons/sunrise.svg';
import Sunset from '../../icons/sunset.svg';
import AddWheelHabit from './AddWheelHabit';
import WheelHabit from './WheelHabit';
import { HabitsContext } from '../../context/HabitsContext';
 

const Wheel = ({day, wakeAndSleep, dayHabits, habits, handleDayHabitSubmit}) => {

    console.log('Wheel Rendered')

    const [wheelSize, setWheelSize] = useState({width: 0, height: 0});
    const [showAddHabit, setShowAddHabit] = useState(false);
    const showLines = useTimer(750);
    const wheelWrapper = useRef();
    const lines = ["0", "15", "30", "45", "60", "75", "90", "105", "120", "135", "150", "165"]
    const { setEditingHabit } = useContext(HabitsContext);
    //let wheelWrapperHeight;
    let wheelWrapperHeight = 0;
    if(wheelWrapper.current) {wheelWrapperHeight = wheelWrapper.current.offsetHeight;} 
 
    console.log(wheelSize);
    function timeToRotation(time){ 
        let hour = Number(time.slice(0, 2));
        let min = Number(time.slice(3,5));
        return hour*1+min/60;
    };

    let markers = [];
    if(wakeAndSleep.wake && wakeAndSleep.sleep){
        for (let i=0; i+1 < Math.round(Math.abs(timeToRotation(wakeAndSleep.sleep)-timeToRotation(wakeAndSleep.wake))); i++) {
            markers.push(<div key={i} className={styles.markers} style={{width: (wheelSize.height-60)/2+27, opacity: showLines ? '1' : '0', top: (wheelSize.height-60)/2-10, transform: `rotate(${(i+1)*15}deg)`}}>
                            <div style={{transform: `rotate(${-(i+1)*15}deg)`, display: 'inline-block', marginLeft: '3px'}}>+{i+1}</div>
                        </div>)
        }
    }

    function handleEditHabit(habit) {
        setShowAddHabit(true);
    }
    
    useEffect(() => {
        // Adjust the wheel size when the window is resized
        function adjustWheelSize() {
            if (wheelWrapper.current) {
                setWheelSize({ width: wheelWrapper.current.offsetWidth, height: wheelWrapper.current.offsetHeight });
            }
        }

        // Debounce the wheel size adjustment to prevent excessive re-renders
        let debounceTimer;
        function debouncedAdjustWheelSize() {
            clearTimeout(debounceTimer);
            debounceTimer = setTimeout(adjustWheelSize, 100); // Debounce delay of 100ms
        }

        debouncedAdjustWheelSize(); // Initial call
        window.addEventListener('resize', debouncedAdjustWheelSize); // Add event listener for window resize

        // Cleanup function to remove event listener and clear timeout
        return () => {
            window.removeEventListener('resize', debouncedAdjustWheelSize);
            clearTimeout(debounceTimer);
        };
    }, []) // removed redundant dependency (wheelWrapperHeight)

    return ( 
        <div className={styles.wrapper} ref={wheelWrapper} >
            <div style={{width: wheelSize.height, height: wheelSize.height}} className={styles.outerCircle}>
                {showLines && <div className={styles.innerCircle} style={{width: showLines ? wheelSize.height*0.4 : '0', height: showLines ? wheelSize.height*0.4 : '0', borderRadius: showAddHabit ? '20px' : '50%', opacity: showLines ? '1' : '0'}} >
                    <div className={styles.addHabitBtn} onClick={() => {setShowAddHabit(!showAddHabit)}} style={showAddHabit ? {width: wheelSize.height*0.05, height: wheelSize.height*0.05, transform: `translate(137px, -137px)`, position: 'absolute'} : {width: wheelSize.height*0.15, height: wheelSize.height*0.15}} >
                        <img onClick={() => setEditingHabit(null)} width={wheelSize.height*0.25} src={showAddHabit ? minusSign : plusSign} alt="Add Habit" />
                    </div>
                    {showAddHabit && <AddWheelHabit habits={habits} handleFormSubmit={handleDayHabitSubmit} day={day.name} />}
                </div>}
                <div id='lines-wrapper'>
                    {lines.map( line => (
                        <div key={lines.indexOf(line)} 
                            // className={line==="0" || line==="45" || line==="90" || line==="135" ? styles.boldLines : styles.lines}
                            className={styles.lines} 
                            style={{transform: `rotate(${line}deg) translateX(-1px)`, width: wheelSize.height-59, opacity: showLines ? '1' : '0'}}></div>
                    ))}
                </div>
                {showLines && <div className={styles.markerWrapper} style={{opacity: showLines ? '1' : '0'}}>
                    {wakeAndSleep.wake && <img src={Sunrise} width={24} style={{top: (wheelSize.height-60)/2-20, position:'absolute', left: '-27px', opacity: showLines ? '1' : '0'}} alt="Sunrise" />}
                    {wakeAndSleep.wake && wakeAndSleep.sleep && <div className={styles.markers} style={{width: (wheelSize.height-60)/2+27, opacity: showLines ? '1' : '0', top: (wheelSize.height-60)/2-16, transform: `rotate(${Math.abs(timeToRotation(wakeAndSleep.sleep)-timeToRotation(wakeAndSleep.wake))*15}deg)`}}>
                        <img width={26} src={Sunset} style={{transform: `rotate(${-Math.abs(timeToRotation(wakeAndSleep.sleep)-timeToRotation(wakeAndSleep.wake))*15}deg)`, opacity: showLines ? '1' : '0'}} alt="Sunset" />
                    </div>}
                    <div>{markers}</div>
                </div>}
                <WheelHabit dayHabits={dayHabits} wheelSize={wheelSize.height-60} wakeTime={wakeAndSleep.wake} day={day.id} handleEditHabit={handleEditHabit} />
                {/* <svg className={styles.svg} style={{width: wheelSize.height-60, height: wheelSize.height-60}}>
                    {dayHabits.map( habit => (<WheelHabit habit={habit} wheelSize={wheelSize.height-60} wakeTime={wakeAndSleep.wake} key={dayHabits.indexOf(habit)} />))}
                </svg> */}
            </div>
        </div>
     );
}
 
export default Wheel;