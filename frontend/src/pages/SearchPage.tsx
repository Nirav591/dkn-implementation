import { useState } from "react";
import apiClient from "../services/apiClient";

type Asset = {
  id: string;
  title: string;
  description?: string;
  domain: string;
  status: string;
  tagList?: { tags: string[] };
  owner?: { name: string };
};

const SearchPage = () => {
  const [keyword, setKeyword] = useState("");
  const [tags, setTags] = useState("");
  const [results, setResults] = useState<Asset[]>([]);
  const [status, setStatus] = useState("");

  const handleSearch = async (event: React.FormEvent) => {
    event.preventDefault();
    setStatus("");

    try {
      const response = await apiClient.get("/api/assets", {
        params: {
          query: keyword,
          tags
        }
      });
      setResults(response.data);
    } catch (error: any) {
      const message = error.response?.data?.error || "Search failed";
      setStatus(message);
    }
  };

  return (
    <div className="card">
      <h2>Search Knowledge Assets</h2>
      <form onSubmit={handleSearch}>
        <label>
          Keyword
          <input
            value={keyword}
            onChange={(event) => setKeyword(event.target.value)}
            placeholder="analytics, security, etc"
          />
        </label>
        <label>
          Tags (comma-separated)
          <input
            value={tags}
            onChange={(event) => setTags(event.target.value)}
            placeholder="cloud, training"
          />
        </label>
        <button type="submit">Search</button>
      </form>
      {status && <div className="notice">{status}</div>}
      <div className="asset-grid">
        {results.length === 0 && <div className="helper">No results yet.</div>}
        {results.map((asset) => (
          <div key={asset.id} className="card">
            <h3>{asset.title}</h3>
            <p className="helper">{asset.description || "No description"}</p>
            <div className="asset-meta">
              <span>Domain: {asset.domain}</span>
              <span>Status: {asset.status}</span>
              {asset.owner?.name && <span>Owner: {asset.owner.name}</span>}
            </div>
            <div className="asset-meta">
              {(asset.tagList?.tags || []).map((tag) => (
                <span key={tag} className="tag">
                  {tag}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default SearchPage;
