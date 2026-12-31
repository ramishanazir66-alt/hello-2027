
function addDream() {

    let dream = document.getElementById("dreamInput").value;

    if (dream.trim() === "") {
        alert("Please write your dream first!");
        return;
    }

    let newDream = document.createElement("p");

    newDream.textContent = "✨ " + dream;

    document.getElementById("dreamList").appendChild(newDream);

    document.getElementById("dreamInput").value = "";

}

function generateWish() {

    let wishes = [
        "May this year bring you the peace your heart deserves. ❤️",

        "May you find courage to chase every dream you once feared.",

        "May beautiful opportunities find their way to you. ✨",

        "May you become proud of the person you are becoming.",

        "May your hardest days lead you to your happiest moments.",

        "May Allah fill your year with blessings, peace and happiness. 🌙"
    ];

    let randomIndex = Math.floor(Math.random() * wishes.length);

    document.getElementById("wishText").textContent =
        wishes[randomIndex];

}
