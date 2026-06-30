import { useState, useRef } from "react"

export default function UploadSection({ onUpload, loading }) {
  const [drag, setDrag] = useState(false)
  const [fileName, setFileName] = useState(null)
  const inputRef = useRef()

  const handleFile = (file) => {
    if (!file) return
    setFileName(file.name)
    onUpload(file)
  }

  return (
    <div className="upload-section">
      <div
        className={`upload-area ${drag ? "drag" : ""}`}
        onDragOver={(e) => { e.preventDefault(); setDrag(true) }}
        onDragLeave={() => setDrag(false)}
        onDrop={(e) => { e.preventDefault(); setDrag(false); handleFile(e.dataTransfer.files[0]) }}
        onClick={() => inputRef.current.click()}
      >
        <div className="upload-icon">📂</div>
        <h3>Upload File Excel</h3>
        <p>3 Sheet: Penjualan, Resep, Stok — baris data mulai dari baris ke-3</p>
        <button className="upload-btn" disabled={loading}>
          {loading ? "Memproses..." : "Pilih File .xlsx"}
        </button>
        {fileName && <div className="file-name">📄 {fileName}</div>}
      </div>
      <input
        ref={inputRef}
        type="file"
        accept=".xlsx"
        style={{ display: "none" }}
        onChange={(e) => handleFile(e.target.files[0])}
      />
    </div>
  )
}
