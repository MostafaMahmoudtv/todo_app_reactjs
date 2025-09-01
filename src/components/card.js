import { Fragment } from "react/jsx-runtime";
import React from "react";
import styles from './Card.module.css'
const Card = ({title,click,children}) => {
  return (
    <Fragment>
      <div className={styles.card}>
        <img src="/assets/1.jpg" alt="personel_image" />
        <p>{title}</p>
        <p>{children}</p>
        <button onClick={click}>click</button>
      </div>
    </Fragment>
  );
};
export default Card;
