let currentEra = 'main';
let selectedCategories = {
    past: 'fruit',
    present: 'fruit',
    future: 'fruit'
};
let isBoxHovered = false;

document.addEventListener("DOMContentLoaded", starFn);

function starFn() {
    console.log("모든 돔 구조가 로드 되었습니다.");

    let menu = document.querySelectorAll("nav a");

    let contents = document.querySelectorAll(".cover-section2");
    let sections = document.querySelectorAll("section");

    let scrollPos = 0;
    let targetScrollPos;
    let nowScroll = scrollY;

    let scrollAni;

    window.addEventListener("scroll", scrollFn);

    function scrollFn() {
        nowScrollPos = scrollY;
        scrollPos = nowScrollPos;
        updateEra();
    }

    for (let i = 0; i < menu.length; i++) {
        menu[i].addEventListener("click",
            function () {
                let index = this.getAttribute("clickNum");
                console.log(index);

                targetScrollPos = contents[index].offsetTop;
                console.log(targetScrollPos);

                scrollAni = requestAnimationFrame(moveTo);
            }
        );
    }

    function moveTo() {
        scrollPos += (targetScrollPos - nowScrollPos) * 0.05;
        window.scroll(0, scrollPos);

        if (Math.abs(targetScrollPos - nowScrollPos) <= 1) {
            window.scroll(0, targetScrollPos);
            cancelAnimationFrame(scrollAni);
        }
        else {
            scrollAni = requestAnimationFrame(moveTo);
        }
    }

    function updateEra() {
        let scrollMiddle = window.scrollY + window.innerHeight / 2;
        let oldEra = currentEra;
        for (let i = 0; i < sections.length; i++) {
            let section = sections[i];
            let top = section.offsetTop;
            let bottom = top + section.offsetHeight;
            if (scrollMiddle >= top && scrollMiddle < bottom) {
                let era = section.getAttribute("data-era");
                if (era) {
                    currentEra = era;
                }
                break;
            }
        }

       
        let mapContainer = document.querySelector(".fixed-map-container");
        if (mapContainer) {
            if (currentEra === 'main' || currentEra === 'last') {
                mapContainer.style.zIndex = "1";
                mapContainer.style.opacity = "0.15"; 
            } else {
                mapContainer.style.zIndex = "3";
                mapContainer.style.opacity = "1"; 
            }
        }

        if (currentEra !== oldEra) {
            updateInfoOverlays();
        }
    }


    updateEra();


    let radioButtons = document.querySelectorAll(".cat-btn-act");
    radioButtons.forEach(radio => {
      
        if (radio.checked) {
            let section = radio.closest("section");
            let era = section.getAttribute("data-era");
            if (era && selectedCategories.hasOwnProperty(era)) {
                selectedCategories[era] = radio.value;
            }
        }

        radio.addEventListener("change", function () {
            let section = this.closest("section");
            let era = section.getAttribute("data-era");
            if (era && selectedCategories.hasOwnProperty(era)) {
                selectedCategories[era] = this.value;
                updateInfoOverlays();
            }
        });
    });

    updateInfoOverlays();

    let cards = document.querySelectorAll(".card");
    cards.forEach(card => {
        card.addEventListener("click", function (e) {
            
            if (e.target.closest(".card-detail")) {
                return;
            }

            let detail = this.querySelector(".card-detail");
            if (detail) {
                
                document.querySelectorAll(".card-detail").forEach(d => {
                    if (d !== detail) {
                        d.classList.remove("show");
                        d.closest(".card").classList.remove("active");
                    }
                });

                detail.classList.toggle("show");
                this.classList.toggle("active");
            }
        });
    });

    updateSeoulTemperature();
}

