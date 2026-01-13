const hamburger = document.getElementById("hamburger");
const navMenu = document.getElementById("navMenu");
const closeBtn = document.getElementById("closeBtn");

function openMenu() {
  navMenu.classList.add("active");
}

function closeMenu() {
  navMenu.classList.remove("active");
}

hamburger.addEventListener("click", openMenu);
closeBtn.addEventListener("click", closeMenu);


// header fixed on scroll
 const header = document.getElementById("siteHeader");

window.addEventListener("scroll", () => {
  header.classList.toggle("scrolled", window.scrollY > 50);
});


// product gallery
  const images = [
    "assets/images/perfume-img.png",
    "assets/images/thumbnail-2.png",
    "assets/images/thumbnail-3.png",
    "assets/images/thumbnail-4.png",
     "assets/images/perfume-img.png",
    "assets/images/thumbnail-2.png",
    "assets/images/thumbnail-3.png",
    "assets/images/thumbnail-4.png"
  ];

  let currentIndex = 0;

  const mainImage = document.getElementById("currentImage");
  const thumbnails = document.querySelectorAll("#thumbnails img");
  const dotsContainer = document.getElementById("dots");

  // Create dots
  images.forEach((_, index) => {
    const dot = document.createElement("span");
    dot.classList.add("dot");
    if (index === 0) dot.classList.add("active");
    dot.addEventListener("click", () => changeImage(index));
    dotsContainer.appendChild(dot);
  });

  const dots = document.querySelectorAll(".dot");

  function changeImage(index) {
    currentIndex = index;
    mainImage.src = images[index];

    thumbnails.forEach(t => t.classList.remove("active"));
    thumbnails[index].classList.add("active");

    dots.forEach(d => d.classList.remove("active"));
    dots[index].classList.add("active");
  }

  document.getElementById("nextBtn").addEventListener("click", () => {
    currentIndex = (currentIndex + 1) % images.length;
    changeImage(currentIndex);
  });

  document.getElementById("prevBtn").addEventListener("click", () => {
    currentIndex = (currentIndex - 1 + images.length) % images.length;
    changeImage(currentIndex);
  });

  thumbnails.forEach(thumb => {
    thumb.addEventListener("click", () => {
      changeImage(parseInt(thumb.dataset.index));
    });
  });



  // product
document.addEventListener("DOMContentLoaded", () => {

  const addToCartBtn = document.getElementById("addToCart");

  const subscriptionRadios = document.querySelectorAll(
    'input[name="subscription"]'
  );

  const singleWrapper = document.querySelector(".signleSubscription");
  const doubleWrapper = document.querySelector(".dobuleSucbscription");

  const singleBody = singleWrapper.querySelector(".subscription-body");
  const doubleBody = doubleWrapper.querySelector(".subscription-body");

  const allRadios = document.querySelectorAll('input[type="radio"]');

  /* ===============================
     ACCORDION TOGGLE
  ================================ */
  function toggleSubscription() {
    const selectedType = document.querySelector(
      'input[name="subscription"]:checked'
    )?.value;

    if (selectedType === "single") {
      singleWrapper.classList.add("active");
      doubleWrapper.classList.remove("active");

      singleBody.classList.add("active");
      doubleBody.classList.remove("active");
    }

    if (selectedType === "double") {
      doubleWrapper.classList.add("active");
      singleWrapper.classList.remove("active");

      doubleBody.classList.add("active");
      singleBody.classList.remove("active");
    }

    updateAddToCart();
  }

  /* ===============================
     ACTIVE CARD STATE
  ================================ */
  function updateActiveFragrance(groupName) {
    document
      .querySelectorAll(`input[name="${groupName}"]`)
      .forEach((input) => {
        const card = input.closest(".fragrance");
        if (card) {
          card.classList.toggle("active", input.checked);
        }
      });
  }

  /* ===============================
     ADD TO CART LINK
  ================================ */
  function updateAddToCart() {
    const subscription = document.querySelector(
      'input[name="subscription"]:checked'
    )?.value;

    let url = "https://dummycart.com/?";

    if (subscription === "single") {
      const fragrance =
        document.querySelector(
          'input[name="singleFragrance"]:checked'
        )?.value || "apple";

      url += `type=single&fragrance=${fragrance}`;
      updateActiveFragrance("singleFragrance");
    }

    if (subscription === "double") {
      const f1 =
        document.querySelector('input[name="doubleOne"]:checked')?.value ||
        "apple";
      const f2 =
        document.querySelector('input[name="doubleTwo"]:checked')?.value ||
        "apple";

      url += `type=double&f1=${f1}&f2=${f2}`;
      updateActiveFragrance("doubleOne");
      updateActiveFragrance("doubleTwo");
    }

    addToCartBtn.href = url;
  }

  /* ===============================
     EVENT LISTENERS
  ================================ */
  allRadios.forEach((radio) => {
    radio.addEventListener("change", () => {
      toggleSubscription();
    });
  });

  /* ===============================
     INITIAL STATE
  ================================ */
  toggleSubscription(); // ensures single is open & link is set


  document.querySelectorAll(".fragrance").forEach(card => {
  card.addEventListener("click", () => {
    const radio = card.querySelector('input[type="radio"]');
    if (!radio) return;

    radio.checked = true;
    radio.dispatchEvent(new Event("change", { bubbles: true }));
  });
});
});










