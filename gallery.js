const captions = [
  "Golden retriever in the garden",
  "Gray cat by the window",
  "Playful puppy at the park",
  "Friendly dog on a walk",
  "Cozy cat nap",
  "Curious puppy in the grass",
  "Curious cat portrait",
  "Happy mixed-breed dog",
  "Kitten playing joyfully",
  "Sweet companion dog"
];

const infoTexts = [
  "This happy retriever enjoys games in open garden spaces and quickly warms up to new visitors.",
  "A calm and affectionate cat who loves cozy window spots and quiet afternoons.",
  "This puppy has lots of playful energy and loves running in safe open areas.",
  "A social dog that enjoys daily walks and gentle interaction with people.",
  "This cat prefers soft blankets, warm places, and calm companionship.",
  "A curious puppy who explores every corner and responds well to positive training.",
  "This cat is alert, friendly, and loves attention during playtime.",
  "A mixed-breed dog with a kind temperament and a playful personality.",
  "A cheerful kitten with endless curiosity and lots of joy during toy time.",
  "This sweet companion dog is gentle, friendly, and easy to bond with."
];

const alts = [
  "Golden retriever enjoying the sunshine",
  "Gray cat resting on a window seat",
  "Playful puppy running outdoors",
  "Smiling dog on a leash",
  "Cat enjoying a cozy blanket",
  "Adorable puppy sitting in grass",
  "Cat looking into the camera",
  "Brown dog with floppy ears",
  "Kitten playing with a toy",
  "Small dog wearing a red collar"
];

const openHeadingTag = "<h3>";
const closeHeadingTag = "</h3>";
const openInfoTag = "<p>";
const closeInfoTag = "</p>";
const closeInfoText = "Close information box";

const galleryList = document.getElementById("gallery-list");
const infoBox = document.getElementById("info-box");
const infoHeading = document.getElementById("info-heading");
const infoText = document.getElementById("info-text");
const infoClose = document.getElementById("info-close");

for (let i = 0; i < captions.length; i++) {
  const listItem = document.createElement("li");
  listItem.className = "gallery-card";

  const image = document.createElement("img");
  image.className = "photo";
  image.src = "images/pet" + (i + 1) + ".jpg";
  image.alt = alts[i];
  image.width = 240;
  image.height = 240;
  image.loading = "lazy";

  const caption = document.createElement("p");
  caption.textContent = captions[i];
  caption.className = "gallery-caption";

  const hoverDescription = document.createElement("div");
  hoverDescription.className = "hover-description";
  hoverDescription.textContent = infoTexts[i];

  hoverDescription.addEventListener("click", function () {
    infoHeading.innerHTML = openHeadingTag + captions[i] + closeHeadingTag;
    infoText.innerHTML = openInfoTag + infoTexts[i] + closeInfoTag;
    infoClose.innerHTML = closeInfoText;
    infoBox.style.visibility = "visible";
    infoBox.setAttribute("aria-hidden", "false");
  });

  listItem.appendChild(image);
  listItem.appendChild(caption);
  listItem.appendChild(hoverDescription);
  galleryList.appendChild(listItem);
}

infoClose.addEventListener("click", function (event) {
  event.preventDefault();
  infoBox.style.visibility = "hidden";
  infoBox.setAttribute("aria-hidden", "true");
});
