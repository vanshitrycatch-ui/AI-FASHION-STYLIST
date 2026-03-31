function generateOutfit() {
  const wardrobe = document.getElementById("wardrobe").value.toLowerCase();
  const weather = document.getElementById("weather").value.toLowerCase();
  const occasion = document.getElementById("occasion").value;

  let output = "";

  function has(item) {
    return wardrobe.includes(item);
  }

  // Basic outfit logic
  let outfit1 = "";
  let outfit2 = "";

  // CASUAL
  if (occasion === "casual") {
    outfit1 = "T-shirt + jeans + sneakers";
    outfit2 = "Shirt + denim + casual shoes";
  }

  // WORK
  if (occasion === "work") {
    outfit1 = "Button-down shirt + trousers + formal shoes";
    outfit2 = "Blazer + shirt + chinos + loafers";
  }

  // PARTY
  if (occasion === "party") {
    outfit1 = "Black shirt + slim jeans + boots";
    outfit2 = "Jacket + tee + dark jeans + sneakers";
  }

  // SPORTY
  if (occasion === "sporty") {
    outfit1 = "Athletic t-shirt + joggers + running shoes";
    outfit2 = "Hoodie + track pants + sneakers";
  }

  // Weather adjustment
  if (weather.includes("rain")) {
    outfit1 += " + waterproof jacket";
    outfit2 += " + hoodie";
  }

  if (weather.includes("cold")) {
    outfit1 += " + coat";
    outfit2 += " + sweater";
  }

  if (weather.includes("hot") || weather.includes("30")) {
    outfit1 = outfit1.replace("jacket", "");
    outfit2 = outfit2.replace("hoodie", "");
  }

  // Final Output
  output = `
    <h3>✨ Your Outfit Suggestions</h3>

    <p><strong>Outfit 1:</strong> ${outfit1}</p>
    <p><strong>Outfit 2:</strong> ${outfit2}</p>

    <p><strong>Fashion Tip:</strong> Stick to 2–3 colors max for a clean and stylish look. Add a watch or sunglasses to elevate your outfit.</p>
  `;

  document.getElementById("output").innerHTML = output;
}