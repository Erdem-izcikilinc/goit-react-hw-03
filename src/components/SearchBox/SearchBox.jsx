import styles from "./SearchBox.module.css";

export default function SearchBox({ filter, setFilter }) {
  return (
    <div className={styles.box}>
      <label>
        Find contacts by name
        <input
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
        />
      </label>
    </div>
  );
}
