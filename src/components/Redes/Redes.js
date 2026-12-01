import React from "react";
import styles from "./Redes.module.scss";
import { AiFillInstagram } from "react-icons/ai";
import { BsFacebook } from "react-icons/bs";

export function Redes() {
  return (
    <div className={styles.space}>
      <h4>CATÁLOGO {new Date().getFullYear()}</h4>

      <div className={styles.redes}>
        <p>
          losmeladitos01 <AiFillInstagram size="22" color="yellow" />{" "}
        </p>
        <p>
          @losmeladitos <BsFacebook color="blue" size="20" />
        </p>
      </div>
    </div>
  );
}
