// 부드럽게 페이지 이동
function goToPage(page) {
  window.location.href = page;
}

// 스크롤 시 fade 효과
window.addEventListener("scroll", () => {
  const fades = document.querySelectorAll(".fade");
  fades.forEach(el => {
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight - 100) {
      el.classList.add("visible");
    }
  });
});