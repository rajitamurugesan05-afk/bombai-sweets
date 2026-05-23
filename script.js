document.addEventListener("DOMContentLoaded", () => {

  let index = 0;

  const track = document.getElementById("track");
  const slides = track.querySelectorAll("img");

  function getSlideWidth() {
    return slides[0].clientWidth + 20;
  }

  function update() {
    const width = getSlideWidth();
    track.style.transform = `translateX(-${index * width}px)`;
  }

  window.nextSlide = function () {

    if (index < slides.length - 1) {
      index++;
    } else {
      index = 0;
    }

    update();
  };

  window.prevSlide = function () {

    if (index > 0) {
      index--;
    } else {
      index = slides.length - 1;
    }

    update();
  };

  window.addEventListener("resize", update);


  // PRODUCTS

  const products = [

    {
      name: "Laddu",
      price: "Rs. 110.00",
      image: "https://cdn.shopify.com/s/files/1/0624/0950/6873/products/reg_laddu.png?v=1666084446",
      location: "laddu.html"
    },

    {
      name: "Nice Laddu",
      price: "Rs. 170.00",
      image: "https://cdn.shopify.com/s/files/1/0624/0950/6873/products/niceLadoo.png?v=1666085560",
      location: "laddu.html"
    },

    {
      name: "Special Laddu",
      price: "Rs. 170.00",
      image: "https://cdn.shopify.com/s/files/1/0624/0950/6873/products/special_laddu.png?v=1666087265",
      location: "laddu.html"
    },

    {
      name: "Kesar Laddu",
      price: "Rs. 175.00",
      image: "https://cdn.shopify.com/s/files/1/0624/0950/6873/products/kesar_laddu.png?v=1666083993",
      location: "laddu.html"
    },

    {
      name: "Rose Laddu",
      price: "Rs. 350.00",
      image: "https://cdn.shopify.com/s/files/1/0624/0950/6873/products/0J4A0790.png?v=1666086758",
      location: "laddu.html"
    },

    {
      name: "Dry Gulab Jamun",
      price: "Rs.200.00",
      image: "https://cdn.shopify.com/s/files/1/0624/0950/6873/files/gulab-jamun.png?v=1697457593",
      location: "cart1.html"
    }

  ];


  // SEARCH RESULTS

  function showResults(searchValue) {

    let results = products.filter(product =>
      product.name.toLowerCase().includes(searchValue)
    );

    let container =
    document.getElementById("resultsContainer");

    container.innerHTML = "";

    document.getElementById("resultTitle").innerHTML =
    `Results for "${searchValue}"`;

    if(results.length > 0){

      results.forEach(product => {

        container.innerHTML += `

          <div class="result-card"
          onclick="location='${product.location}'">

            <img src="${product.image}">

            <h3>${product.name}</h3>

            <p>${product.price}</p>

          </div>

        `;

      });

    }

    else{

      container.innerHTML = `
        <p style="padding:20px;">
          No products found
        </p>
      `;

    }

    document.getElementById("searchResults")
    .style.display = "block";

  }


  // SEARCH BOX

  window.toggleSearch = function() {

    let searchBox =
    document.getElementById("searchBox");

    let icon =
    document.getElementById("searchIcon");

    let searchInput =
    document.getElementById("searchInput");

    if(!searchBox.classList.contains("active")){

      searchBox.classList.add("active");

      icon.innerHTML = "✖";

      searchInput.focus();

    }

    else{

      searchBox.classList.remove("active");

      icon.innerHTML = "🔍";

      document.getElementById("searchResults")
      .style.display = "none";

      searchInput.value = "";

    }

  };


  // ENTER KEY SEARCH

  document.getElementById("searchInput")
  .addEventListener("keydown", function(event){

    if(event.key === "Enter"){

      event.preventDefault();

      let searchValue =
      this.value.toLowerCase().trim();

      if(searchValue !== ""){

        showResults(searchValue);

      }

    }

  });

});