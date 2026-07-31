import styles from './Footer.module.css';
import image from '../../assets/icons/SVG copy/S-thétique Auto LogoVertical - Color.svg';
import { GrContactInfo } from 'react-icons/gr';
import { FaLocationDot } from "react-icons/fa6";
import { MdOutlineSchedule } from "react-icons/md";



export default function Footer() {
  return (
    <footer className={styles.footer}>
        <div className={styles.contactContainer}>  
            <img src={image} alt="Logo" className={styles.logo} />             
            <div className={styles.contactInfo}>

                <div className={styles.contactCard}>
                    <p className={styles.contactTitle}>
                        <GrContactInfo className={styles.icon}/> CONTACT
                    </p>
                    <p className={styles.contactItem}>Phone: (514) 914-7128</p>
                    <p className={styles.contactItem}>Email: <br/>s.thetique.automobile@gmail.com  </p>

                </div>

                <div className={styles.contactCard}>
                    <p className={styles.contactTitle}>
                        <FaLocationDot className={styles.icon}/> LOCATION 
                    </p>
                    <p className={styles.contactItem}>
                        Address: <br/> 1000 Rue de la Gauchetière O,<br/> Montréal, QC H3B 4W5
                    </p>
                </div>

                <div className={styles.contactCard}>
                    <p className={styles.contactTitle}>
                        <MdOutlineSchedule className={styles.icon} /> HOURS
                    </p>
                    <p className={styles.contactItem}>Available all week</p>
                    <p className={styles.contactItem}>Bookings Upon Request</p>
                </div>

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