import { connect } from "react-redux";
import { setFilter } from "../../redux/actions";
import styles from "./styles.module.css";

const Filter = ({ filter, setFilter }) => (
  <div className={styles.wrapper}>
    <input
      type="text"
      className={styles.input}
      value={filter}
      placeholder="Search user..."
      onChange={(e) => setFilter(e.target.value)}
    />
  </div>
);

const mapStateToProps = (state) => ({
  filter: state.filter,
});

export default connect(mapStateToProps, { setFilter })(Filter);
