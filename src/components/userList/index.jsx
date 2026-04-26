import { connect } from "react-redux";
import UserItem from "../userItem";
import styles from "./styles.module.css";

const UserList = ({ users, filter }) => {
  const filtered = users.filter((user) =>
    user.name.toLowerCase().includes(filter.toLowerCase())
  );

  return (
    <div className={styles.wrapper}>
      {filtered.length > 0 ? (
        <ul className={styles.list}>
          {filtered.map((user) => (
            <UserItem key={user.id} user={user} />
          ))}
        </ul>
      ) : (
        <p className={styles.empty}>No users found</p>
      )}
    </div>
  );
};

const mapStateToProps = (state) => ({
  users: state.users,
  filter: state.filter,
});

export default connect(mapStateToProps)(UserList);
