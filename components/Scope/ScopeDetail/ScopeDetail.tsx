import React, { useEffect, useState } from "react";
import styles from "./ScopeDetail.module.scss";
import data from "../../../data/scopeData.json";
import { useLocation, useNavigate, useParams } from "@remix-run/react";

const ScopeDetail = () => {
  const navigate = useNavigate();
  const params = useParams();
  const id = params.slug;
  const [newData, setNewData] = useState<any>("");

  useEffect(() => {
    if (id) {
      const detail = Object.values(data)
        .flat()
        .find((item: any) => item.url === id);
      //   console.log(detail);
      if (detail) {
        setNewData(detail);
      } else {
        navigate("/404");
      }
    }
  }, [id]);
  return (
    <>
      <h1 style={{ display: "none" }}>{newData?.title}</h1>
      <div className={styles.main}>
        {newData && (
          <div className={styles.card}>
            <div className={styles.cardHead}>
              {newData.averageTurnaround ? (
                <div className={styles.head}>
                  <p>{newData.averageTurnaround}</p>
                </div>
              ) : null}
              <div className={styles.body}>
                <h3>{newData.title}</h3>
                <span>{newData.description}</span>
              </div>
            </div>
            <div className={styles.footer}>
              <div className={styles.foot_heading}>
                <p>Platform</p>
              </div>
              <div className={styles.platform_content}>
                {newData.platforms.map((platform: any, idx: number) => (
                  <div key={idx} className={styles.platform}>
                    <img src={platform.image} alt={platform.name} />
                    <p>{platform.name}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </>
  );
};

export default ScopeDetail;
