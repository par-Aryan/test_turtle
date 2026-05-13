import React, { useState } from "react";
import styles from "./PdfComponent.module.scss";
import pdfData from "../../data/pdfData.json";
import { Link } from "@remix-run/react";

const PdfComponent = () => {
  // console.log(graphicsData);

  return (
    <>
      <div className={styles.main}>
        <div className={styles.pdfContainer}>
          <div className={styles.pdfDiv}>
            {pdfData.data.map((val: any) => (
              <Link to={`/pdfview/${val.id}`} key={val.id} target="_blank">
                <div key={val.id} className={styles.project}>
                  <div className={styles.heightDiv}>
                    <img src={val.img} alt={val.img} />
                  </div>
                  <h3>{val.name}</h3>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </>
  );
};

export default PdfComponent;
