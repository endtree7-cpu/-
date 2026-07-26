export interface BookQuote {
  id: number;
  quote: string;
  author: string;
  source?: string;
  tag: string;
}

export const BOOK_QUOTES: BookQuote[] = [
  {
    id: 1,
    quote: "독서는 다만 지식의 재료를 공급할 뿐이며, 그것을 자기 것으로 만드는 것은 생각하는 힘이다.",
    author: "존 로크",
    source: "人間知性論",
    tag: "생각의 깊이",
  },
  {
    id: 2,
    quote: "책은 우리가 마음속 얼어붙은 바다를 깨는 도끼여야 한다.",
    author: "프란츠 카프카",
    source: "변신 저자",
    tag: "깨달음과 마음에 영감",
  },
  {
    id: 3,
    quote: "오늘의 나를 만든 것은 동네의 작은 도서관이었다. 독서는 나의 가장 위대한 스승이다.",
    author: "빌 게이츠",
    source: "마이크로소프트 창업자",
    tag: "성장과 꿈",
  },
  {
    id: 4,
    quote: "가장 풍요로운 보물은 궁전이나 돈이 아닌, 바로 한 권의 책 속에 숨겨져 있다.",
    author: "월트 디즈니",
    source: "디즈니 창립자",
    tag: "상상과 모험",
  },
  {
    id: 5,
    quote: "한 권의 책을 깊이 읽음으로써 자신의 삶에서 새로운 시대를 연 사람이 너무나 많다.",
    author: "헨리 데이비드 소로",
    source: "월든 저자",
    tag: "변화의 시작",
  },
  {
    id: 6,
    quote: "책을 읽는 다는 것은 다른 사람의 눈으로 세상을 보고, 그들의 마음으로 느껴보는 따뜻한 여행이다.",
    author: "아놀드 토인비",
    source: "역사학자",
    tag: "공감과 세상을 보는 눈",
  },
  {
    id: 7,
    quote: "좋은 책을 읽는 것은 지난 몇 세기의 가장 훌륭한 사람들과 대화를 나누는 것과 같다.",
    author: "르네 데카르트",
    source: "철학자",
    tag: "지혜와의 대화",
  },
];
