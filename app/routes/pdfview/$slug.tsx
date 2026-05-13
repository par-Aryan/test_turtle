// app/routes/pdf.tsx
import { useLoaderData, json } from "@remix-run/react";

import { Suspense, useEffect, useState } from "react";
import pdfData from "../../../data/pdfData.json";
import { LoaderFunction } from "@remix-run/node";
import Header2 from "components/Header/Header2";
import Footer1 from "components/Footer/Footer1";
// import PdfViewer from "components/PdfComponent/PdfViewer/PdfViewer";
import React from "react";
const PdfViewer = React.lazy(
  () => import("components/PdfComponent/PdfViewer/PdfViewer")
);

export const loader: LoaderFunction = async ({ request, params }: any) => {
  //   const url = new URL(request.url);
  //   const id = url.searchParams.get("id");
  //   console.log(params);

  if (!params.slug) {
    throw new Response("PDF ID is required", { status: 400 });
  }

  const selectedPdf = pdfData.data.find((pdf: any) => pdf.id === params.slug);

  if (!selectedPdf) {
    throw new Response("PDF not found", { status: 404 });
  }

  return json({ pdfUrl: selectedPdf.url });
};

export default function PdfPage() {
  const { pdfUrl } = useLoaderData<typeof loader>();

  return (
    <>
      {/* <Header2 /> */}
      <Suspense fallback={<div>Loading Marquee...</div>}>
        <div>
          <PdfViewer pdfUrl={pdfUrl} />
        </div>
      </Suspense>
      <Footer1 />
    </>
  );
}
