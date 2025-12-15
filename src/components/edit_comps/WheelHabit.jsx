import styles from './WheelHabit.module.css';
import useTimer from '../../hooks/useTimer';
import { useRef, useContext, useMemo, useCallback, useState } from 'react';
import { HabitsContext } from '../../context/HabitsContext';
import * as d3 from 'd3';
import { Tooltip } from 'react-tooltip';
import 'react-tooltip/dist/react-tooltip.css';

const WheelHabit = ({ dayHabits, wheelSize, wakeTime, day, handleEditHabit}) => {

    console.log('WheelHabit Rendered')

    const showHabit = useTimer(750); 
    const wheelRadius = wheelSize/2;
    const hourHand = useRef(null);
    const date = new Date();
    const renderClock = date.getDay() === day ? true : false;

    const { setEditingHabit } = useContext(HabitsContext);    

    // Calculate rotation angle for a given time relative to wake time
    const timeToRotation = useCallback((time) => {
        const rawTime = typeof time === 'string' ? Number(time.slice(0, 2)) + Number(time.slice(3, 5)) / 60 : time;
        const wake = wakeTime ? Number(wakeTime.slice(0, 2)) + Number(wakeTime.slice(3, 5)) / 60 : 6;
        return (rawTime * 15) - (wake * 15);
    }, [wakeTime]);

    // Convert time to XY coordinates based on rotation angle
    const timeToCoordinate = (time) => {
        const angle = timeToRotation(time) * Math.PI / 180;
        return [
            wheelRadius * (1 - Math.cos(angle)),
            wheelRadius * (1 - Math.sin(angle))
        ];
    };

    // Update the hour hand position every minute
    const setHourHand = () => {
        const [x, y] = timeToCoordinate(date.getHours() + date.getMinutes() / 60);
        const path = `M ${wheelSize / 2} ${wheelSize / 2} L ${x} ${y}`;
        if (hourHand.current) {
            hourHand.current.setAttribute('d', path);
        } else {
            return path;
        }
    };

    // Set interval for updating hour hand, ensuring it runs only once per component lifecycle
    setInterval(setHourHand, 60000);

    // Calculate duration between start and end times
    const calculateDuration = (start, end) => {
        // Convert times to minutes
        const startMinutes = parseInt(start.slice(0, 2)) * 60 + parseInt(start.slice(3, 5));
        const endMinutes = parseInt(end.slice(0, 2)) * 60 + parseInt(end.slice(3, 5));
        
        // Calculate duration in minutes
        let durationMinutes = endMinutes - startMinutes;
        if (durationMinutes < 0) {
            durationMinutes += 24 * 60; // Handle overnight habits
        }
        
        // Convert to hours and minutes
        const hours = Math.floor(durationMinutes / 60);
        const minutes = durationMinutes % 60;
        
        return `${hours}h ${minutes}m`;
    };

    // The arcGenerator function is used to create the arc for the wheel habit 
    // It uses useMemo to prevent it from needlessly re-calculating
    const arcGenerator = useMemo(() => {
        const padding = 3; // Creates a gap between the arcs and the inner and outer circles
        const innerRadius = wheelRadius * 0.4 + 12 + padding; // The inner radius of the arcs (12 to account for the borders of the inner circle and the arc)
        const outerRadius = wheelRadius - padding; // The outer radius of the arcs
        const cornerRadius = 5; // Gives the arcs a rounded edge
        const padAngle = 0.02; // Creates a gap between the arcs

        return d3.arc()
            .innerRadius(innerRadius)
            .outerRadius(outerRadius)
            .cornerRadius(cornerRadius)
            .padAngle(padAngle)
            // The start and end angles of the arcs, converted to radians and adjusted to account for the fact that d3 arcs start at the top of the circle 
            .startAngle(d => timeToRotation(d.start) * Math.PI / 180 - Math.PI/2) 
            .endAngle(d => timeToRotation(d.end) * Math.PI / 180 - Math.PI/2); 
    }, [wheelRadius, timeToRotation]);

    // Render habit names and SVG paths for the wheel
    return (
        <>
            {/* Habit names */}
            {showHabit && (
                <div>
                    {dayHabits.map((habit) => {
                        const startRot = timeToRotation(habit.start);
                        const endRot = timeToRotation(habit.end);
                        const avgRot = (startRot + endRot) / 2;
                        return (
                            <div
                                key={dayHabits.indexOf(habit)}
                                className={styles.nameWrapper}
                                style={{
                                    width: wheelSize - 9,
                                    top: wheelSize / 2 - 9,
                                    transform: startRot >= 0 && endRot <= 0
                                        ? `rotate(${avgRot + 180}deg)`
                                        : `rotate(${avgRot}deg)`
                                }}
                            >
                                <div
                                    className={styles.nameText}
                                    style={{
                                        transform: avgRot >= 90 && avgRot <= 270
                                            ? 'rotate(180deg)'
                                            : 'rotate(0deg)'
                                    }}
                                >
                                    {habit.name}
                                </div>
                            </div>
                        );
                    })}
                </div>
            )}

            {/* Habit paths */}
            {showHabit && (
                <svg className={styles.svg} style={{ width: wheelSize, height: wheelSize }}>
                    <g transform={`translate(${wheelSize/2}, ${wheelSize/2})`}>
                        {dayHabits.map((habit, index) => {
                            const habitId = `habit-path-${index}`;
                            return (
                                <path
                                    key={dayHabits.indexOf(habit)}
                                    id={habitId}
                                    onClick={() => {
                                        setEditingHabit(habit);
                                        handleEditHabit();
                                    }}
                                    className={styles.path}
                                    d={arcGenerator(habit)}
                                    data-tooltip-id={`tooltip-${habitId}`}
                                    data-tooltip-content={`${habit.name}`}
                                />
                            );
                        })}
                    </g>

                    {/* Hour hand */}
                    {renderClock && (
                        <path
                            ref={hourHand}
                            className={styles.hourHand}
                            d={setHourHand()}
                        />
                    )}
                </svg>
            )}

            {/* Tooltips */}
            {showHabit && dayHabits.map((habit, index) => {
                const habitId = `habit-path-${index}`;
                const duration = calculateDuration(habit.start, habit.end);
                return (
                    <Tooltip
                        key={`tooltip-${habitId}`}
                        id={`tooltip-${habitId}`}
                        place="top"
                        className={styles.tooltip}
                        render={() => (
                            <div className={styles.tooltipContent}>
                                <div className={styles.tooltipTitle}>{habit.name}</div>
                                <div>Start: {habit.start}</div>
                                <div>End: {habit.end}</div>
                                <div>Duration: {duration}</div>
                            </div>
                        )}
                    />
                );
            })}
        </>
    );
}
 
export default WheelHabit;