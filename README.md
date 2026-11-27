# 별빛 선율 · Starlight Melodies

별빛을 이어 나만의 음악을 완성하는 힐링 퍼즐 게임입니다. 시간 제한 없이, 아름다운 행성 풍경과 음악을 즐길 수 있습니다.

## 주요 기능
- **선율 퍼즐**: 숫자 순서대로 별을 이어 모든 칸을 한 줄로 연결합니다.
- **화음 퍼즐**: 같은 천체 문양을 연결해 모든 칸을 채우고 합주를 완성합니다.
- 랜덤 퍼즐, 4단계 난이도, 연습 모드와 제한 없는 힌트
- Web Audio API로 합성한 11종 음색 (외부 음원 없음)
- 35개 행성의 풍경과 10스테이지마다 바뀌는 색조
- 도감, 즐겨찾기, 음악 감상, 진행 저장 및 JSON 백업/복원

## 실행
Node.js 설치 후 다음 명령을 실행합니다.

```bash
npm install
npm run build
npm start
```

브라우저에서 `http://localhost:4173`에 접속하세요. 별도로 제공하는 단독 실행 HTML은 Chrome/Edge에서 바로 열 수 있습니다.

```bash
npm test
```

## 기술 스택
TypeScript · HTML · CSS · Canvas API · Web Audio API · LocalStorage · PWA

## 배포
빌드 명령: `npm run build` / 출력 디렉터리: `dist`

## 참고
폰트: Gowun Batang, Pretendard, Marcellus (외부 웹폰트, 오프라인에서는 대체 폰트). 배경은 기존 별빛 항해일지의 자체 제작 풍경을 재사용했습니다. 브라우저 저장 공간은 기기와 접속 주소에 따라 분리되므로 백업을 권장합니다.

개발 및 검수 기록은 [CHANGELOG.md](CHANGELOG.md)를 참고하세요.
