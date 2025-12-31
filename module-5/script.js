// Fake database (simulating server data)
var categories = [
  {
    name: "Lunch",
    short_name: "L",
    items: ["Burger", "Sandwich", "Fries"]
  },
  {
    name: "Dinner",
    short_name: "D",
    items: ["Paneer Curry", "Dal Tadka", "Rice"]
  },
  {
    name: "Sushi",
    short_name: "S",
    items: ["California Roll", "Tuna Roll", "Avocado Roll"]
  }
];

// Global namespace like Coursera ($dc)
var $dc = {};

// Load all categories (Menu tile)
$dc.loadMenuCategories = function () {
  var html = "<h2>Menu Categories</h2>";
  categories.forEach(function (cat) {
    html += `<div class="menu-item">
               <a href="#" onclick="$dc.loadMenuItems('${cat.short_name}')">
                 ${cat.name}
               </a>
             </div>`;
  });
  document.getElementById("main-content").innerHTML = html;
};

// 🔥 RANDOM CATEGORY FOR SPECIALS
$dc.loadRandomCategory = function () {
  var randomIndex = Math.floor(Math.random() * categories.length);
  var randomCategoryShortName = categories[randomIndex].short_name;

  // SAME IDEA AS ASSIGNMENT
  $dc.loadMenuItems(randomCategoryShortName);
};

// Load menu items for a category
$dc.loadMenuItems = function (shortName) {
  var category = categories.find(cat => cat.short_name === shortName);

  var html = `<h2>${category.name} Menu</h2>`;
  category.items.forEach(function (item) {
    html += `<div class="menu-item">${item}</div>`;
  });

  document.getElementById("main-content").innerHTML = html;
};
