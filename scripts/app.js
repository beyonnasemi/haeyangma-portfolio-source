"use strict";

// 프로젝트 내용은 이 목록에서만 수정한다.
// 한 카드의 description, image, url을 모두 채우면 '준비 중' 카드가 공개 카드로 바뀐다.
const projects = [
  { title: "뉴스 자동화 알림", description: "", image: "", url: "" },
  { title: "일정공부 앱", description: "", image: "", url: "" },
  { title: "MCP", description: "", image: "", url: "" },
  { title: "API 앱", description: "", image: "", url: "" },
  { title: "쇼츠", description: "", image: "", url: "" },
];

function safeUrl(value) {
  if (typeof value !== "string" || !value.trim()) return null;

  try {
    const url = new URL(value, document.baseURI);
    return ["http:", "https:", "file:"].includes(url.protocol) ? url.href : null;
  } catch {
    return null;
  }
}

function createCard(project, index) {
  const description = project.description.trim();
  const imageUrl = safeUrl(project.image);
  const linkUrl = safeUrl(project.url);
  const published = Boolean(description && imageUrl && linkUrl);

  const card = document.createElement("article");
  card.className = "project-card";

  const top = document.createElement("div");
  top.className = "card-top";

  const number = document.createElement("p");
  number.className = "card-number";
  number.textContent = String(index + 1).padStart(2, "0");

  const status = document.createElement("span");
  status.className = "status";
  status.textContent = published ? "공개" : "준비 중";
  top.append(number, status);

  const visual = document.createElement("div");
  visual.className = "card-visual";
  if (published) {
    const image = document.createElement("img");
    image.src = imageUrl;
    image.alt = `${project.title} 화면`;
    visual.append(image);
  } else {
    visual.setAttribute("aria-hidden", "true");
  }

  const title = document.createElement("h3");
  title.textContent = project.title;
  card.append(top, visual, title);

  if (published) {
    const summary = document.createElement("p");
    summary.className = "card-description";
    summary.textContent = description;

    const link = document.createElement("a");
    link.className = "card-link";
    link.href = linkUrl;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    link.textContent = "보러 가기 ↗";

    card.append(summary, link);
  }

  return { card, published };
}

const grid = document.getElementById("project-grid");
const counter = document.getElementById("project-count");
const fragment = document.createDocumentFragment();
let publishedCount = 0;

projects.forEach((project, index) => {
  const result = createCard(project, index);
  fragment.append(result.card);
  if (result.published) publishedCount += 1;
});

grid.append(fragment);
counter.textContent = `${String(projects.length).padStart(2, "0")} / ${publishedCount ? `${publishedCount}개 공개` : "준비 중"}`;

if ("serviceWorker" in navigator && location.protocol !== "file:") {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("./sw.js", { scope: "./" })
      .catch((error) => console.warn("오프라인 기능을 시작하지 못했습니다.", error));
  });
}
