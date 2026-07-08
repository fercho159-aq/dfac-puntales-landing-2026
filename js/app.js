// JavaScript for DFAC Puntales Landing Page

// 1. Data Structure for Puntales
const puntalesData = [
  {
    id: "ligero-180-320",
    model: "Ligero 1.80-3.20",
    minHeight: 180,
    maxHeight: 320,
    tubeDiameter: "56/48 mm",
    steelType: "S235 JR",
    productionNorms: "UNE-EN 1065",
    loadTable: [
      { height: 180, load: 2800 },
      { height: 250, load: 2200 },
      { height: 300, load: 1700 },
      { height: 320, load: 1400 },
    ],
  },
  {
    id: "ligero-220-400",
    model: "Ligero 2.20-4.00",
    minHeight: 220,
    maxHeight: 400,
    tubeDiameter: "60/56 mm",
    steelType: "S235 JR",
    productionNorms: "UNE-EN 1065",
    loadTable: [
      { height: 220, load: 2200 },
      { height: 300, load: 1600 },
      { height: 350, load: 1300 },
      { height: 400, load: 1000 },
    ],
  },
  {
    id: "b40-231-400",
    model: "B40 2.31-4.00 (Reforzado)",
    minHeight: 231,
    maxHeight: 400,
    tubeDiameter: "76/60 mm",
    steelType: "S235 JR",
    productionNorms: "UNE-EN 1065",
    loadTable: [
      { height: 231, load: 3500 },
      { height: 300, load: 2800 },
      { height: 350, load: 2200 },
      { height: 400, load: 1800 },
    ],
  },
  {
    id: "b50-281-500",
    model: "B50 2.81-5.00 (Extra Fuerte)",
    minHeight: 281,
    maxHeight: 500,
    tubeDiameter: "80/70 mm",
    steelType: "S355 JR",
    productionNorms: "UNE-EN 1065",
    loadTable: [
      { height: 281, load: 4000 },
      { height: 350, load: 3200 },
      { height: 400, load: 2500 },
      { height: 450, load: 2000 },
      { height: 500, load: 1500 },
    ],
  },
];

