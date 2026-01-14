import { useState } from "react";
import apiClient from "../services/apiClient";

const UploadAssetPage = () => {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [domain, setDomain] = useState("");
  const [fileUrl, setFileUrl] = useState("");
  const [tags, setTags] = useState("");
  const [isSensitive, setIsSensitive] = useState(false);
  const [status, setStatus] = useState("");

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    setStatus("");

    try {
      const response = await apiClient.post("/api/assets", {
        title,
        description,
        domain,
        fileUrl,
        tags,
        isSensitive
      });

      setStatus(`Asset uploaded: ${response.data.title}`);
      setTitle("");
      setDescription("");
      setDomain("");
      setFileUrl("");
      setTags("");
      setIsSensitive(false);
    } catch (error: any) {
      const message = error.response?.data?.error || "Upload failed";
      setStatus(message);
    }
  };

  return (
    <div className="card">
      <h2>Upload Asset</h2>
      <form onSubmit={handleSubmit}>
        <label>
          Title
          <input
            value={title}
            onChange={(event) => setTitle(event.target.value)}
            required
          />
        </label>
        <label>
          Description
          <textarea
            rows={4}
            value={description}
            onChange={(event) => setDescription(event.target.value)}
          />
        </label>
        <label>
          Domain
          <input
            value={domain}
            onChange={(event) => setDomain(event.target.value)}
            required
          />
        </label>
        <label>
          File URL
          <input
            value={fileUrl}
            onChange={(event) => setFileUrl(event.target.value)}
            placeholder="http://..."
          />
        </label>
        <label>
          Tags (comma-separated)
          <input
            value={tags}
            onChange={(event) => setTags(event.target.value)}
            required
          />
        </label>
        <label>
          <input
            type="checkbox"
            checked={isSensitive}
            onChange={(event) => setIsSensitive(event.target.checked)}
          />
          Mark as sensitive
        </label>
        <button type="submit">Submit</button>
        {status && <div className="notice">{status}</div>}
      </form>
    </div>
  );
};

export default UploadAssetPage;
