export interface ReadingRecord {
  id: string;
  grade: string;        // 학년 (예: "1", "2", "3" ...)
  classNum: string;     // 반 (예: "1", "2", "3" ...)
  studentNum: string;   // 번호 (예: "15")
  studentName: string;  // 학생 이름
  bookTitle: string;    // 도서명
  author: string;       // 지은이/저자
  publisher: string;    // 출판사
  category: string;     // 분야 (문학, 비문학, 과학/IT, 역사/사회, 예술, 기타)
  rating: number;       // 별점 (1~5)
  readDate: string;     // 독서 날짜 (YYYY-MM-DD)
  summary: string;      // 줄거리 및 주요 내용
  review: string;       // 느낀 점 및 소감
  createdAt: string;    // 작성 일시 (ISO string)
  isVerified?: boolean; // 교사 확인 여부
  isFeatured?: boolean; // 우수 독후감 선정 여부
}

export interface AppsScriptConfig {
  scriptUrl: string;
  isConnected: boolean;
  lastSyncedAt?: string;
  autoSync: boolean;
}

export interface MonthlyRank {
  rank: number;
  studentName: string;
  grade: string;
  classNum: string;
  count: number;
  badge: string;
  topBook: string;
}

export interface ClassFilter {
  grade: string;
  classNum: string;
  category: string;
  searchQuery: string;
}
