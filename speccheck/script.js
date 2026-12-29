// ═══════════════════════════════════════════════════════════════════════
//  SPECCHECK v3.0 — PHP/MySQL backend with offline fallback
// ═══════════════════════════════════════════════════════════════════════

// ─── TAB SWITCHER ─────────────────────────────────────────────────────
function switchMain(tab) {
    ["gaming", "productivity", "phone"].forEach(t => {
        document.getElementById(t + "-section").style.display = t === tab ? "block" : "none";
        document.getElementById(t + "-tab").classList.toggle("active", t === tab);
    });
}

// ─── DATA LISTS ───────────────────────────────────────────────────────
const cpuList = [
    "Intel Core i5-14600K","Intel Core i5-14600KF","Intel Core i7-14700K","Intel Core i7-14700KF",
    "Intel Core i9-14900K","Intel Core i9-14900KF","Intel Core i9-14900KS",
    "Intel Core i3-13100","Intel Core i3-13100F","Intel Core i5-13400","Intel Core i5-13400F",
    "Intel Core i5-13500","Intel Core i5-13600K","Intel Core i5-13600KF",
    "Intel Core i7-13700","Intel Core i7-13700F","Intel Core i7-13700K","Intel Core i7-13700KF",
    "Intel Core i9-13900","Intel Core i9-13900F","Intel Core i9-13900K","Intel Core i9-13900KF","Intel Core i9-13900KS",
    "Intel Core i3-12100","Intel Core i3-12100F","Intel Core i5-12400","Intel Core i5-12400F",
    "Intel Core i5-12600K","Intel Core i5-12600KF","Intel Core i7-12700","Intel Core i7-12700F",
    "Intel Core i7-12700K","Intel Core i7-12700KF","Intel Core i9-12900K","Intel Core i9-12900KF","Intel Core i9-12900KS",
    "Intel Core i5-11400","Intel Core i5-11400F","Intel Core i5-11600K","Intel Core i5-11600KF",
    "Intel Core i7-11700","Intel Core i7-11700F","Intel Core i7-11700K","Intel Core i7-11700KF",
    "Intel Core i9-11900K","Intel Core i9-11900KF",
    "Intel Core i3-10100","Intel Core i3-10100F","Intel Core i5-10400","Intel Core i5-10400F",
    "Intel Core i5-10600K","Intel Core i5-10600KF","Intel Core i7-10700","Intel Core i7-10700F",
    "Intel Core i7-10700K","Intel Core i7-10700KF","Intel Core i9-10900K","Intel Core i9-10900KF",
    "Intel Core i7-1365U","Intel Core i7-1355U","Intel Core i7-1260P","Intel Core i7-1280P",
    "Intel Core i5-1335U","Intel Core i5-1240P",
    "AMD Ryzen 5 7600","AMD Ryzen 5 7600X","AMD Ryzen 7 7700","AMD Ryzen 7 7700X","AMD Ryzen 7 7800X3D",
    "AMD Ryzen 9 7900","AMD Ryzen 9 7900X","AMD Ryzen 9 7950X","AMD Ryzen 9 7950X3D",
    "AMD Ryzen 5 5500","AMD Ryzen 5 5600","AMD Ryzen 5 5600X","AMD Ryzen 5 5600G",
    "AMD Ryzen 7 5700X","AMD Ryzen 7 5800X","AMD Ryzen 7 5800X3D",
    "AMD Ryzen 9 5900X","AMD Ryzen 9 5950X",
    "AMD Ryzen 5 3600","AMD Ryzen 5 3600X","AMD Ryzen 7 3700X","AMD Ryzen 7 3800X",
    "AMD Ryzen 9 3900X","AMD Ryzen 9 3950X","AMD Ryzen 3 3100","AMD Ryzen 3 3300X","AMD Ryzen 3 4100","AMD Ryzen 3 5300G",
    "AMD Ryzen 7 9800X3D","AMD Ryzen 9 9950X3D","AMD Ryzen 9 9950X","AMD Ryzen 9 9900X","AMD Ryzen 7 9700X","AMD Ryzen 5 9600X","AMD Ryzen 5 9600","AMD Ryzen 5 8600G","AMD Ryzen 7 8700G","AMD Ryzen 5 8400F","AMD Ryzen 5 5500GT","AMD Ryzen 5 4500","Intel Core Ultra 9 285K","Intel Core Ultra 7 265K","Intel Core Ultra 7 265KF","Intel Core Ultra 5 245K","Intel Core Ultra 5 245KF","Intel Core Ultra 5 225","Intel Core Ultra 5 225F","Intel Core i5-14400","Intel Core i5-14400F","Intel Core i3-14100","Intel Core i3-14100F","Intel Core i7-14700","Intel Core i7-14700F","Intel Core i9-14900","Intel Core i9-14900F"
];

const gpuList = [
    "NVIDIA RTX 4090","NVIDIA RTX 4080","NVIDIA RTX 4080 Super","NVIDIA RTX 4070 Ti","NVIDIA RTX 4070 Ti Super",
    "NVIDIA RTX 4070","NVIDIA RTX 4070 Super","NVIDIA RTX 4060 Ti 16GB","NVIDIA RTX 4060 Ti 8GB","NVIDIA RTX 4060",
    "NVIDIA RTX 3090 Ti","NVIDIA RTX 3090","NVIDIA RTX 3080 Ti","NVIDIA RTX 3080 12GB","NVIDIA RTX 3080",
    "NVIDIA RTX 3070 Ti","NVIDIA RTX 3070","NVIDIA RTX 3060 Ti","NVIDIA RTX 3060 12GB","NVIDIA RTX 3050",
    "NVIDIA RTX 2080 Ti","NVIDIA RTX 2080 Super","NVIDIA RTX 2080","NVIDIA RTX 2070 Super","NVIDIA RTX 2070",
    "NVIDIA RTX 2060 Super","NVIDIA RTX 2060",
    "NVIDIA GTX 1660 Ti","NVIDIA GTX 1660 Super","NVIDIA GTX 1660","NVIDIA GTX 1650 Super","NVIDIA GTX 1650",
    "NVIDIA GTX 1080 Ti","NVIDIA GTX 1080","NVIDIA GTX 1070 Ti","NVIDIA GTX 1070",
    "NVIDIA GTX 1060 6GB","NVIDIA GTX 1060 3GB","NVIDIA GTX 1050 Ti","NVIDIA GTX 1050",
    "AMD RX 7900 XTX","AMD RX 7900 XT","AMD RX 7900 GRE","AMD RX 7800 XT","AMD RX 7700 XT","AMD RX 7600",
    "AMD RX 6950 XT","AMD RX 6900 XT","AMD RX 6800 XT","AMD RX 6800",
    "AMD RX 6750 XT","AMD RX 6700 XT","AMD RX 6700","AMD RX 6650 XT","AMD RX 6600 XT","AMD RX 6600","AMD RX 6500 XT",
    "AMD RX 5700 XT","AMD RX 5700","AMD RX 5600 XT","AMD RX 5500 XT",
    "AMD RX 590","AMD RX 580","AMD RX 570",
    "Intel Arc A770","Intel Arc A750","Intel Arc A380",
    "Intel Iris Xe","Intel UHD 770","Intel UHD 630","AMD Radeon 780M","AMD Radeon 680M",
    "NVIDIA RTX 5090","NVIDIA RTX 5080","NVIDIA RTX 5070 Ti","NVIDIA RTX 5070","NVIDIA RTX 5060 Ti 16GB","NVIDIA RTX 5060 Ti 8GB","NVIDIA RTX 5060","NVIDIA RTX 5050","AMD RX 9070 XT","AMD RX 9070","AMD RX 9070 GRE","AMD RX 9060 XT 16GB","AMD RX 9060 XT 8GB","AMD RX 9060","Intel Arc B580","Intel Arc B570","Intel Arc A580"
];

const phoneChipList = [
    "Snapdragon 8 Gen 3","Snapdragon 8 Gen 2","Snapdragon 8+ Gen 1","Snapdragon 8 Gen 1",
    "Snapdragon 888 Plus","Snapdragon 888","Snapdragon 870","Snapdragon 865 Plus","Snapdragon 865",
    "Snapdragon 7+ Gen 2","Snapdragon 7 Gen 1","Snapdragon 780G","Snapdragon 778G Plus","Snapdragon 778G",
    "Snapdragon 750G","Snapdragon 732G","Snapdragon 730G","Snapdragon 695","Snapdragon 690","Snapdragon 680",
    "Snapdragon 662","Snapdragon 480 Plus","Snapdragon 480",
    "Dimensity 9300","Dimensity 9200 Plus","Dimensity 9200","Dimensity 9000 Plus","Dimensity 9000",
    "Dimensity 8300","Dimensity 8200","Dimensity 8100","Dimensity 8050",
    "Dimensity 7200","Dimensity 7050","Dimensity 7020","Dimensity 1200","Dimensity 1100","Dimensity 920",
    "Helio G99","Helio G96","Helio G95","Helio G88","Helio G85","Helio G80",
    "Apple A17 Pro","Apple A16 Bionic","Apple A15 Bionic","Apple A14 Bionic","Apple A13 Bionic","Apple A12 Bionic",
    "Exynos 2400","Exynos 2200","Exynos 2100","Exynos 1480","Exynos 1380","Exynos 1330","Exynos 1280",
    "Google Tensor G3","Google Tensor G2","Google Tensor","Kirin 9000S","Kirin 9000","Kirin 990 5G"
];

const cpuScores = {
    "Intel Core i5-14600K":0.97,"Intel Core i5-14600KF":0.97,"Intel Core i7-14700K":1.13,"Intel Core i7-14700KF":1.13,
    "Intel Core i9-14900K":1.22,"Intel Core i9-14900KF":1.22,"Intel Core i9-14900KS":1.27,
    "Intel Core i3-13100":0.68,"Intel Core i3-13100F":0.68,"Intel Core i5-13400":0.88,"Intel Core i5-13400F":0.88,
    "Intel Core i5-13500":0.92,"Intel Core i5-13600K":0.95,"Intel Core i5-13600KF":0.95,
    "Intel Core i7-13700":1.05,"Intel Core i7-13700F":1.05,"Intel Core i7-13700K":1.10,"Intel Core i7-13700KF":1.10,
    "Intel Core i9-13900":1.15,"Intel Core i9-13900F":1.15,"Intel Core i9-13900K":1.20,"Intel Core i9-13900KF":1.20,"Intel Core i9-13900KS":1.25,
    "Intel Core i3-12100":0.65,"Intel Core i3-12100F":0.65,"Intel Core i5-12400":0.85,"Intel Core i5-12400F":0.85,
    "Intel Core i5-12600K":0.90,"Intel Core i5-12600KF":0.90,"Intel Core i7-12700":0.97,"Intel Core i7-12700F":0.97,
    "Intel Core i7-12700K":1.00,"Intel Core i7-12700KF":1.00,"Intel Core i9-12900K":1.10,"Intel Core i9-12900KF":1.10,"Intel Core i9-12900KS":1.14,
    "Intel Core i5-11400":0.75,"Intel Core i5-11400F":0.75,"Intel Core i5-11600K":0.80,"Intel Core i5-11600KF":0.80,
    "Intel Core i7-11700":0.88,"Intel Core i7-11700F":0.88,"Intel Core i7-11700K":0.92,"Intel Core i7-11700KF":0.92,
    "Intel Core i9-11900K":0.97,"Intel Core i9-11900KF":0.97,
    "Intel Core i3-10100":0.55,"Intel Core i3-10100F":0.55,"Intel Core i5-10400":0.70,"Intel Core i5-10400F":0.70,
    "Intel Core i5-10600K":0.75,"Intel Core i5-10600KF":0.75,"Intel Core i7-10700":0.85,"Intel Core i7-10700F":0.85,
    "Intel Core i7-10700K":0.90,"Intel Core i7-10700KF":0.90,"Intel Core i9-10900K":0.95,"Intel Core i9-10900KF":0.95,
    "Intel Core i7-1365U":0.72,"Intel Core i7-1355U":0.68,"Intel Core i7-1260P":0.78,"Intel Core i7-1280P":0.82,
    "Intel Core i5-1335U":0.65,"Intel Core i5-1240P":0.70,
    "AMD Ryzen 5 7600":0.95,"AMD Ryzen 5 7600X":1.00,"AMD Ryzen 7 7700":1.05,"AMD Ryzen 7 7700X":1.10,"AMD Ryzen 7 7800X3D":1.24,
    "AMD Ryzen 9 7900":1.18,"AMD Ryzen 9 7900X":1.20,"AMD Ryzen 9 7950X":1.25,"AMD Ryzen 9 7950X3D":1.28,
    "AMD Ryzen 5 5500":0.82,"AMD Ryzen 5 5600":0.87,"AMD Ryzen 5 5600X":0.90,"AMD Ryzen 5 5600G":0.85,
    "AMD Ryzen 7 5700X":0.92,"AMD Ryzen 7 5800X":1.00,"AMD Ryzen 7 5800X3D":1.18,
    "AMD Ryzen 9 5900X":1.10,"AMD Ryzen 9 5950X":1.15,
    "AMD Ryzen 5 3600":0.75,"AMD Ryzen 5 3600X":0.78,"AMD Ryzen 7 3700X":0.82,"AMD Ryzen 7 3800X":0.85,
    "AMD Ryzen 9 3900X":0.95,"AMD Ryzen 9 3950X":1.00,"AMD Ryzen 3 3100":0.55,"AMD Ryzen 3 3300X":0.60,
    "AMD Ryzen 3 4100":0.62,"AMD Ryzen 3 5300G":0.65,
    "AMD Ryzen 7 9800X3D":1.3,"AMD Ryzen 9 9950X3D":1.34,"AMD Ryzen 9 9950X":1.26,"AMD Ryzen 9 9900X":1.16,"AMD Ryzen 7 9700X":1.08,"AMD Ryzen 5 9600X":1.0,"AMD Ryzen 5 9600":0.97,"AMD Ryzen 5 8600G":0.86,"AMD Ryzen 7 8700G":0.94,"AMD Ryzen 5 8400F":0.84,"AMD Ryzen 5 5500GT":0.74,"AMD Ryzen 5 4500":0.7,"Intel Core Ultra 9 285K":1.25,"Intel Core Ultra 7 265K":1.17,"Intel Core Ultra 7 265KF":1.17,"Intel Core Ultra 5 245K":1.02,"Intel Core Ultra 5 245KF":1.02,"Intel Core Ultra 5 225":0.88,"Intel Core Ultra 5 225F":0.88,"Intel Core i5-14400":0.9,"Intel Core i5-14400F":0.9,"Intel Core i3-14100":0.7,"Intel Core i3-14100F":0.7,"Intel Core i7-14700":1.08,"Intel Core i7-14700F":1.08,"Intel Core i9-14900":1.15,"Intel Core i9-14900F":1.15
};

