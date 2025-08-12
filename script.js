const qrText = document.getElementById("qrText");
const generateBtn = document.getElementById("generateBtn");
const qrCodeDiv = document.getElementById("qrCode");

generateBtn.addEventListener("click", () => {
    const text = qrText.value.trim();
    if (!text) {
        alert("Please enter text or URL!");
        return;
    }

    qrCodeDiv.innerHTML = ""; // Clear previous QR
    new QRCode(qrCodeDiv, {
        text: text,
        width: 200,
        height: 200
    });
});