const sectionIds = ['#intro', '#about', '#skills', '#projects', '#contact'];
const sections = sectionIds.map((id) => document.querySelector(id));
const navItems = sectionIds.map((id) =>
  document.querySelector(`[href="${id}"]`),
);

const visibleSections = sectionIds.map(() => false);
let activeNavItem = navItems[0];

const options = {
  rootMargin: '-20% 0px 0px 0px',
  threshold: [0, 0.98], // root 영역에서 관찰 대상의 가시성이 0%, 98% 일때 콜백함수 실행
};
// observer 생성
const observer = new IntersectionObserver(observerCallback, options);
// 모든 섹션들을 관찰 대상으로 등록
sections.forEach((section) => observer.observe(section));

// 요청한 양(threshold)만큼 root와 교차할 때 또는 observe()로 등록될 때 콜백함수 실행
function observerCallback(entries) {
  // entries: 0% 또는 98%을 가시성을 만족한 관찰 대상의 교차 변화 정보를 갖고 있는 객체 목록
  let selectLastOne;
  entries.forEach((entry) => {
    const index = sectionIds.indexOf(`#${entry.target.id}`);
    // entry.isIntersecting: 관찰 대상이 교차 상태인지 아닌지 반환
    visibleSections[index] = entry.isIntersecting;
    selectLastOne =
      index === sectionIds.length - 1 &&
      entry.isIntersecting &&
      entry.intersectionRatio >= 0.95;
  });

  // entry 중 마지막 섹션이 contact면 contact 메뉴 활성화
  // 아니면, visibleSections 배열 중 true인 섹션 중 첫번째 섹션의 메뉴 활성화
  const navIndex = selectLastOne
    ? sectionIds.length - 1
    : findFirstIntersecting(visibleSections);
  // 메뉴 스타일 적용
  selectNavItem(navIndex);
}

function findFirstIntersecting(intersections) {
  const index = intersections.indexOf(true);
  return index >= 0 ? index : 0;
}

function selectNavItem(index) {
  const navItem = navItems[index];
  if (!navItem) return;

  activeNavItem.classList.remove('active');
  activeNavItem = navItem;
  activeNavItem.classList.add('active');
}
