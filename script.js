async function askGhostnode() {
    const userInput = document.getElementById("userInput").value;
    const responseDiv = document.getElementById("response");
    responseDiv.innerText = "Ghostnode is thinking...";

    const res = await fetch("/api/ask", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ prompt: userInput })
    });

    const data = await res.json();
    responseDiv.innerText = data.response || "No response.";
}