const gpuScores = {
    "NVIDIA RTX 4090":1.50,"NVIDIA RTX 4080":1.35,"NVIDIA RTX 4080 Super":1.40,
    "NVIDIA RTX 4070 Ti":1.22,"NVIDIA RTX 4070 Ti Super":1.28,"NVIDIA RTX 4070":1.10,"NVIDIA RTX 4070 Super":1.17,
    "NVIDIA RTX 4060 Ti 16GB":0.93,"NVIDIA RTX 4060 Ti 8GB":0.92,"NVIDIA RTX 4060":0.82,
    "NVIDIA RTX 3090 Ti":1.26,"NVIDIA RTX 3090":1.20,"NVIDIA RTX 3080 Ti":1.16,"NVIDIA RTX 3080 12GB":1.13,"NVIDIA RTX 3080":1.10,
    "NVIDIA RTX 3070 Ti":0.98,"NVIDIA RTX 3070":0.95,"NVIDIA RTX 3060 Ti":0.85,"NVIDIA RTX 3060 12GB":0.76,"NVIDIA RTX 3050":0.60,
    "NVIDIA RTX 2080 Ti":0.95,"NVIDIA RTX 2080 Super":0.88,"NVIDIA RTX 2080":0.85,
    "NVIDIA RTX 2070 Super":0.80,"NVIDIA RTX 2070":0.75,"NVIDIA RTX 2060 Super":0.70,"NVIDIA RTX 2060":0.65,
    "NVIDIA GTX 1660 Ti":0.57,"NVIDIA GTX 1660 Super":0.55,"NVIDIA GTX 1660":0.50,
    "NVIDIA GTX 1650 Super":0.45,"NVIDIA GTX 1650":0.38,
    "NVIDIA GTX 1080 Ti":0.72,"NVIDIA GTX 1080":0.65,"NVIDIA GTX 1070 Ti":0.58,"NVIDIA GTX 1070":0.55,
    "NVIDIA GTX 1060 6GB":0.48,"NVIDIA GTX 1060 3GB":0.42,"NVIDIA GTX 1050 Ti":0.35,"NVIDIA GTX 1050":0.30,
    "AMD RX 7900 XTX":1.42,"AMD RX 7900 XT":1.30,"AMD RX 7900 GRE":1.18,
    "AMD RX 7800 XT":1.08,"AMD RX 7700 XT":0.98,"AMD RX 7600":0.84,
    "AMD RX 6950 XT":1.20,"AMD RX 6900 XT":1.15,"AMD RX 6800 XT":1.10,"AMD RX 6800":1.05,
    "AMD RX 6750 XT":0.95,"AMD RX 6700 XT":0.92,"AMD RX 6700":0.85,
    "AMD RX 6650 XT":0.80,"AMD RX 6600 XT":0.77,"AMD RX 6600":0.72,"AMD RX 6500 XT":0.42,
    "AMD RX 5700 XT":0.75,"AMD RX 5700":0.68,"AMD RX 5600 XT":0.62,"AMD RX 5500 XT":0.50,
    "AMD RX 590":0.48,"AMD RX 580":0.45,"AMD RX 570":0.40,
    "Intel Arc A770":0.78,"Intel Arc A750":0.70,"Intel Arc A380":0.35,
    "Intel Iris Xe":0.18,"Intel UHD 770":0.14,"Intel UHD 630":0.10,"AMD Radeon 780M":0.36,"AMD Radeon 680M":0.30,
    "NVIDIA RTX 5090":2.25,"NVIDIA RTX 5080":1.6,"NVIDIA RTX 5070 Ti":1.42,"NVIDIA RTX 5070":1.18,"NVIDIA RTX 5060 Ti 16GB":0.98,"NVIDIA RTX 5060 Ti 8GB":0.96,"NVIDIA RTX 5060":0.82,"NVIDIA RTX 5050":0.62,"AMD RX 9070 XT":1.38,"AMD RX 9070":1.25,"AMD RX 9070 GRE":1.12,"AMD RX 9060 XT 16GB":0.98,"AMD RX 9060 XT 8GB":0.94,"AMD RX 9060":0.8,"Intel Arc B580":0.8,"Intel Arc B570":0.72,"Intel Arc A580":0.52
};

const phoneChipScores = {
    "Snapdragon 8 Gen 3":1.00,"Snapdragon 8 Gen 2":0.95,"Snapdragon 8+ Gen 1":0.90,"Snapdragon 8 Gen 1":0.84,
    "Snapdragon 888 Plus":0.82,"Snapdragon 888":0.80,"Snapdragon 870":0.77,"Snapdragon 865 Plus":0.75,"Snapdragon 865":0.73,
    "Snapdragon 7+ Gen 2":0.75,"Snapdragon 7 Gen 1":0.65,"Snapdragon 780G":0.62,"Snapdragon 778G Plus":0.61,
    "Snapdragon 778G":0.59,"Snapdragon 750G":0.52,"Snapdragon 732G":0.48,"Snapdragon 730G":0.46,
    "Snapdragon 695":0.44,"Snapdragon 690":0.41,"Snapdragon 680":0.37,"Snapdragon 662":0.32,
    "Snapdragon 480 Plus":0.34,"Snapdragon 480":0.31,
    "Dimensity 9300":1.02,"Dimensity 9200 Plus":0.98,"Dimensity 9200":0.95,"Dimensity 9000 Plus":0.92,"Dimensity 9000":0.90,
    "Dimensity 8300":0.78,"Dimensity 8200":0.75,"Dimensity 8100":0.72,"Dimensity 8050":0.70,
    "Dimensity 7200":0.60,"Dimensity 7050":0.55,"Dimensity 7020":0.50,
    "Dimensity 1200":0.68,"Dimensity 1100":0.65,"Dimensity 920":0.55,
    "Helio G99":0.42,"Helio G96":0.40,"Helio G95":0.38,"Helio G88":0.35,"Helio G85":0.33,"Helio G80":0.31,
    "Apple A17 Pro":1.10,"Apple A16 Bionic":1.05,"Apple A15 Bionic":1.00,
    "Apple A14 Bionic":0.92,"Apple A13 Bionic":0.85,"Apple A12 Bionic":0.75,
    "Exynos 2400":0.93,"Exynos 2200":0.85,"Exynos 2100":0.80,
    "Exynos 1480":0.65,"Exynos 1380":0.60,"Exynos 1330":0.50,"Exynos 1280":0.55,
    "Google Tensor G3":0.88,"Google Tensor G2":0.82,"Google Tensor":0.75,
    "Kirin 9000S":0.87,"Kirin 9000":0.85,"Kirin 990 5G":0.78
};

const hardwareSpecs = {
    cpu: {
        "Intel Core i9-14900KS":[700,150,24,98,95,100],"Intel Core i9-14900K":[590,125,24,97,94,98],
        "Intel Core i9-13900KS":[700,150,24,95,92,97],"Intel Core i9-13900K":[590,125,24,94,91,95],
        "Intel Core i9-13900":[480,65,24,90,88,92],"Intel Core i7-14700K":[420,125,20,92,89,91],
        "Intel Core i7-13700K":[410,125,16,90,87,89],"Intel Core i7-13700":[380,65,16,85,84,86],
        "Intel Core i7-12700K":[380,125,12,88,85,85],"Intel Core i5-14600K":[330,125,14,86,82,83],
        "Intel Core i5-13600K":[320,125,14,85,81,82],"Intel Core i5-13400":[220,65,10,75,72,74],
        "Intel Core i5-12400":[180,65,6,70,68,70],"AMD Ryzen 9 7950X3D":[700,120,16,100,92,98],
        "AMD Ryzen 9 7950X":[550,170,16,96,95,100],"AMD Ryzen 9 7900X":[430,170,12,92,91,94],
        "AMD Ryzen 7 7800X3D":[450,120,8,98,84,82],"AMD Ryzen 7 7700X":[330,105,8,88,82,80],
        "AMD Ryzen 7 5800X3D":[360,105,8,95,78,75],"AMD Ryzen 7 5800X":[280,105,8,85,76,74],
        "AMD Ryzen 7 5700X":[200,65,8,80,73,71],"AMD Ryzen 5 7600X":[250,105,6,84,78,72],
        "AMD Ryzen 5 7600":[220,65,6,82,76,70],"AMD Ryzen 5 5600X":[180,65,6,78,70,68],
        "AMD Ryzen 5 5600":[140,65,6,75,68,65],"AMD Ryzen 5 3600":[120,65,6,65,62,60],
        "AMD Ryzen 7 9800X3D":[480,120,8,100,86,84],"AMD Ryzen 9 9950X3D":[700,170,16,100,96,100],"AMD Ryzen 9 9950X":[600,170,16,97,97,100],"AMD Ryzen 9 9900X":[420,120,12,93,92,94],"AMD Ryzen 7 9700X":[330,65,8,90,84,82],"AMD Ryzen 5 9600X":[240,65,6,86,78,72],"AMD Ryzen 5 9600":[210,65,6,84,76,70],"AMD Ryzen 7 8700G":[300,65,8,76,80,78],"AMD Ryzen 5 8600G":[220,65,6,70,72,68],"AMD Ryzen 5 8400F":[150,65,6,70,66,62],"AMD Ryzen 5 5500GT":[130,65,6,60,60,58],"AMD Ryzen 5 4500":[90,65,6,58,58,55],"Intel Core Ultra 9 285K":[600,125,24,93,96,98],"Intel Core Ultra 7 265K":[400,125,20,89,92,92],"Intel Core Ultra 5 245K":[300,125,14,80,82,80],"Intel Core Ultra 5 225":[220,65,10,70,72,70],"Intel Core i5-14400":[200,65,10,72,72,72],"Intel Core i3-14100":[130,60,4,62,58,52],"Intel Core i7-14700":[380,65,20,86,86,88],"Intel Core i9-14900":[500,65,24,92,90,94]
    },
    gpu: {
        "NVIDIA RTX 4090":[1600,450,100,98,100],"NVIDIA RTX 4080":[1200,320,98,95,96],
        "NVIDIA RTX 4070 Ti":[800,285,95,90,92],"NVIDIA RTX 4070":[600,200,92,85,88],
        "NVIDIA RTX 4060 Ti 8GB":[400,160,80,75,78],"NVIDIA RTX 4060":[300,115,75,70,72],
        "NVIDIA RTX 3090":[1500,350,95,92,94],"NVIDIA RTX 3080":[700,320,92,88,90],
        "NVIDIA RTX 3070":[500,220,85,82,84],"NVIDIA RTX 3060 Ti":[400,200,78,76,78],
        "NVIDIA RTX 3060 12GB":[330,170,70,68,70],"NVIDIA RTX 2080 Ti":[1200,250,82,80,82],
        "AMD RX 7900 XTX":[1000,355,98,96,98],"AMD RX 7900 XT":[900,300,95,92,94],
        "AMD RX 7800 XT":[500,263,88,84,86],"AMD RX 7700 XT":[450,245,82,78,80],
        "AMD RX 7600":[270,165,72,68,70],"AMD RX 6950 XT":[1100,335,92,88,90],
        "AMD RX 6900 XT":[1000,300,90,86,88],"AMD RX 6800 XT":[650,300,88,84,86],
        "AMD RX 6700 XT":[480,230,78,74,76],"AMD RX 6600 XT":[380,160,70,66,68],
        "AMD RX 6600":[330,132,65,62,64],
        "NVIDIA RTX 5090":[2900,575,100,100,100],"NVIDIA RTX 5080":[1650,360,98,96,97],"NVIDIA RTX 5070 Ti":[1150,300,95,92,93],"NVIDIA RTX 5070":[780,250,90,86,88],"NVIDIA RTX 5060 Ti 16GB":[780,180,82,78,82],"NVIDIA RTX 5060 Ti 8GB":[490,180,80,75,76],"NVIDIA RTX 5060":[380,145,74,70,72],"NVIDIA RTX 5050":[310,130,62,58,60],"AMD RX 9070 XT":[760,304,94,92,90],"AMD RX 9070":[670,220,90,88,86],"AMD RX 9070 GRE":[570,220,84,80,80],"AMD RX 9060 XT 16GB":[500,160,80,76,78],"AMD RX 9060 XT 8GB":[450,150,78,73,74],"NVIDIA RTX 4070 Ti Super":[850,285,96,92,94],"NVIDIA RTX 4070 Super":[620,220,92,88,90],"NVIDIA RTX 4080 Super":[1100,320,98,95,96],"AMD RX 7900 GRE":[520,260,86,82,82],"Intel Arc B580":[260,190,66,62,66],"Intel Arc B570":[230,150,60,56,60]
    }
};

