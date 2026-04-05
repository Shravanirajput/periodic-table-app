import React, { useMemo, useState } from "react";

const ELEMENTS = [
  { n: 1, s: "H", name: "Hydrogen", mass: "1.008", cat: "nonmetal", state: "Gas", period: 1, group: 1, electronegativity: 2.20, uses: "Fuel cells and ammonia production." },
  { n: 2, s: "He", name: "Helium", mass: "4.0026", cat: "noble", state: "Gas", period: 1, group: 18, electronegativity: "—", uses: "Balloons, cryogenics, and MRI cooling." },
  { n: 3, s: "Li", name: "Lithium", mass: "6.94", cat: "alkali", state: "Solid", period: 2, group: 1, electronegativity: 0.98, uses: "Batteries and lightweight alloys." },
  { n: 4, s: "Be", name: "Beryllium", mass: "9.0122", cat: "alkaline", state: "Solid", period: 2, group: 2, electronegativity: 1.57, uses: "Aerospace alloys and windows for X-rays." },
  { n: 5, s: "B", name: "Boron", mass: "10.81", cat: "metalloid", state: "Solid", period: 2, group: 13, electronegativity: 2.04, uses: "Glass and borates." },
  { n: 6, s: "C", name: "Carbon", mass: "12.011", cat: "nonmetal", state: "Solid", period: 2, group: 14, electronegativity: 2.55, uses: "Life, fuels, and materials." },
  { n: 7, s: "N", name: "Nitrogen", mass: "14.007", cat: "nonmetal", state: "Gas", period: 2, group: 15, electronegativity: 3.04, uses: "Atmosphere, fertilizers, and inert gas." },
  { n: 8, s: "O", name: "Oxygen", mass: "15.999", cat: "nonmetal", state: "Gas", period: 2, group: 16, electronegativity: 3.44, uses: "Respiration and oxidation." },
  { n: 9, s: "F", name: "Fluorine", mass: "18.998", cat: "halogen", state: "Gas", period: 2, group: 17, electronegativity: 3.98, uses: "Fluorides and chemical synthesis." },
  { n: 10, s: "Ne", name: "Neon", mass: "20.180", cat: "noble", state: "Gas", period: 2, group: 18, electronegativity: "—", uses: "Lighting and signs." },
  { n: 11, s: "Na", name: "Sodium", mass: "22.990", cat: "alkali", state: "Solid", period: 3, group: 1, electronegativity: 0.93, uses: "Salts and sodium compounds." },
  { n: 12, s: "Mg", name: "Magnesium", mass: "24.305", cat: "alkaline", state: "Solid", period: 3, group: 2, electronegativity: 1.31, uses: "Light alloys and fireworks." },
  { n: 13, s: "Al", name: "Aluminium", mass: "26.982", cat: "post", state: "Solid", period: 3, group: 13, electronegativity: 1.61, uses: "Packaging and structural materials." },
  { n: 14, s: "Si", name: "Silicon", mass: "28.085", cat: "metalloid", state: "Solid", period: 3, group: 14, electronegativity: 1.90, uses: "Semiconductors and glass." },
  { n: 15, s: "P", name: "Phosphorus", mass: "30.974", cat: "nonmetal", state: "Solid", period: 3, group: 15, electronegativity: 2.19, uses: "Fertilizers and matches." },
  { n: 16, s: "S", name: "Sulfur", mass: "32.06", cat: "nonmetal", state: "Solid", period: 3, group: 16, electronegativity: 2.58, uses: "Sulfuric acid and chemicals." },
  { n: 17, s: "Cl", name: "Chlorine", mass: "35.45", cat: "halogen", state: "Gas", period: 3, group: 17, electronegativity: 3.16, uses: "Disinfection and PVC." },
  { n: 18, s: "Ar", name: "Argon", mass: "39.948", cat: "noble", state: "Gas", period: 3, group: 18, electronegativity: "—", uses: "Welding shield gas and bulbs." },
  { n: 19, s: "K", name: "Potassium", mass: "39.098", cat: "alkali", state: "Solid", period: 4, group: 1, electronegativity: 0.82, uses: "Fertilizers and biology." },
  { n: 20, s: "Ca", name: "Calcium", mass: "40.078", cat: "alkaline", state: "Solid", period: 4, group: 2, electronegativity: 1.00, uses: "Bones, cement, and metallurgy." },
  { n: 21, s: "Sc", name: "Scandium", mass: "44.956", cat: "transition", state: "Solid", period: 4, group: 3, electronegativity: 1.36, uses: "Sports gear and alloys." },
  { n: 22, s: "Ti", name: "Titanium", mass: "47.867", cat: "transition", state: "Solid", period: 4, group: 4, electronegativity: 1.54, uses: "Aircraft and implants." },
  { n: 23, s: "V", name: "Vanadium", mass: "50.942", cat: "transition", state: "Solid", period: 4, group: 5, electronegativity: 1.63, uses: "Steel alloys and catalysts." },
  { n: 24, s: "Cr", name: "Chromium", mass: "52.00", cat: "transition", state: "Solid", period: 4, group: 6, electronegativity: 1.66, uses: "Stainless steel and plating." },
  { n: 25, s: "Mn", name: "Manganese", mass: "54.938", cat: "transition", state: "Solid", period: 4, group: 7, electronegativity: 1.55, uses: "Steel and batteries." },
  { n: 26, s: "Fe", name: "Iron", mass: "55.845", cat: "transition", state: "Solid", period: 4, group: 8, electronegativity: 1.83, uses: "Construction and tools." },
  { n: 27, s: "Co", name: "Cobalt", mass: "58.933", cat: "transition", state: "Solid", period: 4, group: 9, electronegativity: 1.88, uses: "Superalloys and batteries." },
  { n: 28, s: "Ni", name: "Nickel", mass: "58.693", cat: "transition", state: "Solid", period: 4, group: 10, electronegativity: 1.91, uses: "Stainless steel and plating." },
  { n: 29, s: "Cu", name: "Copper", mass: "63.546", cat: "transition", state: "Solid", period: 4, group: 11, electronegativity: 1.90, uses: "Wiring and plumbing." },
  { n: 30, s: "Zn", name: "Zinc", mass: "65.38", cat: "transition", state: "Solid", period: 4, group: 12, electronegativity: 1.65, uses: "Galvanizing and alloys." },
  { n: 31, s: "Ga", name: "Gallium", mass: "69.723", cat: "post", state: "Solid", period: 4, group: 13, electronegativity: 1.81, uses: "Semiconductors and LEDs." },
  { n: 32, s: "Ge", name: "Germanium", mass: "72.630", cat: "metalloid", state: "Solid", period: 4, group: 14, electronegativity: 2.01, uses: "Fiber optics and semiconductors." },
  { n: 33, s: "As", name: "Arsenic", mass: "74.922", cat: "metalloid", state: "Solid", period: 4, group: 15, electronegativity: 2.18, uses: "Semiconductors and alloys." },
  { n: 34, s: "Se", name: "Selenium", mass: "78.971", cat: "nonmetal", state: "Solid", period: 4, group: 16, electronegativity: 2.55, uses: "Glass, electronics, and pigments." },
  { n: 35, s: "Br", name: "Bromine", mass: "79.904", cat: "halogen", state: "Liquid", period: 4, group: 17, electronegativity: 2.96, uses: "Flame retardants and chemicals." },
  { n: 36, s: "Kr", name: "Krypton", mass: "83.798", cat: "noble", state: "Gas", period: 4, group: 18, electronegativity: "—", uses: "Lighting and lasers." },
  { n: 37, s: "Rb", name: "Rubidium", mass: "85.468", cat: "alkali", state: "Solid", period: 5, group: 1, electronegativity: 0.82, uses: "Research and atomic clocks." },
  { n: 38, s: "Sr", name: "Strontium", mass: "87.62", cat: "alkaline", state: "Solid", period: 5, group: 2, electronegativity: 0.95, uses: "Red fireworks and magnets." },
  { n: 39, s: "Y", name: "Yttrium", mass: "88.906", cat: "transition", state: "Solid", period: 5, group: 3, electronegativity: 1.22, uses: "LEDs and phosphors." },
  { n: 40, s: "Zr", name: "Zirconium", mass: "91.224", cat: "transition", state: "Solid", period: 5, group: 4, electronegativity: 1.33, uses: "Nuclear cladding and ceramics." },
  { n: 41, s: "Nb", name: "Niobium", mass: "92.906", cat: "transition", state: "Solid", period: 5, group: 5, electronegativity: 1.6, uses: "Superconductors and alloys." },
  { n: 42, s: "Mo", name: "Molybdenum", mass: "95.95", cat: "transition", state: "Solid", period: 5, group: 6, electronegativity: 2.16, uses: "Steel alloys and catalysts." },
  { n: 43, s: "Tc", name: "Technetium", mass: "[98]", cat: "transition", state: "Solid", period: 5, group: 7, electronegativity: 1.9, uses: "Medical imaging." },
  { n: 44, s: "Ru", name: "Ruthenium", mass: "101.07", cat: "transition", state: "Solid", period: 5, group: 8, electronegativity: 2.2, uses: "Electronics and catalysts." },
  { n: 45, s: "Rh", name: "Rhodium", mass: "102.91", cat: "transition", state: "Solid", period: 5, group: 9, electronegativity: 2.28, uses: "Catalytic converters." },
  { n: 46, s: "Pd", name: "Palladium", mass: "106.42", cat: "transition", state: "Solid", period: 5, group: 10, electronegativity: 2.20, uses: "Catalysts and electronics." },
  { n: 47, s: "Ag", name: "Silver", mass: "107.87", cat: "transition", state: "Solid", period: 5, group: 11, electronegativity: 1.93, uses: "Jewelry and electronics." },
  { n: 48, s: "Cd", name: "Cadmium", mass: "112.41", cat: "transition", state: "Solid", period: 5, group: 12, electronegativity: 1.69, uses: "Batteries and pigments." },
  { n: 49, s: "In", name: "Indium", mass: "114.82", cat: "post", state: "Solid", period: 5, group: 13, electronegativity: 1.78, uses: "Touchscreens and solders." },
  { n: 50, s: "Sn", name: "Tin", mass: "118.71", cat: "post", state: "Solid", period: 5, group: 14, electronegativity: 1.96, uses: "Solders and coatings." },
  { n: 51, s: "Sb", name: "Antimony", mass: "121.76", cat: "metalloid", state: "Solid", period: 5, group: 15, electronegativity: 2.05, uses: "Flame retardants and alloys." },
  { n: 52, s: "Te", name: "Tellurium", mass: "127.60", cat: "metalloid", state: "Solid", period: 5, group: 16, electronegativity: 2.1, uses: "Semiconductors and alloys." },
  { n: 53, s: "I", name: "Iodine", mass: "126.90", cat: "halogen", state: "Solid", period: 5, group: 17, electronegativity: 2.66, uses: "Disinfectants and medicine." },
  { n: 54, s: "Xe", name: "Xenon", mass: "131.29", cat: "noble", state: "Gas", period: 5, group: 18, electronegativity: "—", uses: "Flash lamps and anesthesia research." },
  { n: 55, s: "Cs", name: "Caesium", mass: "132.91", cat: "alkali", state: "Solid", period: 6, group: 1, electronegativity: 0.79, uses: "Atomic clocks and research." },
  { n: 56, s: "Ba", name: "Barium", mass: "137.33", cat: "alkaline", state: "Solid", period: 6, group: 2, electronegativity: 0.89, uses: "X-ray contrast and green fireworks." },
  { n: 57, s: "La", name: "Lanthanum", mass: "138.91", cat: "lanthanide", state: "Solid", period: 6, group: 3, electronegativity: 1.10, uses: "Catalysts and optics." },
  { n: 58, s: "Ce", name: "Cerium", mass: "140.12", cat: "lanthanide", state: "Solid", period: 8, group: 4, electronegativity: 1.12, uses: "Catalytic converters and polishing." },
  { n: 59, s: "Pr", name: "Praseodymium", mass: "140.91", cat: "lanthanide", state: "Solid", period: 8, group: 5, electronegativity: 1.13, uses: "Magnets and alloys." },
  { n: 60, s: "Nd", name: "Neodymium", mass: "144.24", cat: "lanthanide", state: "Solid", period: 8, group: 6, electronegativity: 1.14, uses: "Powerful magnets and lasers." },
  { n: 61, s: "Pm", name: "Promethium", mass: "[145]", cat: "lanthanide", state: "Solid", period: 8, group: 7, electronegativity: 1.13, uses: "Research and betavoltaics." },
  { n: 62, s: "Sm", name: "Samarium", mass: "150.36", cat: "lanthanide", state: "Solid", period: 8, group: 8, electronegativity: 1.17, uses: "Magnets and reactors." },
  { n: 63, s: "Eu", name: "Europium", mass: "151.96", cat: "lanthanide", state: "Solid", period: 8, group: 9, electronegativity: 1.2, uses: "Red phosphors and security inks." },
  { n: 64, s: "Gd", name: "Gadolinium", mass: "157.25", cat: "lanthanide", state: "Solid", period: 8, group: 10, electronegativity: 1.20, uses: "MRI contrast and magnets." },
  { n: 65, s: "Tb", name: "Terbium", mass: "158.93", cat: "lanthanide", state: "Solid", period: 8, group: 11, electronegativity: 1.1, uses: "Green phosphors and alloys." },
  { n: 66, s: "Dy", name: "Dysprosium", mass: "162.50", cat: "lanthanide", state: "Solid", period: 8, group: 12, electronegativity: 1.22, uses: "Magnets and lasers." },
  { n: 67, s: "Ho", name: "Holmium", mass: "164.93", cat: "lanthanide", state: "Solid", period: 8, group: 13, electronegativity: 1.23, uses: "Magnetic calibration and lasers." },
  { n: 68, s: "Er", name: "Erbium", mass: "167.26", cat: "lanthanide", state: "Solid", period: 8, group: 14, electronegativity: 1.24, uses: "Fiber amplifiers and pink glass." },
  { n: 69, s: "Tm", name: "Thulium", mass: "168.93", cat: "lanthanide", state: "Solid", period: 8, group: 15, electronegativity: 1.25, uses: "Portable X-ray sources." },
  { n: 70, s: "Yb", name: "Ytterbium", mass: "173.05", cat: "lanthanide", state: "Solid", period: 8, group: 16, electronegativity: 1.1, uses: "Alloys and lasers." },
  { n: 71, s: "Lu", name: "Lutetium", mass: "174.97", cat: "lanthanide", state: "Solid", period: 8, group: 17, electronegativity: 1.27, uses: "PET scanners and catalysts." },
  { n: 72, s: "Hf", name: "Hafnium", mass: "178.49", cat: "transition", state: "Solid", period: 6, group: 4, electronegativity: 1.3, uses: "Nuclear control rods." },
  { n: 73, s: "Ta", name: "Tantalum", mass: "180.95", cat: "transition", state: "Solid", period: 6, group: 5, electronegativity: 1.5, uses: "Capacitors and implants." },
  { n: 74, s: "W", name: "Tungsten", mass: "183.84", cat: "transition", state: "Solid", period: 6, group: 6, electronegativity: 2.36, uses: "High-temperature applications." },
  { n: 75, s: "Re", name: "Rhenium", mass: "186.21", cat: "transition", state: "Solid", period: 6, group: 7, electronegativity: 1.9, uses: "Jet engines and catalysts." },
  { n: 76, s: "Os", name: "Osmium", mass: "190.23", cat: "transition", state: "Solid", period: 6, group: 8, electronegativity: 2.2, uses: "Hard alloys and tips." },
  { n: 77, s: "Ir", name: "Iridium", mass: "192.22", cat: "transition", state: "Solid", period: 6, group: 9, electronegativity: 2.20, uses: "Spark plugs and crucibles." },
  { n: 78, s: "Pt", name: "Platinum", mass: "195.08", cat: "transition", state: "Solid", period: 6, group: 10, electronegativity: 2.28, uses: "Catalysts and jewelry." },
  { n: 79, s: "Au", name: "Gold", mass: "196.97", cat: "transition", state: "Solid", period: 6, group: 11, electronegativity: 2.54, uses: "Jewelry and electronics." },
  { n: 80, s: "Hg", name: "Mercury", mass: "200.59", cat: "transition", state: "Liquid", period: 6, group: 12, electronegativity: 2.00, uses: "Thermometers and switches." },
  { n: 81, s: "Tl", name: "Thallium", mass: "204.38", cat: "post", state: "Solid", period: 6, group: 13, electronegativity: 1.62, uses: "Electronics and optics." },
  { n: 82, s: "Pb", name: "Lead", mass: "207.2", cat: "post", state: "Solid", period: 6, group: 14, electronegativity: 2.33, uses: "Batteries and shielding." },
  { n: 83, s: "Bi", name: "Bismuth", mass: "208.98", cat: "post", state: "Solid", period: 6, group: 15, electronegativity: 2.02, uses: "Alloys and medicines." },
  { n: 84, s: "Po", name: "Polonium", mass: "[209]", cat: "metalloid", state: "Solid", period: 6, group: 16, electronegativity: 2.0, uses: "Research." },
  { n: 85, s: "At", name: "Astatine", mass: "[210]", cat: "halogen", state: "Solid", period: 6, group: 17, electronegativity: 2.2, uses: "Research only." },
  { n: 86, s: "Rn", name: "Radon", mass: "[222]", cat: "noble", state: "Gas", period: 6, group: 18, electronegativity: "—", uses: "Geology and safety monitoring." },
  { n: 87, s: "Fr", name: "Francium", mass: "[223]", cat: "alkali", state: "Solid", period: 7, group: 1, electronegativity: 0.7, uses: "Research only." },
  { n: 88, s: "Ra", name: "Radium", mass: "[226]", cat: "alkaline", state: "Solid", period: 7, group: 2, electronegativity: 0.9, uses: "Historical luminescent paints." },
  { n: 89, s: "Ac", name: "Actinium", mass: "[227]", cat: "actinide", state: "Solid", period: 7, group: 3, electronegativity: 1.1, uses: "Research and isotopes." },
  { n: 90, s: "Th", name: "Thorium", mass: "232.04", cat: "actinide", state: "Solid", period: 9, group: 4, electronegativity: 1.3, uses: "Research and potential nuclear fuel." },
  { n: 91, s: "Pa", name: "Protactinium", mass: "231.04", cat: "actinide", state: "Solid", period: 9, group: 5, electronegativity: 1.5, uses: "Research only." },
  { n: 92, s: "U", name: "Uranium", mass: "238.03", cat: "actinide", state: "Solid", period: 9, group: 6, electronegativity: 1.38, uses: "Nuclear fuel and geology." },
  { n: 93, s: "Np", name: "Neptunium", mass: "[237]", cat: "actinide", state: "Solid", period: 9, group: 7, electronegativity: 1.36, uses: "Research only." },
  { n: 94, s: "Pu", name: "Plutonium", mass: "[244]", cat: "actinide", state: "Solid", period: 9, group: 8, electronegativity: 1.28, uses: "Research and reactors." },
  { n: 95, s: "Am", name: "Americium", mass: "[243]", cat: "actinide", state: "Solid", period: 9, group: 9, electronegativity: 1.3, uses: "Smoke detectors." },
  { n: 96, s: "Cm", name: "Curium", mass: "[247]", cat: "actinide", state: "Solid", period: 9, group: 10, electronegativity: 1.3, uses: "Research only." },
  { n: 97, s: "Bk", name: "Berkelium", mass: "[247]", cat: "actinide", state: "Solid", period: 9, group: 11, electronegativity: 1.3, uses: "Research only." },
  { n: 98, s: "Cf", name: "Californium", mass: "[251]", cat: "actinide", state: "Solid", period: 9, group: 12, electronegativity: 1.3, uses: "Neutron source." },
  { n: 99, s: "Es", name: "Einsteinium", mass: "[252]", cat: "actinide", state: "Solid", period: 9, group: 13, electronegativity: 1.3, uses: "Research only." },
  { n: 100, s: "Fm", name: "Fermium", mass: "[257]", cat: "actinide", state: "Solid", period: 9, group: 14, electronegativity: 1.3, uses: "Research only." },
  { n: 101, s: "Md", name: "Mendelevium", mass: "[258]", cat: "actinide", state: "Solid", period: 9, group: 15, electronegativity: 1.3, uses: "Research only." },
  { n: 102, s: "No", name: "Nobelium", mass: "[259]", cat: "actinide", state: "Solid", period: 9, group: 16, electronegativity: 1.3, uses: "Research only." },
  { n: 103, s: "Lr", name: "Lawrencium", mass: "[266]", cat: "actinide", state: "Solid", period: 9, group: 17, electronegativity: 1.3, uses: "Research only." },
  { n: 104, s: "Rf", name: "Rutherfordium", mass: "[267]", cat: "transition", state: "Solid", period: 7, group: 4, electronegativity: "—", uses: "Research only." },
  { n: 105, s: "Db", name: "Dubnium", mass: "[268]", cat: "transition", state: "Solid", period: 7, group: 5, electronegativity: "—", uses: "Research only." },
  { n: 106, s: "Sg", name: "Seaborgium", mass: "[269]", cat: "transition", state: "Solid", period: 7, group: 6, electronegativity: "—", uses: "Research only." },
  { n: 107, s: "Bh", name: "Bohrium", mass: "[270]", cat: "transition", state: "Solid", period: 7, group: 7, electronegativity: "—", uses: "Research only." },
  { n: 108, s: "Hs", name: "Hassium", mass: "[277]", cat: "transition", state: "Solid", period: 7, group: 8, electronegativity: "—", uses: "Research only." },
  { n: 109, s: "Mt", name: "Meitnerium", mass: "[278]", cat: "transition", state: "Solid", period: 7, group: 9, electronegativity: "—", uses: "Research only." },
  { n: 110, s: "Ds", name: "Darmstadtium", mass: "[281]", cat: "transition", state: "Solid", period: 7, group: 10, electronegativity: "—", uses: "Research only." },
  { n: 111, s: "Rg", name: "Roentgenium", mass: "[282]", cat: "transition", state: "Solid", period: 7, group: 11, electronegativity: "—", uses: "Research only." },
  { n: 112, s: "Cn", name: "Copernicium", mass: "[285]", cat: "transition", state: "Solid", period: 7, group: 12, electronegativity: "—", uses: "Research only." },
  { n: 113, s: "Nh", name: "Nihonium", mass: "[286]", cat: "post", state: "Solid", period: 7, group: 13, electronegativity: "—", uses: "Research only." },
  { n: 114, s: "Fl", name: "Flerovium", mass: "[289]", cat: "post", state: "Solid", period: 7, group: 14, electronegativity: "—", uses: "Research only." },
  { n: 115, s: "Mc", name: "Moscovium", mass: "[290]", cat: "post", state: "Solid", period: 7, group: 15, electronegativity: "—", uses: "Research only." },
  { n: 116, s: "Lv", name: "Livermorium", mass: "[293]", cat: "post", state: "Solid", period: 7, group: 16, electronegativity: "—", uses: "Research only." },
  { n: 117, s: "Ts", name: "Tennessine", mass: "[294]", cat: "halogen", state: "Solid", period: 7, group: 17, electronegativity: "—", uses: "Research only." },
  { n: 118, s: "Og", name: "Oganesson", mass: "[294]", cat: "noble", state: "Unknown", period: 7, group: 18, electronegativity: "—", uses: "Research only." },
];

