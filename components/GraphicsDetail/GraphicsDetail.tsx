import { useRouter } from "next/router";
import React, { useEffect, useState } from "react";
import graphicsdata from "../../data/graphicspagedata.json";
import style from "./GraphicsDetail.module.scss";

const GraphicsDetail = () => {
  const [data, setData] = useState<any>({});
  const router = useRouter();
  const { url } = router.query;
  //   console.log(data);

  useEffect(() => {
    if (url) {
      let temp = graphicsdata.data.find((e) => e.id === url);
      setData(temp);
    }
    // console.log("1111", names)
  }, [url]);

  return (
    <>
      <div className={style.container}>
        <div className={style.images}>
          {data?.imgSrc?.length > 0 &&
            data.imgSrc.map((val: any, i: number) => (
              <div key={i} className={style.sub}>
                {val.img && <img key={i} src={val.img} alt={"10turtle"} />}
                {val.video && (
                  <video autoPlay muted loop className={style.video}>
                    <source src={val.video} type="video/mp4" width="100%" />
                    Your browser does not support the video tag.
                  </video>
                )}
              </div>
            ))}
        </div>
      </div>
    </>
  );
};

export default GraphicsDetail;
