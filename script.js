const resumeFile = document.getElementById("resumeFile");
const loader = document.getElementById("loader");
const dropArea = document.getElementById("dropArea");

let uploadedFile = null;
// Analyze button
function analyzeResume() {
  if (!uploadedFile && resumeFile.files.length === 0) {
    alert("Please upload a resume!");
    return;
  }

  loader.style.display = "flex";

  // Simulate analysis delay
  setTimeout(() => {
    loader.style.display = "none";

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
  uploadedFile = e.dataTransfer.files[0];
  dropArea.style.borderColor = "#64748b";

 if (uploadedFile){
  alert("File added: " + uploadedFile.name);
 }
});
