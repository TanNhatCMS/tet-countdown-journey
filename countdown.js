// Mùng 1 Tết theo lịch Việt Nam (UTC+7). Bảng có phạm vi rõ ràng để tránh
// âm thầm tính nhầm ngày khi lịch Việt Nam và lịch Trung Quốc khác nhau.
const tetDates = [[2026,2,17],[2027,2,6],[2028,1,26],[2029,2,13],[2030,2,2],[2031,1,23],[2032,2,11],[2033,1,31],[2034,2,19],[2035,2,8],[2036,1,28],[2037,2,15],[2038,2,4]];
const stems=['Canh','Tân','Nhâm','Quý','Giáp','Ất','Bính','Đinh','Mậu','Kỷ'];
const branches=['Thân','Dậu','Tuất','Hợi','Tý','Sửu','Dần','Mão','Thìn','Tỵ','Ngọ','Mùi'];
const wishes=['Bình an sum vầy','Vạn sự hanh thông','An khang thịnh vượng','Xuân về may mắn','Gia đình hạnh phúc','Tài lộc đầy nhà','Một năm rực rỡ','Phúc đến mọi nhà','Mọi điều như ý','Niềm vui trọn vẹn'];
const byId=id=>document.getElementById(id);
const lunarYear=year=>`${stems[year%10]} ${branches[year%12]}`;
function update(){
  const fields=['days','hours','minutes','seconds'].map(byId);
  const now=Date.now();
  // 00:00 ngày mùng 1 tại Việt Nam là 17:00 UTC ngày hôm trước.
  const active=tetDates.find(([y,m,d])=>{const t=Date.UTC(y,m-1,d)-7*3600000;return now>=t&&now<t+86400000});
  const next=active||tetDates.find(([y,m,d])=>now<Date.UTC(y,m-1,d)-7*3600000);
  if(!next){byId('message').textContent='Chưa có dữ liệu Tết cho năm tiếp theo.';fields.forEach(x=>x.textContent='--');return;}
  const [year,month,day]=next, target=Date.UTC(year,month-1,day)-7*3600000;
  const remaining=Math.max(0,Math.floor((target-now)/1000));
  const values=[Math.floor(remaining/86400),Math.floor(remaining%86400/3600),Math.floor(remaining%3600/60),remaining%60];
  fields.forEach((x,i)=>x.textContent=String(values[i]).padStart(2,'0'));
  byId('year-name').textContent=`Xuân ${lunarYear(year)} ${year}`;
  byId('date').textContent=`Mùng 1 Tết · ${String(day).padStart(2,'0')}/${String(month).padStart(2,'0')}/${year}`;
  byId('message').textContent=active?'Chúc mừng năm mới!':'';
  const vietnamDay=Math.floor((now+7*3600000)/86400000);
  byId('daily-wish').textContent=wishes[((vietnamDay%wishes.length)+wishes.length)%wishes.length];
}
const replayKey='tet-countdown.replay';
try {
  if (sessionStorage.getItem(replayKey)==='1') {
    sessionStorage.removeItem(replayKey);
    document.querySelector('.gate-open').click();
  }
} catch { /* The page remains usable when storage is unavailable. */ }
window.showCountdown=()=>{
  const screen=document.querySelector('.wall-countdown');
  update();
  setInterval(update,1000);
  showWordFireworks();
  screen.hidden=false;
  const replay=document.createElement('button');
  replay.type='button';
  replay.className='replay-journey';
  replay.textContent='Xem lại hành trình';
  replay.addEventListener('click',()=>{
    try { sessionStorage.setItem(replayKey,'1'); } catch { /* Reload to the gate as a fallback. */ }
    location.reload();
  });
  document.body.append(replay);
  requestAnimationFrame(()=>screen.classList.add('visible'));
};
