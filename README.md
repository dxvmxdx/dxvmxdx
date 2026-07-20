# portfolio

개인 포트폴리오 사이트

## 기억하고 싶은 코드

### 1. 속성 `aria-label`과 `title`

- `aria-label`  
  요소에 레이블할 수 있는 텍스트가 표기 가능하지 않은 경우 사용할 수 있다.

  ```html
  <button aria-label="Close" onclick="myDialog.close()">
    <svg
      aria-hidden="true"
      focusable="false"
      width="17"
      height="17"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="m.967 14.217 5.8-5.906-5.765-5.89L3.094.26l5.783 5.888L14.66.26l2.092 2.162-5.766 5.889 5.801 5.906-2.092 2.162-5.818-5.924-5.818 5.924-2.092-2.162Z"
        fill="#000"
      />
    </svg>
  </button>
  ```

- `title`  
  요소와 관련된 추가 정보를 제공하는 텍스트를 나타낸다.

  ```html
  <p>
    Use the <code>title</code> attribute on an <code>iframe</code> to clearly
    identify the content of the <code>iframe</code> to screen readers.
  </p>

  <iframe
    title="Wikipedia page for the HTML language"
    src="https://en.m.wikipedia.org/wiki/HTML"
  ></iframe>
  <iframe
    title="Wikipedia page for the CSS language"
    src="https://en.m.wikipedia.org/wiki/CSS"
  ></iframe>
  ```

  ```html
  <button title="홈페이지 메인화면으로 이동합니다.">홈으로</button>
  ```

<br>

### 2. 0 vs none

`border: 0;`은 `border-width: 0;`  
`border: none;`은 `border-width: medium;`
으로 차이가 있다.

<br>

### 3. data URL

`data:[<mediatype>][;base64],<data>`

```css
background-image: url('data:image/svg+xml;utf8,<svg></svg>');
```

<br>

### 4. Intersection Observer API

상위 요소 또는 최상위 문서의 viewport와 대상 요소 사이의 변화를 비동기적으로 관찰할 수 있는 수단을 제공한다.

```js
const options = {
  root: document.querySelector('#scrollArea'),
  rootMargin: '0px',
  threshold: 1.0,
};

// observer 생성
const observer = new IntersectionObserver(callback, options);

// target 요소 등록
const target = document.querySelector('#listItem');
observer.observe(target);

const callback = (entries, observer) => {
  entries.forEach((entry) => {
    // 각 엔트리는 관찰된 하나의 교차 변화을 설명한다.
    // 대상 요소:
    //   entry.boundingClientRect
    //   entry.intersectionRatio
    //   entry.intersectionRect
    //   entry.isIntersecting
    //   entry.rootBounds
    //   entry.target
    //   entry.time
  });
};
```
