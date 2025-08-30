import { FaUser, FaPhone } from "react-icons/fa";
import styles from "./Contact.module.css";

export default function Contact({ contact, onDelete }) {
  return (
    <li className={styles.item}>
      <div className={styles.info}>
        <div className={styles.row}>
          <FaUser className={styles.icon} />
          <span>{contact.name}</span>
        </div>
        <div className={styles.row}>
          <FaPhone className={`${styles.icon} ${styles.phoneIcon}`} />
          <span>{contact.number}</span>
        </div>
      </div>
      <button onClick={() => onDelete(contact.id)}>Delete</button>
    </li>
  );
}