function updateInfoOverlays() {
    let container = document.getElementById("map-overlay-container");
    if (!container) return;

    let era = currentEra;
    let category = selectedCategories[era] || 'fruit';

    const boxData = {
        past: {
            fruit: [
                {
                    title: "대구 사과 ↗",
                    content: "과거 대구, 경북 지역은 서늘한 기후와 풍부한 일조량을 갖추어 사과 재배의 최대 주산지이자 상징적인 곳이었다.",
                    style: "right: 5%; top: 42%;",
                    link: "https://youtu.be/dSH0lIUaScA?si=FnXpQzMHYiq3jYnS"
                },
                {
                    title: "감귤 ↗",
                    content: "겨울이 온화한 제주도만이 감귤 재배의 유일한 적지였기 때문에, 당시 감귤은 제주도에서만 생산되는 독점적 특산물이었다.",
                    style: "left: 2%; top: 65%;",
                    link: "https://youtu.be/UELi7UHpeKU?si=m95Bbk6gfvKVBydH"
                }
            ],
            vegetable: [
                {
                    title: "고랭지 농업 ↗",
                    content: "여름철 기온이 서늘한 강원도 평창, 대관령 등 산간지역에서 고랭지 배추와 무가 안정적으로 대량 재배되었다.",
                    style: "right: 20%; top: 22%;",
                    link: "https://youtu.be/75CBheGKomA?si=F2ikRC9ppF4uUcU6"
                },
                {
                    title: "안정적인 쌀 농사 ↗",
                    content: "한반도 전역의 기온이 벼 생육 적온에 잘 맞아 전국적으로 안정적인 주산지를 형성했다.",
                    style: "left: 5%; top: 46%;",
                    link: "https://youtu.be/oIcwjNe1ZWk?si=el-c3NeXAoHRuIKg"
                }
            ],
            tropical: [
                {
                    title: "수입",
                    content: "국내 재배가 없어서 전량 수입에 의존하던 시기입니다.",
                    style: "left: 10%; top: 38%;",
                    
                }
            ]
        },
        present: {
            fruit: [
                {
                    title: "사과의 대이동 ↗",
                    content: "대구에서 재배되던 사과는 이제 충북과 충주를 넘어 강원도 정선, 양구, 양양이 새로운 사과 주산지로 급부상했다.",
                    style: "right: 20%; top: 22%;",
                    link: "https://youtu.be/2Myzcdfzj_k?si=0C3pi_qsFNBor0rJ"
                },
                {
                    title: "내륙으로 온 감귤 ↗",
                    content: "제주도에서만 자라던 감귤이 전남, 고흥, 완도, 경남 거제 등 남해안 내륙을 넘어 시설 재배를 통해 충청도 지역까지 진출하기 시작했다.",
                    style: "left: 5%; top: 62%;",
                    link: "https://youtu.be/JIWlmtABsWU?si=p7FK70RX9rMuaUT9"
                }
            ],
            vegetable: [
                {
                    title: "주산지 경계의 변화 ↗",
                    content: "기후 변화와 지구온난화 본격화로 기존 채소 및 식량 작물의 주산지 경계가 허물어지는 대전환 시기가 되었다.",
                    style: "right: 5%; top: 30%;",
                    link: "https://youtu.be/xNWYBUeT0uA?si=A9Rn1Ad3jsd0hL0L"
                }
            ],
            tropical: [
                {
                    title: "아열대 작물 상륙 ↗",
                    content: "제주와 남해안 일대 중심으로 애플망고, 패션후르츠, 파파야 등 아열대 과일 및 채소의 노지 재배가 시작되었다.",
                    style: "left: 2%; top: 65%;",
                    link: "https://youtu.be/QlODk5QJ95U?si=dAfyxkWFCB8XZYCY"
                }
            ]
        },
        future: {
            fruit: [
                {
                    title: "사과·배·복숭아의 고립 ↗",
                    content: "2070년대가 되면 사과, 배, 복숭아는 남한 땅에서 거의 자랄 수 없게 되며, 오직 강원도 산간 지대 일부에서 소량 재배가 가능해진다.",
                    style: "right: 20%; top: 22%;",
                    link: "https://youtu.be/UR6VmAJohaM?si=dcvDSsRkEVPoQds6"
                },
                {
                    title: "감귤·단감",
                    content: "재배 한계선이 강원도 해안가 및 중부 내륙 전역으로 확대된다.",
                    style: "left: 5%; top: 48%;",
                    
                }
            ],
            vegetable: [
                {
                    title: "식량 위기 ↗",
                    content: "기온 상승으로 강원도 배추밭은 완전 소멸하고, 쌀은 고온으로 알곡이 차지 않아 생산성 8% 이상이 급감할 것으로 전망된다.",
                    style: "right: 20%; top: 22%;",
                    link: "https://youtu.be/IA54aKU8Srs?si=P_6chty23sha4bAt"
                }
            ],
            tropical: [
                {
                    title: "남한 전역의 아열대화 ↗",
                    content: "머지 않은 미래에는 외래종이었던 망고, 패션 후르츠, 파파야 같은 열대과일들이 국내 과수산업의 중심축을 담당하며 새로운 주류로 전통 특산물들의 자리를 완전히 대체할 것이다.",
                    style: "left: 5%; top: 55%;",
                    link: "https://youtu.be/myPddVIJfxU?si=wAW5xI4CVEc18iHD"
                }
            ]
        }
    };


    container.innerHTML = "";

    if (boxData[era] && boxData[era][category]) {
        boxData[era][category].forEach(box => {
            let boxElement = document.createElement("div");
            boxElement.className = "map-info-box";
            boxElement.style.cssText = box.style;

            if (box.content) {
                boxElement.innerHTML = `
                    <div class="map-info-box-header">
                        <span>${box.title}</span>
                    </div>
                    <div class="map-info-box-content">
                        ${box.content}
                    </div>
                `;
            } else {
                boxElement.innerHTML = `
                    <div class="map-info-box-header" style="margin-bottom: 0;">
                        <span>${box.title}</span>
                    </div>
                `;
               
            }

            boxElement.addEventListener("mouseenter", function () {
                isBoxHovered = true;
            });
            boxElement.addEventListener("mouseleave", function () {
                isBoxHovered = false;
            });

            if (box.link) {
                boxElement.style.cursor = "pointer";
                boxElement.addEventListener("click", function () {
                    window.open(box.link, "_blank");
                });
            }

            container.appendChild(boxElement);
        });
    }
}

