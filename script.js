document.getElementById("runBtn").addEventListener("click", async () => {
    const code = editor.getValue();
    const outputBox = document.getElementById("output");

    outputBox.innerText = "Running...\n";

    const response = await fetch("http://127.0.0.1:8000/run", {
        method: "POST",
        body: new URLSearchParams({ code: code }),
        headers: {
            "Content-Type": "application/x-www-form-urlencoded"
        }
    });

    const result = await response.json();
    outputBox.innerText = result.output;
});
