import React, { useEffect, useState } from "react";
import styles from "./CaseStudyPopup.module.scss";
import { IoClose } from "react-icons/io5";
import axios from "axios";
import HomeCase from "components/WorkCaseStudy/HomeCase/HomeCase";
import OverView from "components/WorkCaseStudy/Overview/OverViewCase";
import ProSolCase from "components/WorkCaseStudy/ProblemSolutionCase/ProSolCase";
import ClientDesign from "components/WorkCaseStudy/ClientDesignCase/ClientDesignCase";
import UserFlowCase from "components/WorkCaseStudy/UserFlowCase/UserFlowCase";
import LogoCase from "components/WorkCaseStudy/LogoCase/LogoCase";
import Typographycase2 from "components/WorkCaseStudy/TypographyCase/TypographyCase2/TypographyCase2";
import ColorpaletteCase2 from "components/WorkCaseStudy/ColorpaletteCase/ColorpaletteCase2/ColorpaletteCase2";
import WireFrameCase from "components/WorkCaseStudy/WireFrameCase/WireFrameCase";
import SlidingSingleCase from "components/WorkCaseStudy/SlidingDesignCase/SlidingSingleCase";
import SliderDiv from "components/WorkCaseStudy/SliderDiv/SliderDiv";
import LetsConnect from "components/WorkCaseStudy/LetsConnect/LetsConnect";
import HomeCaseMobile from "./HomeCaseMobile";

const CaseStudyPopup = ({ setQueekView, opendivRef, caseStydyId }: any) => {
  console.log("selectedItem", caseStydyId);
  const [caseStudyData, setCaseStudyData] = useState<any>(null);

  useEffect(() => {
    if (caseStydyId) {
      axios({
        method: "get",
        url: `${process.env.VITE_BASE_URL}/caseStudy/getById/${caseStydyId}`, // Adjust env variable access
      })
        .then((res) => {
          setCaseStudyData(res.data);
          console.log("caseStudyData", res.data);
        })
        .catch((error) => {
          console.log(error);
        });
    }
  }, [caseStydyId]);
  return (
    <>
      <div className={styles.popup} data-lenis-prevent>
        <div className={styles.popupContent} ref={opendivRef}>
          <div className={styles.popupHeader}>
            <p className={styles.closeButton}>
              <IoClose
                onClick={() => {
                  setQueekView(false);
                }}
              />
            </p>
          </div>

          {caseStudyData && (
            <>
              <HomeCaseMobile data={caseStudyData} />
              <OverView data={caseStudyData} />
              <ProSolCase data={caseStudyData} />
              <ClientDesign data={caseStudyData} />
              <UserFlowCase data={caseStudyData} />
              <LogoCase data={caseStudyData} />
              <Typographycase2 data={caseStudyData} />
              <ColorpaletteCase2 data={caseStudyData} />
              <WireFrameCase data={caseStudyData} />
              <SlidingSingleCase data={caseStudyData} />
              <SliderDiv data={caseStudyData} />
              <LetsConnect data={caseStudyData} />
            </>
          )}
        </div>
      </div>
    </>
  );
};

export default CaseStudyPopup;
