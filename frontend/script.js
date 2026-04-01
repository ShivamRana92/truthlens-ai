async function upload() {
    const fileInput = document.getElementById("fileInput");
    const file = fileInput.files[0];

    if (!file) {
        alert("Select a file!");
        return;
    }

    const preview = document.getElementById("preview");

    // Show preview
    if (file.type.startsWith("image")) {
        preview.src = URL.createObjectURL(file);
    } else {
        preview.src = "";
    }

    document.getElementById("result").innerText = "Analyzing... ⏳";

    let formData = new FormData();
    formData.append("file", file);

    const res = await fetch("http://127.0.0.1:5000/detect", {
        method: "POST",
        body: formData
    });

    const data = await res.json();

    if (data.type === "video") {
        document.getElementById("result").innerText =
            `🎥 Video Result: ${data.label} (Confidence: ${data.confidence}) | Frames: ${data.frames_analyzed}`;
    } else {
        document.getElementById("result").innerText =
            `🖼 Image Result: ${data.label} (Confidence: ${data.confidence})`;
    }
}