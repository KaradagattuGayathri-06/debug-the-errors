function checkBugs() {
  const code = document.getElementById("codeInput").value;
  const resultDiv = document.getElementById("result");
  resultDiv.innerHTML = ""; // Use HTML for formatting

  let hasErrors = false;

  try {
    new Function(code);
    resultDiv.innerHTML += `<div style="color: green;">✅ No syntax errors found.</div>`;
  } catch (e) {
    hasErrors = true;
    const errorMessage = e.message;
    const lineMatch = errorMessage.match(/<anonymous>:(\d+):/); // Try to extract line number
    const lineNum = lineMatch ? lineMatch[1] : "Unknown";
    resultDiv.innerHTML += `<div style="color: red;">[Line ${lineNum}] ❌ SyntaxError: ${errorMessage}</div>`;
  }

  
  const lines = code.split('\n');
  lines.forEach((line, idx) => {
    const lineNum = idx + 1;

   
    if (/if\s*\(.*=.*\)/.test(line) && !/==|===/.test(line)) {
      resultDiv.innerHTML += `<div style="color: orange;">[Line ${lineNum}] ⚠️ Warning: Possible assignment (=) in if condition.</div>`;
    }

    
    if (/[^.\w]foo[^.\w]/.test(" " + line + " ")) {
      resultDiv.innerHTML += `<div style="color: orange;">[Line ${lineNum}] ⚠️ Warning: Use of undeclared variable 'foo'.</div>`;
    }

    
    if (!line.trim().endsWith(";") && line.trim() && !line.trim().endsWith("{") && !line.trim().endsWith("}")) {
      resultDiv.innerHTML += `<div style="color: blue;">[Line ${lineNum}] 💡 Hint: Missing semicolon?</div>`;
    }
  });
}