const gamesList = [
    {name:"Valorant",demand:"low",visible:true},{name:"CS2",demand:"low",visible:true},
    {name:"Fortnite",demand:"medium",visible:true},{name:"Apex Legends",demand:"medium",visible:true},
    {name:"GTA V",demand:"medium",visible:true},{name:"Minecraft",demand:"low",visible:true},
    {name:"League of Legends",demand:"low",visible:true},{name:"Cyberpunk 2077",demand:"ultra",visible:true},
    {name:"Elden Ring",demand:"medium",visible:true},{name:"Call of Duty Warzone",demand:"high",visible:true},
    {name:"Overwatch 2",demand:"medium",visible:true},{name:"Rainbow Six Siege",demand:"medium",visible:true},
    {name:"PUBG",demand:"medium",visible:true},{name:"Dota 2",demand:"low",visible:true},
    {name:"Roblox",demand:"low",visible:true},
    {name:"Battlefield 2042",demand:"high",visible:false},{name:"Escape from Tarkov",demand:"high",visible:false},
    {name:"Red Dead Redemption 2",demand:"high",visible:false},{name:"The Witcher 3",demand:"medium",visible:false},
    {name:"Hogwarts Legacy",demand:"high",visible:false},{name:"Starfield",demand:"ultra",visible:false},
    {name:"Forza Horizon 5",demand:"medium",visible:false},{name:"FIFA 24",demand:"low",visible:false},
    {name:"Rust",demand:"high",visible:false},{name:"ARK Survival Evolved",demand:"high",visible:false},
    {name:"Assassin's Creed Valhalla",demand:"high",visible:false},{name:"Far Cry 6",demand:"high",visible:false},
    {name:"Spider-Man Remastered",demand:"high",visible:false},{name:"God of War",demand:"high",visible:false},
    {name:"F1 23",demand:"medium",visible:false},{name:"Need for Speed Unbound",demand:"high",visible:false},
    {name:"NBA 2K24",demand:"low",visible:false},{name:"Destiny 2",demand:"medium",visible:false},
    {name:"Warframe",demand:"low",visible:false},{name:"Monster Hunter World",demand:"high",visible:false},
    {name:"Civilization VI",demand:"low",visible:false},{name:"Age of Empires IV",demand:"medium",visible:false},
    {name:"Total War Warhammer III",demand:"high",visible:false},{name:"World of Warcraft",demand:"medium",visible:false},
    {name:"Final Fantasy XIV",demand:"medium",visible:false},{name:"Resident Evil 4 Remake",demand:"high",visible:false},
    {name:"Dead by Daylight",demand:"medium",visible:false},{name:"Phasmophobia",demand:"low",visible:false},
    {name:"Valheim",demand:"medium",visible:false},{name:"DayZ",demand:"medium",visible:false},
    {name:"Hades",demand:"low",visible:false},{name:"Hollow Knight",demand:"low",visible:false},
    {name:"Stardew Valley",demand:"low",visible:false},{name:"Terraria",demand:"low",visible:false},
    {name:"Minecraft Dungeons",demand:"low",visible:false},{name:"Lost Ark",demand:"medium",visible:false},
    {name:"Devil May Cry 5",demand:"medium",visible:false},{name:"Dying Light 2",demand:"high",visible:false},
    {name:"Alan Wake 2",demand:"ultra",visible:false},{name:"The Last of Us Part I",demand:"ultra",visible:false},
    {name:"Baldur's Gate 3",demand:"high",visible:false},{name:"Diablo IV",demand:"medium",visible:false},
    {name:"Payday 3",demand:"high",visible:false},{name:"Cities Skylines 2",demand:"high",visible:false},
    {name:"Star Citizen",demand:"ultra",visible:false},{name:"Microsoft Flight Simulator",demand:"ultra",visible:false},
    {name:"Satisfactory",demand:"medium",visible:false},{name:"Palworld",demand:"medium",visible:false},
    {name:"Lethal Company",demand:"low",visible:false},{name:"Sons of the Forest",demand:"high",visible:false},
    {name:"Atomic Heart",demand:"high",visible:false},{name:"Remnant 2",demand:"high",visible:false},
    {name:"Lies of P",demand:"medium",visible:false},{name:"Armored Core VI",demand:"medium",visible:false},
    {name:"Street Fighter 6",demand:"medium",visible:false},{name:"Mortal Kombat 1",demand:"medium",visible:false},
    {name:"Tekken 8",demand:"medium",visible:false},{name:"EA Sports FC 24",demand:"low",visible:false},
    {name:"Madden NFL 24",demand:"low",visible:false},{name:"MLB The Show 24",demand:"low",visible:false},
    {name:"Gran Turismo 7",demand:"high",visible:false},{name:"Assetto Corsa Competizione",demand:"high",visible:false},
    {name:"iRacing",demand:"medium",visible:false},{name:"BeamNG.drive",demand:"medium",visible:false},
    {name:"Project Cars 3",demand:"medium",visible:false},{name:"WRC Generations",demand:"medium",visible:false},
    {name:"Ready or Not",demand:"medium",visible:false},{name:"Squad",demand:"high",visible:false},
    {name:"Hell Let Loose",demand:"high",visible:false},{name:"Insurgency Sandstorm",demand:"medium",visible:false},
    {name:"Hunt Showdown",demand:"high",visible:false},{name:"Tarkov Arena",demand:"high",visible:false},
    {name:"Sea of Thieves",demand:"medium",visible:false},{name:"No Man's Sky",demand:"medium",visible:false},
    {name:"Elite Dangerous",demand:"medium",visible:false},{name:"Subnautica",demand:"medium",visible:false},
    {name:"The Forest",demand:"medium",visible:false},{name:"7 Days to Die",demand:"medium",visible:false},
    {name:"Conan Exiles",demand:"medium",visible:false},{name:"V Rising",demand:"medium",visible:false},
    {name:"Grounded",demand:"medium",visible:false},{name:"Deep Rock Galactic",demand:"low",visible:false},
    {name:"Risk of Rain 2",demand:"low",visible:false},{name:"Gunfire Reborn",demand:"low",visible:false},
    {name:"Vampire Survivors",demand:"low",visible:false},{name:"Slay the Spire",demand:"low",visible:false},
    {name:"Darkest Dungeon",demand:"low",visible:false},{name:"Into the Breach",demand:"low",visible:false},
    {name:"Black Myth: Wukong",demand:"ultra",visible:false},{name:"Marvel Rivals",demand:"medium",visible:false},{name:"Delta Force",demand:"medium",visible:false},{name:"Arc Raiders",demand:"high",visible:false},{name:"Battlefield 6",demand:"high",visible:false},{name:"Call of Duty: Black Ops 6",demand:"high",visible:false},{name:"Call of Duty: Black Ops 7",demand:"high",visible:false},{name:"Monster Hunter Wilds",demand:"ultra",visible:false},{name:"Indiana Jones and the Great Circle",demand:"ultra",visible:false},{name:"Star Wars Outlaws",demand:"ultra",visible:false},{name:"Stalker 2",demand:"ultra",visible:false},{name:"Silent Hill 2 Remake",demand:"high",visible:false},{name:"Dragon Age: The Veilguard",demand:"high",visible:false},{name:"Assassin's Creed Shadows",demand:"ultra",visible:false},{name:"Doom: The Dark Ages",demand:"high",visible:false},{name:"Kingdom Come: Deliverance II",demand:"high",visible:false},{name:"Avowed",demand:"high",visible:false},{name:"Clair Obscur: Expedition 33",demand:"high",visible:false},{name:"Hollow Knight: Silksong",demand:"low",visible:false},{name:"Hades II",demand:"low",visible:false},{name:"Helldivers 2",demand:"high",visible:false},{name:"Space Marine 2",demand:"high",visible:false},{name:"Path of Exile 2",demand:"high",visible:false},{name:"Last Epoch",demand:"medium",visible:false},{name:"Baldur's Gate 3 (Act 3)",demand:"high",visible:false},{name:"Cyberpunk 2077 (Ray Tracing)",demand:"ultra",visible:false},{name:"Alan Wake 2 (Path Tracing)",demand:"ultra",visible:false},{name:"The Finals",demand:"high",visible:false},{name:"Splitgate 2",demand:"medium",visible:false},{name:"Rematch",demand:"medium",visible:false},{name:"Mecha Break",demand:"high",visible:false},{name:"Where Winds Meet",demand:"high",visible:false},{name:"Once Human",demand:"medium",visible:false},{name:"Enshrouded",demand:"medium",visible:false},{name:"Manor Lords",demand:"medium",visible:false},{name:"Content Warning",demand:"low",visible:false},{name:"R.E.P.O.",demand:"low",visible:false},{name:"Schedule I",demand:"low",visible:false},{name:"Peak",demand:"low",visible:false},{name:"Balatro",demand:"low",visible:false},{name:"Dave the Diver",demand:"low",visible:false},{name:"Cult of the Lamb",demand:"low",visible:false},{name:"Euro Truck Simulator 2",demand:"low",visible:false},{name:"American Truck Simulator",demand:"low",visible:false},{name:"Farming Simulator 25",demand:"medium",visible:false},{name:"EA Sports FC 25",demand:"medium",visible:false},{name:"EA Sports FC 26",demand:"medium",visible:false},{name:"NBA 2K26",demand:"medium",visible:false},{name:"Madden NFL 26",demand:"medium",visible:false},{name:"F1 24",demand:"medium",visible:false},{name:"F1 25",demand:"high",visible:false},{name:"Forza Motorsport",demand:"high",visible:false},{name:"Assetto Corsa EVO",demand:"high",visible:false},{name:"Ghost of Tsushima",demand:"high",visible:false},{name:"Horizon Zero Dawn Remastered",demand:"high",visible:false},{name:"Horizon Forbidden West",demand:"high",visible:false},{name:"Marvel's Spider-Man 2",demand:"ultra",visible:false},{name:"God of War Ragnarök",demand:"high",visible:false},{name:"Returnal",demand:"high",visible:false},{name:"Black Ops 6 Zombies",demand:"high",visible:false},{name:"Warhammer 40,000: Darktide",demand:"high",visible:false},{name:"Age of Mythology Retold",demand:"medium",visible:false},{name:"Age of Empires II DE",demand:"low",visible:false},{name:"Civilization VII",demand:"medium",visible:false},{name:"Football Manager 2026",demand:"low",visible:false},{name:"Total War Pharaoh",demand:"high",visible:false},{name:"Sid Meier's Civilization V",demand:"low",visible:false},{name:"Rocket League",demand:"low",visible:false},{name:"Brawlhalla",demand:"low",visible:false},{name:"Genshin Impact",demand:"medium",visible:false},{name:"Honkai: Star Rail",demand:"medium",visible:false},{name:"Wuthering Waves",demand:"high",visible:false},{name:"Zenless Zone Zero",demand:"medium",visible:false},{name:"New World",demand:"high",visible:false},{name:"Throne and Liberty",demand:"high",visible:false},{name:"Ark Survival Ascended",demand:"ultra",visible:false},{name:"Dune: Awakening",demand:"high",visible:false},{name:"Subnautica 2",demand:"medium",visible:false},{name:"The Sims 4",demand:"low",visible:false},{name:"Mount & Blade II: Bannerlord",demand:"medium",visible:false},{name:"The Elder Scrolls Online",demand:"medium",visible:false},{name:"Skyrim Special Edition",demand:"low",visible:false},{name:"Fallout 4",demand:"low",visible:false},{name:"Fallout 76",demand:"medium",visible:false},{name:"The Elder Scrolls IV: Oblivion Remastered",demand:"high",visible:false},{name:"Borderlands 4",demand:"ultra",visible:false},{name:"Mafia: The Old Country",demand:"high",visible:false},{name:"Ghost Recon Breakpoint",demand:"high",visible:false},{name:"Watch Dogs: Legion",demand:"high",visible:false},{name:"Hitman World of Assassination",demand:"high",visible:false},{name:"Metro Exodus",demand:"high",visible:false},{name:"Control",demand:"high",visible:false},{name:"Crysis Remastered",demand:"ultra",visible:false},{name:"Fall Guys",demand:"low",visible:false},{name:"Among Us",demand:"low",visible:false},{name:"Lethal League Blaze",demand:"low",visible:false},{name:"Slime Rancher 2",demand:"low",visible:false},{name:"Raft",demand:"low",visible:false},{name:"Cuphead",demand:"low",visible:false},{name:"Celeste",demand:"low",visible:false}
];

const mobileGames = [
    {name:"PUBG Mobile",demand:"high"},{name:"Call of Duty Mobile",demand:"high"},
    {name:"Genshin Impact",demand:"ultra"},{name:"Honkai Star Rail",demand:"high"},
    {name:"Mobile Legends",demand:"medium"},{name:"Free Fire",demand:"medium"},
    {name:"Fortnite Mobile",demand:"high"},{name:"Minecraft Mobile",demand:"low"},
    {name:"Clash of Clans",demand:"low"},{name:"Clash Royale",demand:"low"},
    {name:"Brawl Stars",demand:"low"},{name:"Asphalt 9",demand:"high"},
    {name:"Arena of Valor",demand:"medium"},{name:"League of Legends Wild Rift",demand:"medium"},
    {name:"Diablo Immortal",demand:"high"},{name:"Tower of Fantasy",demand:"high"},
    {name:"Roblox Mobile",demand:"low"},{name:"Among Us",demand:"low"},
    {name:"Subway Surfers",demand:"low"},{name:"Candy Crush Saga",demand:"low"}
];

