let editor;

require.config({
    paths: { vs: "https://cdnjs.cloudflare.com/ajax/libs/monaco-editor/0.44.0/min/vs" }
});

require(["vs/editor/editor.main"], function () {
    editor = monaco.editor.create(document.getElementById("editor"), {
        value: `# Write Python code here\nprint("Hello DSA!")`,
        language: "python",
        theme: "vs-dark",
        fontSize: 16,
        automaticLayout: true,
    });
});