const REACTIONS = {
  "H|O": { name: "Water", formula: "H₂O", note: "Basic example of a simple compound." },
  "Na|Cl": { name: "Sodium chloride", formula: "NaCl", note: "Table salt." },
  "Mg|O": { name: "Magnesium oxide", formula: "MgO", note: "Common ionic compound." },
  "Ca|Cl": { name: "Calcium chloride", formula: "CaCl₂", note: "Simple ionic salt." },
  "Al|O": { name: "Aluminium oxide", formula: "Al₂O₃", note: "Forms a protective layer." },
  "K|Br": { name: "Potassium bromide", formula: "KBr", note: "Ionic salt." },
  "Fe|O": { name: "Iron oxides", formula: "Fe₂O₃ / Fe₃O₄", note: "Depends on conditions." },
  "H|Cl": { name: "Hydrogen chloride", formula: "HCl", note: "In water it becomes hydrochloric acid." },
  "C|O": { name: "Carbon oxides", formula: "CO₂ / CO", note: "Depends on oxygen supply." },
  "N|H": { name: "Ammonia", formula: "NH₃", note: "Needs specific conditions in real synthesis." },
};

const CATEGORY_CLASS = {
  alkali: "alkali",
  alkaline: "alkaline",
  transition: "transition",
  post: "post",
  metalloid: "metalloid",
  nonmetal: "nonmetal",
  halogen: "halogen",
  noble: "noble",
  lanthanide: "lanthanide",
  actinide: "actinide",
};

