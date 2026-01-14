import { useEffect, useState } from "react";
import apiClient from "../services/apiClient";

type Asset = {
  id: string;
  title: string;
  description?: string;
  domain: string;
  status: string;
  tagList?: { tags: string[] };
  owner?: { name: string; email: string };
};

const ValidateAssetsPage = () => {
  const [assets, setAssets] = useState<Asset[]>([]);
  const [status, setStatus] = useState("");

  const fetchAssets = async () => {
    try {
      const response = await apiClient.get("/api/assets", {
        params: { status: "PENDING" }
      });
      setAssets(response.data);
    } catch (error: any) {
      const message = error.response?.data?.error || "Could not load assets";
      setStatus(message);
    }
  };

  useEffect(() => {
    fetchAssets();
  }, []);

  const handleApprove = async (id: string) => {
    setStatus("");
    try {
      await apiClient.put(`/api/assets/${id}/approve`);
      await fetchAssets();
    } catch (error: any) {
      const message = error.response?.data?.error || "Approve failed";
      setStatus(message);
    }
  };

  const handleReject = async (id: string) => {
    setStatus("");
    const notes = window.prompt("Reason for rejection (optional)") || "";
    try {
      await apiClient.put(`/api/assets/${id}/reject`, { notes });
      await fetchAssets();
    } catch (error: any) {
      const message = error.response?.data?.error || "Reject failed";
      setStatus(message);
    }
  };

  return (
    <div className="card">
      <h2>Validate Pending Assets</h2>
      <p className="helper">Knowledge Champions can approve or reject pending items.</p>
      {status && <div className="notice">{status}</div>}
      <div className="asset-grid">
        {assets.length === 0 && <div className="helper">No pending assets.</div>}
        {assets.map((asset) => (
          <div key={asset.id} className="card">
            <h3>{asset.title}</h3>
            <p className="helper">{asset.description || "No description"}</p>
            <div className="asset-meta">
              <span>Domain: {asset.domain}</span>
              <span>Owner: {asset.owner?.name || "Unknown"}</span>
            </div>
            <div className="asset-meta">
              {(asset.tagList?.tags || []).map((tag) => (
                <span key={tag} className="tag">
                  {tag}
                </span>
              ))}
            </div>
            <div className="asset-meta">
              <button onClick={() => handleApprove(asset.id)}>Approve</button>
              <button className="secondary" onClick={() => handleReject(asset.id)}>
                Reject
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ValidateAssetsPage;
