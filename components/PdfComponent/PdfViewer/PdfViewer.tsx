import styles from "./PdfViewer.module.scss";
import { useState } from "react";
import { Document, Page, pdfjs } from "react-pdf";

pdfjs.GlobalWorkerOptions.workerSrc = `//cdnjs.cloudflare.com/ajax/libs/pdf.js/${pdfjs.version}/pdf.worker.js`;

const PdfViewer = ({ pdfUrl }: any) => {
  const [numPages, setNumPages] = useState<number | null>(null);

  const onDocumentLoadSuccess = ({ numPages }: { numPages: number }) => {
    setNumPages(numPages);
  };

  return (
    <>
      <div className={styles.pdfViewerContainer}>
        {pdfUrl ? (
          <>
            <Document
              file={pdfUrl}
              onLoadSuccess={onDocumentLoadSuccess}
              // loading="<p>Please wait!</p>"
            >
              <div className={styles.pdfContent}>
                {Array.from(new Array(numPages), (_, index) => (
                  <Page key={index} pageNumber={index + 1} />
                ))}
              </div>
            </Document>
          </>
        ) : (
          <div className={styles.loader}></div>
        )}
      </div>
    </>
  );
};

export default PdfViewer;
