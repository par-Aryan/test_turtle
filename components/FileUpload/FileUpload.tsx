// FileUpload.jsx
import { useState } from "react";
import styles from "./FileUpload.module.scss";

const FileUpload = () => {
  const [file, setFile] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const [response, setResponse] = useState<any>(null);
  const [error, setError] = useState("");
  const [copied, setCopied] = useState(false);

  const handleFileChange = (e: any) => {
    const selectedFile = e.target.files[0];
    if (selectedFile) {
      setFile(selectedFile);
      setError("");
      setResponse(null);
    }
  };

  const handleUpload = async () => {
    if (!file) {
      setError("Please select a file to upload");
      return;
    }

    setLoading(true);
    setError("");
    const token = localStorage.getItem("auth-token");

    const formData = new FormData();
    formData.append("file", file);

    try {
      const res = await fetch(`${process.env.VITE_BASE_URL}/image`, {
        method: "POST",
        body: formData,
        headers: {
          Authorization: `${token}`,
        },
      });

      if (!res.ok) {
        throw new Error("Upload failed");
      }

      const data = await res.json();
      setResponse(data);
    } catch (err) {
      setError("Failed to upload file. Please try again.");
      console.error("Upload error:", err);
    } finally {
      setLoading(false);
    }
  };

  const copyImageURL = () => {
    if (response && response.imageURL) {
      navigator.clipboard.writeText(
        `${process.env.PUBLIC_IMAGE_URL}/${response.imageURL}`
      );
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div className={styles.container}>
      <h2 className={styles.title}>File Upload</h2>

      <div className={styles.uploadSection}>
        <label className={styles.fileLabel}>
          <input
            type="file"
            onChange={handleFileChange}
            // accept="image/*"
            className={styles.fileInput}
          />
          <span className={styles.fileButton}>Choose File</span>
        </label>

        {file && <p className={styles.fileName}>Selected: {file.name}</p>}
      </div>

      <button
        onClick={handleUpload}
        disabled={!file || loading}
        className={styles.uploadButton}
      >
        {loading ? "Uploading..." : "Upload"}
      </button>

      {error && <div className={styles.error}>{error}</div>}

      {response && (
        <div className={styles.responseContainer}>
          <h3 className={styles.responseTitle}>Upload Successful!</h3>

          <div className={styles.responseDetails}>
            <div className={styles.detailRow}>
              <span className={styles.label}>File ID:</span>
              <span className={styles.value}>{response._id}</span>
            </div>

            <div className={styles.detailRow}>
              <span className={styles.label}>Image URL:</span>
              <div className={styles.urlContainer}>
                <span
                  className={styles.urlValue}
                >{`${process.env.PUBLIC_IMAGE_URL}/${response.imageURL}`}</span>
                <button onClick={copyImageURL} className={styles.copyButton}>
                  {copied ? "Copied!" : "Copy"}
                </button>
              </div>
            </div>

            {/* <div className={styles.detailRow}>
              <span className={styles.label}>Thumbnail:</span>
              <span className={styles.value}>{response.thumbnail}</span>
            </div> */}

            <div className={styles.detailRow}>
              <span className={styles.label}>Uploaded:</span>
              <span className={styles.value}>
                {new Date(response.createdAt).toLocaleString()}
              </span>
            </div>
          </div>

          {/* {response.imageURL && (
            <div className={styles.preview}>
              <h4 className={styles.previewTitle}>Preview:</h4>
              <img
                src={`${process.env.PUBLIC_IMAGE_URL}/${response.imageURL}`}
                alt="Uploaded file"
                className={styles.previewImage}
              />
            </div>
          )} */}
        </div>
      )}
    </div>
  );
};

export default FileUpload;