function updateSeoulTemperature() {
    fetch("https://api.open-meteo.com/v1/forecast?latitude=37.5665&longitude=126.9780&current_weather=true")
        .then(response => response.json())
        .then(data => {
            if (data && data.current_weather && data.current_weather.temperature !== undefined) {
                let temp = Math.round(data.current_weather.temperature);
                let tempElement = document.getElementById("seoul-temp");
                if (tempElement) {
                    tempElement.innerText = temp + "°C";
                }
            }
        })
        .catch(error => {
            console.error("Seoul temperature fetch failed:", error);
        });
}

// ==========================================
// p5.js Map Implementation
// ==========================================
let dots = [];
let targetColor;
let currentColor;
let targetFillRatio = 0.9;
let currentFillRatio = 0.9;

function setup() {
    let canvas = createCanvas(600, 900);
    canvas.parent('map-graphic');

    let pg = createGraphics(600, 900);
    pg.pixelDensity(1);

    pg.background(0);
    pg.fill(255);
    pg.noStroke();

    pg.push();
    pg.translate(-65, 0);
    pg.scale(1.5);

    pg.beginShape();
    pg.vertex(160, 100);
    pg.vertex(170, 90);
    pg.vertex(190, 90);
    pg.vertex(210, 100);
    pg.vertex(230, 90);
    pg.vertex(240, 110);
    pg.vertex(260, 140);
    pg.vertex(270, 160);
    pg.vertex(290, 190);
    pg.vertex(310, 230);
    pg.vertex(330, 270);
    pg.vertex(320, 330);
    pg.vertex(300, 370);
    pg.vertex(280, 390);
    pg.vertex(260, 400);
    pg.vertex(250, 410);
    pg.vertex(230, 410);
    pg.vertex(200, 420);
    pg.vertex(160, 430);
    pg.vertex(150, 410);
    pg.vertex(130, 420);
    pg.vertex(140, 350);
    pg.vertex(120, 300);
    pg.vertex(130, 270);
    pg.vertex(120, 250);
    pg.vertex(80, 220);
    pg.vertex(110, 190);
    pg.vertex(130, 180);
    pg.vertex(140, 190);
    pg.vertex(130, 160);
    pg.vertex(120, 140);
    pg.vertex(110, 130);
    pg.vertex(140, 120);
    pg.endShape(CLOSE);

    // 제주도
    pg.beginShape();
    pg.vertex(80, 460);
    pg.vertex(120, 450);
    pg.vertex(140, 470);
    pg.vertex(100, 480);
    pg.endShape(CLOSE);

    // 울릉도
    pg.beginShape();
    pg.vertex(350, 140);
    pg.vertex(370, 130);
    pg.vertex(380, 150);
    pg.vertex(360, 160);
    pg.endShape(CLOSE);

    // 독도
    pg.beginShape();
    pg.vertex(395, 145);
    pg.vertex(405, 145);
    pg.vertex(405, 155);
    pg.vertex(395, 155);
    pg.endShape(CLOSE);

    pg.pop();

    pg.loadPixels();

    let step = 8; 
    for (let y = 0; y < height; y += step) {
        for (let x = 0; x < width; x += step) {
            let index = (x + y * width) * 4;
            if (pg.pixels[index] > 100) {
                dots.push({
                    x: x,
                    y: y,
                    size: 4.5, 
                    threshold: random(1)
                });
            }
        }
    }

    currentColor = color('#ff5555');
    targetColor = color('#ff5555');
}

