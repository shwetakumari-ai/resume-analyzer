const resumeFile = document.getElementById("resumeFile");
const resultCard = document.getElementById("resultCard");
const loader = document.getElementById("loader");
const dropArea = document.getElementById("dropArea");

// Analyze button
function analyzeResume() {
  if (resumeFile.files.length === 0) {
    alert("Please upload a resume!");
    return;
  }

  loader.style.display = "block";
  resultCard.style.display = "none";

  // Simulate analysis delay
  setTimeout(() => {
    loader.style.display = "none";
    resultCard.style.display = "block";
    // open result in new tab
    window.open("result.html", "_blank");
  }, 2000);
}


// Drag & Drop
dropArea.addEventListener("dragover", (e) => {
  e.preventDefault();
  dropArea.style.borderColor = "#38bdf8";
});

dropArea.addEventListener("dragleave", () => {
  dropArea.style.borderColor = "#64748b";
});

dropArea.addEventListener("drop", (e) => {
  e.preventDefault();
  resumeFile.files = e.dataTransfer.files;
  dropArea.style.borderColor = "#64748b";

droppedFile = e.dataTransfer.files[0];
  alert("File added: " + droppedFile.name);
});