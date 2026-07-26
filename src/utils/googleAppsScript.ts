import { ReadingRecord } from '../types';

export const DEFAULT_APPS_SCRIPT_CODE = `/**
 * 학급 전자 독서기록장 구글 앱스스크립트 (Code.gs)
 * 
 * [설치 및 배포 방법]
 * 1. 구글 스프레드시트를 새로 생성합니다.
 * 2. 상단 메뉴에서 [확장 프로그램] -> [Apps Script]를 클릭합니다.
 * 3. 기존 코드를 모두 지우고 아래의 전체 코드를 복사하여 붙여넣습니다.
 * 4. [저장] (Ctrl + S) 후 우측 상단의 [배포] -> [새 배포] 버튼을 누릅니다.
 * 5. 유형 선택: [웹 앱] 선택
 *    - 설명: 학급 독서기록장 연동
 *    - 다음 사용자 권한으로 실행: [나 (내 구글 계정)]
 *    - 액세스 권한이 있는 사용자: [모든 사용자 (Anyone)] ⭐필수!
 * 6. [배포] 버튼을 누르고 생성된 '웹 앱 URL'을 독서기록장 앱 설정에 붙여넣으세요.
 */

function doPost(e) {
  var lock = LockService.getScriptLock();
  lock.tryLock(10000);

  try {
    var sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
    
    // 시트 첫 번째 행(헤더) 자동 생성 (빈 시트일 경우)
    if (sheet.getLastRow() === 0) {
      sheet.appendRow([
        "작성일시", "학년", "반", "번호", "이름", 
        "도서명", "지은이", "출판사", "분야", "별점", 
        "줄거리", "느낀점"
      ]);
      // 헤더 스타일 스타일링
      var headerRange = sheet.getRange(1, 1, 1, 12);
      headerRange.setBackground("#4F46E5").setFontColor("#FFFFFF").setFontWeight("bold");
    }

    var data;
    if (e.postData && e.postData.contents) {
      data = JSON.parse(e.postData.contents);
    } else {
      data = e.parameter;
    }

    var timestamp = new Date().toLocaleString("ko-KR", { timeZone: "Asia/Seoul" });
    
    // 데이터 행 추가
    sheet.appendRow([
      data.createdAt || timestamp,
      data.grade || "",
      data.classNum || "",
      data.studentNum || "",
      data.studentName || "",
      data.bookTitle || "",
      data.author || "",
      data.publisher || "",
      data.category || "",
      data.rating || 5,
      data.summary || "",
      data.review || ""
    ]);

    return ContentService
      .createTextOutput(JSON.stringify({ "result": "success", "message": "독서기록이 정상 저장되었습니다." }))
      .setMimeType(ContentService.MimeType.JSON);

  } catch (error) {
    return ContentService
      .createTextOutput(JSON.stringify({ "result": "error", "error": error.toString() }))
      .setMimeType(ContentService.MimeType.JSON);
  } finally {
    lock.releaseLock();
  }
}

function doGet(e) {
  return ContentService
    .createTextOutput(JSON.stringify({ "status": "online", "message": "학급 독서기록장 앱스스크립트 서버 정상 동작 중" }))
    .setMimeType(ContentService.MimeType.JSON);
}
`;

const APPS_SCRIPT_URL_KEY = 'class_reading_journal_script_url';

export function getSavedScriptUrl(): string {
  try {
    return localStorage.getItem(APPS_SCRIPT_URL_KEY) || '';
  } catch {
    return '';
  }
}

export function saveScriptUrl(url: string): void {
  try {
    localStorage.setItem(APPS_SCRIPT_URL_KEY, url.trim());
  } catch (e) {
    console.error('Failed to save script URL to localStorage:', e);
  }
}

export async function sendRecordToGoogleSheets(record: ReadingRecord, scriptUrl: string): Promise<{ success: boolean; message: string }> {
  if (!scriptUrl || !scriptUrl.startsWith('http')) {
    return {
      success: false,
      message: '구글 웹 앱 URL이 설정되지 않았습니다. (로컬에만 저장됩니다)'
    };
  }

  try {
    // standard post payload
    const payload = JSON.stringify({
      id: record.id,
      grade: record.grade,
      classNum: record.classNum,
      studentNum: record.studentNum,
      studentName: record.studentName,
      bookTitle: record.bookTitle,
      author: record.author,
      publisher: record.publisher,
      category: record.category,
      rating: record.rating,
      readDate: record.readDate,
      summary: record.summary,
      review: record.review,
      createdAt: record.createdAt,
    });

    // We send using no-cors or text/plain to avoid Google Apps Script CORS preflight issues
    await fetch(scriptUrl, {
      method: 'POST',
      mode: 'no-cors',
      headers: {
        'Content-Type': 'text/plain;charset=utf-8',
      },
      body: payload,
    });

    return {
      success: true,
      message: '구글 스프레드시트로 실시간 전송되었습니다!'
    };
  } catch (error) {
    console.error('Apps Script Sync Error:', error);
    return {
      success: false,
      message: '구글 전송 중 오류가 발생했습니다. 로컬에 저장되었습니다.'
    };
  }
}
