const form = document.querySelector("form");
const photo = document.getElementById("photo");
const size = document.getElementById("size");
const format = document.getElementById("format");
const canvas = document.querySelector("canvas");
const message = document.getElementById("message");
const download = document.getElementById("download");

form.oninput = function () {
  canvas.hidden = true;
  download.hidden = true;
  message.textContent = "";
};

form.onsubmit = async function (event) {
  event.preventDefault();
  const file = photo.files[0];
  message.textContent = "Открываю фото…";

  try {
    const image = await createImageBitmap(file);
    if (file !== photo.files[0]) {
      image.close();
      return;
    }

    const scale = size.valueAsNumber / Math.max(image.width, image.height);
    canvas.width = Math.max(1, Math.round(image.width * scale));
    canvas.height = Math.max(1, Math.round(image.height * scale));

    const ctx = canvas.getContext("2d");
    if (format.value === "jpeg") {
      ctx.fillStyle = "white";
      ctx.fillRect(0, 0, canvas.width, canvas.height);
    }
    ctx.drawImage(image, 0, 0, canvas.width, canvas.height);
    image.close();

    const type = "image/" + format.value;
    const url = canvas.toDataURL(type);
    if (!url.startsWith("data:" + type)) {
      message.textContent = "Попробуй другой формат или меньший размер.";
      return;
    }
    download.href = url;
    download.download = "photo." + format.value;
    message.textContent = canvas.width + " × " + canvas.height + " пикселей";
    canvas.hidden = false;
    download.hidden = false;
  } catch {
    if (file !== photo.files[0]) return;
    message.textContent = "Не удалось обработать фото. Попробуй другой файл.";
  }
};