// 2. DOM Elements
document.addEventListener("DOMContentLoaded", () => {
  // Mobile Menu elements
  const menuBtn = document.getElementById("menu-btn");
  const mobileMenu = document.getElementById("mobile-menu");
  const menuIcon = document.getElementById("menu-icon");
  const closeIcon = document.getElementById("close-icon");
  const mobileLinks = document.querySelectorAll(".mobile-link");

  // Modals elements
  const contactModal = document.getElementById("contact-modal");
  const urgentModal = document.getElementById("urgent-modal");
  const closeModalBtns = document.querySelectorAll(".close-modal-btn");
  const openContactBtns = document.querySelectorAll(".open-contact-btn");

  // Selector / Calculator elements
  const modelSelect = document.getElementById("model-select");
  const heightSlider = document.getElementById("height-slider");
  const heightValueDisplay = document.getElementById("height-value");
  const minHeightLabel = document.getElementById("min-height-label");
  const maxHeightLabel = document.getElementById("max-height-label");
  const loadValueDisplay = document.getElementById("load-value");
  const specMinHeight = document.getElementById("spec-min-height");
  const specMaxHeight = document.getElementById("spec-max-height");
  const specDiameter = document.getElementById("spec-diameter");
  const specNorm = document.getElementById("spec-norm");
  const loadTableBody = document.getElementById("load-table-body");
  const selectedModelTitle = document.getElementById("selected-model-title");
  
  // Animation elements
  const animationInner = document.getElementById("animation-inner");
  const animationIndicator = document.getElementById("animation-indicator");
  const animationHeightVal = document.getElementById("animation-height-val");

  // Client carousel elements
  const carouselTrack = document.getElementById("carousel-track");

  let currentModelIndex = 0;
  let currentHeight = puntalesData[0].minHeight;

  // --- MOBILE MENU FUNCTIONALITY ---
  if (menuBtn && mobileMenu) {
    menuBtn.addEventListener("click", () => {
      const isOpen = mobileMenu.classList.contains("active");
      if (isOpen) {
        mobileMenu.classList.remove("active");
        menuIcon.style.display = "block";
        closeIcon.style.display = "none";
      } else {
        mobileMenu.classList.add("active");
        menuIcon.style.display = "none";
        closeIcon.style.display = "block";
      }
    });

    mobileLinks.forEach(link => {
      link.addEventListener("click", () => {
        mobileMenu.classList.remove("active");
        menuIcon.style.display = "block";
        closeIcon.style.display = "none";
      });
    });
  }

  // --- MODAL FUNCTIONALITY ---
  function openModal(modal) {
    if (modal) {
      modal.classList.add("active");
      document.body.style.overflow = "hidden"; // Prevent background scroll
    }
  }

  function closeModal(modal) {
    if (modal) {
      modal.classList.remove("active");
      document.body.style.overflow = ""; // Enable background scroll
    }
  }

  openContactBtns.forEach(btn => {
    btn.addEventListener("click", (e) => {
      e.preventDefault();
      openModal(contactModal);
    });
  });

  closeModalBtns.forEach(btn => {
    btn.addEventListener("click", () => {
      const modal = btn.closest(".modal");
      closeModal(modal);
    });
  });

  // Close modal when clicking on the backdrop overlay
  [contactModal, urgentModal].forEach(modal => {
    if (modal) {
      modal.addEventListener("click", (e) => {
        if (e.target === modal) {
          closeModal(modal);
        }
      });
    }
  });

  // Show urgent modal after 3 seconds, unless it was already shown in the session
  setTimeout(() => {
    if (!sessionStorage.getItem("urgentModalShown")) {
      openModal(urgentModal);
      sessionStorage.setItem("urgentModalShown", "true");
    }
  }, 3000);

  // --- SELECTOR & CALCULATOR LÕGICA ---
  function updateCalculator() {
    const model = puntalesData[currentModelIndex];
    if (!model) return;

    // 1. Update Specifications Card
    if (specMinHeight) specMinHeight.textContent = `${model.minHeight} cm`;
    if (specMaxHeight) specMaxHeight.textContent = `${model.maxHeight} cm`;
    if (specDiameter) specDiameter.textContent = model.tubeDiameter;
    if (specNorm) specNorm.textContent = model.productionNorms;
    if (selectedModelTitle) selectedModelTitle.textContent = model.model;

    // 2. Update Slider Min/Max limits and Current Value
    if (heightSlider) {
      heightSlider.min = model.minHeight;
      heightSlider.max = model.maxHeight;
      // If the current height is out of bounds for the new model, adjust it
      if (currentHeight < model.minHeight) {
        currentHeight = model.minHeight;
      } else if (currentHeight > model.maxHeight) {
        currentHeight = model.maxHeight;
      }
      heightSlider.value = currentHeight;
    }

    if (heightValueDisplay) {
      heightValueDisplay.textContent = currentHeight;
    }
    if (minHeightLabel) minHeightLabel.textContent = `${model.minHeight} cm (mín)`;
    if (maxHeightLabel) maxHeightLabel.textContent = `${model.maxHeight} cm (máx)`;

    // 3. Calculate and display load
    const maxLoad = calculateLoad(model, currentHeight);
    if (loadValueDisplay) {
      // Trigger simple pop/highlight animation
      loadValueDisplay.classList.remove("animate-highlight");
      void loadValueDisplay.offsetWidth; // trigger reflow
      loadValueDisplay.classList.add("animate-highlight");
      loadValueDisplay.textContent = maxLoad.toLocaleString("es-MX");
    }

    // 4. Update Graphic Animation
    updateAnimation(model, currentHeight);

    // 5. Populate Loads Table
    if (loadTableBody) {
      loadTableBody.innerHTML = "";
      model.loadTable.forEach(entry => {
        const row = document.createElement("tr");
        const cellHeight = document.createElement("td");
        const cellLoad = document.createElement("td");
        cellLoad.style.textAlign = "right";
        cellLoad.style.fontWeight = "bold";

        cellHeight.textContent = `${entry.height} cm`;
        cellLoad.textContent = `${entry.load.toLocaleString("es-MX")} kg`;

        // Highlight the row if the current height falls into this load bracket
        // We find the bracket by checking the same logic as the calculator
        if (currentHeight <= entry.height && (entry === model.loadTable[0] || currentHeight > getPreviousHeight(model, entry))) {
          row.classList.add("active-row");
        }

        row.appendChild(cellHeight);
        row.appendChild(cellLoad);
        loadTableBody.appendChild(row);
      });
    }
  }

  function getPreviousHeight(model, entry) {
    const index = model.loadTable.indexOf(entry);
    if (index <= 0) return 0;
    return model.loadTable[index - 1].height;
  }

  function calculateLoad(model, height) {
    // Sort ascending
    const sortedTable = [...model.loadTable].sort((a, b) => a.height - b.height);
    let applicableLoad = sortedTable[sortedTable.length - 1]?.load || 0;

    for (let i = 0; i < sortedTable.length; i++) {
      if (height <= sortedTable[i].height) {
        applicableLoad = sortedTable[i].load;
        break;
      }
    }
    return applicableLoad;
  }

  function updateAnimation(model, height) {
    if (!animationInner || !animationIndicator || !animationHeightVal) return;

    const totalAnimHeight = 350; // Max visual container height in pixels
    const basePlateHeight = 8;
    const topPlateHeight = 8;
    const minVisualHeight = 60; // Min height of inner tube
    const maxVisualHeight = totalAnimHeight - basePlateHeight - topPlateHeight - 20;

    const heightRange = model.maxHeight - model.minHeight;
    const visualHeightRange = maxVisualHeight - minVisualHeight;

    const heightRatio = (height - model.minHeight) / heightRange;
    const innerTubeHeight = minVisualHeight + (heightRatio * visualHeightRange);
    const indicatorPosition = innerTubeHeight + basePlateHeight;

    // Apply heights dynamically
    animationInner.style.height = `${innerTubeHeight}px`;
    animationInner.style.bottom = `${basePlateHeight + 4}px`;
    
    // Position height tag
    animationIndicator.style.bottom = `${indicatorPosition}px`;
    animationHeightVal.textContent = `${height.toFixed(0)} cm`;
  }

  // Event Listeners for Selector
  if (modelSelect) {
    // Populate select options
    modelSelect.innerHTML = "";
    puntalesData.forEach((model, index) => {
      const option = document.createElement("option");
      option.value = index;
      option.textContent = model.model;
      modelSelect.appendChild(option);
    });

    modelSelect.addEventListener("change", (e) => {
      currentModelIndex = parseInt(e.target.value);
      currentHeight = puntalesData[currentModelIndex].minHeight;
      updateCalculator();
    });
  }

  if (heightSlider) {
    heightSlider.addEventListener("input", (e) => {
      currentHeight = parseInt(e.target.value);
      if (heightValueDisplay) heightValueDisplay.textContent = currentHeight;
      
      const model = puntalesData[currentModelIndex];
      const maxLoad = calculateLoad(model, currentHeight);
      if (loadValueDisplay) {
        loadValueDisplay.textContent = maxLoad.toLocaleString("es-MX");
      }
      updateAnimation(model, currentHeight);

      // Highlight corresponding row in table without rebuilding the whole table
      const rows = loadTableBody.querySelectorAll("tr");
      rows.forEach((row, index) => {
        const entry = model.loadTable[index];
        if (entry) {
          if (currentHeight <= entry.height && (index === 0 || currentHeight > model.loadTable[index - 1].height)) {
            row.classList.add("active-row");
          } else {
            row.classList.remove("active-row");
          }
        }
      });
    });
  }

  // --- CAROUSEL LOGOS AUTO-SCROLL (Alternative to Embla) ---
  // In vanilla CSS/JS, we can duplicate the logos to create an infinite scroll effect, or just let CSS handles it with marquee animation.
  // Duplicating logos for infinite loop:
  if (carouselTrack) {
    const logos = Array.from(carouselTrack.children);
    logos.forEach(logo => {
      const clone = logo.cloneNode(true);
      carouselTrack.appendChild(clone);
    });
  }

  // Initialize the calculator on load
  updateCalculator();
});
