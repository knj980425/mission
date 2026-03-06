// =============================================
// Phase 1: DOM 선택 + 내용 변경
// =============================================

// 미션 ① app-title 텍스트 바꾸기
// 힌트: document.getElementById('app-title')로 선택 후 .textContent 사용
// 여기에 코드를 작성하세요 ↓

// 미션 ② app-subtitle 텍스트 바꾸기

// 미션 ③ remaining-count 숫자를 3으로 바꾸기

// 미션 ④ todo-list 요소를 콘솔에 출력하기
// 힌트: console.log()를 사용하세요
const appTitle = document.getElementById("app-title");

appTitle.textContent = "나만의 Todo 앱";

const appSubtitle = document.getElementById("app-subtitle");

appSubtitle.textContent = "오늘 저녁 뭐먹지...";

const remaining = document.getElementById("remaining-count");

remaining.textContent = "3";

const todoList = document.querySelector(".todo-list");

console.log(todoList);