const productivityApps = [
    {name:"Adobe Premiere Pro",cpuW:0.5,gpuW:0.3,ramMin:16,category:"Video"},
    {name:"DaVinci Resolve",cpuW:0.3,gpuW:0.7,ramMin:16,category:"Video"},
    {name:"Final Cut Pro",cpuW:0.5,gpuW:0.4,ramMin:8,category:"Video"},
    {name:"Adobe After Effects",cpuW:0.5,gpuW:0.3,ramMin:16,category:"Video"},
    {name:"Sony Vegas Pro",cpuW:0.5,gpuW:0.3,ramMin:8,category:"Video"},
    {name:"Filmora",cpuW:0.4,gpuW:0.2,ramMin:8,category:"Video"},
    {name:"Adobe Photoshop",cpuW:0.4,gpuW:0.2,ramMin:8,category:"Photo"},
    {name:"Adobe Lightroom",cpuW:0.5,gpuW:0.2,ramMin:8,category:"Photo"},
    {name:"GIMP",cpuW:0.3,gpuW:0.1,ramMin:4,category:"Photo"},
    {name:"Affinity Photo",cpuW:0.4,gpuW:0.2,ramMin:8,category:"Photo"},
    {name:"Blender",cpuW:0.4,gpuW:0.6,ramMin:8,category:"3D"},
    {name:"Cinema 4D",cpuW:0.4,gpuW:0.6,ramMin:16,category:"3D"},
    {name:"Maya",cpuW:0.5,gpuW:0.5,ramMin:16,category:"3D"},
    {name:"3ds Max",cpuW:0.4,gpuW:0.6,ramMin:16,category:"3D"},
    {name:"SketchUp",cpuW:0.3,gpuW:0.4,ramMin:8,category:"3D"},
    {name:"AutoCAD",cpuW:0.6,gpuW:0.2,ramMin:8,category:"CAD"},
    {name:"SolidWorks",cpuW:0.5,gpuW:0.3,ramMin:16,category:"CAD"},
    {name:"Fusion 360",cpuW:0.5,gpuW:0.3,ramMin:8,category:"CAD"},
    {name:"Unity",cpuW:0.5,gpuW:0.4,ramMin:8,category:"GameDev"},
    {name:"Unreal Engine 5",cpuW:0.4,gpuW:0.6,ramMin:32,category:"GameDev"},
    {name:"Godot",cpuW:0.3,gpuW:0.2,ramMin:4,category:"GameDev"},
    {name:"Visual Studio",cpuW:0.5,gpuW:0.0,ramMin:8,category:"Dev"},
    {name:"VS Code",cpuW:0.2,gpuW:0.0,ramMin:4,category:"Dev"},
    {name:"Android Studio",cpuW:0.6,gpuW:0.1,ramMin:8,category:"Dev"},
    {name:"IntelliJ IDEA",cpuW:0.5,gpuW:0.0,ramMin:8,category:"Dev"},
    {name:"Xcode",cpuW:0.5,gpuW:0.1,ramMin:8,category:"Dev"},
    {name:"Figma",cpuW:0.3,gpuW:0.1,ramMin:8,category:"Design"},
    {name:"Adobe Illustrator",cpuW:0.4,gpuW:0.2,ramMin:8,category:"Design"},
    {name:"Adobe XD",cpuW:0.3,gpuW:0.1,ramMin:4,category:"Design"},
    {name:"Affinity Designer",cpuW:0.3,gpuW:0.1,ramMin:4,category:"Design"},
    {name:"OBS Studio",cpuW:0.5,gpuW:0.3,ramMin:8,category:"Streaming"},
    {name:"Streamlabs",cpuW:0.5,gpuW:0.3,ramMin:8,category:"Streaming"},
    {name:"XSplit",cpuW:0.5,gpuW:0.3,ramMin:8,category:"Streaming"},
    {name:"Ableton Live",cpuW:0.6,gpuW:0.0,ramMin:8,category:"Audio"},
    {name:"FL Studio",cpuW:0.5,gpuW:0.0,ramMin:4,category:"Audio"},
    {name:"Logic Pro",cpuW:0.6,gpuW:0.0,ramMin:8,category:"Audio"},
    {name:"Audacity",cpuW:0.2,gpuW:0.0,ramMin:2,category:"Audio"},
    {name:"DaVinci Resolve Studio (AI tools)",cpuW:0.3,gpuW:0.7,ramMin:32,category:"Video"},
    {name:"CapCut Desktop",cpuW:0.4,gpuW:0.3,ramMin:8,category:"Video"},
    {name:"HandBrake",cpuW:0.8,gpuW:0.1,ramMin:8,category:"Video"},
    {name:"Topaz Video AI",cpuW:0.2,gpuW:0.8,ramMin:32,category:"Video"},
    {name:"Adobe Premiere Pro (4K)",cpuW:0.5,gpuW:0.4,ramMin:32,category:"Video"},
    {name:"Vegas Pro 22",cpuW:0.5,gpuW:0.3,ramMin:16,category:"Video"},
    {name:"Adobe Photoshop (Generative Fill)",cpuW:0.4,gpuW:0.5,ramMin:16,category:"Photo"},
    {name:"Capture One",cpuW:0.5,gpuW:0.3,ramMin:16,category:"Photo"},
    {name:"Darktable",cpuW:0.6,gpuW:0.3,ramMin:8,category:"Photo"},
    {name:"Topaz Photo AI",cpuW:0.2,gpuW:0.8,ramMin:16,category:"Photo"},
    {name:"Krita",cpuW:0.5,gpuW:0.2,ramMin:8,category:"Design"},
    {name:"Clip Studio Paint",cpuW:0.5,gpuW:0.2,ramMin:8,category:"Design"},
    {name:"Canva (Desktop)",cpuW:0.5,gpuW:0.2,ramMin:8,category:"Design"},
    {name:"CorelDRAW",cpuW:0.5,gpuW:0.3,ramMin:8,category:"Design"},
    {name:"Blender (Cycles GPU)",cpuW:0.15,gpuW:0.85,ramMin:16,category:"3D"},
    {name:"Blender (EEVEE)",cpuW:0.3,gpuW:0.7,ramMin:16,category:"3D"},
    {name:"ZBrush",cpuW:0.7,gpuW:0.3,ramMin:16,category:"3D"},
    {name:"Houdini",cpuW:0.6,gpuW:0.4,ramMin:32,category:"3D"},
    {name:"Substance Painter",cpuW:0.3,gpuW:0.7,ramMin:16,category:"3D"},
    {name:"KeyShot",cpuW:0.5,gpuW:0.5,ramMin:16,category:"3D"},
    {name:"V-Ray",cpuW:0.4,gpuW:0.6,ramMin:32,category:"3D"},
    {name:"Octane Render",cpuW:0.1,gpuW:0.9,ramMin:16,category:"3D"},
    {name:"Twinmotion",cpuW:0.3,gpuW:0.7,ramMin:16,category:"3D"},
    {name:"Lumion",cpuW:0.3,gpuW:0.7,ramMin:16,category:"3D"},
    {name:"Revit",cpuW:0.6,gpuW:0.3,ramMin:32,category:"CAD"},
    {name:"Rhino",cpuW:0.6,gpuW:0.3,ramMin:16,category:"CAD"},
    {name:"Inventor",cpuW:0.6,gpuW:0.3,ramMin:16,category:"CAD"},
    {name:"Siemens NX",cpuW:0.6,gpuW:0.4,ramMin:32,category:"CAD"},
    {name:"Stable Diffusion (local)",cpuW:0.1,gpuW:0.9,ramMin:16,category:"AI"},
    {name:"ComfyUI",cpuW:0.1,gpuW:0.9,ramMin:16,category:"AI"},
    {name:"LM Studio / local LLMs",cpuW:0.2,gpuW:0.8,ramMin:32,category:"AI"},
    {name:"Ollama",cpuW:0.2,gpuW:0.8,ramMin:32,category:"AI"},
    {name:"Whisper (speech-to-text)",cpuW:0.2,gpuW:0.8,ramMin:16,category:"AI"},
    {name:"Docker Desktop",cpuW:0.7,gpuW:0.0,ramMin:16,category:"Dev"},
    {name:"WSL2 / Virtual Machines",cpuW:0.7,gpuW:0.0,ramMin:32,category:"Dev"},
    {name:"PyCharm",cpuW:0.6,gpuW:0.0,ramMin:8,category:"Dev"},
    {name:"Jupyter / Data Science",cpuW:0.6,gpuW:0.3,ramMin:16,category:"Dev"},
    {name:"MATLAB",cpuW:0.7,gpuW:0.2,ramMin:16,category:"Dev"},
    {name:"Unreal Engine 5 (Lumen/Nanite)",cpuW:0.4,gpuW:0.6,ramMin:32,category:"GameDev"},
    {name:"Unity HDRP",cpuW:0.4,gpuW:0.6,ramMin:16,category:"GameDev"},
    {name:"OBS Studio (NVENC/AV1)",cpuW:0.3,gpuW:0.4,ramMin:16,category:"Streaming"},
    {name:"vMix",cpuW:0.5,gpuW:0.4,ramMin:16,category:"Streaming"},
    {name:"Reaper",cpuW:0.7,gpuW:0.0,ramMin:8,category:"Audio"},
    {name:"Pro Tools",cpuW:0.7,gpuW:0.0,ramMin:16,category:"Audio"},
    {name:"Cubase",cpuW:0.7,gpuW:0.0,ramMin:16,category:"Audio"},
    {name:"Studio One",cpuW:0.7,gpuW:0.0,ramMin:8,category:"Audio"},
    {name:"Adobe Audition",cpuW:0.6,gpuW:0.0,ramMin:8,category:"Audio"},
    {name:"Microsoft Excel (large models)",cpuW:0.8,gpuW:0.0,ramMin:16,category:"Office"},
    {name:"Microsoft 365 / Office",cpuW:0.7,gpuW:0.0,ramMin:8,category:"Office"},
    {name:"Chrome (many tabs)",cpuW:0.7,gpuW:0.1,ramMin:16,category:"Office"},
    {name:"7-Zip / WinRAR",cpuW:0.9,gpuW:0.0,ramMin:8,category:"Office"}
];

// ─── HELPERS ──────────────────────────────────────────────────────────
function esc(s) {
    return String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
}

// Non-blocking replacement for toast(). Messages starting with ✅ are styled as success.
function toast(msg, type) {
    type = type || (/^✅/.test(msg) ? "success" : "error");
    let box = document.getElementById("toast-box");
    if (!box) {
        box = document.createElement("div");
        box.id = "toast-box";
        document.body.appendChild(box);
    }
    const el = document.createElement("div");
    el.className = "toast toast-" + type;
    el.setAttribute("role", "status");
    el.textContent = msg;
    box.appendChild(el);
    setTimeout(() => { el.classList.add("toast-out"); setTimeout(() => el.remove(), 300); }, 3800);
}

function lsGet(key) {
    try { const v = JSON.parse(localStorage.getItem(key) || "[]"); return Array.isArray(v) ? v : []; }
    catch (e) { return []; }
}
function lsSet(key, value) {
    try { localStorage.setItem(key, JSON.stringify(value)); } catch (e) { /* storage full or blocked */ }
}

function fmtDate(s) {
    if (!s) return "";
    // Server timestamps are UTC "YYYY-MM-DD HH:MM:SS"; local ones are ISO strings.
    const d = new Date(/[TZ+]/.test(s) ? s : s.replace(" ", "T") + "Z");
    return isNaN(d) ? String(s) : d.toLocaleString([], { dateStyle: "medium", timeStyle: "short" });
}

// ─── API LAYER ────────────────────────────────────────────────────────
// Talks to the PHP backend in /api. If the backend can't be reached (static hosting,
// server down) every feature falls back to localStorage, so the site keeps working.
const API_BASE = "api/";

class ApiError extends Error {
    constructor(status, message, offline) {
        super(message);
        this.status = status;
        this.offline = !!offline;   // true = backend unreachable, caller should fall back
    }
}

function clientToken() {
    let t = null;
    try { t = localStorage.getItem("speccheck-client"); } catch (e) { /* ignore */ }
    if (!t || !/^[a-f0-9]{32,64}$/.test(t)) {
        const bytes = new Uint8Array(24);
        crypto.getRandomValues(bytes);
        t = [...bytes].map(b => b.toString(16).padStart(2, "0")).join("");
        try { localStorage.setItem("speccheck-client", t); } catch (e) { /* ignore */ }
    }
    return t;
}

async function api(endpoint, { method = "GET", body, query } = {}) {
    const url = API_BASE + endpoint + (query ? "?" + new URLSearchParams(query) : "");
    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), 5000);
    let res;
    try {
        res = await fetch(url, {
            method, signal: ctrl.signal,
            headers: { "Content-Type": "application/json", "X-Client-Token": clientToken() },
            body: body ? JSON.stringify(body) : undefined
        });
    } catch (e) {
        throw new ApiError(0, "Can't reach the server", true);
    } finally {
        clearTimeout(timer);
    }
    let json = null;
    try { json = await res.json(); } catch (e) { /* not JSON */ }
    // A static host answers /api/* with an HTML 404 page — treat that as "no backend".
    if (!json) throw new ApiError(res.status, "Backend unavailable", true);
    if (!res.ok) throw new ApiError(res.status, json.error || "Request failed", false);
    return json.data;
}

// ─── CATALOG (hardware, games, presets) ───────────────────────────────
// The inline tables in this file are the offline fallback. When the API answers, they are
// refreshed in place so all existing code keeps working unchanged.
function refill(arr, items) { arr.length = 0; arr.push(...items); }
function refillObj(obj, entries) {
    Object.keys(obj).forEach(k => delete obj[k]);
    entries.forEach(([k, v]) => { obj[k] = v; });
}

// Merge helpers: the page's built-in data is the floor; the database can add to it or update it.
function mergeNames(arr, names) { const have = new Set(arr); names.forEach(n => { if (!have.has(n)) { arr.push(n); have.add(n); } }); }
function mergeObj(obj, entries) { entries.forEach(([k, v]) => { obj[k] = v; }); }
function mergeByName(arr, items) {
    const idx = new Map(arr.map((x, i) => [x.name, i]));
    items.forEach(it => { if (idx.has(it.name)) arr[idx.get(it.name)] = { ...arr[idx.get(it.name)], ...it }; else arr.push(it); });
}

async function loadCatalog() {
    let c;
    try { c = await api("catalog.php"); }
    catch (e) { return false; }
    if (!c || !c.cpus || !c.cpus.length || !c.gpus || !c.gpus.length) return false;

    mergeNames(cpuList, c.cpus.map(x => x.name));
    mergeNames(gpuList, c.gpus.map(x => x.name));
    mergeObj(cpuScores, c.cpus.map(x => [x.name, x.score]));
    mergeObj(gpuScores, c.gpus.map(x => [x.name, x.score]));

    // [price, tdp, cores, gaming, prod, multi] for CPUs; [price, tdp, gaming, prod, multi] for GPUs
    mergeObj(hardwareSpecs.cpu, c.cpus.filter(x => x.gaming !== null)
        .map(x => [x.name, [x.price || 0, x.tdp, x.cores, x.gaming, x.prod, x.multi]]));
    mergeObj(hardwareSpecs.gpu, c.gpus.filter(x => x.gaming !== null)
        .map(x => [x.name, [x.price || 0, x.tdp, x.gaming, x.prod, x.multi]]));
    mergeObj(componentPrices, [...c.cpus, ...c.gpus].filter(x => x.price).map(x => [x.name, x.price]));

    if (c.phones && c.phones.length) {
        mergeNames(phoneChipList, c.phones.map(x => x.name));
        mergeObj(phoneChipScores, c.phones.map(x => [x.name, x.score]));
    }
    if (c.games && c.games.length) mergeByName(gamesList, c.games);
    if (c.mobile && c.mobile.length) mergeByName(mobileGames, c.mobile);
    if (c.apps && c.apps.length) mergeByName(productivityApps, c.apps);
    populateGamesTable();
    return true;
}

// ─── AUTOCOMPLETE ─────────────────────────────────────────────────────
function setupAutocomplete(inputId, list) {
    const input = document.getElementById(inputId);
    if (!input) return;
    const old = input.parentElement.querySelector(".autocomplete-dropdown");
    if (old) old.remove();
    const dropdown = document.createElement("div");
    dropdown.className = "autocomplete-dropdown";
    input.parentElement.style.position = "relative";
    input.parentElement.appendChild(dropdown);
    function close() {
        dropdown.classList.remove("open");
        dropdown.innerHTML = "";
        input.style.borderRadius = "8px";
    }
    function open(matches, val) {
        dropdown.innerHTML = "";
        matches.forEach(match => {
            const opt = document.createElement("div");
            opt.className = "autocomplete-option";
            opt.innerHTML = esc(match).replace(new RegExp(esc(val).replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), "gi"), m => `<span style="color:var(--accent);font-weight:600">${m}</span>`);
            opt.addEventListener("mousedown", e => {
                e.preventDefault();
                input.value = match;
                close();
                input.style.borderColor = "var(--accent)";
                input.style.boxShadow = "0 0 0 3px rgba(0,212,255,0.1)";
            });
            opt.addEventListener("mouseover", () => opt.classList.add("hovered"));
            opt.addEventListener("mouseout", () => opt.classList.remove("hovered"));
            dropdown.appendChild(opt);
        });
        dropdown.classList.add("open");
        input.style.borderRadius = "8px 8px 0 0";
    }
    input.addEventListener("input", function () {
        const val = this.value.toLowerCase().trim();
        if (!val) { close(); return; }
        const matches = list.filter(i => i.toLowerCase().includes(val)).slice(0, 8);
        if (!matches.length) {
            dropdown.innerHTML = `<div class="autocomplete-no-results">No results found</div>`;
            dropdown.classList.add("open");
            input.style.borderRadius = "8px 8px 0 0";
            return;
        }
        open(matches, val);
    });
    // Typed "rtx 4070" without clicking a suggestion? Snap to the catalogue name when it is unambiguous.
    function snap() {
        const hit = resolveName(input.value, list);
        if (hit && hit !== input.value) input.value = hit;
    }
    input.addEventListener("change", snap);
    input.addEventListener("blur", () => { snap(); setTimeout(close, 160); });
}

// ─── NAME RESOLVER ────────────────────────────────────────────────────
// Lets "rtx 4070" or "i5 13400" resolve to the full catalogue name, so people
// don't have to click a suggestion for the lookup to work.
const BRAND_WORDS = new Set(["nvidia", "amd", "intel", "core", "geforce", "radeon", "ryzen", "apple", "qualcomm", "snapdragon"]);
function nameKey(s) {
    return s.toLowerCase().replace(/[^a-z0-9 ]+/g, " ").split(/\s+/)
        .filter(w => w && !BRAND_WORDS.has(w)).join("");
}
function resolveName(value, list) {
    const v = value.trim();
    if (!v) return null;
    const exact = list.find(i => i.toLowerCase() === v.toLowerCase());
    if (exact) return exact;
    const key = nameKey(v);
    if (!key) return null;
    const same = list.filter(i => nameKey(i) === key);
    if (same.length === 1) return same[0];
    const tokens = v.toLowerCase().split(/[\s\-]+/).filter(Boolean);
    const all = list.filter(i => { const l = i.toLowerCase().replace(/-/g, " "); return tokens.every(t => l.includes(t)); });
    return all.length === 1 ? all[0] : null;
}


// ─── FPS CALCULATION ─────────────────────────────────────────────────
const RES_DIVISOR = { "720p": 0.56, "1080p": 1.0, "1440p": 1.78, "4K": 4.0 };
const DEMAND_BASE = { low: 320, medium: 200, high: 130, ultra: 75 };

function calcFPS(cpuScore, gpuScore, ram, resolution, demand) {
    const resMult = RES_DIVISOR[resolution] || 1.0;
    const base = DEMAND_BASE[demand] || 200;
    const ramMult = ram < 8 ? 0.70 : ram < 16 ? 0.88 : 1.0;
    const perf = gpuScore * 0.65 + cpuScore * 0.35;
    const rawMid = (perf * base) / resMult * ramMult;
    const rawLow = rawMid * 1.45;
    const rawHigh = rawMid * 0.68;
    return {
        low: Math.min(Math.round(rawLow), 999),
        mid: Math.min(Math.round(rawMid), 999),
        high: Math.min(Math.round(rawHigh), 999)
    };
}