const GRID_COLORS = {
  alkali: ["#fb7185", "#f43f5e"],
  alkaline: ["#fb923c", "#f97316"],
  transition: ["#60a5fa", "#2563eb"],
  post: ["#a78bfa", "#7c3aed"],
  metalloid: ["#22d3ee", "#14b8a6"],
  nonmetal: ["#4ade80", "#16a34a"],
  halogen: ["#facc15", "#eab308"],
  noble: ["#f472b6", "#db2777"],
  lanthanide: ["#34d399", "#10b981"],
  actinide: ["#a3e635", "#84cc16"],
};

const LANTHANIDES = ["Ce", "Pr", "Nd", "Pm", "Sm", "Eu", "Gd", "Tb", "Dy", "Ho", "Er", "Tm", "Yb", "Lu"];
const ACTINIDES = ["Th", "Pa", "U", "Np", "Pu", "Am", "Cm", "Bk", "Cf", "Es", "Fm", "Md", "No", "Lr"];

const MAIN_ROWS = [
  ["H", null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, "He"],
  ["Li", "Be", null, null, null, null, null, null, null, null, null, null, "B", "C", "N", "O", "F", "Ne"],
  ["Na", "Mg", null, null, null, null, null, null, null, null, null, null, "Al", "Si", "P", "S", "Cl", "Ar"],
  ["K", "Ca", "Sc", "Ti", "V", "Cr", "Mn", "Fe", "Co", "Ni", "Cu", "Zn", "Ga", "Ge", "As", "Se", "Br", "Kr"],
  ["Rb", "Sr", "Y", "Zr", "Nb", "Mo", "Tc", "Ru", "Rh", "Pd", "Ag", "Cd", "In", "Sn", "Sb", "Te", "I", "Xe"],
  ["Cs", "Ba", "La", "Hf", "Ta", "W", "Re", "Os", "Ir", "Pt", "Au", "Hg", "Tl", "Pb", "Bi", "Po", "At", "Rn"],
  ["Fr", "Ra", "Ac", "Rf", "Db", "Sg", "Bh", "Hs", "Mt", "Ds", "Rg", "Cn", "Nh", "Fl", "Mc", "Lv", "Ts", "Og"],
];

