import styles from './Footer.module.css';
import image from '../../assets/icons/SVG copy/S-thétique Auto LogoVertical - Color.svg';
import { FaLocationDot } from "react-icons/fa6";


export default function Footer() {
  return (
    <footer className={styles.footer}>
        <div className={styles.contactContainer}>                
            <img src={image} alt="Logo" className={styles.logo} />
            <div className={styles.contactInfo}>
                <p className={styles.contactItem}> Important Information: </p>
                <p className={styles.contactItem}>Phone: (514) 914-7128</p>
                <p className={styles.contactItem}>Email: s.thetique.automobile@gmail.com  </p>
                <p className={styles.contactItem}><FaLocationDot size ="2em" color="gold"/> LOCATION <br/>Address:  1000 Rue de la Gauchetière O, Montréal, QC H3B 4W5</p>
                <p className={styles.contactItem}>Available all week</p>
                <p className={styles.contactItem}>Bookings Upon Request</p>
            </div>  
        </div>
            
        <div className={styles.copyrightContainer}>
                
            <p className={styles.copyright}>
                &copy; 2026 S-thétique Auto. All rights reserved.
            </p>
        </div>
    </footer>
  );
}