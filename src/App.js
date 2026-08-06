import React, { useState } from "react";
import "./App.css";

function App() {
  const [walletConnected, setWalletConnected] = useState(false);
  const [account, setAccount] = useState("");
  const [newTitle, setNewTitle] = useState("");
  const [newIpfs, setNewIpfs] = useState("");
  const [isTokenGated, setIsTokenGated] = useState(false);

  const [resources, setResources] = useState([
    {
      id: 0,
      title: "Java Fundamentals & OOP",
      type: "Public",
      ipfsHash: "QmXoypizjW3WknFiJnKLwHCnL72vedxjQkDDP1mXWo6uco",
      downloads: 125,
    },
    {
      id: 1,
      title: "Spring Boot Architecture Guide",
      type: "Token Gated",
      ipfsHash: "QmYwAPJzv5CZsnA625s3Xf2nemtYgPpHdWEz79ojWnPbdG",
      downloads: 80,
    },
    {
      id: 2,
      title: "Web3 & Solidity Smart Contracts",
      type: "Token Gated",
      ipfsHash: "QmZTMsY2w5Y8e7pL5w7N2m3W9s8vP7m4k8L3X9w1V2n4m3",
      downloads: 60,
    },
  ]);

  const connectWallet = () => {
    setWalletConnected(true);
    setAccount("0x71C7656EC7ab88b098defB751B7401B5f6d8976F");
  };

  const accessResource = (resource) => {
    if (resource.type === "Token Gated" && !walletConnected) {
      alert("⚠️ Access Denied: Please connect your Web3 wallet to access token-gated premium materials.");
      return;
    }

    // Increment download count (simulating on-chain tracking)
    setResources(
      resources.map((res) =>
        res.id === resource.id
          ? { ...res, downloads: res.downloads + 1 }
          : res
      )
    );

    alert(`✅ Access Granted!\nOpening resource from IPFS Gateway: https://ipfs.io/ipfs/${resource.ipfsHash}`);
  };

  const handleAddResource = (e) => {
    e.preventDefault();
    if (!newTitle || !newIpfs) return;

    const newRes = {
      id: resources.length,
      title: newTitle,
      type: isTokenGated ? "Token Gated" : "Public",
      ipfsHash: newIpfs,
      downloads: 0,
    };

    setResources([...resources, newRes]);
    setNewTitle("");
    setNewIpfs("");
    setIsTokenGated(false);
  };

  return (
    <div className="container">
      <div className="card">
        <h1>📚 Decentralized Learning Resource Library</h1>
        <p className="subtitle">
          Internee.pk • IPFS Decentralized Storage • Token Gated Access • Smart Contract Tracking
        </p>

        {walletConnected ? (
          <div className="wallet-badge">
            🟢 Wallet Connected: <b>{account.substring(0, 6)}...{account.substring(34)}</b>
          </div>
        ) : (
          <button className="connect-btn" onClick={connectWallet}>
            Connect MetaMask Wallet
          </button>
        )}

        {/* Upload Resource Form */}
        <form className="resource-form" onSubmit={handleAddResource}>
          <h3>Add New Resource to IPFS</h3>
          <input
            type="text"
            placeholder="Resource Title (e.g., Data Structures PDF)"
            value={newTitle}
            onChange={(e) => setNewTitle(e.target.value)}
            required
          />
          <input
            type="text"
            placeholder="IPFS Hash / CID (e.g., QmXoypiz...)"
            value={newIpfs}
            onChange={(e) => setNewIpfs(e.target.value)}
            required
          />
          <label className="checkbox-label">
            <input
              type="checkbox"
              checked={isTokenGated}
              onChange={(e) => setIsTokenGated(e.target.checked)}
            />
            Token Gated (Requires Connected Wallet)
          </label>
          <button type="submit" className="submit-btn">
            Upload & Mint Metadata
          </button>
        </form>

        <h2>Available Resources</h2>
        <div className="resources">
          {resources.map((resource) => (
            <div className="resource-card" key={resource.id}>
              <div className="resource-header">
                <h3>{resource.title}</h3>
                <span className={`badge ${resource.type === "Token Gated" ? "gated" : "public"}`}>
                  {resource.type}
                </span>
              </div>
              <p className="ipfs-text"><b>IPFS CID:</b> <code>{resource.ipfsHash}</code></p>
              <p className="downloads-text">
                Downloads Tracked On-Chain: <b>{resource.downloads}</b>
              </p>
              <button
                className="access-btn"
                onClick={() => accessResource(resource)}
              >
                {resource.type === "Token Gated" && !walletConnected
                  ? "🔒 Connect Wallet to Unlock"
                  : "🚀 Open Resource (IPFS)"}
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default App;