function draw() {
    clear();

    if (currentEra === 'past') {
        targetColor = color('#ff2222');
    } else if (currentEra === 'present') {
        targetColor = color('#cc0000');
    } else if (currentEra === 'future') {
        targetColor = color('#b30000'); 
    } else {
        targetColor = color('#ff5555');
    }

    currentColor = lerpColor(currentColor, targetColor, 0.08);

    let activeCategory = selectedCategories[currentEra] || 'fruit';

    const gaust = (xv, yv, cx, cy, r) => {
        let dx = xv - cx;
        let dy = yv - cy;
        return Math.exp(-(dx * dx + dy * dy) / (r * r));
    };

    const lerpVal = (a, b, t) => a + (b - a) * t;

    for (let i = 0; i < dots.length; i++) {
        let d = dots[i];

        let xv = d.x / 1.5 + 65;
        let yv = d.y / 1.5;

        let w_gangwon = gaust(xv, yv, 240, 150, 65);
        let w_chungcheong = gaust(xv, yv, 170, 255, 60);
        let w_jeolla = gaust(xv, yv, 150, 350, 70);
        let w_daegu = gaust(xv, yv, 245, 340, 45);
        let w_jeju = (yv >= 440) ? 1.0 : gaust(xv, yv, 110, 465, 30);
        let w_namhaean = Math.max(gaust(xv, yv, 150, 410, 60), gaust(xv, yv, 250, 400, 60));

        let shouldFill = false;

        if (currentEra === 'past') {
            if (activeCategory === 'fruit') {
                shouldFill = (w_daegu > 0.38 || yv >= 440);
            } else if (activeCategory === 'vegetable') {
                shouldFill = true;
            } else if (activeCategory === 'tropical') {
                shouldFill = false;
            }
        } else if (currentEra === 'present') {
            if (activeCategory === 'fruit') {
                shouldFill = (w_gangwon > 0.38 || w_chungcheong > 0.38 || yv >= 440 || w_namhaean > 0.45);
            } else if (activeCategory === 'vegetable') {
                let w_rice = Math.max(w_chungcheong, w_jeolla);
                shouldFill = (w_rice > 0.45) || (d.threshold < 0.08);
            } else if (activeCategory === 'tropical') {
                shouldFill = (yv >= 440 || w_namhaean > 0.45);
            }
        } else if (currentEra === 'future') {
            if (activeCategory === 'fruit') {
                shouldFill = (w_gangwon > 0.38);
            } else if (activeCategory === 'vegetable') {
                shouldFill = (w_gangwon > 0.38) || (d.threshold < 0.12);
            } else if (activeCategory === 'tropical') {
                shouldFill = !(w_gangwon > 0.38);
            }
        } else {
            shouldFill = (d.threshold < 0.9);
        }

        if (shouldFill) {
            fill(currentColor);
            noStroke();
            circle(d.x, d.y, d.size);
        } else {
            noFill();
            stroke(currentColor);
            strokeWeight(0.9);
            circle(d.x, d.y, d.size);
        }
    }
}

