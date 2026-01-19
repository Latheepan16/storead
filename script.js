const editor = document.getElementById("editor");
const content = document.getElementById("content");
const imgInput = document.getElementById("imgInput");
const addImg = document.getElementById("addImg");

addImg.onclick = () => imgInput.click();

imgInput.onchange = () => {
    [...imgInput.files].forEach(file => {
        const reader = new FileReader();
        reader.onload = () => {
            const img = document.createElement("img");
            img.src = reader.result;
            img.draggable = true;
            editor.appendChild(img);
        };
        reader.readAsDataURL(file);
    });
};

// before submit
document.querySelector("form").onsubmit = () => {
    content.value = editor.innerHTML;
};