function colourCell(cell) {
    const fps = parseInt(cell.textContent);
    if (isNaN(fps)) { cell.style.color = ""; return; }
    cell.style.color = fps >= 60 ? "var(--green)" : fps >= 30 ? "var(--yellow)" : "var(--red)";
}

// ─── FPS CHECK BUTTON ─────────────────────────────────────────────────
document.getElementById("check-fps-btn").addEventListener("click", function () {
    const cpu = document.getElementById("cpu").value.trim();
    const gpu = document.getElementById("gpu").value.trim();
    const ram = parseInt(document.getElementById("ram").value);
    const res = document.getElementById("resolution").value;
    if (!cpu || !gpu || !ram) { toast("Please fill in CPU, GPU, and RAM."); return; }
    const cScore = cpuScores[cpu];
    const gScore = gpuScores[gpu];
    if (!cScore) { toast(`CPU not found: "${cpu}"\nPlease select from the suggestions.`); return; }
    if (!gScore) { toast(`GPU not found: "${gpu}"\nPlease select from the suggestions.`); return; }
    const status = document.getElementById("ai-status");
    const btn = this;
    status.style.display = "flex";
    btn.disabled = true;
    btn.textContent = "Calculating...";
    setTimeout(() => {
        document.querySelectorAll("#games-tbody tr").forEach(row => {
            const name = row.cells[0].textContent.trim();
            const game = gamesList.find(g => g.name === name);
            if (!game) return;
            const fps = calcFPS(cScore, gScore, ram, res, game.demand);
            row.cells[1].textContent = fps.low;
            row.cells[2].textContent = fps.mid;
            row.cells[3].textContent = fps.high;
            [1, 2, 3].forEach(i => colourCell(row.cells[i]));
        });
        const rows = [...document.querySelectorAll("#games-tbody tr")];
        const total = rows.length;
        const running = rows.filter(r => parseInt(r.cells[2].textContent) >= 60).length;
        const pct = running / total;
        const cc = pct >= 0.75 ? "var(--green)" : pct >= 0.4 ? "var(--yellow)" : "var(--red)";
        const counter = document.getElementById("fps-counter");
        counter.style.display = "block";
        counter.innerHTML = `<div class="counter-num" style="color:${cc}">${running}<span> / ${total}</span></div>
            <div class="counter-label">games run at 60+ FPS on medium settings</div>`;
        status.style.display = "none";
        btn.disabled = false;
        btn.textContent = "⚡ CHECK FPS";
        saveFPSSnapshot();
        updatePriceInfo();
        showUpgradeRecommendations(cpu, gpu, ram, cScore, gScore);
    }, 300);
});

// ─── GAME SEARCH & SHOW ALL ───────────────────────────────────────────
let allGamesVisible = false;

document.getElementById("game-search").addEventListener("input", function () {
    const q = this.value.toLowerCase().trim();
    document.querySelectorAll("#games-tbody tr").forEach(row => {
        const name = row.cells[0].textContent.toLowerCase();
        if (!q) {
            const game = gamesList.find(g => g.name === row.cells[0].textContent.trim());
            if (game) {
                row.style.display = (game.visible || allGamesVisible) ? "" : "none";
            }
        } else {
            row.style.display = name.includes(q) ? "" : "none";
        }
    });
});

function toggleAllGames() {
    allGamesVisible = !allGamesVisible;
    const searchValue = document.getElementById("game-search").value.trim();
    if (!searchValue) {
        document.querySelectorAll("#games-tbody tr").forEach(row => {
            const game = gamesList.find(g => g.name === row.cells[0].textContent.trim());
            if (game && !game.visible) {
                row.style.display = allGamesVisible ? "" : "none";
            }
        });
    }
    const hiddenCount = gamesList.filter(g => !g.visible).length;
    document.getElementById("show-all-btn").textContent = allGamesVisible
        ? "Show Less"
        : `Show All Games (+${hiddenCount} more)`;
}

// ─── BUILD OPTIMIZER ──────────────────────────────────────────────────
// Offline fallback presets; refreshed in place from the database by loadCatalog().
// ─── BUDGET OPTIMIZER (parts-based) ───────────────────────────────────
// Builds a whole PC from real parts so any budget gets an answer that actually fits.
// Prices are approximate US street prices (GPU market is inflated in 2026 by the memory shortage).
const optGpuPrices = {
    "NVIDIA RTX 5090":2900,"NVIDIA RTX 5080":1650,"NVIDIA RTX 5070 Ti":1150,"NVIDIA RTX 5070":780,
    "NVIDIA RTX 5060 Ti 16GB":780,"NVIDIA RTX 5060 Ti 8GB":490,"NVIDIA RTX 5060":380,"NVIDIA RTX 5050":310,
    "AMD RX 9070 XT":760,"AMD RX 9070":670,"AMD RX 9070 GRE":570,"AMD RX 9060 XT 16GB":500,"AMD RX 9060 XT 8GB":450,
    "NVIDIA RTX 4070 Ti Super":850,"NVIDIA RTX 4070 Super":620,"NVIDIA RTX 4080 Super":1100,
    "AMD RX 7900 GRE":520,"AMD RX 7800 XT":500,"AMD RX 7700 XT":450,"AMD RX 7600":270,
    "Intel Arc B580":260,"Intel Arc B570":230,
    "NVIDIA RTX 4060":300,"NVIDIA RTX 3060 12GB":260,"NVIDIA RTX 3050":200,"AMD RX 6600":200,
    "NVIDIA GTX 1660 Super":170,"AMD RX 6700 XT":300,
    "AMD RX 6750 XT":340,"AMD RX 6800":380,"AMD RX 6800 XT":430,"NVIDIA RTX 3060 Ti":290,"NVIDIA RTX 3070":330,
    "NVIDIA RTX 3070 Ti":360,"NVIDIA RTX 3080":420,"NVIDIA RTX 4060 Ti 8GB":400,"NVIDIA RTX 4060 Ti 16GB":470,
    "NVIDIA RTX 4070":560,"NVIDIA RTX 4070 Ti":700,"AMD RX 7900 XT":650,"AMD RX 7900 XTX":850,"NVIDIA RTX 4080":1000
};
const optCpuPrices = {
    "AMD Ryzen 7 9800X3D":480,"AMD Ryzen 9 9950X3D":700,"AMD Ryzen 9 9900X":420,"AMD Ryzen 7 9700X":330,
    "AMD Ryzen 5 9600X":240,"AMD Ryzen 5 9600":210,"AMD Ryzen 7 7800X3D":450,"AMD Ryzen 7 7700X":300,
    "AMD Ryzen 5 7600":190,"AMD Ryzen 5 8400F":150,"AMD Ryzen 7 5700X":160,"AMD Ryzen 5 5600":110,
    "AMD Ryzen 5 5500":90,"AMD Ryzen 5 4500":80,"AMD Ryzen 7 5800X3D":330,
    "Intel Core Ultra 9 285K":600,"Intel Core Ultra 7 265K":400,"Intel Core Ultra 5 245K":300,"Intel Core Ultra 5 225":210,
    "Intel Core i7-14700":380,"Intel Core i5-14400F":170,"Intel Core i3-14100F":110,"Intel Core i5-13400F":160,
    "Intel Core i5-12400F":115,"Intel Core i3-12100F":90,
    "Intel Core i5-13600K":260,"Intel Core i5-14600K":290,"Intel Core i7-13700K":330,"Intel Core i7-14700K":390,
    "Intel Core i9-14900K":520,"Intel Core i5-12600K":170,"AMD Ryzen 5 7600X":220,"AMD Ryzen 7 5800X":190,
    "AMD Ryzen 9 7900X":380,"AMD Ryzen 9 9950X":600,"AMD Ryzen 7 8700G":290
};
// Platform costs: [max total budget the tier suits, motherboard, case, PSU, cooler, storage per tier]
const OPT_TIERS = [
    { upTo: 900,  board: 90,  case: 50,  psu: 55,  cooler: 0,  ssd: 45,  ssdLabel: "500GB NVMe SSD", ram: 16, ramCost: 70 },
    { upTo: 1400, board: 130, case: 70,  psu: 80,  cooler: 25, ssd: 70,  ssdLabel: "1TB NVMe SSD",   ram: 16, ramCost: 90 },
    { upTo: 2200, board: 190, case: 100, psu: 110, cooler: 45, ssd: 90,  ssdLabel: "1TB NVMe SSD",   ram: 32, ramCost: 180 },
    { upTo: 99999,board: 300, case: 150, psu: 170, cooler: 90, ssd: 140, ssdLabel: "2TB NVMe SSD",   ram: 32, ramCost: 220 }
];
const CPU_INTEL_BOARD = 0, CPU_AMD_BOARD = 0; // same platform cost; kept for easy tuning
const OPT_WEIGHTS = {
    gaming:       { cpu: 0.30, gpu: 0.70 },
    productivity: { cpu: 0.45, gpu: 0.55 },
    balanced:     { cpu: 0.40, gpu: 0.60 },
    budget:       { cpu: 0.35, gpu: 0.65 }
};
const OPT_RES_GPU_BIAS = { "1080p": 0.0, "1440p": 0.08, "4k": 0.18 }; // higher res leans harder on the GPU
let optimizerBuilds = [];
let optimizerResolution = "1080p";
const OPT_TO_MAIN_RES = { "1080p": "1080p", "1440p": "1440p", "4k": "4K" };
const OPT_BADGE_BY_ROLE = { value: "Best Value", pick: "Recommended", power: "High Performance", only: "Best Match" };

function optTier(budget) { return OPT_TIERS.find(t => budget <= t.upTo) || OPT_TIERS[OPT_TIERS.length - 1]; }

function generateBuilds(budget, usecase, resolution) {
    const tier = optTier(budget);
    const base = tier.board + tier.case + tier.psu + tier.cooler + tier.ssd + tier.ramCost;
    const w = OPT_WEIGHTS[usecase] || OPT_WEIGHTS.gaming;
    const bias = OPT_RES_GPU_BIAS[resolution] || 0;
    const wG = Math.min(0.9, w.gpu + bias), wC = 1 - wG;
    const maxC = Math.max(...Object.values(cpuScores));
    const maxG = Math.max(...Object.values(gpuScores));
    const out = [];
    for (const cpu in optCpuPrices) {
        if (!cpuScores[cpu]) continue;
        for (const gpu in optGpuPrices) {
            if (!gpuScores[gpu]) continue;
            const total = optCpuPrices[cpu] + optGpuPrices[gpu] + base;
            if (total > budget) continue;
            const cS = cpuScores[cpu], gS = gpuScores[gpu];
            // Hard rule: don't pair a strong GPU with a CPU that can't feed it (and vice versa).
            // Required CPU score rises with GPU score; a CPU much stronger than the GPU is wasted money.
            const needCpu = 0.42 + 0.50 * gS;          // e.g. GPU 1.2 -> CPU >= 1.02
            if (cS < needCpu * 0.88) continue;           // too weak: would bottleneck
            const surplus = (cS / maxC) - (gS / maxG) * 1.15;
            const wasteful = Math.max(0, surplus) * 0.9; // CPU far ahead of GPU
            const raw = wC * (cS / maxC) + wG * (gS / maxG);
            const used = total / budget;                 // reward actually using the budget
            const score = raw - wasteful * 0.25 + used * 0.06;
            out.push({ cpu, gpu, total, score, raw, ram: tier.ram, tier });
        }
    }
    return out;
}

function pickBuilds(cands, budget) {
    if (!cands.length) return [];
    const byScore = [...cands].sort((a, b) => b.score - a.score);
    const best = byScore[0];
    const picks = [], seen = new Set();
    const add = (b, role) => {
        if (!b) return false;
        const key = b.cpu + "|" + b.gpu;
        if (seen.has(key)) return false;
        seen.add(key); picks.push({ ...b, role }); return true;
    };
    // High performance: the strongest balanced build that fits.
    add(best, "power");
    // Best value: most performance per dollar among builds within 12% of the best raw performance.
    const nearBest = cands.filter(c => c.raw >= best.raw * 0.88 && !seen.has(c.cpu + "|" + c.gpu));
    add([...nearBest].sort((a, b) => (b.raw / b.total) - (a.raw / a.total))[0], "value");
    // Recommended: best build that keeps at least ~8% of the budget free for upgrades/tax/shipping.
    add(byScore.find(c => c.total <= budget * 0.92 && !seen.has(c.cpu + "|" + c.gpu)), "pick");
    for (const c of byScore) { if (picks.length >= 3) break; add(c, "pick"); }
    picks.sort((a, b) => a.total - b.total);
    if (picks.length === 1) picks[0].role = "only";
    return picks.slice(0, 3);
}

function optimizeBuild() {
    const budget = parseInt(document.getElementById("opt-budget").value);
    const usecase = document.getElementById("opt-usecase").value;
    const resolution = document.getElementById("opt-resolution").value;
    if (!budget || budget < 450) { toast("Please enter a budget of at least $450 for a whole PC."); return; }

    const picked = pickBuilds(generateBuilds(budget, usecase, resolution), budget);
    if (!picked.length) { toast("Nothing fits that budget for a whole PC. Try a little more."); return; }
    optimizerBuilds = picked;
    optimizerResolution = resolution;

    const maxC = Math.max(...Object.values(cpuScores));
    const maxG = Math.max(...Object.values(gpuScores));
    for (let i = 1; i <= 3; i++) {
        const card = document.getElementById("opt-card-" + i);
        const build = picked[i - 1];
        card.hidden = !build;
        if (!build) continue;
        const cPct = Math.min(1, cpuScores[build.cpu] / maxC);
        const gPct = Math.min(1, gpuScores[build.gpu] / maxG);
        const index = Math.min(100, Math.round(((cPct + gPct) / 2) * 100));
        const left = budget - build.total;
        const diffText = left > 0 ? `$${left} left in budget` : "Exactly on budget";
        card.querySelector(".opt-badge").textContent = OPT_BADGE_BY_ROLE[build.role] || "Recommended";
        card.querySelector(".opt-name").textContent =
            `${build.cpu.replace("Intel Core ", "").replace("AMD Ryzen ", "")} + ${build.gpu.replace("NVIDIA ", "").replace("AMD ", "").replace("Intel ", "")}`;
        const t = build.tier;
        card.querySelector(".opt-specs").innerHTML =
            `<strong>${esc(build.cpu)}</strong><br><strong>${esc(build.gpu)}</strong><br>` +
            `${build.ram}GB RAM • ${esc(t.ssdLabel)}<br>Motherboard, PSU, case${t.cooler ? ", cooler" : ""} included`;
        card.querySelector(".opt-price").textContent = `$${build.total}`;
        card.querySelector(".opt-performance").textContent = `Performance index: ${index}/100 • ${diffText}`;
    }
    document.getElementById("optimizer-results").style.display = "block";
}

