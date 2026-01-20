let filters = {
  brightness: {
    value: 100,
    min: 0,
    max: 200,
    unit: "%",
  },
  contrast: {
    value: 100,
    min: 0,
    max: 200,
    unit: "%",
  },
  exposure: {
    value: 100,
    min: 0,
    max: 200,
    unit: "%",
  },
  saturation: {
    value: 100,
    min: 0,
    max: 200,
    unit: "%",
  },
  hueRotation: {
    value: 0,
    min: 0,
    max: 360,
    unit: "deg",
  },
  blur: {
    value: 0,
    min: 0,
    max: 20,
    unit: "px",
  },
  grayscale: {
    value: 0,
    min: 0,
    max: 100,
    unit: "",
  },
  sepia: {
    value: 0,
    min: 0,
    max: 100,
    unit: "%",
  },
  opacity: {
    value: 100,
    min: 0,
    max: 100,
    unit: "%",
  },
  invert: {
    value: 0,
    min: 0,
    max: 100,
    unit: "%",
  },
};
const imageCanvas = document.querySelector("#image-canvas");
const imgInput = document.querySelector("#image-input");

const filtersContainer = document.querySelector(".filters");
const canvasCtx = imageCanvas.getContext("2d");
const resetButton = document.querySelector("#reset-btn");
const dawnloadButton = document.querySelector('#dawnload-btn')
const presetsContainer = document.querySelector('.presets')

let file = null;
let image = null;

function createFilterElement(name, unit = "%", value, min, max) {
  const div = document.createElement("div");
  div.classList.add("filter");

  const input = document.createElement("input");
  input.type = "range";
  input.min = min;
  input.max = max;
  input.value = value;
  input.id = name;

  const p = document.createElement("p");
  p.innerText = name;

  div.appendChild(p);
  div.appendChild(input);

  input.addEventListener("input", (event) => {
    filters[name].value = input.value;
    applyFilters();
  });

  return div;
}

function createFilters() {
  Object.keys(filters).forEach((key) => {
    const filterElement = createFilterElement(
      key,
      filters[key].unit,
      filters[key].value,
      filters[key].min,
      filters[key].max,
    );

    filtersContainer.appendChild(filterElement);
  });
}

createFilters();

imgInput.addEventListener("change", (event) => {
  const file = event.target.files[0];
  const imagePlaceholder = document.querySelector(".placeholder");

  imagePlaceholder.style.display = "none";
  imageCanvas.style.display = "block";

  const img = new Image();
  img.src = URL.createObjectURL(file);

  img.onload = () => {
    image = img;
    imageCanvas.width = img.width;
    imageCanvas.height = img.height;
    canvasCtx.drawImage(img, 0, 0);
  };
});

function applyFilters() {
  if (!image) return;

  canvasCtx.clearRect(0, 0, imageCanvas.width, imageCanvas.height);

  canvasCtx.globalAlpha = filters.opacity.value / 100;

  const exposureValue = filters.exposure.value / 100;

  canvasCtx.filter = `
    brightness(${filters.brightness.value}${filters.brightness.unit})
    contrast(${filters.contrast.value}${filters.contrast.unit})
    saturate(${filters.saturation.value}${filters.saturation.unit})
    hue-rotate(${filters.hueRotation.value}${filters.hueRotation.unit})
    blur(${filters.blur.value}${filters.blur.unit})
    grayscale(${filters.grayscale.value}%)
    sepia(${filters.sepia.value}%)
    invert(${filters.invert.value}%)
    opacity(${filters.opacity.value}%)
  `;

  canvasCtx.drawImage(image, 0, 0);

  
  canvasCtx.globalAlpha = 1;
}

resetButton.addEventListener("click", () => {
  filters = {
    brightness: {
      value: 100,
      min: 0,
      max: 200,
      unit: "%",
    },
    contrast: {
      value: 100,
      min: 0,
      max: 200,
      unit: "%",
    },
    exposure: {
      value: 100,
      min: 0,
      max: 200,
      unit: "%",
    },
    saturation: {
      value: 100,
      min: 0,
      max: 200,
      unit: "%",
    },
    hueRotation: {
      value: 0,
      min: 0,
      max: 360,
      unit: "deg",
    },
    blur: {
      value: 0,
      min: 0,
      max: 20,
      unit: "px",
    },
    grayscale: {
      value: 0,
      min: 0,
      max: 100,
      unit: "",
    },
    sepia: {
      value: 0,
      min: 0,
      max: 100,
      unit: "%",
    },
    opacity: {
      value: 100,
      min: 0,
      max: 100,
      unit: "%",
    },
    invert: {
      value: 0,
      min: 0,
      max: 100,
      unit: "%",
    },
  };
  applyFilters();
  filtersContainer.innerHTML = "";
  createFilters();
});

dawnloadButton.addEventListener('click', ()=>{
    const link = document.createElement('a')
    link.download = 'editing-image.png'
    link.href = imageCanvas.toDataURL()
    link.click()
})


const presets = {
  normal: {
    brightness: 100,
    contrast: 100,
    saturation: 100,
    exposure: 100,
    hueRotation: 0,
    blur: 0,
    grayscale: 0,
    sepia: 0,
    opacity: 100,
    invert: 0,
  },

  warm: {
    brightness: 110,
    contrast: 105,
    saturation: 120,
    exposure: 105,
    hueRotation: 10,
    sepia: 15,
  },

  cool: {
    brightness: 105,
    contrast: 110,
    saturation: 110,
    hueRotation: -10,
  },

  vintage: {
    brightness: 105,
    contrast: 90,
    saturation: 80,
    sepia: 35,
  },

  bw: {
    brightness: 100,
    contrast: 120,
    saturation: 0,
    grayscale: 100,
  },

  vivid: {
    brightness: 115,
    contrast: 120,
    saturation: 140,
  },
};

Object.keys(presets).forEach(presetName => {
    const presetButton = document.createElement('button')
    presetButton.classList.add('btn')
    presetButton.innerText = presetName
    presetsContainer.appendChild(presetButton)

    presetButton.addEventListener('click', ()=>{
        const preset =  presets[presetName];

    Object.keys(preset).forEach((filterName) => {
      if (filters[filterName]) {
        filters[filterName].value = preset[filterName];

        const slider = document.getElementById(filterName);
        if (slider) {
          slider.value = preset[filterName];
        }
      }
    });

    applyFilters();
  });
});

