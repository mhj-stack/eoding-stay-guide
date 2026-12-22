// 교육용 연속 시연 (STEP 00~12 전체). 페이지에 eodingCaption/eodingNarrate/hl/__w 가 있어야 함.
(async()=>{
const tab=id=>{document.querySelector(`a[href="#${id}"]`)?.click();return document.querySelector('#'+id)};
const btn=(r,t)=>r&&[...r.querySelectorAll('button,a')].find(b=>b.textContent.trim().startsWith(t));
const lab=(r,t)=>{const l=r&&[...r.querySelectorAll('label,th,.label')].find(e=>e.textContent.trim().startsWith(t));return l&&(l.closest('tr,.form-group,.row,div')||l)};
const row=(r,t)=>r&&[...r.querySelectorAll('tr')].find(x=>x.innerText.includes(t));
const seg=async(id,n,dur,parts)=>{const r=tab(id);await __w(900);eodingNarrate(n);const each=(dur*1000+1200)/parts.length;for(const [title,body,pick] of parts){eodingCaption(title,body);hl(pick?pick(r):null);await __w(each)}hl(null)};
window.__tourStop=false;
const S=[
['baseinfo','n00',32.0,[['오늘 함께 할 순서','기본정보 → 호텔 정보 → 취소 정책 → 객실 → 오퍼 → 판매 연결\n→ 시즌 → 요금제 → 판매일 → 재고 → 가격 → 확인·판매 시작',null]]],
['baseinfo','n01',25.9,[['STEP 01 기본정보 · 상품명','고객 화면에 그대로 보이는 이름입니다.',r=>lab(r,'상품명')],['도시 · 통화 · 거래처','예: 다낭 · KRW · 자사',r=>lab(r,'도시')],['한줄 설명 · 상세 설명','목록과 상세 화면에 보이는 소개 문구',r=>lab(r,'한줄설명')],['대표 이미지 (필수)','없으면 저장이 안 됩니다.',r=>lab(r,'대표이미지')]]],
['stay_tab_hotel_profile','n02',24.0,[['STEP 02 호텔 정보','영문명 · 성급 · 객실 수 · 주소',r=>lab(r,'호텔 영문명')],['정책','조식 · 아동 정책 · 사용 언어 · 시설',r=>lab(r,'조식 정보')],['추천 포인트','가장 먼저 봐야 할 장점 한 줄 (예: 전 객실 오션뷰)',r=>lab(r,'제목')]]],
['stay_tab_policies','n03',27.3,[['STEP 03 취소 정책','[정책 만들기]로 새 정책',r=>btn(r,'정책 만들기')],['취소 수수료 구간','7일 전까지 0% / 3일 전까지 50% / 당일 100%',r=>row(r,'샘플 표준')],['⚠ 공용 / 전용','공용은 다른 호텔에도 같이 걸립니다 → 이 호텔만이면 「전용」',r=>row(r,'샘플 표준')]]],
['stay_tab_room_types','n04',31.7,[['STEP 04 객실','객실 타입마다 이름 · 면적 · 침대 · 인원을 넣습니다.',r=>btn(r,'객실 추가')],['인원 넣는 순서','기본 인원 → 최대 성인 → 최대 아동 → 최대 총인원',r=>row(r,'디럭스 오션뷰')],['예시','디럭스 오션뷰 38㎡ · 킹 · 기본2/최대3\n패밀리 스위트 65㎡ · 기본2/최대5',r=>row(r,'패밀리 스위트')]]],
['stay_tab_offers','n05',31.0,[['STEP 05 오퍼 = 호텔과의 계약 1건','투숙 기간 · 예약 기간 · 최소 숙박 · 예약 마감',r=>row(r,'2027 기본 계약')],['표시명 · 취소 정책','표시명 = 고객 화면에 보이는 이름\n앞에서 만든 취소 정책을 여기서 연결',r=>row(r,'2027 기본 계약')],['연령 구간','아동 나이와 요금 (예: 0~11세 무료)',r=>btn(r,'연령 구간 추가')]]],
['stay_tab_room_types','n06',23.3,[['STEP 06 판매 연결','오퍼에 어떤 객실을 팔지 연결합니다.',r=>btn(r,'객실 추가')],['오퍼별 표시명','고객에게 보일 객실 이름 (예: 디럭스 오션뷰 (킹))\n연결하면 「기본 요금제」가 자동 생성',r=>row(r,'디럭스 오션뷰')]]],
['stay_tab_seasons','n07',23.5,[['STEP 07 시즌','같은 가격을 쓰는 기간 묶음입니다.',r=>btn(r,'시즌 추가')],['예시','「2027 연간」 2027-01-01 ~ 2027-12-31',r=>row(r,'2027')]]],
['stay_tab_rate_plans','n08',23.2,[['STEP 08 요금제','기본 요금제 이름을 정리합니다 → 「룸온리」',r=>btn(r,'공통 요금제 만들기')],['식사 · 환불','식사 = 룸온리, 환불 가능, 적용 객실 2개',r=>btn(r,'편집')]]],
['stay_tab_sale_days','n09',18.2,[['STEP 09 판매일','실제로 팔 날짜를 엽니다.',r=>btn(r,'판매일 열기')],['예시','2027년 1월 ~ 12월 전체 열기',null]]],
['stay_tab_inventory','n10',16.1,[['STEP 10 재고','「수량으로 판매」를 켜고 하루 객실 수를 넣습니다.',r=>btn(r,'수량으로 판매')],['한꺼번에 넣기','기간을 정해 한 번에 (예: 하루 3실)',r=>btn(r,'한꺼번에 넣기')]]],
['stay_tab_seasons','n11',22.5,[['STEP 11 가격','시즌의 [가격 입력] → 「가격 일괄 입력」',r=>btn(r,'가격 입력')],['예시','디럭스 200,000원 / 패밀리 350,000원 (1박)\n→ [가격 적용]',r=>btn(r,'가격 입력')]]],
['stay_tab_calendar','n12',14.6,[['STEP 12 확인 · 판매 시작','가격 캘린더에서 날짜별 가격 · 남은 수량 확인',r=>r&&[...r.querySelectorAll('td')].find(t=>/남음/.test(t.innerText))],['판매 시작','빨간 검증 배너가 없으면 [판매 시작] (오늘은 누르지 않음)',()=>[...document.querySelectorAll('button,a')].find(x=>x.textContent.trim()==='판매 시작')]]]
];
for(const s of S){if(window.__tourStop)break;await seg(...s)}
eodingCaption('셋팅 완료','수고하셨습니다! 질문 있으시면 편하게 말씀해 주세요.');
})();
'started'