function useOptimizedBuild(buildNum) {
    const build = optimizerBuilds[buildNum - 1];
    if (!build) return;
    document.getElementById("cpu").value = build.cpu;
    document.getElementById("gpu").value = build.gpu;
    document.getElementById("ram").value = build.ram;
    document.getElementById("resolution").value = OPT_TO_MAIN_RES[optimizerResolution] || "1080p";
    window.scrollTo({ top: 0, behavior: "smooth" });
    toast('✅ Build loaded! Click "CHECK FPS" to see performance.');
}

// ─── SAVE & SHARE ─────────────────────────────────────────────────────
function currentBuild() {
    return {
        cpu: document.getElementById("cpu").value.trim(),
        gpu: document.getElementById("gpu").value.trim(),
        ram: parseInt(document.getElementById("ram").value),
        resolution: document.getElementById("resolution").value
    };
}

// Saved builds from before the backend existed have no id — give them one.
function localBuilds() {
    const list = lsGet("speccheck-builds");
    let dirty = false;
    list.forEach((b, i) => {
        if (!b.id) { b.id = "l" + Date.now().toString(36) + i; dirty = true; }
        if (!b.created_at) b.created_at = b.date || new Date().toISOString();
    });
    if (dirty) lsSet("speccheck-builds", list);
    return list;
}

async function fetchSavedBuilds() {
    try { return await api("builds.php"); }
    catch (e) { if (!e.offline) throw e; return localBuilds(); }
}

async function saveBuild() {
    const b = currentBuild();
    if (!b.cpu || !b.gpu || !b.ram) { toast("Please enter CPU, GPU, and RAM first."); return; }
    const name = (prompt("Name this build:", `${b.cpu.split(" ").pop()} + ${b.gpu.split(" ").pop()}`) || "").trim();
    if (!name) return;
    if (name.length > 60) { toast("Build names can be up to 60 characters."); return; }
    try {
        await api("builds.php", { method: "POST", body: { name, ...b } });
    } catch (e) {
        if (!e.offline) { toast(e.message); return; }
        const saved = localBuilds();
        saved.unshift({ id: "l" + Date.now().toString(36), name, ...b, created_at: new Date().toISOString() });
        lsSet("speccheck-builds", saved.slice(0, 20));
    }
    toast(`✅ Build "${name}" saved!`);
}

async function shareMyPC() {
    const b = currentBuild();
    if (!b.cpu || !b.gpu || !b.ram) { toast("Please enter CPU, GPU, and RAM first."); return; }
    const base = `${window.location.origin}${window.location.pathname}`;
    let url;
    try {
        const { code } = await api("share.php", { method: "POST", body: b });
        url = `${base}?b=${code}`;
    } catch (e) {
        if (!e.offline) { toast(e.message); return; }
        url = `${base}?build=${btoa(JSON.stringify({ cpu: b.cpu, gpu: b.gpu, ram: b.ram, res: b.resolution }))}`;
    }
    try {
        await navigator.clipboard.writeText(url);
        toast("✅ Share link copied to clipboard!");
    } catch (e) {
        prompt("Copy this link:", url);
    }
}

// Applies ?b=<code> (short link) or the legacy ?build=<base64> link on page load.
async function loadSharedBuild() {
    const params = new URLSearchParams(window.location.search);
    let data = null;
    if (params.get("b")) {
        try { data = await api("share.php", { query: { code: params.get("b") } }); }
        catch (e) { toast(e.offline ? "Couldn't load the shared build — server unreachable." : e.message); return; }
    } else if (params.get("build")) {
        try { const d = JSON.parse(atob(params.get("build"))); data = { cpu: d.cpu, gpu: d.gpu, ram: d.ram, resolution: d.res }; }
        catch (e) { return; }
    }
    if (!data) return;
    document.getElementById("cpu").value = resolveName(String(data.cpu || ""), cpuList) || "";
    document.getElementById("gpu").value = resolveName(String(data.gpu || ""), gpuList) || "";
    const ram = parseInt(data.ram);
    document.getElementById("ram").value = ram > 0 && ram <= 256 ? ram : "";
    const resSel = document.getElementById("resolution");
    if ([...resSel.options].some(o => o.value === data.resolution)) resSel.value = data.resolution;
    toast('✅ Shared build loaded! Click "CHECK FPS" to see performance.');
}

async function showSavedBuilds() {
    const list = document.getElementById("saved-builds-list");
    document.getElementById("saved-builds-modal").style.display = "flex";
    list.innerHTML = `<p style="text-align:center; color:var(--text3); padding:40px">Loading…</p>`;
    let saved;
    try { saved = await fetchSavedBuilds(); }
    catch (e) { list.innerHTML = `<p style="text-align:center; color:var(--red); padding:40px">${esc(e.message)}</p>`; return; }
    savedCache = saved;
    if (!saved.length) {
        list.innerHTML = `<p style="text-align:center; color:var(--text3); padding:40px">
            No saved builds yet.<br>Click "Save Current Build" to start collecting builds!</p>`;
        return;
    }
    list.innerHTML = saved.map(b => {
        const id = String(b.id).replace(/[^a-z0-9]/gi, "");
        return `
        <div class="saved-build-item">
            <div class="saved-build-header">
                <div class="saved-build-name">${esc(b.name)}</div>
                <div class="saved-build-date">${esc(fmtDate(b.created_at))}</div>
            </div>
            <div class="saved-build-specs">${esc(b.cpu)} + ${esc(b.gpu)}<br>${esc(b.ram)}GB RAM • ${esc(b.resolution)}</div>
            <div class="saved-build-actions">
                <button class="btn-secondary" onclick="loadSavedBuild('${id}')">Load</button>
                <button class="btn-secondary" onclick="deleteSavedBuild('${id}')"
                    style="background:transparent; color:var(--red); border-color:var(--red)">Delete</button>
            </div>
        </div>`;
    }).join("");
}
let savedCache = [];

function closeSavedBuilds() {
    document.getElementById("saved-builds-modal").style.display = "none";
}

function loadSavedBuild(id) {
    const build = savedCache.find(b => String(b.id).replace(/[^a-z0-9]/gi, "") === id);
    if (!build) return;
    document.getElementById("cpu").value = build.cpu;
    document.getElementById("gpu").value = build.gpu;
    document.getElementById("ram").value = build.ram;
    document.getElementById("resolution").value = build.resolution;
    closeSavedBuilds();
    window.scrollTo({ top: 0, behavior: "smooth" });
    toast(`✅ Build "${build.name}" loaded!`);
}

async function deleteSavedBuild(id) {
    if (!confirm("Delete this build?")) return;
    if (id.startsWith("l")) {
        lsSet("speccheck-builds", localBuilds().filter(b => String(b.id) !== id));
    } else {
        try { await api("builds.php", { method: "DELETE", query: { id } }); }
        catch (e) { toast(e.message); return; }
    }
    showSavedBuilds();
}

// ─── BUILD HISTORY ────────────────────────────────────────────────────
let historyCache = [];

function normHistory(h) {
    return {
        cpu: h.cpu, gpu: h.gpu, ram: h.ram, resolution: h.resolution || "1080p",
        avgFps: h.avgFps ?? h.avgFPS, created_at: h.created_at || h.date || ""
    };
}

async function loadHistory() {
    try { historyCache = await api("history.php"); }
    catch (e) { historyCache = lsGet("speccheck-history").map(normHistory); }
    renderHistory();
}

async function saveFPSSnapshot() {
    const b = currentBuild();
    if (!b.cpu || !b.gpu) return;
    // Average the "medium settings" column over ALL games, not just the ones currently visible.
    const rows = [...document.querySelectorAll("#games-tbody tr")];
    const values = rows.map(r => parseInt(r.cells[2].textContent)).filter(v => !isNaN(v));
    if (!values.length) return;
    const avgFps = Math.round(values.reduce((a, v) => a + v, 0) / values.length);
    if (!avgFps) return;
    try {
        await api("history.php", { method: "POST", body: { ...b, avgFps } });
    } catch (e) {
        if (!e.offline) { console.warn("History not saved:", e.message); return; }
        const list = lsGet("speccheck-history").map(normHistory);
        list.unshift({ ...b, avgFps, created_at: new Date().toISOString() });
        lsSet("speccheck-history", list.slice(0, 10));
    }
    await loadHistory();
}

function renderHistory() {
    const history = historyCache;
    const chart = document.getElementById("history-chart");
    const table = document.getElementById("history-table");
    if (!history.length) { chart.style.display = "none"; table.style.display = "none"; return; }
    document.getElementById("history-tbody").innerHTML = history.map((snap, idx) => `
        <tr>
            <td>${esc(fmtDate(snap.created_at))}</td>
            <td>${esc(snap.cpu.replace("Intel Core ", "").replace("AMD Ryzen ", ""))}</td>
            <td>${esc(snap.gpu.replace("NVIDIA ", "").replace("AMD ", ""))}</td>
            <td style="color:var(--green)">${esc(snap.avgFps)} FPS</td>
            <td><button class="btn-secondary" style="padding:4px 10px; font-size:11px"
                    onclick="loadHistoryBuild(${idx})">Load</button></td>
        </tr>`).join("");
    table.style.display = "block";
    drawHistoryChart();
}

// Line chart of average FPS across the saved checks, oldest → newest.
function drawHistoryChart() {
    const wrap = document.getElementById("history-chart");
    const canvas = document.getElementById("fps-history-canvas");
    const points = [...historyCache].reverse();
    if (!wrap || !canvas || points.length < 2) { if (wrap) wrap.style.display = "none"; return; }
    wrap.style.display = "block";

    const css = getComputedStyle(document.body);
    const accent = css.getPropertyValue("--accent").trim() || "#00d4ff";
    const grid = css.getPropertyValue("--border").trim() || "#1e2535";
    const muted = css.getPropertyValue("--text2").trim() || "#8a9bb5";

    const dpr = window.devicePixelRatio || 1;
    const W = Math.max(280, canvas.parentElement.clientWidth - 48);
    const H = Math.round(W * 0.45);
    canvas.width = W * dpr;
    canvas.height = H * dpr;
    const ctx = canvas.getContext("2d");
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, W, H);

    const pad = { l: 44, r: 16, t: 16, b: 28 };
    const vals = points.map(p => p.avgFps);
    const max = Math.ceil(Math.max(...vals) * 1.15 / 10) * 10;
    const x = i => pad.l + (i / (points.length - 1)) * (W - pad.l - pad.r);
    const y = v => pad.t + (1 - v / max) * (H - pad.t - pad.b);

    ctx.font = "11px sans-serif";
    ctx.textAlign = "right";
    ctx.textBaseline = "middle";
    for (let g = 0; g <= 4; g++) {
        const v = (max / 4) * g;
        ctx.strokeStyle = grid; ctx.lineWidth = 1;
        ctx.beginPath(); ctx.moveTo(pad.l, y(v)); ctx.lineTo(W - pad.r, y(v)); ctx.stroke();
        ctx.fillStyle = muted; ctx.fillText(Math.round(v), pad.l - 8, y(v));
    }
    ctx.strokeStyle = accent; ctx.lineWidth = 2.5; ctx.lineJoin = "round";
    ctx.beginPath();
    points.forEach((p, i) => i ? ctx.lineTo(x(i), y(p.avgFps)) : ctx.moveTo(x(i), y(p.avgFps)));
    ctx.stroke();
    ctx.fillStyle = accent;
    ctx.textAlign = "center"; ctx.textBaseline = "bottom";
    points.forEach((p, i) => {
        ctx.beginPath(); ctx.arc(x(i), y(p.avgFps), 4, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = muted; ctx.fillText(p.avgFps, x(i), y(p.avgFps) - 8); ctx.fillStyle = accent;
    });
}

function loadHistoryBuild(idx) {
    const snap = historyCache[idx];
    if (!snap) return;
    document.getElementById("cpu").value = snap.cpu;
    document.getElementById("gpu").value = snap.gpu;
    document.getElementById("ram").value = snap.ram;
    document.getElementById("resolution").value = snap.resolution;
    window.scrollTo({ top: 0, behavior: "smooth" });
    toast("✅ Build loaded from history!");
}

async function clearHistory() {
    if (!confirm("Clear all build history?")) return;
    try { await api("history.php", { method: "DELETE" }); }
    catch (e) { if (!e.offline) { toast(e.message); return; } }
    lsSet("speccheck-history", []);
    historyCache = [];
    renderHistory();
    toast("✅ History cleared");
}

// ─── PRICE TRACKER ────────────────────────────────────────────────────
// Offline fallback prices; refreshed in place from the database by loadCatalog().
const componentPrices = {
    "Intel Core i9-14900KS": 700, "Intel Core i9-14900K": 590, "Intel Core i7-14700K": 420,
    "Intel Core i9-13900KS": 700, "Intel Core i9-13900K": 590, "Intel Core i7-13700K": 410,
    "Intel Core i7-13700": 380, "Intel Core i5-14600K": 330, "Intel Core i5-13600K": 320,
    "Intel Core i5-13400": 220, "Intel Core i7-12700K": 380, "Intel Core i5-12400": 180,
    "AMD Ryzen 9 7950X3D": 700, "AMD Ryzen 9 7950X": 550, "AMD Ryzen 9 7900X": 430,
    "AMD Ryzen 7 7800X3D": 450, "AMD Ryzen 7 7700X": 330, "AMD Ryzen 5 7600X": 250,
    "AMD Ryzen 5 7600": 220, "AMD Ryzen 7 5800X3D": 360, "AMD Ryzen 7 5800X": 280,
    "AMD Ryzen 7 5700X": 200, "AMD Ryzen 5 5600X": 180, "AMD Ryzen 5 5600": 140,
    "NVIDIA RTX 4090": 1600, "NVIDIA RTX 4080": 1200, "NVIDIA RTX 4070 Ti": 800,
    "NVIDIA RTX 4070": 600, "NVIDIA RTX 4060 Ti 8GB": 400, "NVIDIA RTX 4060": 300,
    "NVIDIA RTX 3090": 1500, "NVIDIA RTX 3080": 700, "NVIDIA RTX 3070": 500,
    "NVIDIA RTX 3060 Ti": 400, "NVIDIA RTX 3060 12GB": 330, "NVIDIA RTX 3050": 250,
    "NVIDIA RTX 2080 Ti": 1200, "NVIDIA GTX 1660 Ti": 280, "NVIDIA GTX 1660 Super": 250,
    "AMD RX 7900 XTX": 1000, "AMD RX 7900 XT": 900, "AMD RX 7800 XT": 500,
    "AMD RX 7700 XT": 450, "AMD RX 7600": 270, "AMD RX 6950 XT": 1100,
    "AMD RX 6900 XT": 1000, "AMD RX 6800 XT": 650, "AMD RX 6700 XT": 480,
    "AMD RX 6600 XT": 380, "AMD RX 6600": 330,
    "AMD Ryzen 7 9800X3D": 480,"AMD Ryzen 9 9950X3D": 700,"AMD Ryzen 9 9950X": 600,"AMD Ryzen 9 9900X": 420,"AMD Ryzen 7 9700X": 330,"AMD Ryzen 5 9600X": 240,"AMD Ryzen 5 9600": 210,"AMD Ryzen 7 8700G": 300,"AMD Ryzen 5 8600G": 220,"AMD Ryzen 5 8400F": 150,"AMD Ryzen 5 5500GT": 130,"AMD Ryzen 5 4500": 90,"Intel Core Ultra 9 285K": 600,"Intel Core Ultra 7 265K": 400,"Intel Core Ultra 5 245K": 300,"Intel Core Ultra 5 225": 220,"Intel Core i5-14400": 200,"Intel Core i3-14100": 130,"Intel Core i7-14700": 380,"Intel Core i9-14900": 500,"NVIDIA RTX 5090": 2900,"NVIDIA RTX 5080": 1650,"NVIDIA RTX 5070 Ti": 1150,"NVIDIA RTX 5070": 780,"NVIDIA RTX 5060 Ti 16GB": 780,"NVIDIA RTX 5060 Ti 8GB": 490,"NVIDIA RTX 5060": 380,"NVIDIA RTX 5050": 310,"AMD RX 9070 XT": 760,"AMD RX 9070": 670,"AMD RX 9070 GRE": 570,"AMD RX 9060 XT 16GB": 500,"AMD RX 9060 XT 8GB": 450,"NVIDIA RTX 4070 Ti Super": 850,"NVIDIA RTX 4070 Super": 620,"NVIDIA RTX 4080 Super": 1100,"AMD RX 7900 GRE": 520,"Intel Arc B580": 260,"Intel Arc B570": 230
};

