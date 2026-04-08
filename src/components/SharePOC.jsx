export default function SharePOC() {
  const handleShare = async () => {
    // Create a simple canvas image
    const canvas = document.createElement("canvas");
    canvas.width = 200;
    canvas.height = 200;
    const ctx = canvas.getContext("2d");
    ctx.fillStyle = "blue";
    ctx.fillRect(0, 0, 200, 200);
    ctx.fillStyle = "white";
    ctx.font = "20px sans-serif";
    ctx.fillText("MJR Test", 50, 110);

    const blob = await new Promise((r) => canvas.toBlob(r, "image/png"));
    const file = new File([blob], "test.png", { type: "image/png" });

    try {
      await navigator.share({ files: [file] });
    } catch (e) {
      alert("Share error: " + e.message);
    }
  };

  return (
    <div style={{ padding: 40, textAlign: "center" }}>
      <h1>Share POC</h1>
      <p>canShare: {String(!!navigator.canShare)}</p>
      <p>share: {String(!!navigator.share)}</p>
      <button
        onClick={handleShare}
        style={{ padding: "16px 32px", fontSize: 20, background: "blue", color: "white", border: "none", borderRadius: 12 }}
      >
        Open Share Sheet
      </button>
    </div>
  );
}
