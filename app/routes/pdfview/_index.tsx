// app/routes/index.tsx
import Footer1 from "components/Footer/Footer1";
import Header2 from "components/Header/Header2";
import PdfComponent from "components/PdfComponent/PdfComponent";
import React from "react";

export default function IndexPage() {
  return (
    <>
      {/* <Header2 /> */}
      <PdfComponent />
      <Footer1 />
    </>
  );
}