async function renderPrice(kind, name, stripPrefixes) {
    const nameEl = document.getElementById(`${kind}-price-name`);
    const priceEl = document.getElementById(`${kind}-price`);
    const trendEl = document.getElementById(`${kind}-trend`);
    const link = document.getElementById(`${kind}-buy-link`);
    const clear = () => {
        nameEl.textContent = "—"; priceEl.textContent = "—"; trendEl.textContent = "—";
        priceEl.removeAttribute("title"); link.style.display = "none";
    };
    if (!name) { clear(); return; }

    let info = null;
    try {
        info = await api("prices.php", { query: { name } });
    } catch (e) {
        if (e.offline && componentPrices[name]) info = { price: componentPrices[name], trendPct: null, asOf: null };
        else { clear(); return; }
    }

    nameEl.textContent = stripPrefixes.reduce((s, p) => s.replace(p, ""), name);
    priceEl.textContent = `$${Math.round(info.price)}`;
    if (info.asOf) priceEl.title = `Price recorded on ${info.asOf}`;

    // Trend comes from recorded price history only. With no history, say so instead of guessing.
    const t = info.trendPct;
    if (t === null || t === undefined) {
        trendEl.innerHTML = `<span style="color:var(--text3)">No trend data yet</span>`;
    } else if (t === 0) {
        trendEl.innerHTML = `<span style="color:var(--text3)">No change vs last month</span>`;
    } else {
        const down = t < 0;
        trendEl.innerHTML = `<span style="color:${down ? "var(--green)" : "var(--red)"}">${down ? "↓" : "↑"} ${Math.abs(t).toFixed(1)}% vs last month</span>`;
    }
    link.href = `https://www.amazon.com/s?k=${encodeURIComponent(name)}`;
    link.style.display = "inline-block";
}

function updatePriceInfo() {
    return Promise.all([
        renderPrice("cpu", document.getElementById("cpu").value.trim(), ["Intel Core ", "AMD Ryzen "]),
        renderPrice("gpu", document.getElementById("gpu").value.trim(), ["NVIDIA ", "AMD "])
    ]);
}

// ─── COMPARE HARDWARE ─────────────────────────────────────────────────
let currentCompareTab = "cpu";

function showTab(tab) {
    currentCompareTab = tab;
    ["cpu", "gpu"].forEach(t => document.getElementById(t + "-tab").classList.toggle("active", t === tab));
    document.getElementById("compare1").value = "";
    document.getElementById("compare2").value = "";
    document.getElementById("compare-result").style.display = "none";
    const isCPU = tab === "cpu";
    document.getElementById("compare1").placeholder = isCPU ? "e.g Intel Core i7-12700K" : "e.g NVIDIA RTX 3080";
    document.getElementById("compare2").placeholder = isCPU ? "e.g AMD Ryzen 7 5800X" : "e.g AMD RX 6800 XT";
    setupAutocomplete("compare1", isCPU ? cpuList : gpuList);
    setupAutocomplete("compare2", isCPU ? cpuList : gpuList);
}

function compareHardware() {
    const a = document.getElementById("compare1").value.trim();
    const b = document.getElementById("compare2").value.trim();
    if (!a || !b) { toast("Please enter both items."); return; }
    const isCPU = currentCompareTab === "cpu";
    const scores = isCPU ? cpuScores : gpuScores;
    const specs = isCPU ? hardwareSpecs.cpu : hardwareSpecs.gpu;
    const sA = scores[a], sB = scores[b];
    if (!sA) { toast(`Not found: "${a}"`); return; }
    if (!sB) { toast(`Not found: "${b}"`); return; }
    const specA = specs[a] || (isCPU ? [300,100,8,75,75,75] : [500,200,80,80,80]);
    const specB = specs[b] || (isCPU ? [300,100,8,75,75,75] : [500,200,80,80,80]);
    const pA = Math.max(0, Math.min(100, Math.round(sA * 100)));
    const pB = Math.max(0, Math.min(100, Math.round(sB * 100)));
    const [priceA, tdpA, coresA, gamingA, prodA, multiA] = specA;
    const [priceB, tdpB, coresB, gamingB, prodB, multiB] = specB;
    const valueA = Math.round((pA / priceA) * 100);
    const valueB = Math.round((pB / priceB) * 100);
    const winner = sA > sB ? "left" : sB > sA ? "right" : null;
    const diff = Math.abs(pA - pB);
    const el = document.getElementById("compare-result");
    el.style.display = "block";
    document.querySelector(".fighter-left .fighter-name").textContent = a;
    document.querySelector(".fighter-right .fighter-name").textContent = b;
    document.getElementById("left-perf").textContent = `${pA}/100`;
    document.getElementById("right-perf").textContent = `${pB}/100`;
    document.getElementById("left-value").textContent = valueA > valueB ? "Better" : valueA === valueB ? "Equal" : "Worse";
    document.getElementById("right-value").textContent = valueB > valueA ? "Better" : valueB === valueA ? "Equal" : "Worse";
    document.getElementById("left-power").textContent = `${tdpA}W`;
    document.getElementById("right-power").textContent = `${tdpB}W`;
    animateRadialChart(".left-progress", pA);
    animateRadialChart(".right-progress", pB);
    document.querySelectorAll(".fighter-left .score-text")[0].textContent = pA;
    document.querySelectorAll(".fighter-right .score-text")[0].textContent = pB;
    const leftFighter = document.getElementById("fighter-left");
    const rightFighter = document.getElementById("fighter-right");
    leftFighter.classList.toggle("winner", winner === "left");
    rightFighter.classList.toggle("winner", winner === "right");
    const crown = document.getElementById("winner-crown");
    if (winner) {
        crown.style.display = "block";
        crown.style.transform = winner === "left" ? "translateX(-100px)" : "translateX(100px)";
    } else {
        crown.style.display = "none";
    }
    updateBreakdownBar("gaming", gamingA, gamingB);
    updateBreakdownBar("prod", prodA, prodB);
    updateBreakdownBar("multi", isCPU ? multiA : gamingA, isCPU ? multiB : gamingB);
    generateVerdict(a, b, winner, diff, pA, pB, valueA, valueB, isCPU);
}

function animateRadialChart(selector, percentage) {
    const circle = document.querySelector(selector);
    const circumference = 502.65;
    const clamped = Math.max(0, Math.min(100, percentage));
    const offset = circumference - (clamped / 100) * circumference;
    circle.style.strokeDashoffset = circumference;
    setTimeout(() => { circle.style.strokeDashoffset = offset; }, 100);
}

function updateBreakdownBar(category, valA, valB) {
    const total = valA + valB;
    const percA = total > 0 ? (valA / total) * 50 : 0;
    const percB = total > 0 ? (valB / total) * 50 : 0;
    document.getElementById(`${category}-left`).style.width = `${percA}%`;
    document.getElementById(`${category}-right`).style.width = `${percB}%`;
    const diff = Math.abs(valA - valB);
    const winner = valA > valB ? "← Wins" : valB > valA ? "Wins →" : "Tie";
    const color = valA > valB ? "var(--accent)" : valB > valA ? "var(--green)" : "var(--text3)";
    const diffEl = document.getElementById(`${category}-diff`);
    diffEl.textContent = `${winner} (+${diff}%)`;
    diffEl.style.color = color;
}

function generateVerdict(a, b, winner, diff, pA, pB, valueA, valueB, isCPU) {
    const panel = document.getElementById("verdict-panel");
    let title, text, recommend;
    if (!winner) {
        title = "⚖️ It's a Perfect Tie!";
        text = `Both ${a} and ${b} score exactly ${pA}/100. Performance is identical.`;
        recommend = `Choose based on price, availability, or brand preference.`;
    } else {
        const winnerName = winner === "left" ? a : b;
        const loserName = winner === "left" ? b : a;
        const winnerVal = winner === "left" ? valueA : valueB;
        const loserVal = winner === "left" ? valueB : valueA;
        if (diff >= 30) {
            title = `🔥 ${winnerName} Dominates!`;
            text = `${winnerName} absolutely crushes ${loserName} with a massive ${diff}% performance lead.`;
        } else if (diff >= 15) {
            title = `⚡ ${winnerName} Wins!`;
            text = `${winnerName} outperforms ${loserName} by ${diff}%, offering noticeably better performance.`;
        } else {
            title = `✅ ${winnerName} Edges Ahead`;
            text = `${winnerName} has a slight ${diff}% advantage. Performance is very close.`;
        }
        if (winnerVal > loserVal * 1.2) {
            recommend = `💡 ${winnerName} also offers better value for money!`;
        } else if (loserVal > winnerVal * 1.2) {
            recommend = `💰 However, ${loserName} provides better value per dollar.`;
        } else {
            recommend = `Both offer similar price-to-performance ratios.`;
        }
    }
    panel.innerHTML = `<div class="verdict-title">${title}</div>
        <div class="verdict-text">${text}</div>
        <div class="verdict-recommend">${recommend}</div>`;
}

// ─── RATE MY PC ───────────────────────────────────────────────────────
function ratePC() {
    const cpu = document.getElementById("cpu").value.trim();
    const gpu = document.getElementById("gpu").value.trim();
    const ram = parseInt(document.getElementById("ram").value);
    if (!cpu || !gpu || !ram) { toast("Fill in your specs in the Gaming tab first."); return; }
    const cS = cpuScores[cpu]; if (!cS) { toast(`CPU not found: "${cpu}"`); return; }
    const gS = gpuScores[gpu]; if (!gS) { toast(`GPU not found: "${gpu}"`); return; }
    const ramScore = ram >= 64 ? 1.0 : ram >= 32 ? 0.95 : ram >= 16 ? 0.80 : ram >= 8 ? 0.60 : 0.30;
    const raw = cS * 0.30 + gS * 0.50 + ramScore * 0.20;
    const score = Math.min(Math.round(raw * 100) / 10, 10.0);
    let tier, colour, emoji;
    if (score >= 9.5) { tier = "Absolute Beast"; colour = "#ff4466"; emoji = "🔥"; }
    else if (score >= 8.0) { tier = "High-End"; colour = "var(--accent)"; emoji = "⚡"; }
    else if (score >= 6.5) { tier = "Upper Mid-Range"; colour = "var(--green)"; emoji = "✅"; }
    else if (score >= 5.0) { tier = "Mid-Range"; colour = "var(--yellow)"; emoji = "⚠️"; }
    else if (score >= 3.5) { tier = "Budget"; colour = "#ff9500"; emoji = "📦"; }
    else { tier = "Entry-Level"; colour = "var(--text3)"; emoji = "🥔"; }
    const cPct = Math.round(cS * 100);
    const gPct = Math.round(gS * 100);
    const ramPct = Math.round(ramScore * 100);
    const el = document.getElementById("rating-result");
    el.style.display = "block";
    el.innerHTML = `<div class="rating-score-num" style="color:${colour}">${score.toFixed(1)}<span>/10</span></div>
        <div class="rating-tier-label" style="color:${colour}">${emoji} ${tier}</div>
        <div id="rating-bars">${bar("CPU", cPct, colour)}${bar("GPU", gPct, colour)}${bar("RAM", ramPct, colour)}</div>`;
}

function bar(label, pct, colour) {
    pct = Math.max(0, Math.min(100, Math.round(pct)));
    return `<div class="bar-row"><div class="bar-label"><span>${label}</span><span>${pct}/100</span></div>
        <div class="bar-track"><div class="bar-fill" style="width:${pct}%;background:${colour}"></div></div></div>`;
}

// ─── BOTTLENECK ───────────────────────────────────────────────────────
function checkBottleneck() {
    const cpu = document.getElementById("cpu").value.trim();
    const gpu = document.getElementById("gpu").value.trim();
    if (!cpu || !gpu) { toast("Enter CPU and GPU in the Gaming tab first."); return; }
    const cS = cpuScores[cpu]; if (!cS) { toast(`CPU not found: "${cpu}"`); return; }
    const gS = gpuScores[gpu]; if (!gS) { toast(`GPU not found: "${gpu}"`); return; }
    const diff = Math.abs(cS - gS);
    const bigger = Math.max(cS, gS);
    const pct = Math.round((diff / bigger) * 100);
    let title, desc, recommendation, colour;
    if (pct <= 10) {
        title = "✅ Well Balanced";
        desc = "Your CPU and GPU are perfectly matched.";
        recommendation = "No action needed — both components are working at their best.";
        colour = "var(--green)";
    } else if (cS < gS) {
        colour = pct >= 30 ? "var(--red)" : "var(--yellow)";
        title = `⚠️ CPU Bottleneck (${pct}%)`;
        desc = `Your CPU is ${pct}% slower than what your GPU can use.`;
        recommendation = pct >= 30
            ? `Strong bottleneck. Your GPU is significantly underutilised. A CPU upgrade will unlock more performance.`
            : `Mild bottleneck. Expect minor frame-time spikes in CPU-heavy games. A CPU upgrade would help.`;
    } else {
        colour = pct >= 30 ? "var(--red)" : "var(--yellow)";
        title = `⚠️ GPU Bottleneck (${pct}%)`;
        desc = `Your GPU is ${pct}% slower than your CPU can feed it.`;
        recommendation = pct >= 30
            ? `Strong bottleneck. Your CPU is idling while the GPU works hard. A GPU upgrade will have big gains.`
            : `Mild bottleneck. Upgrading your GPU will give noticeable improvement in graphically intensive games.`;
    }
    const el = document.getElementById("bottleneck-result");
    el.style.display = "block";
    el.innerHTML = `<div class="bottleneck-title" style="color:${colour}">${title}</div>
        <div class="bottleneck-percent" style="color:${colour}">${pct}%</div>
        <div class="bottleneck-desc">${desc}</div>
        <div class="bottleneck-recommendation">${recommendation}</div>`;
}

// ─── PRODUCTIVITY ─────────────────────────────────────────────────────
let activeCategory = "all";

function filterCategory(cat) {
    activeCategory = cat;
    document.querySelectorAll(".category-btn").forEach(b => b.classList.toggle("active", b.dataset.category === cat));
    renderProductivity();
}

