import { useState } from "react";

type ReportProps = {
  onBack: () => void;
  onSubmit: (report: {
    id: string;
    location: string;
    category: string;
    condition: string;
    description: string;
    imageName: string;
    date: string;
    status: string;
  }) => void;
};

export default function Report({ onBack, onSubmit }: ReportProps) {
  const [image, setImage] = useState<File | null>(null);
  const [preview, setPreview] = useState("");
  const [location, setLocation] = useState("");
  const [category, setCategory] = useState("");
  const [condition, setCondition] = useState("");
  const [description, setDescription] = useState("");
  const [error, setError] = useState("");

  function handleImage(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];

    if (!file) return;

    if (!file.type.startsWith("image/")) {
      setError("Please select a valid image.");
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      setError("Image size must be less than 5 MB.");
      return;
    }

    setError("");
    setImage(file);
    setPreview(URL.createObjectURL(file));
  }

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    if (
      !image ||
      !location.trim() ||
      !category ||
      !condition ||
      !description.trim()
    ) {
      setError("Please complete all fields and upload an image.");
      return;
    }

    onSubmit({
      id: "SDG-" + Date.now().toString().slice(-8),
      location: location.trim(),
      category,
      condition,
      description: description.trim(),
      imageName: image.name,
      date: new Date().toLocaleString(),
      status: "Pending Review",
    });
  }

  return (
    <main className="main report-page">
      <header className="topbar">
        <div>
          <h2>Submit a Report</h2>
          <p>Help us identify drainage problems in your area.</p>
        </div>
        <span className="status">● Demo Mode</span>
      </header>

      <section className="report-heading">
        <button type="button" className="back-btn" onClick={onBack}>
          ← Back to Dashboard
        </button>
        <h1>Report a Drainage Issue</h1>
        <p>Provide accurate information to help prioritize maintenance.</p>
      </section>

      <form className="report-form" onSubmit={handleSubmit}>
        <div className="panel">
          <h3>01. Upload Drainage Image</h3>
          <p>Upload a clear photo of the affected drainage area.</p>

          <label className="upload-area">
            {preview ? (
              <img
                src={preview}
                alt="Drainage preview"
                className="image-preview"
              />
            ) : (
              <>
                <span className="upload-icon">📷</span>
                <strong>Click to upload an image</strong>
                <small>PNG, JPG or JPEG (Maximum 5 MB)</small>
              </>
            )}
            <input
              type="file"
              accept="image/png,image/jpeg,image/webp"
              onChange={handleImage}
              hidden
            />
          </label>

          {image && <p className="file-name">Selected: {image.name}</p>}
        </div>

        <div className="panel">
          <h3>02. Location Information</h3>

          <label>
            Drainage Location
            <input
              type="text"
              placeholder="Enter area, road, or nearby landmark"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              required
            />
          </label>

          <small className="form-hint">
            Please provide a recognizable location.
          </small>
        </div>

        <div className="panel">
          <h3>03. Problem Details</h3>

          <label>
            Problem Category
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              required
            >
              <option value="">Select a problem</option>
              <option value="Drain Blockage">Drain Blockage</option>
              <option value="Waste Accumulation">Waste Accumulation</option>
              <option value="Waterlogging">Waterlogging</option>
              <option value="Damaged Drain">Damaged Drain</option>
              <option value="Other">Other</option>
            </select>
          </label>

          <label>
            Drainage Condition
            <select
              value={condition}
              onChange={(e) => setCondition(e.target.value)}
              required
            >
              <option value="">Select current condition</option>
              <option value="Minor">Minor Issue</option>
              <option value="Moderate">Moderate Issue</option>
              <option value="Severe">Severe Issue</option>
            </select>
          </label>

          <label>
            Problem Description
            <textarea
              placeholder="Describe the drainage problem..."
              rows={5}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              required
            />
          </label>
        </div>

        {error && <p className="auth-error">{error}</p>}

        <div className="report-actions">
          <button type="button" className="back-btn" onClick={onBack}>
            Cancel
          </button>
          <button type="submit" className="submit-auth">
            Submit Report →
          </button>
        </div>
      </form>

      <footer>Smart Drain Guardian © 2026 | Report Submission</footer>
    </main>
  );
}
