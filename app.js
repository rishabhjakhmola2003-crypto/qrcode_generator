const qrText = document.getElementById('qr-text');
const sizes = document.getElementById('sizes');
const genBtm = document.getElementById('generate-btn');
const downBtn = document.getElementById('download-btn');

const qrContainer = document.getElementById('qrbody');
let size = sizes.value;

sizes.addEventListener('change' , (e)=>{
    size = e.target.value;
    // generateQrCode()
})
genBtm.addEventListener('click',(e)=>{
    e.preventDefault();
    if(qrText.value.length>0){
    generateQrCode();}
    else{
        alert("Please Enter the text")
    }
});
downBtn.disabled = true;
function generateQrCode(){
    
    qrContainer.innerHTML= ""
     new QRCode(qrContainer, {
    text: qrText.value,
    width: size,
    height: size,
    colorDark : "#000000",
    colorLight : "#ffffff",
   // correctLevel : QRCode.CorrectLevel.H
  
}
);
 downBtn.disabled = false;

}
downBtn.addEventListener('click', () => {
    downloadQr();
});
function downloadQr() {
    const img = qrContainer.querySelector("img");
    const canvas = qrContainer.querySelector("canvas");

    let qrImage;

    // QR can be img or canvas
    if (img) {
        qrImage = img.src;
    } else if (canvas) {
        qrImage = canvas.toDataURL("image/png");
    } else {
        alert("Please generate QR code first!");
        return;
    }

    const link = document.createElement("a");
    link.href = qrImage;
    link.download = "qr-code.png";
    link.click();
}