function checkProductivity() {
    const cpu = document.getElementById("prod-cpu").value.trim();
    const gpu = document.getElementById("prod-gpu").value.trim();
    const ram = parseInt(document.getElementById("prod-ram").value);
    if (!cpu || !gpu || !ram) { toast("Please fill in all fields."); return; }
    const cS = cpuScores[cpu]; if (!cS) { toast(`CPU not found: "${cpu}"`); return; }
    const gS = gpuScores[gpu]; if (!gS) { toast(`GPU not found: "${gpu}"`); return; }
    window._prodCache = { cS, gS, ram };
    renderProductivity();
}

function renderProductivity() {
    const cache = window._prodCache;
    if (!cache) return;
    const { cS, gS, ram } = cache;
    const apps = activeCategory === "all" ? productivityApps : productivityApps.filter(a => a.category === activeCategory);
    const tbody = document.getElementById("productivity-results");
    tbody.innerHTML = "";
    apps.forEach(app => {
        const wTotal = app.cpuW + app.gpuW;
        const score = wTotal > 0 ? (cS * app.cpuW + gS * app.gpuW) / wTotal : cS;
        const ramOK = ram >= app.ramMin;
        let perf, verdict, colour;
        if (!ramOK) {
            perf = "Not Enough RAM"; verdict = `❌ Needs ${app.ramMin}GB+`; colour = "var(--red)";
        } else if (score >= 0.90) {
            perf = "Excellent"; verdict = "✅ Buttery Smooth"; colour = "var(--green)";
        } else if (score >= 0.70) {
            perf = "Good"; verdict = "✅ Runs Well"; colour = "var(--green)";
        } else if (score >= 0.50) {
            perf = "Fair"; verdict = "⚠️ Some Lag"; colour = "var(--yellow)";
        } else if (score >= 0.35) {
            perf = "Poor"; verdict = "⚠️ Significant Lag"; colour = "var(--yellow)";
        } else {
            perf = "Unusable"; verdict = "❌ Not Recommended"; colour = "var(--red)";
        }
        const row = document.createElement("tr");
        row.innerHTML = `<td>${app.name}</td><td style="color:${colour}">${perf}</td><td style="color:${colour}">${verdict}</td>`;
        tbody.appendChild(row);
    });
    document.getElementById("productivity-table").style.display = "";
}

// ─── PHONE ────────────────────────────────────────────────────────────
const MOBILE_CAP = { low:120, medium:90, high:60, ultra:60 };
const MOBILE_BASE = { low:200, medium:140, high:90, ultra:55 };

function calcMobileFPS(chipScore, ram, demand) {
    const base = MOBILE_BASE[demand] || 100;
    const cap = MOBILE_CAP[demand] || 60;
    const ramMult = ram < 4 ? 0.70 : ram < 6 ? 0.85 : ram < 8 ? 0.95 : 1.0;
    const raw = chipScore * base * ramMult;
    return Math.min(Math.round(raw), cap);
}

function mobileTier(chipScore, fps, demand) {
    if (demand === "ultra" || demand === "high") {
        if (fps >= 60) return "Max Settings";
        if (fps >= 45) return "High";
        if (fps >= 30) return "Medium";
        return "Low";
    }
    if (fps >= 90) return "Ultra";
    if (fps >= 60) return "High";
    if (fps >= 30) return "Medium";
    return "Low";
}

function mobileVerdict(fps) {
    if (fps >= 90) return "Excellent";
    if (fps >= 60) return "Smooth";
    if (fps >= 30) return "Playable";
    return "Struggles";
}

function checkPhone() {
    const chip = document.getElementById("phone-chip").value.trim();
    const ram = parseInt(document.getElementById("phone-ram").value);
    if (!chip || !ram) { toast("Enter chipset and RAM."); return; }
    const cS = phoneChipScores[chip];
    if (!cS) { toast(`Chipset not found: "${chip}"\nPlease select from suggestions.`); return; }
    const status = document.getElementById("phone-ai-status");
    const btn = document.getElementById("check-phone-btn");
    status.style.display = "flex";
    btn.disabled = true;
    btn.textContent = "Calculating...";
    setTimeout(() => {
        const tbody = document.getElementById("phone-results");
        tbody.innerHTML = "";
        mobileGames.forEach(game => {
            const fps = calcMobileFPS(cS, ram, game.demand);
            const settng = mobileTier(cS, fps, game.demand);
            const verd = mobileVerdict(fps);
            const fpsC = fps >= 60 ? "var(--green)" : fps >= 30 ? "var(--yellow)" : "var(--red)";
            const verdC = verd === "Excellent" || verd === "Smooth" ? "var(--green)"
                        : verd === "Struggles" ? "var(--red)" : "var(--yellow)";
            const row = document.createElement("tr");
            row.innerHTML = `<td>${game.name}</td><td style="color:${fpsC}">${fps} FPS</td>
                <td>${settng}</td><td style="color:${verdC}">${verd}</td>`;
            tbody.appendChild(row);
        });
        document.getElementById("phone-table").style.display = "";
        let tier;
        if (cS >= 1.05) tier = "Ultra Flagship (S-Tier)";
        else if (cS >= 0.90) tier = "Flagship";
        else if (cS >= 0.75) tier = "Upper Mid-Range";
        else if (cS >= 0.55) tier = "Mid-Range";
        else if (cS >= 0.38) tier = "Budget";
        else tier = "Entry-Level";
        const card = document.getElementById("phone-tier-result");
        card.style.display = "block";
        card.innerHTML = `<div class="phone-tier-label">📱 Device Tier</div>
            <div class="phone-tier-value">${tier}</div>
            <div class="phone-tier-sub">${chip} · ${ram}GB RAM</div>`;
        status.style.display = "none";
        btn.disabled = false;
        btn.textContent = "⚡ CHECK PERFORMANCE";
    }, 300);
}

// ─── POWER CALCULATOR ────────────────────────────────────────────────
function updatePower() {
    const cpu = document.getElementById("cpu").value.trim();
    const gpu = document.getElementById("gpu").value.trim();
    const psu = parseInt(document.getElementById("psu").value);
    const widget = document.getElementById("power-widget");
    const usage  = document.getElementById("power-usage");
    if (!psu) { widget.style.display = "none"; return; }

    const cpuSpec = hardwareSpecs.cpu[cpu];
    const gpuSpec = hardwareSpecs.gpu[gpu];
    const cpuTDP  = cpuSpec ? cpuSpec[1] : 95;
    const gpuTDP  = gpuSpec ? gpuSpec[1] : 150;
    const systemBase = 80; // motherboard, RAM, drives, fans
    const totalDraw   = cpuTDP + gpuTDP + systemBase;
    const headroom    = psu - totalDraw;
    const pct         = Math.min(Math.round((totalDraw / psu) * 100), 100);
    const barColor    = pct >= 90 ? "var(--red)" : pct >= 70 ? "var(--yellow)" : "var(--green)";
    const status      = pct >= 90 ? "⚠️ Dangerously close to PSU limit!" 
                      : pct >= 70 ? "⚡ Adequate — not much headroom"
                      : "✅ PSU has plenty of headroom";

    widget.style.display = "block";
    usage.innerHTML = `
        <div style="display:flex;justify-content:space-between;margin-bottom:6px">
            <span style="color:var(--text2)">Estimated draw: <strong style="color:var(--text)">${totalDraw}W</strong></span>
            <span style="color:var(--text2)">PSU: <strong style="color:var(--accent)">${psu}W</strong></span>
        </div>
        <div style="background:var(--bg);border-radius:4px;height:8px;overflow:hidden;margin-bottom:8px">
            <div style="width:${pct}%;height:100%;background:${barColor};border-radius:4px;transition:width 0.5s ease"></div>
        </div>
        <div style="font-size:12px;color:var(--text3)">${status} &nbsp;·&nbsp; ${headroom > 0 ? headroom + "W free" : "Upgrade your PSU!"}</div>
    `;
}

// ─── UPGRADE RECOMMENDATIONS ──────────────────────────────────────────
function showUpgradeRecommendations(cpu, gpu, ram, cScore, gScore) {
    const rec   = document.getElementById("upgrade-rec");
    const cont  = document.getElementById("upgrade-rec-content");
    const items = [];

    const diff = Math.abs(cScore - gScore);
    const pct  = Math.round((diff / Math.max(cScore, gScore)) * 100);

    // Bottleneck-based recs
    if (pct >= 20 && cScore < gScore) {
        const suggestions = cpuList.filter(c => (cpuScores[c] || 0) > cScore && (cpuScores[c] || 0) <= cScore + 0.3).slice(0, 3);
        items.push({
            icon: "🖥️", color: "var(--yellow)",
            title: "CPU is bottlenecking your GPU",
            body: `Your CPU is ${pct}% behind your GPU. Consider upgrading to: <strong>${suggestions.join(", ") || "a higher-tier CPU"}</strong>`
        });
    }
    if (pct >= 20 && gScore < cScore) {
        const suggestions = gpuList.filter(g => (gpuScores[g] || 0) > gScore && (gpuScores[g] || 0) <= gScore + 0.3).slice(0, 3);
        items.push({
            icon: "🎮", color: "var(--yellow)",
            title: "GPU is bottlenecking your CPU",
            body: `Your GPU is ${pct}% behind your CPU. Consider upgrading to: <strong>${suggestions.join(", ") || "a higher-tier GPU"}</strong>`
        });
    }

    // RAM recs
    if (ram < 16) {
        items.push({
            icon: "💾", color: "var(--red)",
            title: "RAM is too low",
            body: `You only have ${ram}GB RAM. Most modern games need 16GB minimum. Upgrading to 16GB will significantly improve performance.`
        });
    } else if (ram < 32) {
        items.push({
            icon: "💾", color: "var(--text3)",
            title: "Consider more RAM for future-proofing",
            body: `16GB is fine for now, but 32GB will help with heavy multitasking, streaming while gaming, and newer titles.`
        });
    }

    // Low-end GPU rec
    if (gScore < 0.5) {
        items.push({
            icon: "⚡", color: "var(--red)",
            title: "GPU is entry-level",
            body: `Your GPU will struggle with most modern games at medium settings. The <strong>RTX 3060</strong> or <strong>RX 6600 XT</strong> are great mid-range upgrades.`
        });
    }

    // Good build compliment
    if (items.length === 0) {
        items.push({
            icon: "✅", color: "var(--green)",
            title: "Your build is well balanced!",
            body: `No major bottlenecks detected. Your CPU, GPU and RAM work well together.`
        });
    }

    cont.innerHTML = items.map(item => `
        <div class="upgrade-item">
            <div class="upgrade-icon">${item.icon}</div>
            <div class="upgrade-body">
                <div class="upgrade-title" style="color:${item.color}">${item.title}</div>
                <div class="upgrade-text">${item.body}</div>
            </div>
        </div>
    `).join("");

    rec.style.display = "block";
}

// ─── THEME ────────────────────────────────────────────────────────────
function toggleTheme() {
    document.body.classList.toggle("light");
    const isLight = document.body.classList.contains("light");
    document.getElementById("theme-btn").textContent = isLight ? "🌙 Dark" : "☀️ Light";
    try { localStorage.setItem("speccheck-theme", isLight ? "light" : "dark"); } catch (e) { /* ignore */ }
    drawHistoryChart();
}

// ─── INIT ─────────────────────────────────────────────────────────────
function populateGamesTable() {
    const tbody = document.getElementById("games-tbody");
    tbody.innerHTML = "";
    gamesList.forEach(game => {
        const row = document.createElement("tr");
        if (!game.visible) row.style.display = "none";
        row.innerHTML = `<td>${esc(game.name)}</td><td>—</td><td>—</td><td>—</td>`;
        tbody.appendChild(row);
    });
    const hiddenCount = gamesList.filter(g => !g.visible).length;
    document.getElementById("show-all-btn").textContent = `Show All Games (+${hiddenCount} more)`;
}

(function() {
    try {
        if (localStorage.getItem("speccheck-theme") === "light") {
            document.body.classList.add("light");
            document.getElementById("theme-btn").textContent = "🌙 Dark";
        }
    } catch (e) { /* storage blocked */ }

    // Render immediately from the built-in tables…
    populateGamesTable();
    setupAutocomplete("cpu", cpuList);
    setupAutocomplete("gpu", gpuList);
    setupAutocomplete("prod-cpu", cpuList);
    setupAutocomplete("prod-gpu", gpuList);
    setupAutocomplete("phone-chip", phoneChipList);
    showTab("cpu");

    // …then refresh from the database (if the backend is there), load history, apply share links.
    loadCatalog().finally(() => {
        loadHistory();
        loadSharedBuild();
    });

    let resizeTimer;
    window.addEventListener("resize", () => { clearTimeout(resizeTimer); resizeTimer = setTimeout(drawHistoryChart, 150); });
})();

// ─── LIVE BACKGROUND ──────────────────────────────────────────────────
(function initBackground() {
    if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const canvas = document.createElement("canvas");
    canvas.id = "bg-canvas";
    canvas.setAttribute("aria-hidden", "true");
    document.body.prepend(canvas);
    const ctx = canvas.getContext("2d");
    let w = 0, h = 0, dots = [], raf = null;
    const mouse = { x: -9999, y: -9999 };

    function resize() {
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        w = window.innerWidth; h = window.innerHeight;
        canvas.width = w * dpr; canvas.height = h * dpr;
        canvas.style.width = w + "px"; canvas.style.height = h + "px";
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        const count = Math.min(90, Math.floor((w * h) / 18000));
        dots = Array.from({ length: count }, () => ({
            x: Math.random() * w, y: Math.random() * h,
            vx: (Math.random() - 0.5) * 0.35, vy: (Math.random() - 0.5) * 0.35,
            r: Math.random() * 1.5 + 0.6
        }));
    }

    function frame() {
        ctx.clearRect(0, 0, w, h);
        for (const d of dots) {
            d.x += d.vx; d.y += d.vy;
            if (d.x < 0 || d.x > w) d.vx *= -1;
            if (d.y < 0 || d.y > h) d.vy *= -1;
            // gentle push away from the cursor
            const mx = d.x - mouse.x, my = d.y - mouse.y, md = mx * mx + my * my;
            if (md < 14000) { d.x += mx * 0.002; d.y += my * 0.002; }
            ctx.beginPath();
            ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2);
            ctx.fillStyle = "rgba(0, 212, 255, 0.55)";
            ctx.fill();
        }
        for (let i = 0; i < dots.length; i++) {
            for (let j = i + 1; j < dots.length; j++) {
                const dx = dots[i].x - dots[j].x, dy = dots[i].y - dots[j].y;
                const dist = dx * dx + dy * dy;
                if (dist < 15000) {
                    ctx.strokeStyle = `rgba(0, 212, 255, ${0.16 * (1 - dist / 15000)})`;
                    ctx.lineWidth = 1;
                    ctx.beginPath();
                    ctx.moveTo(dots[i].x, dots[i].y);
                    ctx.lineTo(dots[j].x, dots[j].y);
                    ctx.stroke();
                }
            }
        }
        raf = requestAnimationFrame(frame);
    }

    function start() { if (!raf) raf = requestAnimationFrame(frame); }
    function stop() { if (raf) { cancelAnimationFrame(raf); raf = null; } }

    window.addEventListener("resize", resize);
    window.addEventListener("mousemove", e => { mouse.x = e.clientX; mouse.y = e.clientY; });
    document.addEventListener("visibilitychange", () => document.hidden ? stop() : start());
    resize(); start();
})();