function App() {
  const [hovered, setHovered] = useState(null);
  const [hoverPos, setHoverPos] = useState({ x: 0, y: 0 });
  const [selected, setSelected] = useState([]);
  const [search, setSearch] = useState("");

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return null;
    return ELEMENTS.filter((el) =>
      el.s.toLowerCase().includes(q) ||
      el.name.toLowerCase().includes(q) ||
      String(el.n).includes(q)
    ).map((el) => el.s);
  }, [search]);

  const active = hovered ? ELEMENTS.find((e) => e.s === hovered) : null;

  function toggle(symbol) {
    setSelected((prev) => {
      if (prev.includes(symbol)) return prev.filter((x) => x !== symbol);
      if (prev.length >= 2) return [prev[1], symbol];
      return [...prev, symbol];
    });
  }

  const pairKey = selected.length === 2 ? [selected[0], selected[1]].sort().join("|") : null;
  const reaction = pairKey ? REACTIONS[pairKey] || null : null;

  const gridStyle = {
    "--cell": "64px",
    "--gap": "6px",
  };

  const styleText = `
    :root{color-scheme: light;}
    *{box-sizing:border-box}
    body{margin:0;background:linear-gradient(180deg,#eef2ff 0%,#f8fafc 38%,#ffffff 100%);font-family:system-ui,-apple-system,Segoe UI,Roboto,Arial,sans-serif;color:#0f172a}
    .page{min-height:100vh;padding:24px}
    .shell{max-width:1680px;margin:0 auto}
    .header{background:rgba(255,255,255,.86);backdrop-filter:blur(18px);border:1px solid rgba(148,163,184,.25);border-radius:28px;padding:24px;box-shadow:0 20px 50px rgba(15,23,42,.08)}
    .title{margin:0;font-size:clamp(30px,4vw,54px);line-height:1.05;letter-spacing:-.03em}
    .sub{margin:10px 0 0;color:#475569;font-size:15px;max-width:920px}
    .topbar{display:grid;grid-template-columns:1fr auto;gap:12px;align-items:center;margin-top:18px}
    .search{width:100%;border:1px solid #cbd5e1;border-radius:18px;padding:14px 16px;font-size:15px;outline:none;background:#fff}
    .search:focus{border-color:#94a3b8;box-shadow:0 0 0 4px rgba(59,130,246,.12)}
    .btn{border:1px solid #cbd5e1;background:#0f172a;color:#fff;border-radius:18px;padding:14px 16px;font-weight:700;cursor:pointer}
    .btn:hover{background:#1e293b}
    .hero{margin-top:18px;display:grid;grid-template-columns:minmax(0,1.3fr) 360px;gap:16px}
    .card{background:#fff;border:1px solid rgba(148,163,184,.25);border-radius:24px;padding:18px;box-shadow:0 18px 45px rgba(15,23,42,.06)}
    .mini{background:linear-gradient(135deg,#34d399,#a3e635);border-radius:22px;color:#fff;padding:18px;min-height:180px;display:flex;flex-direction:column;justify-content:space-between;box-shadow:0 18px 35px rgba(16,185,129,.25)}
    .mini-num{font-size:11px;font-weight:800;opacity:.9}
    .mini-sym{font-size:60px;line-height:.95;font-weight:900;letter-spacing:-.05em}
    .mini-name{font-size:18px;font-weight:700}
    .mini-mass{font-size:12px;opacity:.9}
    .legend{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px;font-size:12px}
    .legend-item{border:1px solid #e2e8f0;background:#f8fafc;border-radius:16px;padding:10px 12px}
    .legend-item strong{display:block;font-size:13px;color:#0f172a}
    .legend-item span{color:#64748b}
    .main{margin-top:18px;display:grid;grid-template-columns:minmax(0,1fr) 360px;gap:16px;align-items:start}
    .tableWrap{background:#fff;border:1px solid rgba(148,163,184,.25);border-radius:28px;padding:14px;box-shadow:0 18px 45px rgba(15,23,42,.06);overflow:auto}
    .tableInner{min-width:1180px}
    .groupRow{display:grid;grid-template-columns:34px repeat(18, var(--cell));gap:var(--gap);margin-left:0;margin-bottom:8px;align-items:center}
    .groupBox{height:32px;border-radius:10px;background:#f1f5f9;display:flex;align-items:center;justify-content:center;font-size:12px;font-weight:800;color:#334155}
    .periodRow{display:grid;grid-template-columns:34px repeat(18, var(--cell));gap:var(--gap);margin-bottom:var(--gap)}
    .periodBox{height:64px;border-radius:10px;background:#f1f5f9;display:flex;align-items:center;justify-content:center;font-size:12px;font-weight:800;color:#334155}
    .tile{height:64px;border-radius:12px;color:#fff;position:relative;display:flex;flex-direction:column;justify-content:space-between;padding:8px;border:1px solid rgba(255,255,255,.45);box-shadow:0 10px 18px rgba(15,23,42,.10);cursor:pointer;transition:transform .15s ease, box-shadow .15s ease, filter .15s ease, outline .15s ease}
    .tile:hover{transform:translateY(-4px) scale(1.03);box-shadow:0 18px 28px rgba(15,23,42,.18);filter:saturate(1.05)}
    .tile.selected{outline:3px solid rgba(15,23,42,.9);outline-offset:2px}
    .tile.dim{opacity:.18}
    .num{font-size:10px;font-weight:900;line-height:1}
    .sym{font-size:26px;font-weight:900;line-height:1;letter-spacing:-.04em}
    .nameTiny{font-size:9px;line-height:1.1;opacity:.95;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}
    .series{margin-top:16px;background:#f8fafc;border:1px solid #e2e8f0;border-radius:22px;padding:16px}
    .seriesTitle{margin:0 0 10px;font-size:16px;font-weight:800;color:#0f172a;display:flex;align-items:center;gap:8px}
    .seriesGrid{display:grid;grid-template-columns:34px repeat(14, var(--cell));gap:var(--gap);align-items:center}
    .seriesLabel{height:64px;border-radius:10px;background:#e2e8f0;display:flex;align-items:center;justify-content:center;font-size:12px;font-weight:800;color:#334155}
    .seriesCells{display:grid;grid-template-columns:repeat(14, var(--cell));gap:var(--gap)}
    .side{position:sticky;top:18px}
    .infoCard h2,.reactionCard h2{margin:0;font-size:20px}
    .infoCard p{margin:8px 0 0;color:#475569;font-size:14px}
    .infoGrid{margin-top:14px;display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}
    .kv{background:#f8fafc;border:1px solid #e2e8f0;border-radius:16px;padding:10px 12px}
    .kv .k{font-size:10px;font-weight:800;text-transform:uppercase;letter-spacing:.14em;color:#64748b}
    .kv .v{margin-top:4px;font-size:14px;font-weight:700;color:#0f172a}
    .reactionCard{margin-top:16px}
    .selectedRow{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:14px}
    .selectedBox{background:#f8fafc;border:1px solid #e2e8f0;border-radius:16px;padding:10px 12px}
    .selectedBox .k{font-size:10px;font-weight:800;text-transform:uppercase;letter-spacing:.14em;color:#64748b}
    .selectedBox .v{margin-top:4px;font-size:14px;font-weight:700;color:#0f172a}
    .reactionResult{margin-top:12px;background:linear-gradient(135deg,#eff6ff,#f0fdf4);border:1px solid #dbeafe;border-radius:18px;padding:14px}
    .reactionResult .big{font-size:24px;font-weight:900;color:#0f172a}
    .reactionResult .small{margin-top:6px;font-size:13px;color:#334155}
    .tooltip{position:fixed;z-index:9999;pointer-events:none;width:280px;background:rgba(255,255,255,.96);border:1px solid rgba(148,163,184,.3);border-radius:22px;padding:14px;box-shadow:0 22px 60px rgba(15,23,42,.18);backdrop-filter:blur(10px)}
    .tooltipHead{display:flex;justify-content:space-between;gap:10px;align-items:flex-start}
    .tooltipTitle{font-size:40px;font-weight:900;line-height:.95;letter-spacing:-.05em;color:#0f172a}
    .tooltipSub{font-size:12px;text-transform:uppercase;letter-spacing:.18em;font-weight:800;color:#64748b}
    .tooltipName{margin-top:4px;font-size:16px;font-weight:800;color:#0f172a}
    .tooltipMass{min-width:84px;border-radius:14px;padding:10px;background:#f8fafc;border:1px solid #e2e8f0;text-align:right}
    .tooltipMass .k{font-size:10px;font-weight:800;text-transform:uppercase;letter-spacing:.14em;color:#64748b}
    .tooltipMass .v{margin-top:4px;font-size:14px;font-weight:800;color:#0f172a}
    .tooltipGrid{margin-top:12px;display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px}
    .tooltipBox{background:#f8fafc;border:1px solid #e2e8f0;border-radius:14px;padding:10px}
    .tooltipBox .k{font-size:10px;font-weight:800;text-transform:uppercase;letter-spacing:.14em;color:#64748b}
    .tooltipBox .v{margin-top:4px;font-size:13px;font-weight:700;color:#0f172a}
    .tooltipUses{margin-top:10px;font-size:12px;line-height:1.45;color:#334155}
    .groupName{margin-left:8px;font-size:12px;color:#64748b;font-weight:700}
    @media (max-width: 1200px){
      .hero,.main{grid-template-columns:1fr}
      .side{position:static}
      .tableInner{min-width:1100px}
    }
    @media (max-width: 720px){
      .page{padding:14px}
      .header,.card,.tableWrap{border-radius:22px}
      .topbar{grid-template-columns:1fr}
      .legend{grid-template-columns:1fr}
      .infoGrid,.selectedRow{grid-template-columns:1fr}
    }
  `;

  function hexToRgba(hex, a = 1) {
    const h = hex.replace("#", "");
    const bigint = parseInt(h.length === 3 ? h.split("").map((c) => c + c).join("") : h, 16);
    const r = (bigint >> 16) & 255;
    const g = (bigint >> 8) & 255;
    const b = bigint & 255;
    return `rgba(${r}, ${g}, ${b}, ${a})`;
  }

  function tileStyle(cat) {
    const [c1, c2] = GRID_COLORS[cat] || GRID_COLORS.transition;
    return {
      background: `linear-gradient(135deg, ${c1} 0%, ${c2} 100%)`,
      boxShadow: `0 10px 18px ${hexToRgba(c2, 0.22)}`,
    };
  }

  function pointTooltip(x, y) {
    const width = typeof window !== "undefined" ? window.innerWidth : 1400;
    const height = typeof window !== "undefined" ? window.innerHeight : 900;
    return {
      left: Math.min(Math.max(x + 16, 12), width - 292),
      top: Math.min(Math.max(y + 16, 12), height - 320),
    };
  }

  function renderTile(symbol) {
    if (!symbol) return <div />;
    const el = ELEMENTS.find((e) => e.s === symbol);
    if (!el) return <div />;
    const isSelected = selected.includes(el.s);
    const dim = filtered && !filtered.includes(el.s);
    return (
      <div
        key={el.s}
        className={`tile ${isSelected ? "selected" : ""} ${dim ? "dim" : ""}`}
        style={tileStyle(el.cat)}
        onMouseEnter={() => setHovered(el.s)}
        onMouseMove={(e) => setHoverPos({ x: e.clientX, y: e.clientY })}
        onMouseLeave={() => setHovered(null)}
        onClick={() => toggle(el.s)}
      >
        <div className="num">{el.n}</div>
        <div className="sym">{el.s}</div>
        <div className="nameTiny">{el.name}</div>
      </div>
    );
  }

  return (
    <div className="page">
      <style>{styleText}</style>
      <div className="shell">
        <header className="header">
          <h1 className="title">Periodic Table of the Elements</h1>
          <p className="sub">
            Hover any element to see a floating card beside your cursor. Click two elements to explore a simple result.
          </p>
          <div className="topbar">
            <input
              className="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search by name, symbol, or atomic number"
            />
            <button className="btn" onClick={() => { setSelected([]); setHovered(null); setSearch(""); }}>
              Clear selection
            </button>
          </div>

          <div className="hero">
            <div className="card">
              <div style={{ display: "grid", gridTemplateColumns: "220px 1fr", gap: 16, alignItems: "center" }}>
                <div className="mini">
                  <div className="mini-num">1</div>
                  <div className="mini-sym">H</div>
                  <div>
                    <div className="mini-name">Hydrogen</div>
                    <div className="mini-mass">1.008 • Nonmetal</div>
                  </div>
                </div>
                <div className="legend">
                  {[
                    ["Nonmetal", "Green family"],
                    ["Metalloid", "Cyan family"],
                    ["Transition metal", "Blue family"],
                    ["Post-transition metal", "Purple family"],
                    ["Halogen", "Yellow family"],
                    ["Noble gas", "Pink family"],
                    ["Lanthanide", "Green/teal family"],
                    ["Actinide", "Lime family"],
                  ].map(([a, b]) => (
                    <div key={a} className="legend-item">
                      <strong>{a}</strong>
                      <span>{b}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="card">
              <h2 style={{ margin: 0, fontSize: 20 }}>How it works</h2>
              <p style={{ margin: "8px 0 0", color: "#475569", fontSize: 14 }}>
                The main table uses textbook-style spacing. Hovering shows a floating tooltip right near the pointer.
              </p>
              <p style={{ margin: "8px 0 0", color: "#475569", fontSize: 14 }}>
                Clicking two elements shows a simple reaction example when available.
              </p>
            </div>
          </div>
        </header>

        <main className="main">
          <section className="tableWrap">
            <div className="tableInner" style={gridStyle}>
              <div className="groupRow">
                <div />
                {Array.from({ length: 18 }, (_, i) => (
                  <div className="groupBox" key={i}>{i + 1}</div>
                ))}
              </div>

              {MAIN_ROWS.map((row, idx) => (
                <div className="periodRow" key={idx}>
                  <div className="periodBox">{idx + 1}</div>
                  {row.map((symbol, i) => (
                    <div key={`${idx}-${i}`} style={{ height: 64 }}>
                      {renderTile(symbol)}
                    </div>
                  ))}
                </div>
              ))}

              <div className="series">
                <h3 className="seriesTitle">Lanthanides <span className="groupName">row shown separately for textbook spacing</span></h3>
                <div className="seriesGrid">
                  <div className="seriesLabel">6*</div>
                  <div className="seriesCells">
                    {LANTHANIDES.map((s) => renderTile(s))}
                  </div>
                </div>
              </div>

              <div className="series" style={{ marginTop: 12 }}>
                <h3 className="seriesTitle">Actinides <span className="groupName">row shown separately for textbook spacing</span></h3>
                <div className="seriesGrid">
                  <div className="seriesLabel">7*</div>
                  <div className="seriesCells">
                    {ACTINIDES.map((s) => renderTile(s))}
                  </div>
                </div>
              </div>
            </div>
          </section>

          <aside className="side">
            <div className="card infoCard">
              <h2>Hover info</h2>
              <p>Move over any tile to show the card next to the cursor. This panel mirrors the current hover state too.</p>
              <div className="infoGrid">
                <KeyValue label="Symbol" value={active?.s || "—"} />
                <KeyValue label="Name" value={active?.name || "—"} />
                <KeyValue label="Atomic no." value={active?.n || "—"} />
                <KeyValue label="Mass" value={active?.mass || "—"} />
                <KeyValue label="Category" value={active ? active.cat : "—"} />
                <KeyValue label="State" value={active?.state || "—"} />
                <KeyValue label="Period" value={active?.period || "—"} />
                <KeyValue label="Group" value={active?.group || "—"} />
              </div>
            </div>

            <div className="card reactionCard">
              <h2>Choose elements</h2>
              <p style={{ margin: "8px 0 0", color: "#475569", fontSize: 14 }}>Click two elements on the table.</p>
              <div className="selectedRow">
                <div className="selectedBox">
                  <div className="k">Element 1</div>
                  <div className="v">{selected[0] ? `${ELEMENTS.find((e) => e.s === selected[0])?.name} (${selected[0]})` : "None"}</div>
                </div>
                <div className="selectedBox">
                  <div className="k">Element 2</div>
                  <div className="v">{selected[1] ? `${ELEMENTS.find((e) => e.s === selected[1])?.name} (${selected[1]})` : "None"}</div>
                </div>
              </div>
              <div className="reactionResult">
                {selected.length === 2 ? (
                  reaction ? (
                    <>
                      <div className="big">{reaction.name}</div>
                      <div className="big" style={{ fontSize: 18, marginTop: 4 }}>{reaction.formula}</div>
                      <div className="small">{reaction.note}</div>
                    </>
                  ) : (
                    <>
                      <div className="big" style={{ fontSize: 18 }}>No simple built-in match</div>
                      <div className="small">This demo only shows a few common examples. Real chemistry depends on conditions.</div>
                    </>
                  )
                ) : (
                  <div className="small">Select two elements to see an example result.</div>
                )}
              </div>
            </div>
          </aside>
        </main>
      </div>

      {active && (
        <div className="tooltip" style={pointTooltip(hoverPos.x, hoverPos.y)}>
          <div className="tooltipHead">
            <div>
              <div className="tooltipSub">Atomic number {active.n}</div>
              <div className="tooltipTitle">{active.s}</div>
              <div className="tooltipName">{active.name}</div>
            </div>
            <div className="tooltipMass">
              <div className="k">Mass</div>
              <div className="v">{active.mass}</div>
            </div>
          </div>
          <div className="tooltipGrid">
            <InfoChip label="Category" value={active.cat} />
            <InfoChip label="State" value={active.state} />
            <InfoChip label="Period" value={active.period} />
            <InfoChip label="Group" value={active.group} />
            <InfoChip label="EN" value={String(active.electronegativity)} />
            <InfoChip label="Use" value={active.uses.split(".")[0]} />
          </div>
          <div className="tooltipUses">{active.uses}</div>
        </div>
      )}
    </div>
  );
}

function KeyValue({ label, value }) {
  return (
    <div className="kv">
      <div className="k">{label}</div>
      <div className="v">{value}</div>
    </div>
  );
}

function InfoChip({ label, value }) {
  return (
    <div className="tooltipBox">
      <div className="k">{label}</div>
      <div className="v">{value}</div>
    </div>
  );
}

export default App;
