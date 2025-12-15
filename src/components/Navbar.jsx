import Logo from '../icons/sun-logo-1.png';
import Settings from '../icons/Settings.svg';
import User from '../icons/User.svg';
import styles from './Navbar.module.css';
import { useState } from 'react';

const Navbar = () => {

    const [navOpen, setNavOpen] = useState(false);

    return ( 
        <nav className={styles.wrapper}>
                <div className={styles.logoWrapper} onClick={() => {setNavOpen(!navOpen)}}>
                    <img width={navOpen ? 150 : 75} src={Logo} alt="logo"/>
                </div>
                <div className={styles.linksWrapper}>
                    <img width={50} src={Settings} alt="Settings" />
                    <img width={50} src={User} alt="User" />
                </div>
                
        </nav>
     );
}
 
export default Navbar;
