/** JavaScript 10일차 순간 포착
 *
 *  요구사항
 * - 페이지에 현재 시간이 나오게 구현해주세요.
 * - 버튼을 구성하고, 버튼을 누르면 현재 시간이 멈추는 기능을 구현해주세요.
 * - 아래 순서에 맞춰 코드를 완성해주세요.
 * */

// 1. id 선택자를 활용하여 HTML '#stop' 버튼을 선택하기
const stopButton = document.getElementById('stop');
// 2. #timer 태그 id 선택자를 활용하여 가져오기
const timer = document.getElementById('timer');

// setInterval 내에 콜백함수 구성하기
const callback = () => {
  // 3. 현재 시간 가져오기
  let now = new Date();
  // 4. 현재 시간을 년/월/일 시:분:초 형태로 나타내기

  
  const year = String(now.getFullYear())
  const month = String( now.getMonth()+1) .padStart(2,0)
  const date = String(now.getDate()).padStart(2,0);
  const hours =String( now.getHours()).padStart(2,0);
  const min = String(now.getMinutes()).padStart(2,0);
  const sec = String(now.getSeconds()).padStart(2,0);
  
  const formatDate = `${year} /  ${month} / ${date}   ${hours} : ${min} : ${sec} `;
  // 4. #timer 태그에 표시하기
  timer.innerText = formatDate;
};

// 5. setInterval 함수에 콜백함수와 시간 전달하여 1초마다 화면 업데이트하고, 반환된 id를 timeId 변수에 저장하기
const timeId = setInterval(callback, 1000)


// #stop 버튼에 클릭 시에 시간 기록 이벤트 추가하기
stopButton.addEventListener('click', () => {
  clearInterval(timeId)
  // 콜백함수 구성하여 클릭 시 시간 기록 이벤트 구성하기
  // 6. createElement를 활용하여 p 태그 생성하기
  const p = document.createElement('p');
  // 7. p 태그에 timer의 텍스트(textContent) 저장하기
  p.textContent = timer.textContent;
  // 8. record id로 요소 가져와 record 변수에 저장하기
  const record = document.getElementById('record');
  // 9. record 요소에 p 태그 자식 요소로 넣기
  record.appendChild(p)
});
