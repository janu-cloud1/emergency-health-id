function generateQR() {

    let name = document.getElementById("name").value;
    let blood = document.getElementById("blood").value;
    let allergies = document.getElementById("allergies").value;
    let contact = document.getElementById("contact").value;

    let profile =
    "Name: " + name +
    "\nBlood Group: " + blood +
    "\nAllergies: " + allergies +
    "\nEmergency Contact: " + contact;

    document.getElementById("qrcode").innerHTML = "";

    new QRCode(document.getElementById("qrcode"), {
        text: profile,
        width: 200,
        height: 200
    });
}