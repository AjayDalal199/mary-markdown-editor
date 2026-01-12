const resetBtn = document.getElementById("reset");
const markdownText = document.getElementById("text-box");
const preview = document.getElementById("preview-box");

markdownText.addEventListener("input", (event) => {
    let markdown = event.target.value;
    // newline character
    markdown = markdown.replace(/\n/g, '<br>\n')
    // h1: # text => <h1>text</h1>
    markdown = markdown.replace(/^#\s+(.*)$/gm, '<h1>$1</h1>');
    // h2: ## text => <h2>text</h2>
    markdown = markdown.replace(/^##\s+(.*)$/gm, '<h2>$1</h2>');
    // h3: ### text => <h3>text</h3>
    markdown = markdown.replace(/^###\s+(.*)$/gm, '<h3>$1</h3>');
    // horizontal bar --- => <hr>
    markdown = markdown.replace(/^---$/gm, '<hr>');
    // bold text: **text** => <strong>text</strong>
    markdown = markdown.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
    preview.innerHTML = markdown;
})

resetBtn.addEventListener("click", (event) => {
    markdownText.value = "";
    markdownText.focus();
    preview.innerHTML = "<p>You will see the preview here .....</p>"
})