import styles from "./styles.module.css";

const UserItem = ({ user }) => (
  <li className={styles.item}>{user.name}</li>
);

export default UserItem;
