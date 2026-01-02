import styles from "./EmployeeCard.module.css";

function EmployeeCard(props) {
    return (
        <div className={styles.card}>
            <div className={styles.id1}>{props.id}</div>
            <div className={styles.name1}>{props.name}</div>
            <div className={styles.email1}>{props.email}</div>
            <div className={styles.age1}>{props.age}</div>
            <div className={styles.city1}>{props.city}</div>
            <div className={styles.country1}>{props.country}</div>
            <img src={props.avatar} alt="Avatar"  />
            <div className={styles.status1}>{props.status}</div>
            <div className={styles.skills1}>{props.skills}</div>
            <div className={styles.hobby1}>{props.hobby}</div>
            <img className={styles.profilePic1} src={props.profilePic} alt="Profile Picture"  />
             <img className={styles.coverPic1} src={props.coverPic} alt="Cover Picture"  />
             <img className={styles.favouriteFoodPic1} src={props.favouriteFoodPic} alt="Favourite Food Picture"  />
        </div>
    );
}
export default EmployeeCard;