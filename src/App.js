import { useState } from "react";
import "./App.css";

function App() {
  const [walletConnected, setWalletConnected] = useState(false);

  const resources = [
    {
      title: "Java Fundamentals",
      type: "Public",
      downloads: 125,
    },
    {
      title: "Spring Boot Advanced Guide",
      type: "Token Gated",
      downloads: 80,
    },
    {
      title: "Blockchain Development Notes",
      type: "Token Gated",
      downloads: 60,
    },
  ];

  const connectWallet = () => {
    setWalletConnected(true);
  };

  const accessResource = (resource) => {
    if (
      resource.type === "Token Gated" &&
      !walletConnected
    ) {
      alert("Connect wallet to access premium resource");
      return;
    }

    alert(`Access granted: ${resource.title}`);
  };

  return (
    <div className="container">
      <div className="card">
        <h1>📚 Decentralized Learning Resource Library</h1>

        <p>
          IPFS Storage • Token Gated Access • Smart Contract Tracking
        </p>

        <button onClick={connectWallet}>
          {walletConnected
            ? "Wallet Connected"
            : "Connect MetaMask"}
        </button>

        <div className="resources">
          {resources.map((resource, index) => (
            <div className="resource" key={index}>
              <h3>{resource.title}</h3>

              <p>
                Access Type: {resource.type}
              </p>

              <p>
                Downloads Tracked On-Chain:{" "}
                {resource.downloads}
              </p>

              <button
                onClick={() =>
                  accessResource(resource)
                }
              >
                Open Resource
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default App;