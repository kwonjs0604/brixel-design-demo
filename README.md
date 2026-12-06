# BRIXEL 디자인 시스템 데모

리디자인 방향을 보기 위한 정적 데모입니다. 실제 서비스와 연결되어 있지 않습니다.

- [메인](https://kwonjs0604.github.io/brixel-design-demo/)
- [상품 상세](https://kwonjs0604.github.io/brixel-design-demo/product.html)
- [콘솔](https://kwonjs0604.github.io/brixel-design-demo/console.html) · [서버 상세](https://kwonjs0604.github.io/brixel-design-demo/console.html#server)
- [디자인 토큰·컴포넌트](https://kwonjs0604.github.io/brixel-design-demo/design-system.html)

`?theme=dark` 또는 `?theme=light`를 붙이면 테마를 고정해서 볼 수 있습니다.

## 디자인 시스템 v2 (2026-12-06)

- **규칙 문서:** [DESIGN-SYSTEM.md](DESIGN-SYSTEM.md). 값마다 왜 그 숫자인지(로고 측정, 계산식), 부품 20여 개의 위치·구조·크기·상태·문구, 지금 사이트와 다른 점, 고치는 순서가 들어 있습니다.
- **브랜드 가이드:** [BRAND-GUIDE.md](BRAND-GUIDE.md). 이름, 로고 쓰는 법, 색 비율, 글꼴, 말투와 쓰지 않는 말, 브릭이·도식·캡처 규칙.
- **홍보물 가이드:** [PROMO-GUIDE.md](PROMO-GUIDE.md). 쇼츠·썸네일·인쇄 A4·디스코드·블로그의 크기와 구성, 만들기 전 확인 목록, UTM, 법적 주의.
- **눈으로 보는 견본:** [design-system.html](https://kwonjs0604.github.io/brixel-design-demo/design-system.html)
- **실제 값의 출처:** 사이트 코드 `src/app/tokens.css`(값), `src/app/brx.css`·`console-brx.css`(부품). 이 저장소의 문서는 사이트 `docs/design-system.md`와 같은 내용입니다.

## 2026-12-06 업데이트 (v1.1)

- 디자인 시스템 페이지에 로고(0번), 상품 상태·가격표(14번), 일러스트·도식(15번), 홍보물·디스코드(16번), 변경 기록·남은 일(17번)을 추가했습니다.
- 최소 글자 크기를 14px로 올렸습니다. 그림자·고정폭 글꼴은 사이트 `src/app/tokens.css` 값에 맞췄습니다.
- 로고와 브릭이 그림은 이 저장소 `brand/` 폴더에 있습니다. 예전 주소(dev.js-server.click)를 더 이상 쓰지 않습니다.
