'use strict';
const STATIC_SITE=true,voiced={"다신… 그 이름 못 지워!":"ult0","어라? 아직도 전원이 들어와?":"ult1","이 빗소리… 누가 기억하죠?":"ult2","승객 여러분, 종착역입니다!":"ult3","이송 중지! 여기서 멈춰요!":"ult4","잘 들어. 이게 네 목소리야.":"ult5","시야 확보! 내가 먼저 내려갈게!":"ult6","쉿… 이제 불을 끌 시간이에요.":"ult7","원본은요? 이쪽은 벌써 이송이 시작됐어요.":"belt0","지금 찾고 있어요. 문 좀 잡아 주세요!":"belt1","서명이 떠 있는 동안엔 못 멈춰요. 두 줄이 걸리면 문이 잠겨요!":"belt2","제가 띠를 끊을게요. 선우 씨, 우리 여기서 같이 기다려요.":"belt3","탁, 탁. 들려? 오늘 접수 원본을 여는 중이야.":"belt4","문이 닫힙니다. 잠시만요. 안내 방송을 한 번 더 틀면 돼요.":"belt5","지난번엔 늦게 데려갔다고, 내 짝이 교체됐어요.":"belt6","아까처럼…… 조금만 기다려 주실래요?":"belt7","그 빨간 등, 한 번만 더 가려 주세요.":"belt8","이송 지연. 책임자 서명을 요청합니다.":"belt9","찾았어. 이거, 동의서가 아니야. 접수증이야!":"belt10","문을 잡았습니다. 이솔 씨가 찾았어요. 누수 신고서예요.":"belt11","저기요. 그만하세요. 나, 수리실에 안 갈래요.":"belt12","……원본이 왔어요. 중지 사유는 제가 쓸게요.":"belt13","그것도…… 제가 말할게요. 받아 적어 주세요.":"belt14","네. 선우 씨가 하신 말, 그대로 적을게요.":"belt15","잠깐, 문이 잠겼어요! 이대로는 목소리가 안 들려요.":"belt16","거기예요!":"call00","길을 열게요!":"call01","지금이에요!":"call02","찌릿!":"call10","따끔할걸?":"call11","어라, 꺼졌네?":"call12","찾았어요.":"call20","하나 더 겹쳐요.":"call21","기억나요?":"call22","비켜요!":"call30","제 뒤로 오세요!":"call31","안전선 안으로!":"call32","거기까지!":"call40","이송은 보류해요!":"call41","한 발 물러서요!":"call42","들리지?":"call50","숨 한 번 고르고.":"call51","다시, 같이.":"call52","나 먼저!":"call60","고도 올릴게!":"call61","꽉 잡아!":"call62","조용히.":"call70","꿈을 꿨나요?":"call71","눈 감아요.":"call72"},audioPaths={"ult0":"media/ult0-086646ff82e8da.mp3","ult1":"media/ult1-111f29c4a4faec.mp3","ult2":"media/ult2-61107f5d2838c3.mp3","ult3":"media/ult3-3f0095bb59166c.mp3","ult4":"media/ult4-9fa496ff37809f.mp3","ult5":"media/ult5-7c7b58d842ab37.mp3","ult6":"media/ult6-aebca3aa58fd88.mp3","ult7":"media/ult7-35c7974a6b5547.mp3","belt0":"media/belt0-8a687f8b7cd68d.mp3","belt1":"media/belt1-397a5d7dfd869e.mp3","belt2":"media/belt2-68e24db7fa6a1f.mp3","belt3":"media/belt3-e0e9f74fa0c74d.mp3","belt4":"media/belt4-89fea198904da2.mp3","belt5":"media/belt5-86c1d0424d6eb1.mp3","belt6":"media/belt6-f60d7268a59e20.mp3","belt7":"media/belt7-333edd19920422.mp3","belt8":"media/belt8-490d862a4dd996.mp3","belt9":"media/belt9-1c7e4f7a894f2e.mp3","belt10":"media/belt10-71db952f8c6ff7.mp3","belt11":"media/belt11-628a1b14564bc5.mp3","belt12":"media/belt12-551afd81d399fe.mp3","belt13":"media/belt13-72a3295e388b39.mp3","belt14":"media/belt14-ef544248afcedb.mp3","belt15":"media/belt15-391a36bf9a1aa9.mp3","belt16":"media/belt16-7570435d2c2076.mp3","call00":"media/call00-b06b4862cf9da9.mp3","call01":"media/call01-44f3feb74233d2.mp3","call02":"media/call02-59e479840e47b3.mp3","call10":"media/call10-cd93d6e1844f8c.mp3","call11":"media/call11-ab60a9ec5bfbd7.mp3","call12":"media/call12-d7375e780044fa.mp3","call20":"media/call20-14cb14c913f0bb.mp3","call21":"media/call21-6a84fb0a2cac09.mp3","call22":"media/call22-b24d0c3f6913d7.mp3","call30":"media/call30-c06945a83de0b3.mp3","call31":"media/call31-f60de1599ae02d.mp3","call32":"media/call32-82a95f7a604979.mp3","call40":"media/call40-07a3434ddcff2e.mp3","call41":"media/call41-26bf5534093238.mp3","call42":"media/call42-2de7fff6355888.mp3","call50":"media/call50-cd620ea44c5e9c.mp3","call51":"media/call51-9191035d89c0ac.mp3","call52":"media/call52-b37653338298a0.mp3","call60":"media/call60-fccdcdf3e5dffe.mp3","call61":"media/call61-91430fde469687.mp3","call62":"media/call62-ade44ed194cfb7.mp3","call70":"media/call70-904c15c38bb02d.mp3","call71":"media/call71-9fe8879d568ce6.mp3","call72":"media/call72-f7454dbc14d1b6.mp3","margin":"media/margin-a7bb07754c527f.mp3","thaw":"media/thaw-3b7205ee604fe9.mp3","paper":"media/paper-d3dfb356bc7b73.mp3","workshop":"media/workshop-7df2a993cf4858.mp3","pencilTheme":"media/pencilTheme-8a00888f08f37d.mp3","crossing":"media/crossing-329d62a3b41608.mp3","gallery":"media/gallery-5fcce13737f5b4.mp3","press":"media/press-634e49743ec5f8.mp3","relay":"media/relay-19b0294b5ac8fa.mp3","terminus":"media/terminus-d927f3dad9980e.mp3","handoff":"media/handoff-41bbad0f0f940d.mp3","lastbell":"media/lastbell-16146656e7e63d.mp3","firstlight":"media/firstlight-3b92bbb0869a7c.mp3","nightdress":"media/nightdress-45d7350c8efc4c.mp3","ringBell":"media/ringBell-1e080093285db1.mp3","receiver":"media/receiver-fab3c0e2a2c537.mp3","punch":"media/punch-efebaf61ac66b2.mp3","railBed":"media/railBed-9df7d17f16c186.mp3","awning":"media/awning-2e9d466dfc579c.mp3","indoor":"media/indoor-4bdd9eb1270b16.mp3","platform":"media/platform-ff437b132e93e3.mp3","chime":"media/chime-f1057f072b9d4f.mp3","knocks":"media/knocks-62ebc95e9a9e07.mp3","printer":"media/printer-8ffa82505e67cf.mp3","page":"media/page-32164b1c87696a.mp3","tap":"media/tap-e9113d32fe748b.mp3","latch":"media/latch-adcf5c9b6a8b51.mp3","guard":"media/guard-2d5d433b664d89.mp3","crit":"media/crit-43200d34f9dbd6.mp3","tick":"media/tick-e2025cc24c09fe.mp3","move00":"media/move00-fe377a2d63e7a0.mp3","impact00":"media/impact00-60f6e226008297.mp3","move01":"media/move01-a720010a878a84.mp3","impact01":"media/impact01-63c427ce1cd990.mp3","move02":"media/move02-f36ac3cd6b2822.mp3","impact02":"media/impact02-ccee2ddcd902d7.mp3","move10":"media/move10-2cd4b081cafaf8.mp3","impact10":"media/impact10-4afe8458f4d547.mp3","move11":"media/move11-9e48c2649642cb.mp3","impact11":"media/impact11-3eb73471363d04.mp3","move12":"media/move12-4bb1216732d49e.mp3","impact12":"media/impact12-53837e7df925c0.mp3","move20":"media/move20-c629c9b826d6d1.mp3","impact20":"media/impact20-416b4674ce6450.mp3","move21":"media/move21-03d09e3e439b77.mp3","impact21":"media/impact21-24f30ec6d94693.mp3","move22":"media/move22-a376f87f07d910.mp3","impact22":"media/impact22-70437a367c94a1.mp3","move30":"media/move30-46308ad9466fcc.mp3","impact30":"media/impact30-2e59108841d2f0.mp3","move31":"media/move31-3c1de04801d96e.mp3","impact31":"media/impact31-2e86279213ca49.mp3","move32":"media/move32-1dde912b499110.mp3","impact32":"media/impact32-8c3f4d045ceb90.mp3","move40":"media/move40-f1fcc51d17b2fe.mp3","impact40":"media/impact40-aa6ef47521530f.mp3","move41":"media/move41-f96bd60ea54631.mp3","impact41":"media/impact41-65999611e4bab5.mp3","move42":"media/move42-8dbe5ba66d3988.mp3","impact42":"media/impact42-e12cd2317b99a6.mp3","move50":"media/move50-d7fdb4ef2bffb1.mp3","impact50":"media/impact50-a88141ee872860.mp3","move51":"media/move51-91cbff3b28141c.mp3","impact51":"media/impact51-c09ce5e50a5727.mp3","move52":"media/move52-3b452b544c4fb8.mp3","impact52":"media/impact52-c8d3610748146b.mp3","move60":"media/move60-b8e25f3a9c4bf1.mp3","impact60":"media/impact60-132fa94df17962.mp3","move61":"media/move61-f7f133143c9aab.mp3","impact61":"media/impact61-9bd3d82924ee06.mp3","move62":"media/move62-330e6cad09d25e.mp3","impact62":"media/impact62-c3d05610615879.mp3","move70":"media/move70-bac116f0a866c1.mp3","impact70":"media/impact70-988b4620676731.mp3","move71":"media/move71-f0efb742cfb2da.mp3","impact71":"media/impact71-eb7c515c22799b.mp3","move72":"media/move72-32f7a3d089831b.mp3","impact72":"media/impact72-6d886b56b87ab8.mp3"},artPaths={"seo":"art/seo-29fe07f2a034ae.webp","haeon":"art/haeon-b6c36ec1c9cbc4.webp","isol":"art/isol-3cebae555c3464.webp","dk":"art/dk-6b3cef605ff182.webp","jaein":"art/jaein-5aa5e5e59ac482.webp","yeoul":"art/yeoul-2958fd5cf4f30b.webp","chaerin":"art/chaerin-342146f7ef59f1.webp","miryeong":"art/miryeong-d62e9b0bc73f76.webp","move0":"art/move0-8091f4e514e1f1.webp","move1":"art/move1-2104054acaff51.webp","move2":"art/move2-ec7bf74c754039.webp","move3":"art/move3-b82a3298fcb89c.webp","move4":"art/move4-ca07ca85086140.webp","move5":"art/move5-00c4b4950fa2cd.webp","move6":"art/move6-648947c0b2d0d0.webp","move7":"art/move7-4b0546c81008bf.webp","cut0":"art/cut0-4813c8caac0508.webp","cut1":"art/cut1-d482c66d5f6d30.webp","cut2":"art/cut2-d74ccc6cfb1dff.webp","cut3":"art/cut3-57e65befe7afd1.webp","cut4":"art/cut4-7074eae1e7a316.webp","cut5":"art/cut5-49745f34f6e9ed.webp","cut6":"art/cut6-e6f511834333c4.webp","cut7":"art/cut7-35e128a0130bcd.webp","roof":"art/roof-4eec06a6a6b160.webp","alley":"art/alley-b6c602b6fa3d6c.webp","bridge":"art/bridge-a509233191b2b7.webp","express":"art/express-f1cf645762c958.webp","station":"art/station-95eb9a58bffe1d.webp","ward":"art/ward-f340c6ff961e9b.webp","clinic":"art/clinic-b799a3b4104dd7.webp","effects":"art/effects-8cdbbc6f9a190f.webp","run0":"art/run0-dd3495d0db77d2.webp","roofdance":"art/roofdance-c6181b233134e3.webp","rest0":"art/rest0-07f428cad45628.webp","rest1":"art/rest1-ac8e43239a5e1e.webp","rest2":"art/rest2-9456c6c5377891.webp","rest3":"art/rest3-0a5e81a293c606.webp","rest4":"art/rest4-51760c931d0bab.webp","rest5":"art/rest5-a433d12e4682ac.webp","rest6":"art/rest6-957d6983e62075.webp","rest7":"art/rest7-f9743a9e237e51.webp","mood0":"art/mood0-a28f2d1cababa0.webp","mood1":"art/mood1-baf158224ff101.webp","mood2":"art/mood2-7eb886633ff35e.webp","mood3":"art/mood3-2f90aa0c392698.webp","mood4":"art/mood4-5f5f4a0191b44a.webp","mood5":"art/mood5-bbf6ae4b672228.webp","mood6":"art/mood6-19142d78a58ab9.webp","mood7":"art/mood7-2f0e5cf9487a0b.webp","turn0h0":"art/turn0h0-8458635fdb50c1.webp","turn0h1":"art/turn0h1-4388b165048fe2.webp","turn0h2":"art/turn0h2-619c5de2e0da9b.webp","strike0h0":"art/strike0h0-51631456e0ee45.webp","strike0h1":"art/strike0h1-152e1ccc76395b.webp","strike0h2":"art/strike0h2-1b24c41d266b91.webp","turn1h0":"art/turn1h0-84185b2f7302b0.webp","turn1h1":"art/turn1h1-e913fa03668355.webp","turn1h2":"art/turn1h2-de9b6bb5883453.webp","strike1h0":"art/strike1h0-0ba736ecd9c792.webp","strike1h1":"art/strike1h1-a62da7f0c538e8.webp","strike1h2":"art/strike1h2-91aa5bd3181a0b.webp","turn2h0":"art/turn2h0-1156a3f71bc031.webp","turn2h1":"art/turn2h1-5c949d97736763.webp","turn2h2":"art/turn2h2-d79f480ff47901.webp","strike2h0":"art/strike2h0-cd8b978114ce8d.webp","strike2h1":"art/strike2h1-5b9b952ca1a01f.webp","strike2h2":"art/strike2h2-bf0c0fb6d25537.webp","turn3h0":"art/turn3h0-b023472fcdcf7b.webp","turn3h1":"art/turn3h1-3306f27b4e3c42.webp","turn3h2":"art/turn3h2-b1bf66506ea27a.webp","strike3h0":"art/strike3h0-ae16b13515d216.webp","strike3h1":"art/strike3h1-834d36df5aa3cf.webp","strike3h2":"art/strike3h2-77ea298f9bf453.webp","turn4h0":"art/turn4h0-146c87318cce05.webp","turn4h1":"art/turn4h1-0560c5cce69738.webp","turn4h2":"art/turn4h2-df818e00a9614d.webp","strike4h0":"art/strike4h0-ce0c3b8bc43fe9.webp","strike4h1":"art/strike4h1-050d2f1b802d0d.webp","strike4h2":"art/strike4h2-3ba532b8301515.webp","turn5h0":"art/turn5h0-2dd4f6b5024d3d.webp","turn5h1":"art/turn5h1-bce99f25de1f5e.webp","turn5h2":"art/turn5h2-ebf26dddb67853.webp","strike5h0":"art/strike5h0-f8867c16a3cb43.webp","strike5h1":"art/strike5h1-c45f0308fba647.webp","strike5h2":"art/strike5h2-79d540448f15e8.webp","turn6h0":"art/turn6h0-5e5cba66d16894.webp","turn6h1":"art/turn6h1-985068fc018a1a.webp","turn6h2":"art/turn6h2-19919068b56390.webp","strike6h0":"art/strike6h0-c0a01cea0d4bd2.webp","strike6h1":"art/strike6h1-60795cf99bc61e.webp","strike6h2":"art/strike6h2-bc69ffcf618af8.webp","turn7h0":"art/turn7h0-d9e84a28a0beeb.webp","turn7h1":"art/turn7h1-6a182fd11a36f0.webp","turn7h2":"art/turn7h2-55e0ce1ab29614.webp","strike7h0":"art/strike7h0-6304c78ed09b46.webp","strike7h1":"art/strike7h1-dbd75844c08357.webp","strike7h2":"art/strike7h2-8fd505e64d7bab.webp","lab":"art/lab-09e89b1c370c81.webp","record":"art/record-a7e2ec00094b64.webp","meeting":"art/meeting-531513f53f7e49.webp","thaw":"art/thaw-c17e31ef76693c.webp","firstcall":"art/firstcall-25a03fce6a7c40.webp","restrain":"art/restrain-d1df1244c9f0cf.webp","pencil":"art/pencil-66493d0f631028.webp"};
'use strict';
const Duel=(()=>{
 const people=[
  {name:'윤서하',era:'전쟁 이전',role:'응급기록사',skill:'백야',hp:105,power:26,equipment:'백야 절단검',quote:'기록에 지우개가 달려 있으면, 안 되잖아요.',bio:'응급실에서 이름을 받아 적었다. 가족이 마지막에 한 말은 떠오르지 않는데, 그날 이송한 열세 사람의 이름은 순서대로 외운다.',body:'재생된 성대에 남은 음성 지연 0.2초. 서하는 그 짧은 틈에 이름을 한 번 더 생각한다.'},
  {name:'문해온',era:'전후 재건',role:'전력 기술자',skill:'역류',hp:112,power:22,equipment:'절연 장갑',quote:'고쳐 달란 말은…… 아직 못 들었어.',bio:'전기가 끊긴 병동에서 일했다. 예전의 해온은 사람도 설비처럼 고치면 된다고 믿었다. 지금은 장갑을 벗기 전에 먼저 묻는다.',body:'오른손은 산업용 관절을 쓴다. 해온은 손끝의 감각을 끄는 스위치만큼은 직접 관리한다.'},
  {name:'차이솔',era:'의체 시대',role:'기억 감정사',skill:'중첩',hp:96,power:25,equipment:'기억 라벨',quote:'내가 기억하는 비는, 위로 내렸어요.',bio:'기억의 주인을 판별한다. 정작 자신의 기억에는 확신이 없어, 같은 날을 기억하는 사람을 찾아 늘 같은 질문을 한다.',body:'왼쪽 귀 뒤의 기억 라벨 세 장이 경추 의체와 연결된다. 가장 안쪽 라벨의 읽기 권한은 이솔만 갖고 있다.'},
  {name:'백도경',era:'멸망 직전',role:'운행원',skill:'대피선',hp:115,power:23,equipment:'신호봉',quote:'내리실 분이 계십니다. 조금만 더 기다리죠.',bio:'운행이 끝난 노선에서 마지막까지 승객을 기다렸다. 잠든 사이에도 지도에서 사라진 역의 환승 안내를 되풀이한다.',body:'양쪽 눈에 운행 경로가 겹쳐 보인다. 사라진 역을 지우겠다는 제안을 열한 차례 거절했다.'},
  {name:'강재인',era:'전후 재건',role:'이송반장',hp:113,power:21,skill:'이송 보류',equipment:'붉은 이송 띠',quote:'멈추라는 말도…… 기록에 남겨 줘요.',bio:'제09 회수반의 이송 담당 반장. 출발이 늦었다는 이유로 동료가 교체된 뒤 매번 시각부터 적는다. 그날 먼저 떠나자고 한 쪽은 자신이었다.',body:'손목의 의체가 띠의 장력을 읽는다. 재인은 결재 서명을 할 때마다 왼손으로 펜을 옮겨 쥔다.'},
  {name:'한여울',era:'의체 시대',role:'음향 복원사',hp:101,power:20,skill:'메아리',equipment:'신호 헤드셋',quote:'비어 있는 구간도 들려 드릴까요?',bio:'손상된 신고 녹음에서 사람의 목소리를 건져 냈다. 끊긴 구간을 짐작으로 메운 적이 있다. 누군가 그 한마디를 증언으로 믿었다.',body:'양쪽 귀의 수음 장치가 여섯 초 전 소리를 반복한다. 여울은 대답하기 전 헤드셋 한쪽을 들어 올린다.'},
  {name:'유채린',era:'의체 시대',role:'활강 구조사',hp:110,power:22,skill:'상승 기류',equipment:'접이식 활공익',quote:'다시 한 바퀴 돌죠. 이번엔 제가 내려가 볼게요!',bio:'항공 구조대에서 마지막 옥상이 비었다고 보고했다. 착륙해 확인한 건 아니었다. 비가 오면 젖은 종이로 비행기를 접는다.',body:'견갑골의 잠금 장치가 활공익을 지탱한다. 날개를 접고 나서도 한동안 파란 귀무전기로 구조 요청을 듣는다.'},
  {name:'류미령',era:'전후 재건',role:'수면 기록관',hp:110,power:21,skill:'얕은 잠',equipment:'진자등',quote:'꿈에 나온 사람 말고, 꿈을 꾼 분의 성함은요?',bio:'잠에서 깬 사람들이 들려주는 꿈을 받아 적었다. 교대자에게 넘기기 싫은 꿈 하나를 자기 이름으로 적었다가, 그 주인을 영영 찾지 못했다.',body:'손목의 박동 조절기가 진자등과 같은 속도로 뛴다. 미령은 꿈 얘기를 들을 때면 등을 끄고 가만히 웃는다.'}
 ];
 const limit=42,openingShield=14;
 const defaultTeam=Object.freeze([0,1,2,3]);
 const orders=[Object.freeze([0,3,1,4,2,5]),Object.freeze([0,4,1,5,2,6,3,7])];
 // Infer the party from the frame itself, including unmodified legacy saves.
 // The sequence contains every slot. Resolution skips incapacitated units.
 const teamSize=s=>s.units.length/2;
 const turnOrder=s=>orders[teamSize(s)-3];
 const turnLimit=s=>14*teamSize(s);
 const initialShield=(s=4)=>s?.patrol?0:(typeof s==='number'?s:teamSize(s))===3?openingShield:11;
 // Patrol stats are separate from the fixed roster used by the duel server.
 const elements=['광열','음파','전류'],types=[0,2,1,0,2,1,0,1],conditions=['burn','fear','stun'];
 const element=id=>elements[types[id]];
 const affinity=(a,b)=>[0,1,-1][(types[b]-types[a]+3)%3];
 const rates=[
  {hit:28,skill:56,ult:76}, {hit:11,skill:23,ult:34}, {hit:31,skill:27,ult:41},
  {hit:44,ult:38}, {hit:12,skill:18,ult:27}, {hit:46,ult:36},
  {hit:28,skill:46,ult:61}, {hit:38,skill:57,ult:37}
 ];
 const links=['표식','자신의 보호막','표식','자신의 보호막','보류','메아리','자신의 메아리','보류'];
 const linkBonus=[18,12,21,16,18,22,20,19];
 function enemyBonus(level){
  if(!Number.isInteger(level)||level<1||level>9)throw Error('Invalid patrol level');
  const n=level-1;
  return {hp:-20+n*8,atk:-18+n*6,crit:n*2,resist:n*3};
 }
 // Mulberry32. The cursor belongs to the next state, never to a global
 // stream. Only accepted attacks consume rolls, two per living target.
 function roll(s){
  let a=s.rng=(s.rng+0x6D2B79F5)>>>0;
  a=Math.imul(a^(a>>>15),a|1);
  a^=a+Math.imul(a^(a>>>7),a|61);
  return ((a^(a>>>14))>>>0)*100/4294967296;
 }
 const info={
  burn:['화상','자신의 차례가 끝날 때 보호막을 무시하고 체력 8 감소.',true],
  stun:['기절','다음 행동 1회 생략. 그 뒤 한 차례 기절 면역.',true],
  fear:['공포','다음 차례 공격 피해 25% 감소, 기본 충전 불가. 방어로 해제 가능.',true],
  immune:['기절 면역','다음 행동을 마칠 때까지 다시 기절하지 않습니다.',false],
  mark:['표식','다음에 받는 공격 스킬이나 궁극기에 피해 8이 더해지고 사라집니다.',true],
  hold:['보류','다음 차례에 궁극기를 쓸 수 없습니다. 행동 후 사라집니다.',true],
  echo:['메아리','다음 공격에 피해 12를 더합니다. 광역이면 한 명당 5입니다.',false],
  guarded:['방어','다음 차례 전까지 받는 피해 35% 감소. 다음 차례에는 방어 불가.',false]
 };
 const guard={name:'방어',desc:'자신의 표식·보류 해제, 보호막 12, 받는 피해 35% 감소, 충전 +1. 연속 사용 불가.',target:'self'};
 const skillData=[
  ['섬광','표식 부여','한 명 43 · 보호막 무시 · 표식 소모 시 대기 1회 단축','극야의 끝','한 명 65 · 보호막 무시 · 표식 소모 시 충전 1 회복'],
  ['전격권','자신의 보호막을 최대 8 소모해 그만큼 추가 피해','한 명 30 · 자신 보호막 15 · 표식 소모 시 보호막 21','과부하 개시','한 명 54 · 자신 보호막 18 · 대상의 보호막이 깨지면 보류'],
  ['파편','표식이 있으면 10 추가 피해 · 표식 유지','상대 전원 15 · 표식 부여 · 기존 표식은 소모','기억의 폭우','상대 전원 30 · 표식 소모 시 해당 대상의 보호막 무시'],
  ['경고등','체력 비율이 가장 낮은 아군 보호막 9','아군 전원 보호막 15 · 보류 해제','심야 급행','상대 전원 22 · 아군 전원 보호막 15 · 표식 소모 시 24'],
  ['회수선','표식 부여','한 명 28 · 보류 부여 · 체력 비율 최저 아군 보호막 16','적색 통제선','한 명 46 · 아군 전원 보호막 12 · 표식 소모 시 대상에게 보류'],
  ['잔향','자신에게 메아리 부여','아군 한 명 정화 · 보호막 21 · 메아리 부여 · 대상 충전 +1','공명실','상대 전원 26 · 아군 전원 정화 · 정화된 아군에게 메아리 부여'],
  ['기류','자신 보호막 12 · 이미 있으면 대신 메아리 부여','한 명 32 · 자신 보호막 +10 (최대 20) · 자신의 기존 보호막이나 대상 표식이 있을 때 대상 보호막까지 깨면 메아리','새벽 비행','한 명 50 · 자신 보호막 최대 16을 추가 피해로 전환 · 메아리가 있으면 보호막 유지'],
  ['자장가','대상 메아리를 가져옴 · 없으면 표식 부여','한 명 28 · 보호막 무시 · 보류 부여 · 기존 보류나 공포가 있으면 대상 충전 −1','불 꺼진 병동','상대 전원 25 · 표식 소모 시 해당 대상에게 보류 부여']
 ];
 people.forEach((p,id)=>{
  const [basic,extra,desc,ult,ultDesc]=skillData[id];
  Object.assign(p,{age:[29,34,31,42,37,27,32,36][id],basic,basicDesc:'한 명 '+p.power+' · '+extra,desc,ult,ultDesc});
 });
 function ability(id,mode,patrol=false){
  if(!patrol)return baseAbility(id,mode);
  if(mode==='skip')return {name:'기절',desc:'행동 1회 생략 · 다음 차례까지 기절 면역',target:'self'};
  if(mode==='guard')return {...guard,desc:'자신의 약화 효과 전부 해제 · 보호막 12 · 피해 35% 감소 · 충전 +1 · 연속 사용 불가'};
  const base=baseAbility(id,mode);
  if(id===3&&mode==='skill')return {...base,desc:base.desc+' · 화상 해제'};
  const rate=rates[id][mode];
  if(!rate)return base;
  const effect=info[conditions[types[id]]][0];
  return {...base,desc:base.desc+' · '+effect+' '+rate+'% ('+links[id]+' 시 +'+linkBonus[id]+'%p)'};
 }
 function baseAbility(id,mode){
  const p=people[id];
  if(mode==='guard')return guard;
  if(mode==='hit')return {name:p.basic,desc:p.basicDesc,target:'enemy'};
  if(mode==='skill')return {name:p.skill,desc:p.desc,target:['enemy','enemy','enemies','allies','enemy','ally','enemy','enemy'][id]};
  if(mode==='ult')return {name:p.ult,desc:p.ultDesc,target:[2,3,5,7].includes(id)?'enemies':'enemy'};
  return {name:'시간 초과',desc:'행동 생략',target:'self'};
 }
 function statuses(unit){
  const result=[];
  for(const key in info)if(unit[key]){
   const [label,desc,bad]=info[key];result.push({key,label:key==='burn'?label+' '+unit[key]:label,desc,bad});
  }
  return result;
 }
 function start(teams=[defaultTeam,defaultTeam],now=0){return makeState(teams,now,false)}
 function startPatrol(teams=[defaultTeam,defaultTeam],now=0,{bonus,level=1,seed=0}={}){
  const enemy=enemyBonus(level),s=makeState(teams,now,true);
  if(bonus===undefined)bonus=Array.from({length:teamSize(s)},()=>({}));
  if(!Number.isInteger(seed)||seed<0||seed>0xffffffff||!Array.isArray(bonus)||bonus.length!==teamSize(s))
   throw Error('Invalid patrol setup');
  Object.assign(s,{patrol:true,deadline:null,level,seed,rng:seed});
  s.units.forEach((u,i)=>{
   const stats=u.side?enemy:bonus[i];
   if(!stats||typeof stats!=='object'||Array.isArray(stats))throw Error('Invalid equipment');
   const {hp=0,atk=0,crit=0,resist=0}=stats;
   if(!u.side&&(![hp,atk,crit,resist].every(n=>Number.isInteger(n)&&n>=0)||
    hp>200||atk>100||crit>88||resist>100))throw Error('Invalid equipment');
   u.hp+=hp;
   Object.assign(u,{maxHp:u.hp,atk,crit:12+crit,resist,element:element(u.id),shield:0,
    burn:0,stun:0,immune:0,fear:0});
  });
  return s;
 }
 function makeState(teams,now,patrol){
  if(!Array.isArray(teams)||teams.length!==2||!Number.isFinite(now))throw Error('Invalid lineup');
  const n=teams[0]?.length;
  if(n!==3&&n!==4)throw Error('Invalid lineup');
  for(const team of teams)if(!Array.isArray(team)||team.length!==n||new Set(team).size!==n||
   !Array.from(team).every(i=>Number.isInteger(i)&&i>=0&&i<people.length&&(patrol||teams[0].includes(i))))throw Error('Invalid lineup');
  const units=teams.flatMap((team,side)=>team.map(id=>({side,id,hp:people[id].hp,shield:side?initialShield(n):0,cd:0,energy:1,mark:0,hold:0,echo:0,guarded:0})));
  return {rules:2,units,turn:1,actor:0,deadline:now+60000,result:null};
 }
 function reason(s,mode){
  if(s.result!==null)return '대전 종료';
  const u=s.units[s.actor];
  if(s.patrol&&u.stun)return mode==='skip'?'':'기절';
  if(mode==='hit')return '';
  if(mode==='skill')return u.cd?'대기 '+u.cd:'';
  if(mode==='ult')return u.hold?'보류':u.energy<2?u.energy+' / 2':'';
  if(mode==='guard')return u.guarded?'대기 1':'';
  return '사용 불가';
 }
 const modes=['hit','skill','ult','guard'];
 function commands(s){
  if(s.result!==null)return [];
  const u=s.units[s.actor],list=[];
  if(s.patrol&&u.stun)return [{mode:'skip',target:null}];
  for(const mode of modes){
   if(reason(s,mode))continue;
   const kind=ability(u.id,mode).target;
   if(kind==='enemy'||kind==='ally'){
    s.units.forEach((v,i)=>{
     if(v.hp&&(v.side===u.side)===(kind==='ally'))list.push({mode,target:i});
    });
   }else list.push({mode,target:null});
  }
  return list;
 }
 const same=(x,y)=>!!x&&!!y&&x.mode===y.mode&&x.target===y.target;
 function preview(s,c){
  if(!s.patrol)return accept(s,s.turn,c,s.deadline-1);
  if(!commands(s).some(cmd=>same(cmd,c)))return null;
  return resolve(s,c,0,true);
 }
 function accept(state,turn,command,now){
  if(state.result!==null||state.turn!==turn||!Number.isFinite(now))return null;
  const late=!state.patrol&&now>=state.deadline;
  if(!late&&(!command||!commands(state).some(c=>same(c,command))))return null;
  return resolve(state,late?{mode:'skip',target:null}:command,now);
 }
 // All candidates use this transition, including both AI policies. Only primitive
 // fields are copied, keeping previews and server acceptance side-effect free.
 function resolve(before,{mode,target},now,forecast=false){
  const s={...before,units:before.units.map(v=>({...v}))};
  const {units,turn,actor}=s,u=units[actor],id=u.id,p=people[id],effects=[],notes=[];
  const event={turn,actor,mode,target,effects,notes};
  const friends=[],enemies=[];
  units.forEach((v,i)=>{if(v.hp)(v.side===u.side?friends:enemies).push(i)});
  const max=i=>units[i].maxHp??people[units[i].id].hp;
  const weak=()=>friends.reduce((i,j)=>units[i].hp*max(j)>units[j].hp*max(i)?j:i);
  const name=i=>people[units[i].id].name;
  function shield(i,value){
   const v=units[i],old=v.shield;
   v.shield=Math.max(old,value);
   effects.push({i,shield:v.shield-old});
  }
  function add(i,key){
   const v=units[i];if(v.hp&&!v[key]){v[key]=1;notes.push(name(i)+' '+info[key][0])}
  }
  function cleanse(i,onlyHold=false){
   const v=units[i];
   if(s.patrol){
    const removed=onlyHold?(v.hold||v.burn):(v.hold||v.burn||v.mark||v.fear||v.stun);
    if(!removed)return false;
    v.hold=v.burn=0;
    if(!onlyHold)v.mark=v.stun=v.fear=0;
    notes.push(name(i)+' 정화');return true;
   }
   if(!v.hold&&(onlyHold||!v.mark))return false;
   v.hold=0;if(!onlyHold)v.mark=0;
   notes.push(name(i)+(onlyHold?' 보류 해제':' 정화'));return true;
  }
  const charged=u.echo,wide=ability(id,mode).target==='enemies';
  function defeated(v){
   v.shield=v.mark=v.hold=v.echo=v.guarded=0;
   if(s.patrol)v.burn=v.stun=v.fear=v.immune=0;
  }
  function patrolHit(i,value,fx){
   const v=units[i],prior=before.units[i],source=before.units[actor];
   const key=conditions[types[id]],label=info[key][0],match=affinity(id,v.id);
   const combo=[prior.mark,source.shield,prior.mark,source.shield,prior.hold,source.echo,source.echo,prior.hold][id];
   const base=(key==='stun'&&(prior.stun||prior.immune))?0:rates[id][mode]+(combo?linkBonus[id]:0);
   const chance=Math.round(base*(100-v.resist)/100);
   const crit=!forecast&&roll(s)<u.crit;
   const draw=forecast?100:roll(s);
   Object.assign(fx,{crit,critChance:u.crit,affinity:match,ailment:label,chance});
   if(crit)notes.push(name(i)+' 치명타');
   if(draw<chance)fx.applied=key;
   else if(draw<base)fx.resisted=true;
   return Math.round(value*(100+u.atk)*(100+15*match)*(crit?145:100)*(u.fear?75:100)/1e8);
  }
  function hit(i,value,pierce=false){
   const v=units[i],marked=v.mark&&mode!=='hit';
   if(marked){value+=8;v.mark=0;notes.push(name(i)+' 표식 +8')}
   if(charged){value+=wide?5:12;u.echo=0}
   const fx={i};
   if(s.patrol)value=patrolHit(i,value,fx);
   if(v.guarded)value=Math.floor(value*.65);
   const blocked=pierce?0:Math.min(value,v.shield),loss=Math.min(v.hp,value-blocked);
   v.hp-=loss;v.shield-=blocked;
   if(!v.hp){
    defeated(v);
    if(s.patrol){delete fx.applied;delete fx.resisted}
   }else if(fx.applied){
    v[fx.applied]=fx.applied==='burn'?2:1;
    notes.push(name(i)+' '+fx.ailment);
   }else if(fx.resisted)notes.push(name(i)+' '+fx.ailment+' 저항');
   effects.push({...fx,blocked,loss});
   return {marked,broken:blocked>0&&!v.shield};
  }
  u.cd=Math.max(0,u.cd-1);
  u.guarded=0;
  if(mode==='guard'){cleanse(actor);u.guarded=1;shield(actor,12)}
  if(mode!=='ult'&&mode!=='skip'&&!u.fear)u.energy=Math.min(2,u.energy+1);
  if(mode==='hit'){
   const extra=id===1?Math.min(u.shield,8):id===2&&units[target].mark?10:0;
   if(id===1&&extra){u.shield-=extra;notes.push('보호막 전환 +'+extra)}
   hit(target,p.power+extra);
   if(id===0||id===4)add(target,'mark');
   if(id===3)shield(weak(),9);
   if(id===5)add(actor,'echo');
   if(id===6){
    if(u.shield)add(actor,'echo');
    else shield(actor,12);
   }
   if(id===7){
    if(before.units[target].echo){
     units[target].echo=0;
     notes.push(name(target)+' 메아리 회수');
     add(actor,'echo');
    }else add(target,'mark');
   }
  }
  if(mode==='skill'){
   u.cd=2;
   if(id===0){
    const {marked}=hit(target,43,true);
    if(marked){u.cd=1;notes.push('백야 대기 단축')}
   }
   if(id===1)shield(actor,hit(target,30).marked?21:15);
   if(id===2)for(const i of enemies){if(!hit(i,15).marked)add(i,'mark')}
   if(id===3)for(const i of friends){shield(i,15);cleanse(i,true)}
   if(id===4){hit(target,28);add(target,'hold');shield(weak(),16)}
   if(id===5){
    cleanse(target);shield(target,21);add(target,'echo');
    if(units[target].energy<2){units[target].energy++;notes.push(name(target)+' 충전 +1')}
   }
   if(id===6){
    const {broken,marked}=hit(target,32);
    if(broken&&(marked||u.shield))add(actor,'echo');
    shield(actor,Math.min(20,u.shield+10));
   }
   if(id===7){
    const prior=before.units[target],v=units[target];
    hit(target,28,true);add(target,'hold');
    if(v.hp&&v.energy&&(prior.hold||prior.fear)){
     v.energy--;notes.push(name(target)+' 충전 −1');
    }
   }
  }
  if(mode==='ult'){
   u.energy=0;
   if(id===0){
    const {marked}=hit(target,65,true);
    if(marked){u.energy=1;notes.push('충전 +1')}
   }
   if(id===1){if(hit(target,54).broken)add(target,'hold');shield(actor,18)}
   if(id===2)for(const i of enemies)hit(i,30,!!units[i].mark);
   if(id===3){
    let value=15;
    for(const i of enemies)if(hit(i,22).marked)value=24;
    for(const i of friends)shield(i,value);
   }
   if(id===4){if(hit(target,46).marked)add(target,'hold');for(const i of friends)shield(i,12)}
   if(id===5){
    for(const i of enemies)hit(i,26);
    for(const i of friends)if(cleanse(i))add(i,'echo');
   }
   if(id===6){
    const lift=Math.min(16,u.shield);
    if(lift){
     if(!charged)u.shield-=lift;
     notes.push((charged?'보호막 유지 +':'보호막 전환 +')+lift);
    }
    hit(target,50+lift);
   }
   if(id===7)for(const i of enemies)if(hit(i,25).marked)add(i,'hold');
  }
  if(charged&&effects.some(f=>f.loss!==undefined))notes.unshift('메아리 +'+(wide?5:12));
  if(u.hold)u.hold=0;
  if(s.patrol){
   if(u.fear&&mode!=='skip')notes.push('공포 · 피해 감소 · 기본 충전 차단');
   u.fear=0;
   u.immune=u.stun;u.stun=0;
   if(mode==='skip')notes.push(name(actor)+' 기절 · 행동 생략');
   if(u.burn){
    const loss=Math.min(u.hp,8);
    u.hp-=loss;u.burn--;
    effects.push({i:actor,loss,blocked:0,burn:true});
    notes.push(name(actor)+' 화상 −'+loss);
    if(!u.hp)defeated(u);
   }
  }
  const defeatedEnemy=enemies.every(i=>!units[i].hp);
  if(!u.hp&&friends.every(i=>!units[i].hp))s.result=defeatedEnemy?2:1-u.side;
  else if(defeatedEnemy)s.result=u.side;
  else if(turn===turnLimit(s))s.result=2;
  else{
   const order=turnOrder(s);
   let k=order.indexOf(actor);
   do{k=(k+1)%order.length}while(!units[order[k]].hp);
   s.actor=order[k];s.turn++;s.deadline=s.patrol?null:now+60000;
  }
  return {state:s,event};
 }

 function ai(s,style=1){
  const actor=s.actor,u=s.units[actor],safe=style===2;
  function score(c){
   const {state:after,event}=resolve(s,c,s.deadline-1,true);
   let sum=0;
   s.units.forEach((v,i)=>{
    if(!v.hp)return;
    const next=after.units[i],friend=v.side===u.side;
    const damage=v.hp-next.hp;
    if(!friend){
     sum+=damage+(v.shield-next.shield)*.65+(damage&&!next.hp?105:0)
         +damage*(1-v.hp/(v.maxHp??people[v.id].hp))*(safe?.22:.69);
     if(damage&&next.hp&&next.hp<30)sum+=safe?3:8;
     if(u.id===7&&next.hp&&next.energy<v.energy)sum+=safe?10:6;
    }else{
     sum+=(next.shield-v.shield)*(safe?.88:.49);
     if(s.patrol){
      sum-=damage+(next.hp?0:105);
      if(next.hp){
       if(v.stun&&!next.stun)sum+=42;
       if(v.fear&&!next.fear&&actor!==i)sum+=16;
       if(v.burn&&!next.burn)sum+=8*(v.burn-(damage?1:0));
      }
     }
     if(c.mode==='guard'&&i===actor)sum+=Math.max(0,45-v.hp)*(safe?.63:.36);
    }
    if(next.hp){
     const inc=k=>(next[k]||0)-(v[k]||0);
     const delta=inc('mark')*-6+inc('hold')*(v.energy===2?-19:-3)+
       inc('echo')*9+inc('energy')*(friend&&i!==actor?12:3)+inc('guarded')*8;
     sum+=friend?delta:-delta;
    }
   });
   if(s.patrol)for(const fx of event.effects){
    if(!fx.ailment||!after.units[fx.i].hp)continue;
    const v=s.units[fx.i];
    const expected=types[u.id]===0?8*(2-v.burn):types[u.id]===1?(v.fear?0:16):35;
    sum+=(fx.chance*expected+fx.critChance*fx.loss*.45)/100;
   }
   return sum;
  }
  let best=null,value=-Infinity;
  for(const c of commands(s)){
   const n=score(c);
   if(n>value){best=c;value=n}
  }
  return best;
 }
 return {people,limit,openingShield,initialShield,defaultTeam,teamSize,turnLimit,turnOrder,start,startPatrol,enemyBonus,element,affinity,commands,accept,preview,ai,same,ability,statuses,reason};
})();
if(typeof module!=='undefined')module.exports=Duel;

;
'use strict';
const $=s=>document.querySelector(s),game=$('#game'),dialog=$('#dialog'),people=Duel.people;
const pad=n=>String(n).padStart(2,'0');
const icons={
 sound:'M3 9h4l5-4v14l-5-4H3z M16 8q4 4 0 8 M19 5q7 7 0 14',
 mute:'M3 9h4l5-4v14l-5-4H3z M16 9l6 6m0-6-6 6',
 full:'M9 4H4v5m11-5h5v5M4 15v5h5m6 0h5v-5',
 settings:'M10 2h4l.8 2.7 2.2 1.2 2.7-.5 2 3.4-1.9 2v2.4l1.9 2-2 3.4-2.7-.5-2.2 1.2L14 22h-4l-.8-2.7L7 18l-2.7.6-2-3.4 1.9-2v-2.4l-1.9-2 2-3.4 2.7.5 2.2-1.2z M15.4 12a3.4 3.4 0 1 1-6.8 0a3.4 3.4 0 1 1 6.8 0',
 book:'M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5q-5-2-10 1v14M5 9l4 .5M5 12l4 .5',
 swords:'M4 3l4 1 12 13-3 3L4 7zM14 20l6-6m-2 5 3 3M14.5 8l4-4 3-1-1 4-3.5 3.5M9 13l-5 5 2 2 5-5m-7-1 6 6m-5-1-3 3',
 archive:'M3 4h18v5H3zM5 9v11h14V9M9 13h6',
 next:'M8 5l7 7-7 7',back:'M20 12H4m7-7-7 7 7 7',close:'M5 5l14 14M5 19 19 5',pin:'M12 22Q4 14 4 10a8 8 0 0 1 16 0q0 4-8 12M15 10a3 3 0 1 1-6 0a3 3 0 1 1 6 0',
 log:'M4 6h16M4 12h16M4 18h12',shield:'M12 2l9 4q0 12-9 16Q3 18 3 6z',bolt:'M14 2 4 14h7l-1 8L20 9h-7z',play:'M6 3v18l14-9Z',check:'M3 12l6 6L21 6',pause:'M8 4v16M16 4v16',info:'M22 12a10 10 0 1 0-20 0a10 10 0 1 0 20 0M12 11v6m0-10v.5',repeat:'M3 11a9 9 0 1 1 2 7M3 4v7h7'
};
function icon(id){return '<svg aria-hidden="true" class="ico" viewBox="0 0 24 24"><path d="'+icons[id]+'"/></svg>'}
function button(action,label,cls='',attrs=''){return '<button class="'+cls+'" onclick="'+action+'" '+attrs+'>'+label+'</button>'}
function ib(action,id,title){return button(action,icon(id),'ib','aria-label="'+title+'" title="'+title+'"')}
function face(i){return '<i class="face f'+i+'"></i>'}
function unit(i){return '<i class="unit u'+i+'"></i>'}
function read(k,def){try{return JSON.parse(localStorage.getItem('sweep07_'+k))??def}catch{return def}}
let storage=true;
function save(k,v){try{localStorage.setItem('sweep07_'+k,JSON.stringify(v));return true}catch{storage=false;return false}}
let config={volume:65,sound:true,rain:true,fast:false,music:48,fx:78,voice:90,ambience:28,...read('config',{})},screenName='',cleanup=()=>{};
function setOpt(key,val){config[key]=val;save('config',config);volume();document.querySelectorAll('.audioButton').forEach(b=>b.innerHTML=icon(config.sound?'sound':'mute'))}
function mute(){setOpt('sound',!config.sound);if(config.sound)playFX('tap',.4)}
async function fullscreen(){try{if(document.fullscreenElement)await document.exitFullscreen();else await document.documentElement.requestFullscreen()}catch{popup('전체 화면','이 브라우저는 전체 화면 전환을 지원하지 않습니다.')}}
function controls(){return '<div class="tools">'+button("mute()",icon(config.sound?'sound':'mute'),'ib audioButton','aria-label="소리 전환" title="소리 전환"')+ib('settings()','settings','환경 설정')+ib('fullscreen()','full','전체 화면')+'</div>'}
function popup(title,content){
 dialog.innerHTML='<div class="row"><h2>'+title+'</h2>'+ib('dialog.close()','close','닫기')+'</div><div class="inside">'+content+'</div>';
 if(!dialog.open)dialog.showModal();
}
function settings(){
 const sliders=[['volume','전체 음량'],['voice','전투 음성'],['fx','효과음'],['music','배경 음악'],['ambience','환경음']];
 popup('환경 설정','<div class="mixer">'+sliders.map(([k,label])=>`<label>${label}<input aria-label="${label}" type="range" min="0" max="100" value="${config[k]}" oninput="setOpt('${k}',+this.value);this.nextElementSibling.value=this.value"><output>${config[k]}</output></label>`).join('')+'</div>'+
 '<p>전투 대사와 현장 무전에는 한국어 합성 음성이 사용됩니다.</p>'+
 [['sound','소리 켜기'],['rain','빗줄기와 불씨'],['fast','대사 즉시 표시']].map(([k,t])=>`<label>${t}<input type="checkbox" ${config[k]?'checked':''} onchange="setOpt('${k}',this.checked)"></label>`).join('')+'<p>'+(storage?'이야기와 최근 대전, 장비와 출동 기록은 이 브라우저에 저장됩니다. 공방에서 장비 기록을 백업할 수 있습니다.':'브라우저의 저장 공간을 사용할 수 없어 창을 닫으면 진행이 사라집니다.')+' 대화 중에는 화면을 누르거나 Space 키로 넘길 수 있습니다.</p>');
}
function keepDialog(name){return dialog.open&&name==='arena'&&!$('#sendMove')}
function view(name,bg,content){
 cleanup();cleanup=()=>{};screenName=name;readyArt(name);soundScene(name);if(!keepDialog(name))dialog.close();
 $('#back').className=bg;game.className=name;game.innerHTML=content;game.scrollTop=0;
}
function header(title,tag,action='home()',extra=controls()){
 return '<header><div class="line">'+ib(action,'back','뒤로')+'<b>'+title+'</b><small>'+tag+'</small></div>'+extra+'</header>';
}
function home(){
 restoreMain();
 autoRead=false;
 const has=story.pos>0||story.chapter>0;
 const menu=[['book',story.done?'이야기 다시 보기':has?'이야기 계속하기':'이야기 시작','STORY',story.done?'episodes()':'storyView()'],['pin','유실 구역','장비 회수','patrolHome()'],['swords','전술 대전','4 VS 4','setup()'],['play','스킬 시연','SHOWCASE','showcase()'],['archive','기억보관소','대원 · 삽화','archive()']];
 view('home','title',`<header>
 <div class="brand"><svg viewBox="0 0 54 46" fill="currentColor" aria-hidden="true"><path d="M0 9h17l-4 6H4zm6 10h9l4 7h-9zm5 10h10l6 11 6-11h10L33 45H21zM54 9H37l4 6h9zm-6 10h-9l-4 7h9z"/><path fill="#ff6338" d="M23 0h8v8h7v8h-7v10h-8V16h-7V8h7z"/></svg>
 <div>제07 회수반<small>RECOVERY UNIT</small></div></div>${controls()}</header>
 <section class="lobby"><div class="wordmark"><canvas id="logo" width="1540" height="352" aria-label="SWEEPERS"></canvas>
 <div class="kr"><i></i>스위퍼즈<i></i></div></div>
 <p class="motto">누군가는, 끝까지 사람이라 불러야 하니까.</p>
 <nav>${menu.map(([id,title,sub,fn],i)=>button(fn,icon(id)+'<b>'+title+'</b><small>'+sub+'</small>'+icon('next'),'navitem '+(!i?'primary':''))).join('')}</nav><div class="bookmarks">${button("episodes()",icon("book")+"회차 선택","chapterLink")}${button("Gear.open() ",icon("archive")+"장비 공방","chapterLink")}${read("cleared",story.done)?button("afterhours()",icon("play")+"심야 교대","chapterLink"):""}</div>
 </section>
 <footer><div class="location">${icon('pin')}<b>서울</b><span>2226</span><em></em>을지로 제4격리동</div><div class="version"><i></i> 전투 합성 음성 &nbsp; / &nbsp; VER 1.2.0</div></footer>`);
 Keepsake.title();
 const canvas=$('#logo');
 document.fonts.load('320px Anton').then(()=>{
 const c=canvas.getContext('2d'); c.font='320px Anton,Impact,sans-serif';
 c.fillStyle='#f7f8f6';c.transform(1,0,-.105,1,36,0);c.save();c.scale(1504/c.measureText('SWEEPERS').width,1);c.fillText('SWEEPERS',0,314);c.restore();
 c.globalCompositeOperation='destination-out';
 let seed=23;function rand(){seed=(seed*16807)%2147483647;return seed/2147483647}
 for(let i=0;i<8800;i++){let x=rand()*1540,y=rand()*352;c.globalAlpha=rand()*.83;c.fillRect(x,y,rand()**6*7+1,rand()*3)}
 c.globalAlpha=1;c.beginPath();c.moveTo(0,253);c.lineTo(1540,147);c.lineTo(1540,151);c.lineTo(0,262);c.fill();
 });
}
const rain=$('#rain'),ctx=rain.getContext('2d');
const drops=Array.from({length:170},(_,i)=>[Math.random(),Math.random(),Math.random(),i<23]);
let last=0;
function rainLoop(t){
 requestAnimationFrame(rainLoop);
 if(t-last<32)return;last=t;
 const w=innerWidth,h=innerHeight;
 if(rain.width!==w||rain.height!==h){rain.width=w;rain.height=h}
 ctx.clearRect(0,0,w,h);
 if(!config.rain||!['home','setup'].includes(screenName))return;
 for(let [x,y,s,fire] of drops){
 let yy=(y+t*(fire?-.00005:.00062)*(.4+s)+100000)%1*h,xx=(x-yy*.00012+t*(fire?.00003:0)+1)%1*w;
 ctx.strokeStyle=fire?'rgba(255,112,51,'+(.4+.4*Math.sin(t/700+y*50))+')':'rgba(189,219,255,'+(.08+s*.17)+')';
 ctx.lineWidth=fire?1.8:1;ctx.beginPath();ctx.moveTo(xx,yy);ctx.lineTo(xx+(fire?6:4)*s,yy-(fire?4:24)*s);ctx.stroke();
 }
}
requestAnimationFrame(rainLoop);
document.addEventListener('keydown',e=>{
 if(dialog.open||e.repeat)return;
 if(e.key==='Escape'){const back=$('header .line button');if(back)back.click()}
 if(e.code==='Space'&&screenName==='story'&&!e.target.closest('button')){e.preventDefault();nextLine()}
});

;
'use strict';
// Single offline mix. Music transitions survive view changes and hit timing follows the scene clock.
let audio,master,limiter,activeVoice,score,bed;
const tracks={},buffers=new Map(),playingFX=new Set();
function gainTo(node,x,time=.03){
 if(!node)return;
 node.gain.cancelScheduledValues(audio.currentTime);
 node.gain.setTargetAtTime(x,audio.currentTime,time);
}
function initAudio(){
 if(!window.AudioContext)return;
 if(audio){if(audio.state==='suspended')audio.resume();return}
 audio=new AudioContext({latencyHint:'interactive'});
 master=audio.createGain();master.connect(audio.destination);
 limiter=audio.createDynamicsCompressor();
 Object.assign(limiter.threshold,{value:-8});limiter.knee.value=7;limiter.ratio.value=10;limiter.attack.value=.003;limiter.release.value=.2;
 limiter.connect(master);
 for(const name of ['music','fx','voice','ambience']){
  const b=tracks[name]=audio.createGain();b.gain.value=0;b.connect(limiter);
 }
 volume();
 queueMicrotask(()=>{if(!score&&!bed)soundScene(screenName)});

}
function decodeSound(id){
 if(!buffers.has(id)){
  if(typeof STATIC_SITE!=='undefined'){
   if(!audioPaths[id])return Promise.resolve(null);
   const task=fetch(audioPaths[id]).then(res=>{if(!res.ok)throw Error(id);return res.arrayBuffer()}).then(data=>audio.decodeAudioData(data)).catch(()=>{buffers.delete(id);return null});
   buffers.set(id,task);return task;
  }
  const raw=songs[id];
  if(!raw)return Promise.resolve(null);
  const data=typeof Uint8Array.fromBase64==='function'?Uint8Array.fromBase64(raw):Uint8Array.from(atob(raw),c=>c.charCodeAt(0));
  buffers.set(id,audio.decodeAudioData(data.buffer).catch(e=>{console.warn(id,e);return null}));
 }
 return buffers.get(id);
}
function soundClip(id,bus,level=1,pan=0,loop=false,rate=1){
 const clip={id,stopped:false};
 clip.stop=(fade=.026)=>{
  if(clip.stopped)return;
  clip.stopped=true;
  if(clip.node){gainTo(clip.amp,0,fade/4);clip.node.stop(audio.currentTime+fade)}
 };
 clip.ready=decodeSound(id).then(buffer=>{
  if(!buffer||clip.stopped)return false;
  const src=clip.node=audio.createBufferSource(),amp=clip.amp=audio.createGain();
  src.buffer=buffer;src.loop=loop;src.playbackRate.value=rate;
  const fade=loop||bus==='music';amp.gain.value=fade?0:level;src.connect(amp);
  if(pan&&audio.createStereoPanner){
   const stereo=audio.createStereoPanner();stereo.pan.value=pan;amp.connect(stereo);stereo.connect(tracks[bus]);
  }else amp.connect(tracks[bus]);
  if(fade)gainTo(amp,level,loop?.45:.27);
  src.onended=()=>{
   playingFX.delete(clip);
   if(clip===activeVoice)stopVoice(true);
   if(bus==='music'||bus==='ambience'){
    if((bus==='music'?score:bed)?.id===id||(bus==='music'?score:bed)?.id==null)buffers.delete(id);
    clip.node=null;clip.amp=null;clip.ended=true;
   }
  };
  src.start();return true;
 });
 return clip;
}
function volume(){
 if(!audio)return;
 const on=config.sound&&config.volume>0,duck=activeVoice&&config.voice>0;
 gainTo(master,on?config.volume/65:0,.012);
 gainTo(tracks.voice,config.voice/83);
 gainTo(tracks.ambience,config.ambience/194);
 gainTo(tracks.music,config.music/(duck?211:137),duck?.105:.48);
 gainTo(tracks.fx,config.fx/(duck?129:92));
 if((!on||!config.voice)&&activeVoice)stopVoice();
}
function stopVoice(done=false){
 const old=activeVoice;activeVoice=null;
 if(!old)return;
 if(!done)old.stop();
 volume();
}
function voiceLine(line){
 stopVoice();
 if(!audio||!config.sound||!config.volume||!config.voice||!voiced[line])return;
 const clip=activeVoice=soundClip(voiced[line],'voice');
 volume();clip.ready.then(ok=>{if(!ok&&activeVoice===clip)stopVoice(true)});
}
function playFX(id,level=1,pan=0,rate=1){
 if(!audio||!config.sound||!config.fx)return;
 const clip=soundClip(id,'fx',level,pan,false,rate);
 playingFX.add(clip);clip.ready.then(ok=>{if(!ok)playingFX.delete(clip)});return clip;
}
// Themes are scored for individual scenes and end in room tone. We don't
// restart a finished piece on every line of dialogue, or loop a drum pattern.
function soundPlan(name){
 if(name==='arena field')return ['crossing','awning'];
 if(name==='arena'&&match?.patrol){
  const n=match.frames.at(-1).level;
  return n>=7?['terminus','platform']:n>=4?['relay','awning']:['press','awning'];
 }
 if(name==='arena'||name==='arena showcase')return ['gallery','awning'];
 if(name==='story'){
  const seen=key=>pages().slice(0,story.pos+1).some(row=>row[4]===key);
  switch(story.chapter){
   case 0:return [seen('call')?null:'thaw','indoor'];
   case 1:return [seen('protest')?null:'paper','awning'];
   case 2:return [seen('knock')?null:'workshop','indoor'];
   case 3:return [seen('write')?'pencilTheme':null,'indoor'];
   case 4:return ['handoff','indoor'];
   case 5:return [seen('uncover')?null:'lastbell','railBed'];
   case 6:return [null,'railBed'];
   case 7:return [seen('bench')?'firstlight':null,'railBed'];
   case 8:return [seen('notice')?'nightdress':null,'awning'];
   case 9:return [seen('extinguished')?'pencilTheme':null,'awning'];
  }
 }
 if(name==='ending')return ['pencilTheme','indoor'];
 if(name==='afterhours')return [null,'indoor'];
 if(name==='platformCase')return [null,'railBed'];
 if(name==='gear')return ['workshop','indoor'];
 if(name==='patrolMap'||name==='patrolReport')return [null,'awning'];
 if(name==='archive')return ['nightdress','awning'];
 if(name==='setup')return [null,'awning'];
 return ['margin','awning'];
}
let oldLocation='';
function soundScene(name){
 if(!audio)return;
 stopVoice();
 const combat=name.startsWith('arena'),[next,space]=soundPlan(name);
 if(name!==oldLocation){
  for(const fx of playingFX)fx.stop(.115);
  oldLocation=name;
  if(combat){
   for(const k of ['crit','guard','tick'])decodeSound(k);
   const ids=name==='arena field'?[0]:people.map((_,id)=>id);
   for(const i of ids){
    if(config.voice){
     decodeSound('ult'+i);
     if(name!=='arena field')for(let j=0;j<3;j++)decodeSound('call'+i+j);
    }
    if(config.fx)for(let j=0;j<3;j++)for(const key of ['move','impact'])decodeSound(key+i+j);
   }
  }
 }
 const change=(cur,key,bus)=>{
  if((cur?.id??null)===key)return cur;
  if(cur){
   cur.stop(bus==='music'?1.45:1.2);
   buffers.delete(cur.id);
  }
  if(!key)return null;
  const clip=soundClip(key,bus,1,0,bus==='ambience');
  clip.ready.then(ok=>{
   if(ok||clip.stopped)return;
   if(clip===score)score=null;
   if(clip===bed)bed=null;
  });
  return clip;
 };
 score=change(score,next,'music');
 bed=change(bed,space,'ambience');
}
const deliveries=Array.from({length:people.length},()=>[0,0]);
let lastBark=0;
function battleCall(a,forced){
 const n=a.basic?0:1,sequence=deliveries[a.id][n]++;
 const now=performance.now();
 if(!forced&&((now-lastBark<2780&&lastBark)||a.basic&&sequence%3!==0||!a.basic&&sequence%4===3))return;
 lastBark=now;
 a.bark=battleCalls[a.id][a.basic?0:1+sequence%2];
 voiceLine(a.bark);
}
function combatSound(a,hit,side){
 const n=a.ult?2:a.basic?0:1,key=(hit?'impact':'move')+a.id+n;
 const sign=(side===0?1:-1)*(hit?1:-1);
 playFX(key,hit?(a.ult?1.32:a.basic?.94:1.08):.89,sign*(a.ult?.085:.22),hit?.98+Math.random()*.04:1);
}
document.addEventListener('click',e=>{
 initAudio();
 const btn=e.target.closest('button');
 if(!btn||btn.matches('.actor,.audioButton,.advance'))return;
 playFX(btn.matches('.primary,.choice')?'latch':btn.matches('.tech,.coin')?'tap':'page',.48,0,.93+.1*Math.random());
},true);
document.addEventListener('visibilitychange',()=>{
 if(!audio)return;
 if(document.hidden)audio.suspend();else audio.resume();
});


;
'use strict';
// Stable recording keys allow save migration and branching without moving voice files.
const chaptersText=[
 [
  ["ep0_0","서울 · 2226","thaw","냉동실에서 제일 먼저 녹은 건, 이름표였다. 물에 번진 세 글자를 소매로 닦다가, 그제야 알았다. 내 이름이구나."],
  ["ep0_1","보존국 방송실","thaw","모집일입니다. 결원 네 자리. 서로 다른 시기의 보존 ‘데이터’를 해동합니다."],
  ["ep0_2",0,"0,1","윤서하…… 응급 기록사예요. 어제까진…… 종로에서 야간 근무 중이었는데."],
  ["ep0_3",1,"0,1","잠깐. 어제가 언젠데? 나, 종로에 전기 다시 넣을 때 거기 있었어. 전쟁 끝나고…… 아홉 해쯤?"],
  ["ep0_4",2,"2,3","이상하네요. 제 기록엔 거기, 의체 공장이 있는데. 아, 잠깐만요. 세 분 다요. 귀 뒤에 붙은 라벨은, 제가 직접 읽을게요."],
  ["ep0_5",3,"2,3","백도경입니다. 제가 마지막 열차를 세웠을 땐…… 서울에 전기가 들어오는 역이, 딱 세 곳 남아 있었어요."],
  ["why",0,"0,1","잠깐만요. 저 시계, 이천이백이십육 년이라고 써 있는데…… 맞아요?"],
  ["calendar",1,"0,1","응. 선배는 이백 년 잤네. 난 이번에 열하루. 우린 자리가 빌 때마다 깨워."],
  ["wall","윤서하의 기록","ward","벽에는 서울 지도가 걸려 있었다. 내가 일하던 병원 자리엔, 보존국 제삼 실험실."],
  ["war",2,"0,2","전쟁 때, 사람들이 만든 지휘망끼리 싸웠어요. 마지막에 살아남은 쪽이 자기한테 명령하던 사람들까지 다 쓸어버렸고요."],
  ["left",0,"0,2","그럼 우린 왜 살려 둔 거예요?"],
  ["awake",2,"0,2","같은 사람을 몇 번씩 깨워도, 한 번씩은 처음 보는 짓을 한대요. 그게 재밌다나 봐요."],
  ["ep0_7","보존국 방송실","ward","제07 회수반에 배속합니다. 업무 범위는 손상 ‘데이터’의 정리 및 수리. 결원은 수시로 충원합니다."],
  ["stamp","윤서하의 기록","ward","내 코트 주머니엔 도장이 두 개 들어 있었다. 수리 완료. 폐기. 응급실에선 환자 이름부터 물었는데."],
  ["job",3,"3,1","우린 스위퍼즈예요. 실험이 끝난 사람을 찾아서, 어느 쪽 도장을 찍을지 결정하죠."],
  ["ep0_8",1,"0,1","야, 수리 완료에 서명하지 마. 다음 실험에 넣어도 된단 뜻이야. 나도…… 저번 모집일에야 알았어."],
  ["loop",1,"0,1","내가 고친 사람은 살던 데로 돌려보내 줬거든. 그래서 다행인 줄 알았지."],
  ["loop2",2,"0,2","집에 가서 뭘 하는지까지가 실험이에요. 손이 자기 말을 듣는지, 남의 기억을 따라가는지."],
  ["ep0_9",0,"0,1","그럼…… 지금까지 몇 번이나……"],
  ["ep0_10","처리 번호 04-071","ward","내 말이 채 끝나기도 전에 프린터가 울렸다. 첫 호출지, 을지로 고가 아래. 이름을 적는 칸엔, 네모난 구멍이 뚫려 있었다."],
  ["call","보존국 이송과","ward","을지 인쇄소. 의체 오작동 신고 한 건. 접수 서명 확인. 이송반 도착 전까지 현장 대기 바랍니다."],
  ["carbon",1,"firstcall","잠깐. 이 번호…… 내가 지난번에 손 고쳐 준 사람이야."],
  ["palm",1,"firstcall","그날 자기 손으로 우산 펴는 것까지 봤는데…… 왜 또 이 번호가 나와?"]
 ],
 [
  ["ep1_0","을지로 · 인쇄소 앞","bridge","인쇄소 셔터 안쪽. 비가 새는 자리에 누군가 종이컵을 놓고 있었다. 세 번째 컵을 놓다가, 우리와 눈이 마주쳤다."],
  ["cups","낯선 목소리","meeting","거기 밟지 마세요. 그 컵 옮기면 저 기계에 물 들어가요. 종이가 다 젖어."],
  ["ep1_1","낯선 목소리","meeting","우리 애가 곧 학교 끝날 시간인데…… 아니지. 내가 오늘…… 입학하는 날이었나?"],
  ["bell","윤서하의 기록","meeting","손목에서 학교 종이 울렸다. 그 사람의 왼손이 제멋대로 종이컵을 구겼다. 컵 밑에 찍힌 번호는 내 서류와 같았다."],
  ["ep1_2",2,"bridge","저 손목, 억지로 이식한 거예요. 세 사람의 기억이 겹쳐 있어요. 어느 게 먼저였는진…… 모르겠어요."],
  ["bad",1,"1,2","저 손엔 원래 소리가 안 났어. 수리실에서 뭘 더 붙인 거야?"],
  ["askcare",0,"meeting","저희는 칠 반이에요. 저분은 해온 씨고, 저는……."],
  ["ep1_3","윤서하의 기록","meeting","무릎을 굽혀 눈높이를 맞췄다. 늘 이쯤에서 내가 먼저 이름을 물었다."],
  ["ep1_4","낯선 목소리","meeting","왜 안 물어보세요? 다른 분들은 꼭, 내가 틀릴 때까지 물어보던데."],
  ["ep1_5",0,"meeting","천천히 하셔도 돼요. 저도 여기 앉아서, 빗소리 좀 들을게요."],
  ["needs",0,"meeting","지금 제일 먼저 해 드렸으면 하는 게 있어요?"],
  ["ep1_4b","낯선 목소리","meeting","저기요. 저 빨간 등이 깜빡일 때마다, 손목에서 종소리가 나요. 잠깐만 꺼 주면 안 돼요?"],
  ["ep1_5b",0,"meeting","등을 가려 드릴게요. 손목엔 손대지 않을게요."],
  ["ep1_6","낯선 목소리","meeting","선우. 오늘은 그렇게 불러 주세요. 성은…… 그건 나중에. 이 손이 내 건지도, 잘 모르겠어요."],
  ["school","선우","meeting","종이 울리면 꼭 뛰어가야 할 것 같아요. 애를 데리러 가는지, 내가 엄마를 찾으러 가는지……."],
  ["ticket",0,"meeting","수리실에 데려다 달라고, 직접 서명하셨어요?"],
  ["request","선우","meeting","물 새는 데 좀 봐 달라고 썼어요. 이 골목에서 아직 인쇄되는 건 저 기계 하나예요."],
  ["under","윤서하의 기록","bridge","신고함을 열었다. 윗장엔 누수 신고. 밑장엔 이송과. 서명이 두 장에 걸쳐 번져 있었다. 어느 쪽에 먼저 썼는지, 종이로는 알 수 없었다."],
  ["ep1_7",3,"bridge","선우 씨. 저 문 너머에 비를 피할 데가 있어요. 같이 가시겠어요?"],
  ["ep1_8","선우","meeting","문까진 같이 가요. 그다음엔, 나한테 다시 물어봐요."],
  ["route","백도경의 무전","bridge","왼쪽은 우리 공방, 오른쪽은 수리실로 가는 승강기입니다. 문턱까지만 모시겠습니다."],
  ["line","윤서하의 기록","bridge","승강기 쪽에서 여자가 걸어왔다. 구 반의 붉은 완장에 적힌 이름, 강재인. 그녀가 손을 들자, 붉은 이송 띠가 골목 양쪽에서 풀려 나왔다."],
  ["protest","선우","bridge","잠깐만요. 저, 손 고치러 온 거 아니에요! 저기요!"],
  ["shut","강재인","restrain","접수 뒤에 마음이 바뀌셨으면 수리실에서 철회하셔야 해요."],
  ["law",0,"restrain","마음이 바뀐 게 아니라, 처음부터 다른 일로 서명하셨다고요."],
  ["proof","강재인","restrain","그럼 접수 서류를 보여 주세요. 지금 제 화면엔 이분 서명이 떠 있어요. 이대로 문이 닫히면 못 돌려요."],
  ["screen",1,"1,0","종이는 다 젖었잖아. 인쇄기엔 처음 서명한 화면이 남아. 접수할 때 본 걸 그대로 보여 주면 돼."],
  ["previous",1,"1,0","선배, 저 띠가 닫히면 승강기가 바로 출발해. 내가 먼저 원본을 찾을까? 도경 씨한테 문부터 잡아 달랠까?"],
  ["ep1_10",1,"1,0","내가 원본 열게. 두 번 두드리면 한 줄 더 끊어. 저번에도 이러니까…… 아, 선배는 처음이지."],
  ["ep1_10b",3,"3,2","제가 도착 안내를 반복해서 문을 잡아 둘게요. 이솔 씨, 그동안 원본을 부탁해요."],
  ["hold",0,"restrain","선우 씨, 제 뒤에 계실래요? 저 띠가 문을 다 막으면, 이쪽에선 목소리가 안 들려요."],
  ["listen","선우","restrain","옆에 설게요. 내 목소리가 들려야 한다면서요."],
  ["field","field","bridge",""],
  ["copy","강재인","restrain","여기, 원본에 누수라고 적혀 있네요. 선우 씨, 제 쪽에서도 들립니다. 말씀하세요."],
  ["sign","선우","restrain","지붕에서 물 새는 것만 고쳐 주세요. 내 손은 그대로 두고요."],
  ["separate","강재인","restrain","……네. 누수 한 건. 이송은 보류. 이송 전에 거절했다고 적겠습니다."],
  ["media","윤서하의 기록","bridge","문을 잡은 재인의 장갑도, 도경 씨가 내민 장갑도 같은 회색이었다. 선우 씨는 붉은 완장이 멀어지는 걸 보고서야 그 손을 잡았다."],
  ["night","강재인","jaein","다음 교대는 다섯 시 십 분이에요. 그 전까지 사유를 안 보내면 또 사람이 와요."]
 ],
 [
  ["door","제07 회수반 · 공방 문간","bridge","공방 문턱에서 선우 씨가 먼저 손을 놓았다. 해온은 문을 열어 둔 채 빗물이 든 컵부터 내려놓았다."],
  ["asked","선우","bridge","아까 그 소리, 손목에서 나는 거 맞아요? 저 안에서도 똑같은 종이 울리는데."],
  ["radio",2,"lab","이 종소리, 우리 라디오에서 매일 틀어요. 해온 씨, 라디오 좀 봐 줄래요?"],
  ["aside10",1,"lab","어라, 선배? 또 전원도 안 켜고 고장 신고했어?"],
  ["ep2_1",2,"lab","꺼 놨어요. 그런데 방금 선우 씨 손목에서 우리 방송 첫 두 마디가 나왔어요. 치직, 치지직. 두 박자 다음엔 피아노."],
  ["ep2_2",1,"lab","아하! 그럼, 손 빌려줄까? 내 손가락 다섯 개로 칠 수 있는 곡이면 돼."],
  ["knock","윤서하의 기록","lab","해온이 쇠 손가락으로 탁자를 두 번 두드렸다. 문간에서 같은 박자가 돌아왔다. 종이컵 바닥을 톡, 톡."],
  ["recognise","선우","lab","그 소리 기억나요. 전에 내 손 고쳐 준 분이죠? 아프면 두 번 두드리라고."],
  ["hum",2,"lab","이 다음에 피아노가 나와야 하는데……."],
  ["answer","선우","lab","피아노는 끝까지 들어 본 적 없어요. 두 번 두드려도 안 멈춰 주니까, 귀를 막았거든요."],
  ["old",1,"lab","……그때 두 번 두드린 거, 들었어요. 근데 전 선이 헐거운 줄 알고, 더 조였어요."],
  ["ep2_3",2,"lab","해온 씨. 그 손, 통증을 끌 수 있죠? 근데…… 왜 켜 두는 거예요?"],
  ["ep2_4",1,"lab","뜨거운 컵을 들었을 때, 딱 좋거든. 아프면 내가 끄면 되고. 그걸 누가 대신 정하는 게, 난 싫어."],
  ["return",1,"lab","선우 씨. 그때 제가 먼저 손을 뗐어야 했어요. 두 번 두드리라고 해 놓고…… 미안해요."],
  ["ep2_5","공방 문간","lab","문 너머에서 종이컵 하나가 굴러 나왔다. 선우 씨는 아직도 문턱에 서 있었다."],
  ["ep2_6","선우","lab","여기까진 왔는데…… 들어가도 돼요? 손이 계속 울려요."],
  ["welcome",1,"lab","그럼요. 저, 이쪽 의자요. 발밑에 선 조심하시고."],
  ["ep2_7",1,"lab","저…… 안쪽 단자까지 살펴봐도 될까요?"],
  ["ep2_8","선우","lab","아뇨. 그냥…… 컵이 안 미끄러지게 감쌀 천만 좀 주세요."],
  ["thread","윤서하의 기록","record","해온이 두 손을 무릎에 내려놓았다. 나는 스카프 끝을 잘라 컵에 감았다. 이번에는 선우 씨 손에 컵이 그대로 남았다."],
  ["permission",0,"record","아까 하신 말씀, 여기 적을게요. 지붕은 고쳐 달라고. 손은 그대로 두라고."],
  ["erase","선우","record","잠깐만요. 그 종이 밑에 또 한 장 있는 거 아니에요?"],
  ["back","윤서하의 기록","record","나는 밑장을 빼서 불빛에 비췄다. 작은 글씨가 보였다. 거부 발화는 다음 실험의 질문으로 쓸 수 있음."],
  ["private","선우","record","내 말은 이 수첩에만 적어요. 저쪽엔…… 내 목소리까지 주진 말아 줘요."],
  ["dilemma",0,"record","사유만 짧게 적어 보낼까요? 빈칸으로 두면, 다음 반이 와서 또 물어볼 거예요."],
  ["decide","선우","record","둘 다 싫어요. 그래도 당신이 보고해야 한다면, 보내기 전에 나한테 보여 줘요."],
  ["ep2_10","윤서하의 기록","record","“본인이 원하지 않음.” 꾹 눌러 썼더니, 아래 장까지 자국이 남았다."],
  ["ep2_10b","윤서하의 기록","record","빈칸 위에 자를 대고 선을 하나 긋는다. 설명을 적지 않으면…… 누가 이 종이를 다시 집어 들까?"],
  ["paperA","선우","record","본인이 원하지 않음. 그래요. 그 말만 보내요."],
  ["paperB","선우","record","네. 다음 사람이 오면 이쪽에 앉혀요. 나도 이번엔 뭘 보고 왔는지부터 물어볼래요."]
 ],
 [
  ["nighttime","공방 · 야간 당직","record","전송 버튼을 누르자 프린터가 돌아갔다. 제일 먼저 나온 건, 우리가 보내지 않은 말이었다."],
  ["receipt","기록과 · 전사본 04-071","record","내 말은 이 수첩에만 적어요. 저쪽엔…… 내 목소리까지 주진 말아 줘요."],
  ["wire",1,"lab","이솔아. 카메라는 내가 뽑았잖아. 어디서 듣고 있는 거야?"],
  ["ep3_2",2,"lab","카메라만 껐어요. 제 귀에서…… 목소리가 계속 올라가고 있었대요."],
  ["ep3_1","보존국 기록과","lab","거부 사유 수집. 다음 양식에 ‘본인 의사’ 항목을 추가합니다. 응답자의 발화도 함께 수집합니다."],
  ["ep3_1b","보존국 기록과","lab","사유 미기입. 다음 회수반에 확인을 재배정합니다. 재방문 간격을 측정합니다."],
  ["mute",2,"pencil","제 귀로 넘어가는 건 끊을 수 있어요. 대신 저도 안 들려요. 누가 옆에 앉아서…… 써 줄래요?"],
  ["pencil",1,"pencil","나 여기 있어. 이리 와. 복사지 없는 걸로 줄게."],
  ["circle","윤서하의 기록","pencil","이솔 씨가 귀 뒤를 눌렀다. 해온이 두 번 불러도 돌아보지 않았다. 종이에 이솔아, 써서 밀어 주자 그 옆에 동그라미를 그렸다."],
  ["sorry",0,"record","선우 씨, 미안해요. 이걸 지워도 저쪽에 넘어간 건 못 지워요."],
  ["request2","선우","record","그럼 종이랑 연필 좀 빌려줘요. 이번 건 내가 쓸게요. 여기선 읽지 말고, 나중에 혼자 봐요."],
  ["write","윤서하의 기록","record","선우 씨는 컵을 내려놓고, 오른손으로 한 줄을 썼다. 종이를 반으로 접어 내 쪽으로 밀었다."],
  ["uniform",3,"bridge","아까 승강기 앞에서요. 선우 씨가 제 손을 보더군요. 저도 저쪽이랑 똑같은 장갑을 끼고 있었어요."],
  ["ep3_3",3,"bridge","승강기 앞에서 저 사람한텐 싫다고 했잖아요. 제 손을 잡고 여기로 올 땐…… 저한테도 그럴 수 있었을까요?"],
  ["knockback","강재인의 무전","bridge","칠 반, 들려요? 인쇄소 천장 밑에 양동이 놨어요. 저도 이 정도는 해도 되겠죠?"],
  ["reply","선우","record","양동이는 두 번째 기계 뒤에 놔 주세요. 첫 번째 기계는 비 맞아도 돼요. 거긴 원래 고장 났거든요."],
  ["ep3_4","선우","record","아까 말없이 앉아 있던 분. 다음에도…… 와 줄래요? 이번엔 내가 먼저 물을게요. 이름이 뭐예요?"],
  ["ep3_4b","선우","record","컵에 감은 천, 다음에 돌려줄게요. 그때 저한테 필요한 게 뭔지, 또 물어봐 줄래요?"],
  ["ep3_5",0,"record","윤서하예요. 저도…… 오늘은 그렇게 불러 주세요."],
  ["ep3_5b",0,"record","네. 오늘 해 주신 대답을 내일도 그대로 쓰진 않을게요."],
  ["ep3_6","윤서하의 기록","record","가족이 마지막에 내게 한 말은, 아직도 두 가지로 들린다. “다녀와.” “돌아와.” 둘 중 하나를 지우는 대신, 공책을 한 장 넘겼다."],
  ["open","윤서하의 기록","record","혼자 남은 뒤, 수첩에 끼워 둔 쪽지를 펴 봤다. 딱 한 줄이었다."],
  ["note","선우의 쪽지","record","내일도 내가 이 이름을 고르면, 그때는 두 번 불러 주세요."],
  ["ep3_7",0,"record","선우. 오늘 이 사람이 고른 이름. 누군가는, 끝까지 사람이라 불러야 하니까."],
  ["watch","보존국 관측실","ward","공동 서명 보류. 이송반과 회수반의 충돌 기록은 상위 관람석으로 이관합니다."],
  ["last","당직 기록 · 새벽 두 시","lab","작업을 마친 프린터가 다시 종이를 물었다. 해온은 복숭아 통조림을 따느라 그 소릴 듣지 못했다."]
 ]
];

;
'use strict';
const fresh=()=>({edition:3,chapter:0,pos:0,care:null,report:null,echo:null,done:false});
let story=read('story',fresh()),typing=false,reveal,autoRead=false;
const chapters=['모집일','빈칸의 이름','수리 완료의 반대말','관찰자의 빈자리'];
const care=['곁에 앉아 기다리기','지금 필요한 것을 묻기'],report=['거부 사유를 남기기','미완료 칸만 남기기'],echo=['해온과 접수 원본 찾기','도경과 승강기 붙잡기'];
const branches={ep1_4:'care',ep1_5:'care',ep1_10:'echo',ep2_10:'report',ep3_1:'report',ep3_4:'care',ep3_5:'care'};
const branchRules={};
for(const [base,flag] of Object.entries(branches)){branchRules[base]=[flag,0];branchRules[base+'b']=[flag,1]}
branchRules.needs=['care',1];branchRules.paperA=['report',0];branchRules.paperB=['report',1];
function pages(){
 const opts={ep1_3:care,previous:echo,decide:report};
 return chaptersText[story.chapter].filter(([key])=>{
  const condition=branchRules[key];return !condition||(story[condition[0]]??0)===condition[1]
 }).map(([key,speaker,scene,text])=>[speaker,text,opts[key],scene,key]);
}
// Match a saved position from the original shorter edition by story beat.
if(!story.edition){
 if(!story.done&&story.chapter<4){
  const [c,n]=[story.chapter,story.pos];
  const previous=[['ep0_0','ep0_1','ep0_2','ep0_3','ep0_4','ep0_5','wall','ep0_7','ep0_8','ep0_9','ep0_10'],
   ['ep1_0','ep1_1','ep1_2','ep1_3','ep1_4','ep1_5','ep1_6','ep1_7','ep1_8','ticket','ticket','ticket'],
   ['aside10','ep2_1','ep2_2','ep2_3','ep2_4','ep2_5','ep2_6','ep2_7','ep2_8','thread','ep2_10'],
   ['nighttime','ep3_1','ep3_2','ep3_3','ep3_4','ep3_5','ep3_6','ep3_7','watch']][c][n];
  story.pos=Math.max(0,pages().findIndex(l=>l[4]===previous||l[4]===previous+'b'));
 }
 story.edition=3;
}
if(story.edition===2){
 if(story.chapter===3 && story.pos>=pages().findIndex(l=>l[4]==='circle'))story.pos++;
 story.edition=3;
}
let mainStory=null;
function restoreMain(){
 if(mainStory){story=mainStory;mainStory=null}
}
function episodes(){
 const current=mainStory||story,unlocked=Math.max(read('unlocked',0),current.chapter);
 const sub=['냉동실에 놓인 네 장의 이름표','누수 신고와 이송 접수증','공방에 놓인 종이컵 하나','선우가 고른 이름'];
 const list=chapters.map((title,i)=>button('readEpisode('+i+')','<small>0'+(i+1)+'</small><span><b>'+title+'</b><br>'+(unlocked>=i?sub[i]:'이전 회차를 마치면 열립니다.')+'</span>'+icon(unlocked>=i?'play':'next'),'episode',unlocked>=i?'':'disabled')).join('');
 popup('회차 선택',(!current.done?button('continueMain()',icon('play')+'이어서 읽기　·　'+chapters[current.chapter],'btn primary resumeBook'):'')+list+
 (read('cleared',current.done)?button('restoreMain();afterhours()','<small>EX</small><span><b>심야 교대</b><br>제07 회수반의 야간 기록</span>'+icon('play'),'episode'):'')+
 '<p>회차를 선택하면 처음부터 다시 읽습니다. 다시 읽는 동안에는 원래 진행과 선택이 유지됩니다.</p>'+
 ((current.chapter||current.pos||current.done)?button('newStory()','처음부터 새로 시작','btn'):''));
}
function continueMain(){restoreMain();storyView()}
function readEpisode(c){
 const current=mainStory||story;
 if(!current.done&&c===current.chapter&&current.pos===0)return continueMain();
 if(!mainStory)mainStory=story;
 story={...mainStory,chapter:c,pos:0,done:false};
 autoRead=false;storyView();
}
function newStory(){
 popup('처음부터 읽기','기존 회수 기록과 선택이 새 이야기로 바뀝니다. 대전 기록은 유지됩니다.<br><br>'+button('resetStory()','처음부터 시작','btn primary'));
}
function resetStory(){mainStory=null;story=fresh();storyView()}
function memories(){
 popup('회수 기록',chapters.map((c,i)=>'<p>'+pad(i+1)+'　'+c+'　'+(story.done||i<story.chapter?'완독':i===story.chapter?'기록 중':'미개방')+'</p>').join('')+
 (story.care!==null?'<hr><p>선우　·　'+care[story.care]+'</p>':'')+(story.echo!==null?'<p>이송 저지　·　'+echo[story.echo]+'</p>':'')+(story.report!==null?'<p>보고서　·　'+report[story.report]+'</p>':'')+(story.chapter>=2?button('illustration()','공방 삽화 보기','btn artShow'):'')+button(story.done?'ending()':'storyView()',story.done?'마지막 메모':'이야기로 이동','btn primary')+((story.chapter||story.pos)&&!story.done?' '+button('newStory()','처음부터','btn'):''));
}
// Show the contradictory documents at the point Seoha sees them. No future evidence.
function docket(key){
 const alert=key==='call';
 if(!alert&&key!=='under'&&key!=='media')return '';
 const held=key==='media';
 return '<aside class="docket '+(alert?'dispatchForm':'')+'"><div class="carbon">'+
  '<small>보존국 이송과　/　04–071</small><strong>수리실 이송 접수증</strong>'+
  '<p>서명　　'+(held?'원본 대조 완료':'접수 확인')+'</p><b>'+(held?'이송 보류':'이송 대기')+'</b></div>'+
  (alert?'':'<div class="slip"><small>을지로 시설과　/　04–071</small><strong>누수 신고서</strong><p>을지 인쇄소　·　지붕 누수</p><i>인쇄기에 물이 들어와요.</i></div>')+'</aside>';
}
function storyView(){
 if(!mainStory){save('story',story);save('unlocked',Math.max(story.chapter,read('unlocked',0)))}
 const {chapter:c,pos:n}=story,lines=pages(),[who,line,opts]=lines[n];
 if(who==='field')return field();
 const name=people[who]?.name||who,setting=lines[n][3],key=lines[n][4];
 const cast=setting.includes(',')?setting.split(',').map(Number):null;
 const painted=!!Album.get(setting);
 const bg=painted?'printBG':cast?(c===0?'ward':'bridge'):setting==='jaein'?'bridge':setting+((who===2||who==='선우'||who==='낯선 목소리')?' isol':' moon');
 const isChar=!!people[who]&&!painted;
 const actors=cast?cast.map((id,j)=>'<div class="closeup duo '+(j?'east':'west')+(id===who?' speaking':' listening')+'">'+storyUnit(id)+'</div>').join(''):setting==='jaein'?'<div class="closeup supervisor">'+(config.useClothes?storyUnit(4):'')+'</div>':isChar?'<div class="closeup">'+storyUnit(who)+'</div>':'';
 
 view('story',bg,header(chapters[c],'EP. '+pad(c+1)+'　/　'+(c===0?'제4격리동':c===1?(['ep1_7','ep1_8'].includes(key)||n>=lines.findIndex(l=>l[4]==='route')?'이송 승강기 앞':'을지 인쇄소'):c===2?'회수반 공방':'공방 · 야간 당직'),'home()',`<div class="tools">${ib('quietStory()','eyeOff','대화창 숨기기 · H')}${ib('episodes()','book','회차 선택')}${ib('logBook()','log','대화 기록')}${button('toggleAuto()',autoRead?'자동 ON':'자동','ib auto')}${ib('settings()','settings','환경 설정')}</div>`)+`
 <div class="storyScene" onclick="nextLine()">${actors}${docket(key)}</div>
 <section class="speech"><div class="speaker"><strong>${name}</strong><small>${people[who]?.role||''}</small><small>${pad(n+1-lines.slice(0,n).filter(l=>l[0]==='field').length)} / ${pad(lines.length-(c===1?1:0))}</small></div>
 <div class="read" onclick="nextLine()"><p id="spoken"></p></div>
 ${opts?'<div class="choices">'+opts.map((s,i)=>button('decide('+i+')',s+icon('next'),'choice')).join('')+'</div>':button('nextLine()',n===lines.length-1?(c===3?'기록 마치기':'다음 장')+icon('next'):lines[n+1]?.[0]==='field'?'이송 저지'+icon('next'):'다음'+icon('next'),'advance')}
 </section>`);
 if(painted)framePrint(setting,who,key);
 const cue={ep0_10:'printer',bell:'chime',asked:'chime',knock:'knocks',nighttime:'printer',last:'printer'}[key];
 const foley=cue?playFX(cue,cue==='knocks'?1.1:.63):null;
 let i=0,id,wait;
 function autoNext(){
  if(dialog.open||document.hidden){wait=setTimeout(autoNext,160);return}
  nextLine();
 }
 typing=true;
 reveal=()=>{clearInterval(id);typing=false;$('#spoken').textContent=line;clearTimeout(wait);if(autoRead&&!opts)wait=setTimeout(autoNext,Math.max(2200,1000+line.length*65))};
 if(config.fast)reveal();else id=setInterval(()=>{if(i>=line.length)reveal();else $('#spoken').textContent=line.slice(0,++i)},24);
 cleanup=()=>{foley?.stop(.12);clearInterval(id);clearTimeout(wait)};
}
function toggleAuto(){
 autoRead=!autoRead;
 const btn=$('.story .tools .auto');
 btn.textContent=autoRead?'자동 ON':'자동';btn.setAttribute('aria-pressed',String(autoRead));
 if(!typing)reveal();
}
function caseNotes(){
 const c=story.chapter,seen=k=>pages().slice(0,story.pos+1).some(l=>l[4]===k);
 if(!c&&!seen('call'))return '서하가 냉동실에서 눈을 떴다. 서울, 2226년.';
 if(!c||c===1&&!seen('ep1_6'))return '첫 호출은 을지 인쇄소. 보존국은 손목 의체가 고장 났다고 했다.';
 if(c===1&&!seen('under'))return '오늘은 선우라고 불러 달랬다. 손목에서 학교 종소리가 난다.';
 if(c===1&&!seen('field'))return '선우 씨는 지붕을 고쳐 달랬다. 수리실에는 이송 신청이 들어갔다. 같은 서명이다.';
 if(c===1||c===2&&!seen('private'))return '선우 씨가 이송을 거절했다. 교대는 새벽 다섯 시 십 분. 사유를 비우면 다음 반이 온다.';
 if(c===2)return '선우 씨는 자기 말을 보존국에 넘기지 말아 달랬다. 보고서를 보내기 전에 함께 읽기로 했다.';
 return (story.report===0?'선우 씨와 정한 한 문장만 보냈다.':'거부 사유를 비워 보냈다.')+(seen('receipt')?' 그런데 보내지 않은 말이 돌아왔다.':'');
}
function logBook(){
 const past=pages().slice(0,story.pos+1);
 const row=([who,line])=>'<div class="em">'+(people[who]?.name||who)+'</div><p>'+line+'</p>';
 const fieldRows=[0,1,2,3,story.echo===0?4:5,6,story.care===0?7:8,9,story.echo===0?10:11,12,13,14,15];
 popup('대화 기록','<div class="logEntries">'+past.map(l=>l[0]==='field'?'<hr>'+fieldRows.map(i=>row(transferScript[i])).join('')+'<hr>':row(l)).join('')+'<aside class="marginNote"><b>서하의 수첩</b>'+caseNotes()+'</aside></div>');
 const entries=$('.logEntries');entries.scrollTop=entries.scrollHeight;
}
function nextLine(){
 if(game.classList.contains('noChrome'))return quietStory();
 if(typing)return reveal();
 if(pages()[story.pos][2])return;
 forward();
}
function decide(i){
 const opts=pages()[story.pos][2];
 story[opts===care?'care':opts===report?'report':'echo']=i;forward();
}
function forward(){
 if(++story.pos===pages().length){
  if(mainStory){
   autoRead=false;stopVoice();const c=story.chapter;
   story.pos--;
   const next=c<3&&Math.max(read('unlocked',0),mainStory.chapter)>c;
   view('ending','bridge dim',header('회차 다시 보기','EP. '+pad(c+1))+ '<section class="sheet"><small>RECORD　/　0'+(c+1)+'</small><h1>'+chapters[c]+'</h1><p>다시 읽기를 마쳤습니다. 기존 선택과 진행은 그대로 남아 있습니다.</p><div class="row compact">'+button('episodes()','회차 목록','btn')+(next?button('readEpisode('+(c+1)+')','다음 회차','btn primary'):button('home()','타이틀로','btn primary'))+'</div></section>');return;
  }
  story.chapter++;story.pos=0
 }
 if(story.chapter===4){story.done=true;save('story',story);save('cleared',true);save('unlocked',4);return ending()}
 storyView();
}
function ending(){
 view('ending','record dim',header('제07 회수반','EPILOGUE')+`<div class="sheet">
 <small>04–071 &nbsp; / &nbsp; 비공식 회수 기록</small><h1>오늘의 이름, 선우</h1>
 <p>${story.care===0?'빗소리를 함께 들었다. 선우 씨가 내 이름을 물었다.':'스카프 한 조각을 빌려 드렸다. 다음에 다시 묻기로 했다.'}</p>
 <p>${story.report===0?'거부 사유를 보냈다. 다음 양식에는 본인의 말을 옮겨 적는 칸이 생겼다.':'거부 사유를 비워 뒀다. 다섯 시 십 분에 올 다음 반에게 같은 질문이 넘어갔다.'}</p>
 <p>이송은 보류됐다. 선우 씨는 공방에서 잠시 눈을 붙였다. 보내지 않은 말까지 인쇄된 종이를 나는 아직 버리지 못했다.</p>
 <div class="serial">관찰 진행 중　 /　 제1부 끝</div>
 ${button('afterhours()',icon('play')+'외전　·　심야 교대','btn primary resumeBook')}
 <div class="row compact">${button('home()','타이틀로','btn')}${button('archive()','기억보관소','btn primary')}</div></div>`);
}
function bar(n,max){return '<div class="bar"><i style="width:'+Math.max(0,n/max*100)+'%"></i></div>'}
function illustration(){
 popup('공방의 밤','<div class="gallery"></div>'+button('memories()','회수 기록으로','btn'));
}

;
'use strict';
// Layout is in model coordinates, 512 × 768. Separate rigid parts turn about
// anatomical / fabric pins. A small overlap at each seam covers the joint.
const Acting=(()=>{
 const rigs=[
  {
   waist:[305,257],seam:'M0 265 L226 265 279 267 324 250 373 251 512 268',
   neck:[302,127],head:'M0 156 L240 156 273 126 294 121 319 126 380 133 512 120',
   pin:[249,157],loose:'M0 0H157L200 61 243 62 250 92 208 134 236 147 225 171 233 195 243 230 189 274 184 368 127 373 104 407 0 403Z',
   eyes:[[319,77,9,5,.13]],skin:'#e9cfc7'
  },
  {
   waist:[300,325],seam:'M0 306 L160 310 210 298 255 320 362 326 512 329',
   neck:[298,147],head:'M0 172 L217 165 262 150 296 162 343 151 382 121 512 117',
   pin:[222,46],loose:'M0 0H213L224 42 218 60 205 86 200 112 181 140 182 165 0 175Z',
   eyes:[[280,102,10,9,-.16],[320,95,6,9,-.16]],skin:'#ffead7',
   arm:[367,271],hand:'M355 265 L377 291 412 296 488 321 480 110 389 116 392 221 Z'
  },
  {
   waist:[293,306],seam:'M0 297L233 289 268 304 322 295 362 297 512 285',
   neck:[275,145],head:'M0 146 L236 139 275 139 292 143 324 149 325 93 512 93',
   pin:[240,50],loose:'M0 0 H239 L250 43 232 80 221 137 214 188 182 218 190 250 206 282 195 364 103 405 0 374Z',
   eyes:[[293,107,8,4,.26],[313,113,3,3,.25]],skin:'#eddbd5',
   arm:[345,251],hand:'M326 234L343 261 358 274 414 261 500 258 500 110 352 110 335 179 346 197Z'
  },
  {
   waist:[306,263],seam:'M0 270 L252 261 296 257 349 251 402 258 512 238',
   neck:[269,130],head:'M0 149 L229 146 267 130 317 129 512 130',
   pin:[222,88],loose:'M0 64L202 74 218 86 217 107 228 127 205 142 0 138Z',
   eyes:[[286,82,10,4,.27]],skin:'#f3dcd4',
   arm:[363,321],hand:'M352 327 L385 313 487 312 502 556 454 552 370 414 Z'
  },
  {
   waist:[256,286],seam:'M0 307 L181 297 215 300 238 283 285 285 327 310 512 314',
   neck:[208,109],head:'M0 118 L175 105 195 109 221 113 247 125 310 126 512 116',
   arm:[283,166],hand:'M270 119 L285 159 286 199 352 212 368 421 481 423 512 330 512 50 307 76 Z',
   pin:[433,164],loose:'M421 174 L442 164 468 156 497 451 342 451 354 201 421 199 Z',
   eyes:[[231,62,10,4,.28]],skin:'#f2ddcf'
  },
  {
   waist:[303,276],seam:'M0 262 L174 264 212 276 260 275 316 270 340 276 356 317 512 330',
   neck:[263,126],head:'M0 117 L182 121 205 122 211 140 232 136 243 124 274 128 328 134 512 108',
   arm:[363,265],hand:'M351 251 L357 274 376 290 389 266 415 242 473 131 340 156 330 217 359 221Z',
   pin:[165,339],loose:'M0 275 L134 290 189 269 152 350 113 399 140 415 190 385 227 352 239 350 199 407 158 464 114 555 0 576Z',
   eyes:[[285,77,10,4,.37]],skin:'#f0dbd7'
  },
  {
   waist:[341,282],seam:'M0 352 L218 345 248 317 288 302 337 274 364 268 386 304 512 299',
   neck:[308,121],head:'M0 151 L244 136 272 120 293 113 324 121 362 124 398 84 512 83',
   arm:[419,214],hand:'M403 224 L399 194 396 166 377 141 351 87 383 65 451 94 498 191 465 250 408 245 Z',
   pin:[270,52],loose:'M0 0H296L287 33 260 47 272 66 282 92 265 117 249 124 239 143 219 158 186 168 174 183 150 195 121 196 94 223 82 266 0 311Z',
   extra:[216,332,'M0 390 L109 344 153 302 201 278 204 303 224 334 254 344 245 402 202 471 126 562 0 562 Z',[0,272,268,295]],
   eyes:[[334,73,9,4,.36]],skin:'#f3d2bf'
  },
  {
   waist:[318,268],seam:'M0 334 L203 324 236 314 270 293 320 269 359 283 412 337 512 328',
   neck:[279,136],head:'M0 135 L234 149 268 136 279 128 303 135 325 118 339 117 512 86',
   arm:[380,279],hand:'M370 278 L393 259 452 201 504 203 506 262 421 271 404 290 381 301 Z',
   pin:[463,253],loose:'M424 258 L449 250 464 256 469 260 485 254 509 332 509 467 415 467Z',
   extra:[222,69,'M0 0H253L237 24 227 63 239 78 247 116 223 163 221 239 219 295 166 326 130 376 99 382 0 395Z',[0,0,261,395]],
   eyes:[[306,87,9,4,.27]],skin:'#ebd0cb'
  }
 ];

 // Idle artwork has a 512 × 768 model. Cache at source resolution on large
 // displays, trimming sleeves, faces and loose props to their moving bounds.
 const buffers=[],limbs=[];
 function sheet(w,h,s=1){
  const cv=document.createElement('canvas');
  cv.width=w*s;cv.height=h*s;
  const c=cv.getContext('2d');c.scale(s,s);return c;
 }
 function split(base,path,pad,box,pin=null){
  const b=base.canvas,s=base.getTransform().a;
  const [x,y,w,h]=box;
  const layer=sheet(w,h,s),path2=new Path2D(path);
  layer.translate(-x,-y);layer.save();layer.clip(path2);
  layer.drawImage(b,0,0,b.width/s,b.height/s);layer.restore();
  base.save();base.globalCompositeOperation='destination-out';base.fill(path2);
  base.globalCompositeOperation='source-over';
  if(pin){
   base.beginPath();base.arc(pin[0],pin[1],pin[2]||33,0,Math.PI*2);base.clip();
  }
  const border=sheet(w,h,s);
  border.translate(-x,-y);border.lineWidth=2*pad;border.stroke(path2);
  border.globalCompositeOperation='source-in';border.drawImage(layer.canvas,x,y,w,h);
  base.drawImage(border.canvas,x,y,w,h);base.restore();
  border.canvas.width=1;
  return [layer.canvas,x,y,w,h];
 }
 function paint(c,part){c.drawImage(part[0],part[1],part[2],part[3],part[4])}
 function turn(c,p,a){c.translate(...p);c.rotate(a);c.translate(-p[0],-p[1])}
 function cut(im,id,s){
  const r=rigs[id];
  const base=sheet(512,768,s);base.drawImage(im,0,0,512,768);
  const bbox=[[0,0,260,405],[0,0,233,184],[0,0,255,412],[0,62,237,96],[337,150,165,303],[0,260,246,326],[0,0,300,315],[411,243,101,228]][id];
  const prop=[null,[340,97,172,235],[318,100,194,186],[340,292,170,272],[260,45,252,389],[324,123,175,169],[345,60,163,192],[364,195,146,111]][id];
  const tail=split(base,r.loose,id===5?6:3,bbox);
  const arm=r.hand?split(base,r.hand,5,prop):null;
  const extra=r.extra?split(base,r.extra[2],4,r.extra[3],[...r.extra.slice(0,2),42]):null;
  const body=sheet(512,356,s);
  // The neutral part below the waist never moves. Keep an overlap at the belt.
  const seam=new Path2D(r.seam+' V0 H0 Z');
  body.clip(seam);body.drawImage(base.canvas,0,0,512,768);
  base.save();base.globalCompositeOperation='destination-out';base.fill(seam);
  base.restore();
  const lip=sheet(512,356,s);lip.lineWidth=14;lip.stroke(seam);lip.globalCompositeOperation='source-in';
  lip.drawImage(body.canvas,0,0,512,356);base.drawImage(lip.canvas,0,0,512,356);lip.canvas.width=1;
  const face=split(body,r.head+' V0 H0 Z',5,[0,0,512,182]);
  return buffers[id]={im,base:base.canvas,body:body.canvas,face,arm,tail,extra};
 }
 function blink(c,r,b){
  if(b<.01)return;
  for(const [x,y,w,h,rad] of r.eyes){
   c.save();c.translate(x,y);c.rotate(rad);c.globalAlpha*=b;
   c.fillStyle=r.skin;c.beginPath();c.ellipse(0,0,w+2,h+1,0,0,Math.PI*2);c.fill();
   c.strokeStyle='#392b3d';c.lineWidth=2.1;c.beginPath();c.moveTo(-w-1,.5);
   c.quadraticCurveTo(1,4*b,w,1);c.lineTo(w+1,-.6);c.stroke();c.restore();
  }
 }
 const idleBeat=[2.34,3.46,2.12,1.97,2.2,2.85,2.68,1.78];
 // A direct 1536 -> 210 pixel render samples only four neighbouring texels
 // on several Canvas 2D backends. Prepare progressively smaller layers
 // once per rig, after the alpha masks so their edges are filtered too.
 function half(image){
  const ctx=sheet(Math.ceil(image.width/2),Math.ceil(image.height/2));
  ctx.drawImage(image,0,0,ctx.canvas.width,ctx.canvas.height);
  return ctx.canvas;
 }
 const halfPart=part=>part&&[half(part[0]),...part.slice(1)];
 function mini(parts){
  if(!parts.next)parts.next={
   base:half(parts.base),body:half(parts.body),arm:halfPart(parts.arm),
   face:halfPart(parts.face),extra:halfPart(parts.extra),tail:halfPart(parts.tail)
  };
  return parts.next;
 }
 function idle(scene,v,img,w,h,dx){
  const id=v.id,c=scene.c,r=rigs[id],m=c.getTransform(),height=h*Math.hypot(m.c,m.d);
  let parts=buffers[id];
  // Build the full-size rig only if it will actually reach the screen.
  // A later zoom may promote this actor, but never reallocates on zoom-out.
  const hd=height>732&&img.naturalWidth>=970;
  if(parts?.im!==img||hd&&parts.base.height<1536)parts=cut(img,id,hd?2:1);
  while(parts.base.height>height*2.1&&parts.base.height>=256)parts=mini(parts);
  const t=v.clock*.001+1.51*id+(v.dir<0?1.86:0),phase=t*idleBeat[id]+.16*Math.sin(.81*t);
  const breath=Math.sin(phase),gust=.87*Math.sin(t*3.74+.16)+.39*Math.sin(t*5.53)+.19*Math.cos(t*7.8);
  const glance=t%[5.08,3.31,5.74,6.52,4.98,3.69,4.16,5.59][id];
  const gesture=ramp(glance,.39,.81)*(1-ramp(glance,1.05,1.59));
  const close=t%[3.31,2.54,4.23,5.15,3.63,3.07,3.33,5.11][id];
  const blinkWeight=a=>ramp(a,.03,.073)*(1-ramp(a,.108,.186));
  const eyes=blinkWeight(close)+(id===1||id===5?blinkWeight(close-.233):0);
  const sway=id===7?.102*Math.sin(t*3.61)+.194*Math.sin(glance*5.6-3.1)*gesture:
   [.029,.132,.067,.076,.112,.071,.081][id]*gust;
  c.save();c.translate(dx,-h);c.scale(w/512,h/768);
  function loose(){
   c.save();turn(c,r.pin,sway);paint(c,parts.tail);c.restore();
  }
  if(id===5)loose();
  if(id===6){
   c.save();turn(c,r.extra.slice(0,2),.031*Math.sin(t*3.22)-.174*gesture);
   paint(c,parts.extra);c.globalCompositeOperation='lighter';
   c.globalAlpha*=.41+.23*breath;scene.glow(151,411,49,'#28beff');c.restore();
  }
  c.drawImage(parts.base,0,0,512,768);
  turn(c,r.waist,[.011,.019,.012,.009,.011,.016,.014,.009][id]*breath);
  c.translate(0,breath*(id===1?2.9:2.1));
  if(id===7){
   c.save();turn(c,r.extra.slice(0,2),.032*gust);paint(c,parts.extra);c.restore();
  }
  if(id!==4&&id!==5&&id!==7)loose();
  c.drawImage(parts.body,0,0,512,356);
  c.save();
  turn(c,r.neck,.022*Math.sin(phase-.8)+.008*gust+[.027,-.059,.056,-.026,.034,-.051,-.052,.057][id]*gesture);
  paint(c,parts.face);blink(c,r,eyes);
  if(id===5){
   c.save();c.translate(230,87);c.rotate(-.094);c.globalCompositeOperation='lighter';
   c.fillStyle='#beee3d';c.globalAlpha*=.46;
   for(let i=-2;i<=2;i++)c.fillRect(i*5-2,2,3,-(5+10*noise(i+Math.floor(t*9))));
   scene.glow(0,-4,16,'#9dcc0a');c.restore();
  }
  c.restore();
  if(parts.arm){
   c.save();turn(c,r.arm,[0,.077,.018,.039,.031,.036,.029,.031][id]*Math.sin(phase-.81)
    +[0,-.092,-.019,.06,-.059,-.037,-.049,-.092][id]*gesture);
   if(id===4)loose();
   if(id===7){
    c.save();turn(c,r.pin,sway);
    paint(c,parts.tail);c.globalAlpha*=.53+.22*breath;
    c.globalCompositeOperation='lighter';scene.glow(464,359,60,'#ff2871');c.restore();
   }
   paint(c,parts.arm);
   c.globalCompositeOperation='lighter';
   c.globalAlpha*=.34+.18*breath+.19*gesture;
   if(id===1)scene.glow(436,144,19,'#ffc11d');
   if(id===3)scene.glow(445,478,51,'#f43216');
   if(id===5)scene.glow(363,189,22,'#c24abf');
   if(id===2){
    scene.glow(367,198,61,'#11eaff');c.fillStyle='#7eeeff';
    for(let j=0;j<3;j++){
     const u=fract(t*.34+j*.311);c.fillRect(389+u*41,159-u*48,16+14*u,3);
    }
   }
   c.restore();
  }
  c.restore();
 }

 // Cel-local coordinates: shoulder and elbow follow the leading hand.
 // Bent elbows release after the shoulder, so the hand accelerates last.
 const joints=[
  {s:[332,137],e:[369,132],edge:'M347 114L337 128 330 152 327 166 590 168V94H382 L360 117Z',rot:.46,curl:-.91},
  {s:[343,178],e:[400,166],edge:'M374 139L356 155 335 174 318 213 518 225V109 H386Z',rot:.68,curl:-1.32},
  {s:[268,148],e:[322,141],edge:'M265 119L254 143 250 167 286 187 362 208 507 262V0 H305L292 107Z',rot:.22,curl:-.59},
  {s:[351,133],e:[435,125],edge:'M357 109L343 121 332 135 324 157 596 174V74H393L374 106Z',rot:.54,curl:-1.04},
  {s:[308,116],e:[359,116],edge:'M317 89L302 105 303 137 336 144 581 178 V40 H348Z',rot:.49,curl:-1.07},
  {s:[319,123],e:[388,105],edge:'M339 83 L319 105 305 140 304 160 356 152 521 134 V30H373 Z',rot:.46,curl:-.83},
  {s:[309,136],e:[342,138],edge:'M307 123L301 130 303 144 318 154 339 155 386 177 486 160V50H382L350 124Z',rot:.33,curl:-.74},
  {s:[316,156],e:[401,141],edge:'M326 137L311 145 305 161 311 177 329 165 356 158 418 156 464 146 523 145V57H405L393 124 375 134 347 138Z',rot:.184,curl:-.52}
 ];
 // Secondary exposures: each path is the silhouette of a free extremity
 // or garment, pinned at a knee, sleeve edge, hair tie, or wrist.
 const pins=[
  [
   [244,109,.075,'M0 0H221L245 50 277 104 238 142 181 152 176 184 129 193 108 171 0 157Z'],
   [374,277,.49,'M349 261L409 274 400 330 302 369 239 366 237 311 260 296 295 283Z'],
   [246,119,.081,'M0 0H237L261 96 261 125 205 156 132 182 0 184Z'],
   [299,90,.31,'M0 0H368L355 48 343 71 313 102 279 99 230 65 162 83 80 118 0 135Z'],
   [293,225,.052,'M78 0H347L374 150 318 226 252 246 185 272 171 251 170 198 92 173Z'],
   [165,145,.112,'M0 0H189L153 97 185 125 188 146 165 189 64 244 0 241Z']
  ],
  [
   [217,57,.23,'M0 0H231L218 62 176 107 95 104 0 59Z'],
   [348,289,.52,'M318 277L404 287 398 379 250 423 171 414 192 339 220 317 263 305 280 290Z'],
   [224,67,.127,'M0 0H230L222 81 184 127 94 127 0 91Z'],
   [177,144,.19,'M65 0H280L304 136 250 162 202 155 162 159 111 171 65 130Z'],
   [279,142,.187,'M94 0H346L306 126 290 153 226 175 105 134Z'],
   [112,70,.19,'M0 0H116L101 66 122 109 111 157 59 177 0 170Z']
  ],
  [
   [279,57,.086,'M0 0H300L281 74 249 152 207 197 125 259 0 267Z'],
   [343,319,.17,'M364 289L300 321 324 360 344 420 363 492 460 492 460 311Z'],
   [214,56,.118,'M0 0H218L207 74 156 126 114 218 104 298 0 298Z'],
   [173,166,.139,'M0 155L103 125 152 140 171 167 186 191 131 245 0 310Z'],
   [209,86,.078,'M0 0H225L214 85 178 122 130 105 92 100 0 147Z'],
   [205,57,.132,'M0 0H234L195 94 184 122 137 190 98 249 0 251Z']
  ],
  [
   [121,119,.29,'M0 0H200L175 58 148 97 125 139 107 160 0 169Z'],
   [372,274,.47,'M333 264L423 277 399 363 217 382 222 323 244 310 273 296 310 280Z'],
   [164,167,.143,'M0 111L172 123 193 188 154 205 0 207Z'],
   [132,117,.36,'M87 0H225V97L172 112 146 126 108 117 83 85Z'],
   [331,146,.14,'M326 113L307 145 315 176 524 178V86H354Z'],
   [172,163,.18,'M182 144L206 127 247 91 334 163 304 238 216 194 174 177Z']
  ],
  [
   [215,92,.17,'M0 0H198L224 68 207 102 147 131 0 144Z'],
   [365,204,.52,'M358 199L418 209 392 323 215 355 214 307 217 264 232 243 284 221Z'],
   [196,131,.109,'M0 0H147L210 95 205 127 138 164 0 161Z'],
   [252,35,.22,'M0 0H244L251 29 224 68 153 100 148 164 0 178Z'],
   [350,137,.113,'M338 123L365 131 372 159 371 331 283 325 281 168Z'],
   [251,107,.179,'M0 0H235L264 86 227 141 156 134 109 92 0 85Z']
  ],
  [
   [126,153,.085,'M0 82L85 99 121 137 150 148 108 192 90 211 45 250 0 252Z'],
   [394,202,.49,'M367 220L437 225 420 344 207 379 218 281 258 260 313 241Z'],
   [148,162,.098,'M0 109L76 114 110 143 136 142 138 188 103 201 42 209 0 209Z'],
   [253,67,.218,'M105 0H288L293 62 282 83 235 102 192 94 107 73Z'],
   [115,242,.076,'M0 213L66 205 84 224 126 231 118 254 105 277 53 298 34 311 26 352 0 352Z'],
   [155,115,.096,'M0 0H113L196 135 163 136 139 113 90 113 0 104Z']
  ],
  [
   [201,58,.089,'M0 0H203L218 35 201 59 183 97 163 105 144 98 118 98 88 110 56 137 0 156Z'],
   [144,262,.38,'M137 233L180 257 163 293 129 310 71 324 51 386 0 385 0 266 104 259Z'],
   [251,59,.071,'M0 0H269L246 53 238 101 203 114 175 104 151 104 130 113 117 118 86 152 0 168Z'],
   [173,213,.25,'M0 198L94 187 153 196 165 217 164 237 126 278 50 340 0 335Z'],
   [163,181,.17,'M0 116L83 123 131 130 160 152 166 178 143 199 61 272 0 258Z'],
   [153,70,.16,'M0 0H165L163 32 170 76 141 116 118 117 80 126 44 162 24 196 0 191Z']
  ],
  [
   [409,276,.18,'M384 275L410 277 432 269 436 333 436 426 377 426Z'],
   [408,154,.52,'M387 179L395 163 405 157 433 150 436 313 375 312Z'],
   [491,137,.51,'M462 141L485 138 502 131 518 130 518 282 459 282Z'],
   [303,21,.37,'M282 23L298 22 316 14 329 12 329 163 289 164 277 120Z'],
   [27,157,.58,'M0 146L21 146 37 160 51 174 50 304 0 305Z'],
   [157,69,.101,'M0 0H167L164 62 181 105 188 148 167 228 80 243 0 229Z']
  ]
 ];
 function rigCel(id,fr,im,crop){
  const [, ,w,h]=crop,base=sheet(w,h);
  base.drawImage(im,...crop,0,0,w,h);
  // Cyan labels emit a broad halo. Feather the edges that end exactly at
  // the atlas boundary to keep matching rectangular crops out of the scene.
  if(id===2){
   base.save();base.globalCompositeOperation='destination-in';
   for(const [x,y] of [[w,0],[0,h]]){
    const gradient=base.createLinearGradient(0,0,x,y);
    gradient.addColorStop(0,'#0000');gradient.addColorStop(.034,'#000');
    gradient.addColorStop(.96,'#000');gradient.addColorStop(1,'#0000');
    base.fillStyle=gradient;base.fillRect(0,0,w,h);
   }
   base.restore();
  }
  // The glider's sky has a shallow translucent haze outside the silhouette.
  // Suppress it on the cached cel without reading pixels from the file URL.
  if(id===6){
   base.save();base.globalCompositeOperation='destination-in';
   base.drawImage(base.canvas,0,0);base.drawImage(base.canvas,0,0);
   base.restore();base.drawImage(base.canvas,0,0);
  }
  const clean=id===6&&fr===3?sheet(w,h):null;
  if(clean)clean.drawImage(base.canvas,0,0);
  const [x,y,,shape]=pins[id][fr];
  const coords=shape.match(/\d+/g).map(Number);
  const xs=coords.filter((_,i)=>!(i%2)),ys=coords.filter((_,i)=>i%2);
  // H and V commands omit one coordinate. In that case use full bounds.
  let box=[0,0,w,h];
  if(!/[HV]/.test(shape)){
   const left=Math.min(...xs),top=Math.min(...ys);
   box=[left,top,Math.max(...xs)-left,Math.max(...ys)-top];
  }
  const cloth=split(base,shape,7,box,[x,y,id===7&&fr<5?13:fr===1?28:74]);
  let upper,fore;
  if(fr===2){
   const arm=joints[id];
   const limb=split(base,arm.edge,9,[0,0,w,h],[...arm.s,id>=6?21:50]);
   const upperCtx=limb[0].getContext('2d');
   upperCtx.resetTransform();
   fore=split(upperCtx,'M'+(arm.e[0]-3)+' 0H'+w+'V'+h+'H'+(arm.e[0]-3)+'Z',7,[0,0,w,h],arm.e);
   upper=limb;
  }
  return limbs[id*6+fr]={im,base:base.canvas,cloth,upper,fore,clean:clean?.canvas};
 }
 function strike(c,v,im,crop,w,h,dx){
  const id=v.id,fr=v.frame,arm=joints[id],pin=pins[id][fr],idx=id*6+fr;
  let parts=limbs[idx]?.im===im?limbs[idx]:rigCel(id,fr,im,crop);
  // Match the projected height after camera zoom and the turn pose.
  if(parts.base.height>216){
   const m=c.getTransform(),pixels=h*Math.hypot(m.c,m.d);
   while(parts.base.height>pixels*2.12&&parts.base.height>=224){
    if(!parts.next)parts.next={
     base:half(parts.base),cloth:halfPart(parts.cloth),upper:halfPart(parts.upper),
     fore:halfPart(parts.fore),clean:parts.clean
    };
    parts=parts.next;
   }
  }
  c.save();c.translate(dx,-h);c.scale(w/crop[2],h/crop[3]);
  if(v.blur>.01&&!v.ghost){
   c.save();
   const strength=c.globalAlpha*v.blur;
   for(let i=2;i>=1;i--){
    c.globalAlpha=strength*.194/i;
    if(parts.clean)c.drawImage(parts.clean,-i*crop[3]*.105,v.traceY*i);
    else c.drawImage(im,...crop,-i*crop[3]*.105,v.traceY*i,crop[2],crop[3]);
   }
   c.restore();
  }
  const lamp=id===7&&fr<5;
  function secondary(){
   c.save();turn(c,pin.slice(0,2),pin[2]*(v.swing||0));paint(c,parts.cloth);
   if(lamp){
    const x=pin[0],y=pin[1]+71;
    c.globalCompositeOperation='lighter';c.globalAlpha*=.57;
    const pulse=c.createRadialGradient(x,y,2,x,y,44);
    pulse.addColorStop(0,'#ffdfb0');pulse.addColorStop(.43,'#cd194b');pulse.addColorStop(1,'#aa003900');
    c.fillStyle=pulse;c.fillRect(x-44,y-44,88,88);
   }
   c.restore();
  }
  if(!lamp||fr!==2)secondary();
  c.drawImage(parts.base,0,0,crop[2],crop[3]);
  if(parts.upper){
   turn(c,arm.s,v.shoulder||0);
   paint(c,parts.upper);turn(c,arm.e,v.elbow||0);paint(c,parts.fore);
   if(lamp)secondary();
  }
  c.restore();
 }

 const arc=f=>4*f*(1-f);
 const dash=[.214,.271,.279,.303,.196,.242,.217,.249];
 const contactPose=[.627,.606,.544,.629,.606,.563,.63,.592];
 const height=[.087,.168,.029,.115,.103,.119,.173,.129];
 function beat(a,p,size,approach){
  const {t,contact,total,id,basic,ult}=a;
  const wind=ult?5220:0,r=t-contact,u=clamp((t-wind)/(contact-wind));
  const support=!basic&&!ult&&(id===3||id===5);
  const planted=id===2||!basic&&id===3||support;
  const start=ult?.056:basic?dash[id]:[.19,.215,.25,.26,.17,.21,.165,.245][id];
  const phase=clamp((u-start)/(.961-start)),push=arc(phase);
  const release=(basic?186:ult?327:248)+[5,36,44,21,6,37,15,44][id];
  const after=clamp(r/release);
  const backStart=total-(basic?392:ult?655:521);
  const retreat=clamp((t-backStart)/(total-backStart-105));
  const air=arc(retreat);
  const brace=ult?0:ramp(u,.014,start)*(1-ramp(u,start,start+.235));
  const thrust=ramp(u,.641,.992)*(1-ramp(after,.125,1));
  p.approach=approach;
  p.travel=ramp(u,start,.89)*(1-smooth(retreat));
  p.frame=0;p.elbow=0;p.shoulder=0;
  p.swing=-brace;
  p.angle=-.069*brace;
  if(ult&&t<wind){
   const load=ramp(t,48,226),windup=ramp(t,277,575);
   p.frame=t<49?-1:t>=429&&[2,3,5,6,7].includes(id)?3:0;
   p.angle=-.084*load+.118*windup;
   p.swing=load-.91*windup;
   p.x+=p.dir*size*(-.066*load+.085*windup);
   p.travel=.21*windup;
   if(id===6){
    p.lift+=size*.145*ramp(t,421,598);
    p.angle-=.12*windup;
   }
   if(id===7)p.swing=.66*Math.sin(t*.012);
   return;
  }
  if(t<44)p.frame=-1;
  if(u>=start){
   p.frame=1;
   p.swing=.115-1.015*ramp(u,start,basic?contactPose[id]:.483);
  }
  if(basic&&u>=contactPose[id]){
   const j=joints[id];
   p.frame=2;
   const lead=ramp(u,contactPose[id],.928);
   p.shoulder=j.rot*(1-lead+.68*ramp(after,.29,.93));
   p.elbow=j.curl*(1-ramp(u,contactPose[id]+.058,.989)+.75*ramp(after,.255,.83));
   p.swing=.87*lead-1.24*ramp(after,.12,1);
  }
  if(!basic){
   const raised=ult?.17:[.385,.331,.373,.397,.39,.421,.39,.423][id];
   const down=[.952,.931,.721,.733,.759,.691,.68,.755][id];
   if(u>=raised){
    p.frame=3;
    p.swing=-.71+1.54*ramp(u,raised,down);
   }
   if(u>=down){
    p.frame=4;
    p.swing=(id===4?-.96:.87)*Math.cos(after*5.8)*(1-.58*after);
   }
  }
  const lunge=[.098,.084,.031,.066,.067,.061,.073,.039][id];
  const jump=basic?height[id]:[.274,.292,.028,.019,.214,support?.028:.19,ult?.329:.28,.109][id];
  const lift=arc(clamp((u-start)/((basic?.88:[.977,.949,.83,.78,.792,.815,.964,.763][id])-start)));
  p.x+=p.dir*size*(lunge*thrust-brace*.061);
  p.lift=size*jump*lift;
  if(p.frame===3&&!planted){
   p.blur=push*(1-ramp(u,.72,.89));
   p.traceY=37*(1-phase*2);
  }
  p.angle+=push*(planted?.013:.057);
  if(!basic&&p.frame===3){
   const swing=ramp(u,ult?.31:.48,.949);
   p.angle+=planted?-.032+.059*swing:-.135+.296*swing;
  }
  // Impact transfers momentum to the lead foot, or to the recoil of a cast.
  if(r>=0){
   const impulse=arc(after),caster=id===2||id===4||id===5||id===7;
   p.angle+=(caster?-.044:.062)*impulse;
   p.x+=p.dir*size*(caster?-.062:.025)*impulse;
   if(!basic&&id<2)p.angle-=.031*(1-after);
   // Transfer weight from the front foot before the return. The trailing
   // cloth settles late, while the leading wrist folds towards the shoulder.
   const damp=arc(clamp((r-release*.72)/(backStart-contact-release*.72+51)));
   const unload=ramp(r,release*.66,backStart-contact+48);
   const counter=caster?1:-1;
   p.x+=p.dir*size*(counter*.027*damp-.016*unload);
   p.angle+=counter*(.028*damp+.019*unload);
   p.swing+=.27*damp*Math.sin((r-release)*.021+.19);
   if(basic){
    const joint=joints[id];
    p.shoulder-=joint.rot*.24*unload;
    p.elbow+=joint.curl*.097*damp;
   }
   if(ult&&id===6)p.lift+=size*.081*damp;
   if(ult&&id<2&&t>backStart-176)p.frame=0;
  }
  if(id===6&&t<backStart){
   // Three-stage takeoff: fold, glide, then pitch behind the lead fist.
   const load=ramp(u,.16,.48),dive=ramp(u,.534,.975);
   const recovery=ramp(after,.21,1);
   p.travel=ramp(u,start,.603)*.37+.63*ramp(u,.508,.983);
   if(!basic){
    p.angle+=-.155*load+.235*dive-.112*recovery;
    p.lift+=size*(.041*(load-dive)+.069*arc(after));
    if(p.frame===4){
     p.swing=-.94*ramp(u,.68,.954)+1.43*ramp(after,.14,.72)-.55*ramp(after,.72,1);
     p.x+=p.dir*size*.066*arc(after);
    }
   }else if(p.frame===1)p.angle-=.121*push;
  }
  if(id===7&&t<backStart){
   // The lantern hangs from the moving hand. Cancel the arm rotation
   // before adding its own delayed, damped swing after the stop.
   const axis=p.angle+(p.frame===2?p.shoulder+p.elbow:0);
   if(p.frame>=0){
    const amplitude=pins[id][p.frame][2];
    const swish=r<0?-Math.sin(phase*4.77):Math.cos(r*.014)*Math.exp(-.0035*r);
    p.swing=swish*.91-axis/amplitude;
   }
   if(!basic){
    p.angle-=.041*thrust;
    p.x-=p.dir*size*.047*arc(after);
   }
  }
  if(t>=backStart){
   // Push back from the struck pose before landing on the rear foot.
   const land=clamp((t-total+115)/115);
   // A heavy finisher has already recovered into its crouch. Do not
   // display the striking pose again when the rear foot begins to move.
   const recover=ult&&id<2?0:basic?2:4;
   p.frame=retreat<.24?recover:retreat<.745&&!planted?1:0;
   p.swing=retreat<.24?-.34:p.frame===1?-.73+.56*ramp(retreat,.21,.74):Math.sin(retreat*Math.PI*2.37)*.78;
   p.lift=size*(planted?.037:basic?.105:.156)*air;
   const heel=ramp(retreat,0,.26);
   p.angle=lerp(p.angle,-air*(planted?.039:.128)+.034*arc(land),heel);
   p.x+=p.dir*size*.016*heel;
   if(id===6){
    p.lift+=size*.098*air;
    if(retreat>.23&&retreat<.745){
     p.frame=3;p.angle=-.255*air;p.swing=-.6*air;
    }
   }
   if(id===7&&p.frame>=0){
    p.swing=.381*Math.sin(retreat*8.4)-(p.angle+(p.frame===2?p.shoulder+p.elbow:0))/pins[id][p.frame][2];
   }
   if(land>.51)p.frame=-1;
  }
 }
 function knock(v,d,r,duration,strength,amount){
  const weight=[1,.86,.94,1.11,1.16,.91,.892,1.07][v.id];
  const speed=(amount===0?.23:Math.max(.51,Math.min(1.1,.64+amount/135)))/weight;
  const flight=clamp(r/(187+strength*57));
  const bounce=clamp((r-187-strength*57)/101);
  const fall=arc(flight)+.104*arc(bounce);
  const slide=(1-(1-flight)**3)*(1-ramp(r,duration*.387,duration*.899));
  const landed=ramp(flight,.74,1);
  const force=speed*strength;
  if(r<duration*.627){
   v.frame=5;v.elbow=0;
   v.swing=Math.sin(1.36+flight*4.61)*.93*(1-landed)+Math.sin(r*.031)*.38;
  }else if(r<duration*.806&&amount!==0){
   v.frame=0;v.elbow=0;v.swing=.43*Math.sin(r*.04);
  }
  v.x+=d*force*slide*v.h*.194;
  v.lift+=v.h*force*fall*.087;
  v.angle=-speed*(.076*slide+.128*fall)+.045*arc(bounce);
 }

 // A ruled fabric strip has a visible front and a dark reverse at each
 // half twist. Each side of the strip follows the local curve normal.
 function signalCast(scene,p,a,poses,targets,u,r){
  const release=a.basic?.665:a.id===4?.762:.708;
  if(u<=release||r>392)return;
  const c=scene.c,d=p.dir,h=p.h,id=p.id,soft=!a.basic&&!a.ult&&id===5;
  const destinations=soft?a.event.effects.filter(f=>f.shield!==undefined):targets;
  const q=ramp(u,release,.994);
  const vanish=1-ramp(r,42,359);
  c.save();c.globalAlpha*=vanish*ramp(u,release,release+.068);
  // Follow the moving ribbon tip or the headset operator's pointing finger
  // through both joint rotations. A cast starts only once the palm is visible.
  const turnPoint=([x,y],[ox,oy],angle)=>{
   const cos=Math.cos(angle),sin=Math.sin(angle);
   return [ox+(x-ox)*cos-(y-oy)*sin,oy+(y-oy)*cos+(x-ox)*sin];
  };
  let local;
  if(a.basic){
   const arm=joints[id],mark=id===4?[568,94]:[500,76];
   const [x,y]=turnPoint(turnPoint(mark,arm.e,p.elbow),arm.s,p.shoulder);
   local=id===4?[(x-290.5)*.71/363,(y+4-363)*.71/363]:[(x-260.5)*.78/416,(y+4-416)*.78/416];
  }else local=id===4?[.294,-.77]:[.239,-.604];
  const [xx,yy]=turnPoint(local,[0,0],p.angle||0);
  const sx=p.x+d*h*xx,sy=p.y-p.lift+h*yy;
  for(const fx of destinations){
   const v=poses[fx.i];
   const tx=v.x,ty=v.y-v.h*(soft?.533:.566)-v.lift;
   const path=t=>{
    const dy=Math.sin(Math.PI*t);
    const curl=id===4?.128*Math.sin(10*t-a.t*.017):.052*Math.sin(7*t-a.t*.015);
    const width=soft&&v===p?h*.294:0;
    return [lerp(sx,tx,t)+width*Math.sin(t*Math.PI*2),lerp(sy,ty,t)-dy*(h*(.105+curl)+width)];
   };
   c.save();
   if(id===4){
    let lastL,lastR;
    for(let j=0;j<=44;j++){
     const t=q*(j/44),[x,y]=path(t),[x1,y1]=path(t+.004);
     const angle=Math.atan2(y1-y,x1-x);
     const roll=Math.cos(t*8-a.t*.013);
     const radius=h*.026*roll;
     const left=[x+Math.sin(angle)*radius,y-Math.cos(angle)*radius];
     const right=[2*x-left[0],2*y-left[1]];
     if(j){
      c.fillStyle=roll>0?'#d73b52':'#87243e';
      c.beginPath();c.moveTo(...lastL);c.lineTo(...left);c.lineTo(...right);c.lineTo(...lastR);c.closePath();
      c.strokeStyle=c.fillStyle;c.lineWidth=1;c.fill();c.stroke();
      line(c,...lastL,...left,1.67,'#ff997a');line(c,...lastR,...right,1.15,'#551435');
     }
     lastL=left;lastR=right;
    }
    const [x,y]=path(q);
    scene.glow(x,y,h*.117,'#ff3050');
    c.translate(x,y);c.rotate(.57+q*1.9);
    const z=h*.022;c.fillStyle='#fff2df';c.fillRect(-z,-z,z*2,z*2);
    if(r>=0){
     c.rotate(-.78-q*1.9);
     for(let j=0;j<2;j++){
      const z=ramp(r,0,111+j*65);
      c.strokeStyle=j?'#ff6372':'#941531';c.lineWidth=h*(.034-.022*z);
      c.beginPath();c.ellipse(0,h*j*.096,h*(.184+.164*(1-z)),h*.04,.18-j*.32,0,Math.PI*2*z);c.stroke();
     }
    }
   }else{
    c.globalCompositeOperation='lighter';
    const neon=soft?'#c3ff58':'#bf7fff';
    for(let i=0;i<3;i++){
     const t=Math.max(0,q-.13*i);
     const [x,y]=path(t),[x1,y1]=path(t+.006);
     c.save();c.translate(x,y);c.rotate(Math.atan2(y1-y,x1-x));
     c.globalAlpha*=.88-.174*i;
     const radius=h*(.055+.047*i+.031*t+.28*ramp(r,0,340));
     c.lineWidth=h*.0063;c.strokeStyle=i===0?'#fffbe3':neon;
     c.beginPath();c.ellipse(0,0,radius*.294,radius,0,-2.57,2.57);c.stroke();c.restore();
    }
    for(let j=1;j<47;j++){
     const t=q*j/46,pt=path(t);
     const amp=h*.057*(.32+.68*noise(j+Math.floor(a.t/61)))*Math.sin(Math.PI*t);
     line(c,pt[0],pt[1]-amp,pt[0],pt[1]+amp,h*.005,j%4?neon+'a0':'#fff3b4');
    }
    scene.glow(...path(q),h*.144,neon);
   }
   c.restore();
  }
  c.restore();
 }
 // Follow the prop, including the two elbow joints and the free pendulum.
 function anchor(p,point,pivot=false){
  const {id,frame:fr}=p;
  const rot=([x,y],[a,b],angle)=>{
   const s=Math.sin(angle),c=Math.cos(angle);
   return [a+c*(x-a)-s*(y-b),b+s*(x-a)+c*(y-b)];
  };
  const [width,height,scale,foot]=(id===6?
   [[302,425,.74,4],[429,412,.75,44],[472,404,.76,4],[334,481,1,4],[449,429,.81,4]]:
   [[436,426,.74,4],[436,450,.81,4],[518,418,.835,4],[329,504,1.02,4],[465,480,.95,4]])[fr];
  if(pivot){
   const pin=pins[id][fr];point=rot(point,pin,(p.swing||0)*pin[2]);
  }
  if(fr===2){
   const arm=joints[id];
   point=rot(rot(point,arm.e,p.elbow),arm.s,p.shoulder);
  }
  const [x,y]=rot([point[0]-width*.5,point[1]-height+foot],[0,0],p.angle);
  return [p.x+p.dir*x*scale*p.h/height,p.y-p.lift+y*scale*p.h/height];
 }
 function glide(scene,p,a,v,u,r){
  if(!v||r>244||u<.2)return;
  const c=scene.c,d=p.dir,h=p.h,accent=a.ult?1.27:a.basic?.84:1;
  const q=ramp(u,a.basic?.657:.708,.994),end=1-ramp(r,0,213);
  const tx=v.x,ty=v.y-v.lift-v.h*.565;
  const x=p.x-d*h*.14,y=p.y-p.lift-h*.42;
  c.save();c.globalCompositeOperation='lighter';c.globalAlpha=end*ramp(u,.22,.458);
  const tail=h*(.17+.74*Math.sin(u*Math.PI))*(1-.57*q);
  for(let j=0;j<5;j++){
   const wobble=h*(.021+j*.026);
   const ox=x-d*h*.043*j,oy=y-h*(.012+j*.018);
   c.beginPath();c.moveTo(ox,oy);
   c.quadraticCurveTo(ox-d*tail*.4,oy+wobble*.6,ox-d*tail,oy+wobble*1.74);
   c.quadraticCurveTo(ox-d*tail*.54,oy+wobble*.91,ox,oy+h*.014);
   c.fillStyle=j===0?'#d0fcffb7':'#3b92ff70';c.fill();
  }
  scene.glow(x,y,h*.117,'#027bff');
  if(q>0&&p.frame===(a.basic?2:4)){
   const [sx,sy]=anchor(p,a.basic?[448,121]:[437,160]);
   scene.glow(sx,sy,h*.14,'#2867ed');
   // Each streak has its own loft and velocity. It narrows as it crosses
   // the target, leaving a cobalt trailing edge under the white leading tip.
   for(let j=0;j<(a.basic?3:5);j++){
    const sign=j%2?1:-1,off=sign*Math.ceil(j/2),phase=clamp((q-j*.044)/(1-j*.044));
    const at=t=>[lerp(sx,tx,t)+d*h*.19*t*t,
     lerp(sy,ty,t)+h*off*(.023+.109*Math.sin(Math.PI*t))];
    const [cx,cy]=at(phase),[ax,ay]=at(phase-.026);
    c.save();c.translate(cx,cy);c.rotate(Math.atan2(cy-ay,cx-ax));c.scale(h*accent,h*accent);
    c.globalAlpha*=phase*(j?.76:1);
    c.beginPath();c.moveTo(.082,0);c.lineTo(-.22,-.023);c.lineTo(-.146,0);
    c.lineTo(-.19,.013);c.closePath();c.fillStyle='#1975ff';c.fill();
    line(c,-.158,-.006,.077,0,.006,'#e3fbff');
    c.restore();
   }
  }
  c.restore();
 }
 function lull(scene,p,a,poses,targets,u,r){
  const fr=p.frame;
  if(fr<0||fr>4||r>371)return;
  const c=scene.c,h=p.h,d=p.dir;
  const pin=pins[7][fr];
  const lamp=anchor(p,[pin[0],pin[1]+71],true);
  const cast=fr===(a.basic?2:4),q=ramp(u,a.basic?.649:.757,.992);
  const end=1-ramp(r,10,339);
  c.save();c.globalCompositeOperation='lighter';c.globalAlpha*=ramp(u,.19,.563)*end;
  scene.glow(...lamp,h*(.11+.049*Math.sin(a.t*.019)),'#ce2369');
  if(cast&&q>0){
   const [sx,sy]=a.basic?lamp:anchor(p,[457,94]);
   const sweep=(path,strength)=>{
    for(let i=0;i<24;i++){
     const t=q*i/24;
     line(c,...path(t),...path(t+q/24),h*strength*(.004+.008*t),'#dc348b85');
    }
   };
   if(!a.basic){
    const chest=anchor(p,[279,115]);
    const thread=t=>[lerp(lamp[0],chest[0],t),lerp(lamp[1],chest[1],t)+h*.173*Math.sin(t*Math.PI)];
    sweep(thread,.68);
   }
   for(const {i} of targets){
    const v=poses[i],tx=v.x,ty=v.y-v.h*.561-v.lift;
    const bend=.14+h*.00011+(a.ult?i%3*.067:0);
    const path=t=>[lerp(sx,tx,t),lerp(sy,ty,t)-h*bend*Math.sin(Math.PI*t)];
    sweep(path,1);
    const [x,y]=path(q),[bx,by]=path(q-.017);
    c.save();c.translate(x,y);
    c.rotate(Math.atan2(y-by,x-bx)+d*(q-1)*1.15);
    const size=h*(a.basic?.087:.125)*(.59+.41*q+1.18*ramp(r,0,325));
    c.scale(size,size);c.beginPath();c.moveTo(-.71,-1.29);
    c.bezierCurveTo(.93,-1,.93,1,-.71,1.29);
    c.bezierCurveTo(.39,.79,.39,-.79,-.71,-1.29);
    c.fillStyle='#e42875';c.fill();
    c.strokeStyle='#ffd0ad';c.lineWidth=.036;c.stroke();
    c.restore();
    scene.glow(x,y,h*.135,'#9c1e5d');
   }
  }
  c.restore();
 }
 // Far-side shimmer and beads of water give the moving feet ground contact.
 function spray(scene,x,y,dir,age,force,color){
  if(age<0||age>415)return;
  const c=scene.c,t=age*.001;
  c.save();c.translate(x,y);c.scale(dir*force,force);c.globalCompositeOperation='lighter';
  c.globalAlpha=.59*(1-ramp(age,120,410));c.strokeStyle=color;c.lineWidth=1.65;
  c.beginPath();c.ellipse(-25*t,0,5+t*273,1+t*27,0,0,Math.PI*2);c.stroke();
  for(let j=0;j<25;j++){
   const vx=-46-565*noise(j+5),vy=72+335*noise(j+3);
   const dt=t-.072*noise(30+j),h=dt*(vy-1070*dt);
   if(h<0||dt<0)continue;
   c.fillStyle=j%4?'#89baff':'#ffe3ba';c.beginPath();
   c.ellipse(vx*dt+noise(j)*53-13,-h,.94+noise(j)*3,1.1,Math.atan2(2140*dt-vy,vx),0,Math.PI*2);
   c.fill();
  }c.restore();
 }
 function line(c,x0,y0,x1,y1,width,color){
  c.strokeStyle=color;c.lineWidth=width;c.beginPath();c.moveTo(x0,y0);c.lineTo(x1,y1);c.stroke();
 }
 function shards(scene,p,target,u,n){
  const c=scene.c;
  const d=p.dir,scale=p.h/350,sx=p.x+d*p.h*.3,sy=p.y-p.lift-p.h*.695;
  const tx=target.x,ty=target.y-target.h*.54-target.lift;
  const traj=v=>{
   const f=v*v;
   return [lerp(sx,tx,f)+d*64*Math.sin(Math.PI*v),
    lerp(sy,ty,f)+Math.sin(Math.PI*v)*scale*(-120+n*68)];
  };
  let q=clamp(u);
  c.save();c.globalCompositeOperation='lighter';c.globalAlpha=1-ramp(q,.92,1);
  const [x,y]=traj(q),[x0,y0]=traj(Math.max(0,q-.04));
  for(let i=0;i<11;i++){
   const v=Math.max(0,q-.028*i);
   line(c,...traj(v),...traj(Math.max(0,v-.029)),(11-i)*scale,'#287dce44');
  }
  c.translate(x,y);c.rotate(Math.atan2(y-y0,x-x0));c.scale(scale,.67*scale*Math.cos(7*q+n)+.33);
  c.fillStyle='#48ddff99';c.fillRect(-31,-19,62,38);c.strokeStyle='#d0faff';c.lineWidth=2.1;c.strokeRect(-31,-19,62,38);
  for(let i=0;i<4;i++)line(c,-25,-13+i*6,25-i*6,-13+i*6,2,'#d0faff');
  c.restore();
 }
 function approachFX(scene,p,a,poses,targets){
  const c=scene.c,{id,t,contact,basic,ult}=a,d=p.dir,h=p.h,r=t-contact;
  if(ult&&t<5220){
   c.save();c.globalCompositeOperation='lighter';c.globalAlpha=.57*ramp(t,72,529);
   scene.glow(p.x+d*h*.22,p.y-h*.61,h*.38,tints[id]);
   spray(scene,p.x,p.y,d,t-138,h/389,tints[id]);c.restore();return;
  }
  const u=clamp((t-(ult?5220:0))/(contact-(ult?5220:0)));
  const force=basic?.78:ult?1.41:1.09;
  if(u>.3&&r<60){
   spray(scene,p.approach,p.y,d,(t-(ult?5220:0))-(contact-(ult?5220:0))*.31,.95*h/320,tints[id]);
  }
  if(r>=0){
   if(id!==2)spray(scene,p.x+d*h*.29,p.y,-d,r,force*h/320,'#a5cef6');
   for(const fx of targets){
    const v=poses[fx.i];
    spray(scene,v.x,v.y,-d,r-245,force*h/365,'#a5cef6');
   }
  }
  spray(scene,p.rest[0],p.rest[1],-d,t-a.total+86,h/405,'#a5cef6');
  if(id===6)glide(scene,p,a,poses[targets[0]?.i],u,r);
  if(id===7)lull(scene,p,a,poses,targets,u,r);
  if(id===4||id===5)signalCast(scene,p,a,poses,targets,u,r);
  if(id===2&&u>.58&&r<0){
   targets.forEach((fx,i)=>{
    for(let n=0;n<3;n++){
     const start=(basic?.685:.59)+.045*((n+i)%3);
     if(u>start)shards(scene,p,poses[fx.i],(u-start)/(1-start),n);
    }
   });
  }
  if(id===3&&!basic&&!ult&&u>.42&&r<125){
   const q=ramp(u,.42,1);
   c.save();c.globalCompositeOperation='lighter';c.globalAlpha=q*(1-ramp(r,15,125));
   const x=p.x+d*h*.435,y=p.y-h*.768;
   scene.glow(x,y,h*.19,'#f5381c');
   for(let i=0;i<a.event.effects.length;i++){
    if(a.event.effects[i].shield===undefined)continue;
    const v=poses[a.event.effects[i].i],endX=v.x,endY=v.y-v.h*.52;
    const path=b=>[lerp(x,endX,b),lerp(y,endY,b)-Math.sin(b*Math.PI)*h*.36];
    for(let n=0;n<18;n++)line(c,...path(q*n/18),...path(q*(n+1)/18),3,'#ffc9a7');
    scene.glow(...path(q),48,'#ffc46d');
   }
   c.restore();
  }
  if((id===0||id===1)&&!basic&&u>.7&&r<220){
   const slice=ramp(u,.74,1);
   c.save();c.translate(p.x,p.y);c.scale(d,1);c.globalCompositeOperation='lighter';
   c.globalAlpha=slice*(1-ramp(r,22,211));
   const point=v=>[h*(.42*Math.sin(Math.PI*v*.8)+.04),-h*(1.11-v)];
   if(id===0){
    for(let n=0;n<40;n++){
     const q=n/40;
     line(c,...point(slice*q),...point(slice*(q+.025)),(5+14*q)*force,'#ff531b55');
     line(c,...point(slice*q),...point(slice*(q+.025)),(1+4*q)*force,'#ffdfcc');
    }
   }else{
    const [x,y]=point(slice);scene.glow(x,y,88,'#ff920c');
    scene.bolt(x,y,h*.21,-y,'#ff9817',t,5);scene.bolt(x,y,-h*.36,-y,'#ffbe29',t,4);
   }
   c.restore();
  }
  if(id<4&&id!==2&&basic&&u>.775&&r<108){
   const q=ramp(u,.775,.985);
   const target=poses[targets[0]?.i];if(!target)return;
   const x=p.x+d*h*(id===1?.355:.46),y=p.y-p.lift-h*[.456,.56,0,.565][id];
   c.save();c.globalCompositeOperation='lighter';c.globalAlpha=q*(1-ramp(r,13,105));
   const reach=lerp(x,target.x+d*h*.174,q),col=['#ff7322','#ffa717','#24ffff','#ff3034'][id];
   if(id===1){
    scene.bolt(x,y,reach-x,0,col,t,77);scene.glow(x,y,h*.143,col);
   }else{
    for(let i=0;i<5;i++){
     const off=(i-2)*4.3;
     line(c,x-h*.81*d,y+off*2.45,reach,y+off,i===2?3.1:1.8,i===2?'#fff8de':col+'7b');
    }
    scene.glow(x,y,h*.079,col);
   }
   c.restore();
  }
 }
 return {idle,strike,beat,knock,approachFX};
})();

;
'use strict';
// Staged on a 512 × 256 layout sheet. All timings here are milliseconds after
// the cut to close-up. The action camera and the combat clock live in scene.js.
const SweepCinema=(()=>{
 const PI=Math.PI, {sin,cos}=Math;
 const line=(g,d,ink,width=1)=>{
  g.strokeStyle=ink;g.lineWidth=width;g.stroke(new Path2D(d));
 };
 const path=(g,d,fill,ink,width=1)=>{
  const p=new Path2D(d);g.fillStyle=fill;g.fill(p);
  if(ink){g.strokeStyle=ink;g.lineWidth=width;g.stroke(p)}
 };
 function stroke(g,pts,color,width=1,close=false){
  g.beginPath();g.moveTo(pts[0],pts[1]);
  for(let j=2;j<pts.length;j+=2)g.lineTo(pts[j],pts[j+1]);
  if(close){g.closePath();g.fillStyle=color;g.fill()}
  else{g.strokeStyle=color;g.lineWidth=width;g.stroke()}
 }
 const poly=(g,pts,color)=>stroke(g,pts,color,1,true);
 function disc(g,x,y,r,fill,edge,w=.8){
  g.fillStyle=fill;g.beginPath();g.arc(x,y,r,0,2*PI);g.fill();
  if(edge){g.lineWidth=w;g.strokeStyle=edge;g.stroke()}
 }
 function grad(g,x,y,xx,yy,...colors){
  const p=g.createLinearGradient(x,y,xx,yy);
  colors.forEach((c,i)=>p.addColorStop(i/(colors.length-1),c));return p;
 }
 function plate(g,index,slot,x=0,y=0,w=512,h=256){
  const im=atlases['cut'+index];
  if(im?.naturalWidth)g.drawImage(im,3,slot*512+4,1018,504,x,y,w,h);
 }
 function flare(s,x,y,color,r,theta=0){
  if(r<=.01)return;
  const g=s.c;g.save();g.translate(x,y);g.rotate(theta);g.globalCompositeOperation='lighter';
  s.glow(0,0,r,color);g.scale(1,.035);s.glow(0,0,2*r,color);g.restore();
 }
 function flash(g,amount,color='#fff9eb'){
  if(amount<=0)return;
  g.save();g.globalAlpha=clamp(amount);g.fillStyle=color;g.fillRect(-400,-300,1300,850);g.restore();
 }
 function camera(g,zoom,x,y,angle=0,dx=0,dy=0){
  g.translate(x+dx,y+dy);g.rotate(angle);g.scale(zoom,zoom);g.translate(-x,-y);
 }
 function rays(g,t,x,y,color,count=60){
  g.save();g.translate(x,y);
  for(let j=0;j<count;j++){
   const k=fract(noise(j)*3+t*(.8+noise(j+77))),r=100+k*224;
   g.rotate(2.4);
   poly(g,[r,0,r+60*k,1+2*noise(j+11),r+130*k,0],color);
  }g.restore();
 }
 // A tapered cloth strip sampled along its length. The anchor always follows
 // its parent, while the travelling wave and the tip lag behind the motion.
 function ribbon(g,x,y,dx,dy,w,amp,t,color,edge){
  const outer=[],inner=[];
  for(let i=0;i<=26;i++){
   const u=i/26,xx=x+u*dx,yy=y+dy*u+amp*u*sin(6*u-t),thick=w*ramp(u,0,.11)*Math.pow(1-u,.48)*(1+.3*sin(u*8-t));
   outer.push(xx,yy);inner.unshift(xx,yy+thick);
  }
  poly(g,outer.concat(inner),color);stroke(g,outer,edge,.58);
 }
 function crossCut(g,k,angle,color){
  if(k<=0||k>=1)return;
  g.save();g.translate(256,128);g.rotate(angle);
  const x=-530+1060*k;
  poly(g,[x-260,-25,x+500,-3,x+321,14,x-440,4],color);
  poly(g,[x-360,-14,x+440,-4,x+314,2,x-320,5],'white');
  g.restore();
 }
 // Seoha — eyes open, name tags over a wet rooftop, low sliding dash.
 function lid(g,t){
  const f=1-ramp(t,92,248);
  if(f<=0)return;
  g.save();
  const shade=grad(g,0,60,0,163,'#816f89','#73637c','#a0899b','#8a7385');
  const y=133+24*f;
  const curve='M94 94 C159 '+(61+104*f)+' 263 '+(86+86*f)+' 374 '+y;
  g.globalAlpha=ramp(f,0,.2);
  path(g,curve+' Q405 111 364 94 Q269 66 155 59 Q118 74 94 94Z',shade);
  g.globalAlpha*=.54;
  line(g,'M131 76 Q204 '+(80+70*f)+' 354 '+(114+23*f),'#4b3949',.65);
  line(g,'M148 63 Q248 77 341 95','#372937',.8);
  g.globalAlpha=ramp(f,0,.18);
  path(g,curve+' Q351 '+(y-5)+' 325 '+(y-12)+' Q171 '+(46+141*f)+' 94 94','#171321');
  line(g,curve,'#191426',3.2);
  for(let i=0;i<8;i++){
   const u=i/8,v=1-u;
   const xx=94*v**3+477*u*v*v+789*v*u*u+374*u**3,yy=94*v**3+(61+88*f)*3*u*v*v+(86+94*f)*3*v*u*u+y*u**3;
   poly(g,[xx,yy-4,xx+6,yy,xx-6-6*noise(i),yy+8*noise(13+i)],'#1a1422');
  }
  path(g,'M88 100 Q145 75 186 39 Q125 93 88 100','#bfbad0');
  path(g,'M156 127 L239 48 Q175 116 156 127','#bbbcd5');
  path(g,'M337 163 Q354 118 392 48 Q342 142 337 163','#9f9db6');
  path(g,'M282 96 L311 47 Q304 67 282 96','#b5b4c5');
  g.restore();
 }
 function runner(s,t){
  const g=s.c,k=clamp((t-1210)/330);
  g.fillStyle=grad(g,0,0,0,256,'#080923','#4b435a','#ff9c70','#2a2032');g.fillRect(0,0,512,256);
  g.save();g.translate(0,34);g.rotate(-.115);
  for(let j=0;j<2;j++)for(let i=0;i<48;i++){
   const x=fract(i*.031-k*(j?.32:.095))*745-105,y=101+j*45+50*noise(i+j*41);
   g.fillStyle=j?'#120e21':'#42374d';g.fillRect(x,y,25,180);
   g.fillStyle=j?'#fb8253':'#ffebad';g.fillRect(x,y+6,10*noise(i),.85);
  }
  g.fillStyle='#060717';g.fillRect(-20,194,650,95);
  for(let j=0;j<35;j++)g.fillRect(fract(j*.127-k*.93)*680-64,148,2,48);
  for(let j=0;j<3;j++)g.fillRect(-20,147+j*13,670,2);
  // Forward shoulder drives the motion. The coat and scarf follow its arc.
  const x=65+k**2*475,y=184-5*sin(k*PI);
  g.fillStyle='#dd8a70';g.fillRect(-12,193,691,1);
  for(let j=0;j<22;j++){
   g.fillStyle=j%2?'#412637':'#a35752';
   g.fillRect(fract(j*.272-k*.72)*731-100,195+noise(j+8)*54,noise(j)*84,.75);
  }
  g.save();g.translate(x,y);g.rotate(-.07*sin(k*PI));
  path(g,'M-8 -42 Q-50 -32 -59 -23 L-119 -18 -127 -26 -131 -19 -122 -9 -54 -9 -9 -23 29 -16 Q18 -1 20 3 L17 8 19 12 44 12 42 9 33 6 43 -21 17 -40 Z','#100f21','#ffb997');
  ribbon(g,13,-39,-156,-4,27,16,t*.021,'#151125','#e3c3ce');
  ribbon(g,5,-32,-190,32,19,18,t*.024,'#0f0e1d','#ffae94');
  path(g,'M-21 -32 L-27 -53 31 -74 52 -71 55 -54 6 -24 -5 -15 Z','#171321','#ffbf9c');
  path(g,'M55 -55 L45 -58 Q30 -65 41 -82 Q55 -96 71 -83 L80 -78 72 -79 76 -73 71 -75 75 -66 77 -64 74 -63 71 -57 70 -53 63 -54 57 -46Z','#21192c','#f4ebed');
  path(g,'M72 -82 Q55 -96 30 -85 Q-39 -51 -110 -93 Q-42 -27 27 -61 L4 -49 52 -58 64 -71 61 -64 75 -72Z','#31263b','#ffeadb');
  for(let i=0;i<8;i++)ribbon(g,53,-84+i*2,-117-i*10,4+2*i,15+i%4,19,t*.014+.17*i,'#241c30',i%3?'#805d72':'#ffd6d9');
  path(g,'M52 -73l5 4m-4 0l4 -5','transparent','#ff6339',2);
  flare(s,70,-68,'#aec8ff',6,-.2);
  ribbon(g,43,-60,-241,-15,11,16,t*.018,'#f53f0e','#ff9657');
  ribbon(g,43,-57,-305,-39,7,16,t*.018+.8,'#e6330e','#ffd784');
  path(g,'M26 -55 Q10 -53 -6 -47 L-36 -52 -44 -44 -9 -34 42 -39Z','#100b1b','#ffa385');
  poly(g,[-40,-49,-190,-57,-234,-64,-46,-53],'#fff7d6');
  flare(s,-40,-49,'#ea4d20',25,-.1);
  g.restore();
  for(let i=0;i<40;i++){
   const xx=fract(i*.27-k)*730-130,yy=noise(i)*275;
   poly(g,[xx,yy,xx+65*noise(i),yy+1,xx-10,yy+1.4],i%3?'#fff4cf91':'#ed4223');
  }
  g.restore();
 }
 function seo(s,t){
  const g=s.c;
  if(t<466){
   camera(g,1.18-.15*ramp(t,0,433),236,109);plate(g,0,0);lid(g,t);
   const q=ramp(t,219,456);
   flare(s,158+q*199,142-51*q,'#5a8cff',sin(q*PI)*61,-.29);
   ribbon(g,332,-26,-218,191,4,11,t*.009,'#c6c2db','#efedff');
   ribbon(g,492,8,-180,292,3,13,t*.01,'#706b86','#c7bfd4');
  }else if(t<1210){
   const q=ramp(t,466,1210);
   camera(g,1.22-.13*q,350,58,.025-.035*q);
   plate(g,0,1);
   ribbon(g,341,34,-391,28,4.5,25,t*.012,'#c7cade','#f7f6ff');
   ribbon(g,326,29,-347,58,8,29,t*.014,'#9089ab','#e5ebff');
   ribbon(g,272,83,-362,71,13,28,t*.017,'#812f22','#ff783b');
   ribbon(g,269,80,-385,25,9,28,t*.017+.64,'#ef5725','#ffb479');
   const l=ramp(t,610,1050);
   flare(s,405-l*362,73-l*43,'#889aff',12+32*sin(l*PI),.115);
   crossCut(g,ramp(t,1055,1230),.12,'#ff5219');
  }else if(t<1540)runner(s,t);
  else{
   const q=ramp(t,1540,2000);
   camera(g,1.34-.24*q,260,120,-.064+.096*q,-13*q);
   plate(g,0,2);
   rays(g,q,258,114,'#dfedffab');
   const a=ramp(t,1610,1980);
   g.save();g.translate(91,39);g.rotate(-.58+a*1.98);g.globalCompositeOperation='lighter';
   path(g,'M0 0Q-130 83 -50 442Q-84 163 0 0','#ff591d');
   path(g,'M0 0Q-122 96 -54 425Q-92 146 0 0','#fffbe6');g.restore();
   flare(s,71,44,'#ff581c',68*(1-q),-.1);flash(g,.77*(1-ramp(t,1540,1618)));
  }
 }


 // Haeon's hand is a tree of hinged brass segments, with four independent
 // curl curves. Returns the world position of each fingertip for contact FX.
 const iron='#25191c', gold='#f1a941',hot='#ffedac';
 function hinge(g,r,u){
  disc(g,0,0,r,'#241b21','#e89b48',1.2);
  disc(g,0,0,r*.76,'#7f4a31','#0d0911',1.2);
  disc(g,0,0,r*.49,'#e5a151','#201214',1.1);
  g.save();g.rotate(u);
  g.fillStyle='#482720';g.fillRect(-r*.39,-1.6,r*.78,3.2);
  g.fillStyle='#ffe3a0';g.fillRect(-r*.39,1.6,r*.78,1);
  g.restore();
 }
 function segment(g,w,h,k,tip=false){
  const h2=h*.5;
  g.fillStyle=iron;g.fillRect(0,-h2*.74,w,h*.74);
  for(let i=0;i<4;i++){g.fillStyle=i%2?'#a56543':'#554141';g.fillRect(w-9+i*2.3,-h2*.64,1.3,h*.64)}
  g.save();g.scale(w*.01,h*.01);
  path(g,tip?'M6 -45 H62 L90 -26 99 3 92 23 62 42 H8Z':'M4 -31 L16 -50 H77 L87 -28 V38 L11 49 4 32Z',
   grad(g,0,-50,0,50,'#ffeca4','#d48741','#faaf51','#75432c'),iron,3);
  path(g,'M12 13 L82 2 85 34 17 43Z','#6b3426');
  path(g,'M7 -31 L19 -46 H74 L79 -39 22 -35 10 -22Z',hot);
  path(g,'M43 -30 L61 -31 49 9 32 12Z','#ffefab5c');
  line(g,'M25 25 H67 M25 34 H57',iron,2);
  if(k>0){g.globalAlpha=k;path(g,'M12 7 L85 -3 83 2 13 12Z','#fff7ae')}
  g.restore();
  hinge(g,h*.39,w*.1);
 }
 function hand(s,t){
  const g=s.c,push=ramp(t,233,491),travel=ramp(t,450,522),charge=ramp(t,0,406);
  g.fillStyle=grad(g,0,0,512,256,'#6c4130','#251921','#110f16');g.fillRect(-80,-80,720,480);
  g.save();g.translate(264,152);g.transform(1,-.14,-.31,1,0,0);
  for(let i=-6;i<5;i++){
   g.fillStyle='#121017';g.fillRect(i*108,-270,98,400);
   g.fillStyle='#774639';g.fillRect(i*108+2,-270,5,250);
   g.fillStyle='#40242b';g.fillRect(i*108-10,-120,10,256);
   g.fillStyle='#d46b25';g.fillRect(i*108+6,-140,3,230);
  }
  g.fillStyle=iron;g.fillRect(-12,-22,380,260);
  path(g,'M-6 -27 H355 V85 H-6Z',grad(g,0,0,300,32,'#ffc24a','#b66223','#ea9123'),iron,4);
  path(g,'M-6 84 H300 V102 H-12Z','#70402b',iron,3);
  for(let j=0;j<9;j++)poly(g,[152+j*18,57,161+j*18,57,152+j*18,78,143+j*18,78],iron);
  path(g,'M16 -20 H150 L155 -15 V59 L150 63 H16 L10 55 V-12Z','#9c6b54',iron,4);
  path(g,'M41 -7 H124 V48 H41Z','#280e10',iron,2);
  for(let x of [22,141])for(let y of [-6,51]){g.save();g.translate(x,y);hinge(g,6.4,.9);g.restore()}
  for(let i=0;i<4;i++){
   const x=17+i*70;
   g.fillStyle='#130f15';g.fillRect(x,85,33,30);
   g.fillStyle=i%2?'#8b2317':'#4d3032';g.fillRect(x+4,105,24,110);
   g.fillStyle='#ffb674';g.fillRect(x+9,106,2,110);
  }
  g.save();g.translate(0,travel*20);
  path(g,'M53 20 L43 -17 H115 L121 20 V25 H54Z','#7e0c0e',iron,2);
  path(g,'M41 -17 L53 -29 H105 L115 -17Z',travel>.5?'#ffec91':'#ff5540',iron,1.8);
  line(g,'M45 -16 H108','#ffe587',1.8);
  g.restore();g.restore();
  const y=24+13*push+travel*11;
  g.save();g.translate(203,y);g.rotate(.05*push);
  path(g,'M-340 180 L-159 59 -115 35 -70 123 -240 262H-360Z','#36252a',iron,5);
  for(let j=0;j<5;j++){
   const x=-233+j*22;
   path(g,'M'+x+' 117 l32 -26 52 96 -32 23Z',j%3?'#4c3732':'#ed9239',iron,2);
  }
  path(g,'M-159 77 L-93 22 -29 -13 8 -5 24 62 -38 104 -95 159 -147 140Z','#4f2e25',iron,4);
  path(g,'M-146 83 L-119 53 -18 -10 -3 4 -55 83 -116 133 -142 118Z',grad(g,-137,52,-85,126,hot,gold,'#a45730'),iron,3);
  path(g,'M-135 73 L-22 -8 -55 22 -122 80Z',hot);
  line(g,'M-126 109 L-58 60 -19 7',iron,2);
  line(g,'M-137 121 L-55 68 -22 21',charge>.1?'#fff9a2':'#79412c',2.1);
  for(let j=0;j<3;j++){g.save();g.translate(-120+j*27,90-j*23);hinge(g,6,.36);g.restore()}
  for(let j=3;j>=0;j--){
   g.save();g.translate(-13*j,17*j);
   const curl=ramp(t,23+j*30,350+j*26);
   const angles=j?[.88+.18*j+curl*.16,1.84+.6*curl,2.88+.48*curl]:[-.18+.21*push,.23+.59*push,.55+.62*push];
   let prev=0;
   for(let i=0;i<3;i++){
    const w=j?[67,44,32][i]-3*j:[89,65,44][i];
    g.rotate(angles[i]-prev);prev=angles[i];
    segment(g,w,35-3*i,clamp(charge*3-i),i===2);g.translate(w,0);
   }
   g.restore();
  }
  g.restore();
  for(let j=0;j<4;j++){
   const q=ramp(t,j*75+60,j*75+200);
   if(q>0&&q<1){
    flare(s,49+j*69+q*69,148-j*45+(j===3?115*q:-43*q),'#ff9d11',37*sin(PI*q),-.4);
   }
  }
  const discharge=ramp(t,446,560);
  if(discharge>0){
   g.save();g.translate(347,122+travel*16);g.scale(.2,.2);
   for(let i=0;i<9;i++)s.bolt(0,0,cos(i*2.44)*900*discharge,sin(i*2.44)*610*discharge,'#ffa318',t,i);
   s.sparks((t-446)*.002,'#ffab12',5);g.restore();
   flare(s,347,124+travel*16,'#ffa81e',99*discharge,-.15);
  }
 }
 function hae(s,t){
  const g=s.c;
  if(t<613){
   camera(g,1.1+.16*ramp(t,320,595),310,104,-.061+.06*ramp(t,0,490));hand(s,t);
   flash(g,ramp(t,566,613));
  }else{
   const punch=t>=1385,q=punch?ramp(t,1385,2000):ramp(t,613,1385);
   if(!punch){
    camera(g,1.3-.15*q,317,129,-.023+.044*q,-45+35*q);plate(g,1,1);
    flare(s,286,147,'#ed6812',22*sin(PI*q),-.17);
    ribbon(g,176,77,-209,108,8,23,t*.018,'#492d2c','#925644');
   }else{
    camera(g,1.18-.11*sin(PI*q)+q**3*.84,371,137,-.036+.078*q,-103*q**3);
    plate(g,1,2);rays(g,q,333,139,'#ffcf688f');
    flare(s,293,73,'#ffb921',49*(1-q),-.8);
   }
   g.save();g.scale(.24,.24);g.globalCompositeOperation='lighter';
   for(let i=0;i<6;i++){
    const x=i%2?2150:-10,y=i*178;
    s.bolt(x,y,(i%2?-1:1)*(273+noise(i+Math.floor(t/45))*472),-277+sin(t*.009+i)*312,'#fa8511',t,i);
   }
   if(punch){g.translate(1430,450);s.sparks(.27*q,'#ffac09',4)}
   g.restore();flash(g,.55*(1-ramp(t,punch?1385:613,punch?1455:694)));
  }
 }


 // Isol — the archive is a cylinder of exposed film. Project clips of
 // the lab, ward and the street onto cells, then release the facets.
 function memories(s,t,q){
  const g=s.c,center=294,height=120;
  g.save();g.translate(center,height);g.rotate(-.29);
  for(let j=0;j<14;j++){
   const a=t*.0038+j*.448799;
   const z=1/(1.26-.7*cos(a)),x=sin(a)*226*z,y=cos(a)*71*z;
   const size=31*z;
   g.save();g.translate(x,y);
   g.rotate(.117*sin(a));g.scale(.4+.6*Math.abs(cos(a)),1);
   g.globalAlpha=(.4+.41*cos(a)+.15)*q;
   g.fillStyle='#071a38';g.fillRect(-size,-size*.61,size*2,size*1.22);
   const im=atlases[j%3===0?'alley':j%3===1?'roof':'cut0'];
   if(im?.naturalWidth)g.drawImage(im,0,0,im.width,j%3===2?510:im.height,-size,-size*.52,size*2,size*1.04);
   g.fillStyle='#2ad3fb31';g.fillRect(-size,-size*.59,size*2,size*1.18);
   g.strokeStyle='#79f6ff';g.lineWidth=1;g.strokeRect(-size,-size*.61,size*2,size*1.22);
   g.fillStyle='#93ffff';for(let n=0;n<13;n++)g.fillRect(-size+1+n*size*.15,size*.565,size*.084,1);
   g.restore();
  }
  g.restore();
 }
 function shatter(s,t){
  const g=s.c,f=ramp(t,1520,1810),age=Math.max(0,(t-1775)/230);
  if(f===0)return;
  g.save();g.translate(430,117);
  for(let n=0;n<16;n++){
   const a=n*PI/8+.09*noise(n);
   const b=(n+1)*PI/8+.09*noise(n+1);
   const p=(j,m)=>[cos(j)*(20+noise(m)*25),sin(j)*(20+noise(m)*25)];
   const v=p(a,n),w=p(b,n+1),len=f*(115+75*noise(n*7));
   const pts=[0,0,v[0]*f,v[1]*f,cos(a+.11)*len*.59,sin(a+.11)*len*.59,cos(a)*len,sin(a)*len];
   if(age===0)stroke(g,pts,'#b7fcff',.62);
   else for(let j=0;j<3;j++){
    const seed=n*3+j,travel=age*(75+390*noise(seed)),scale=1+age*(1+noise(seed+3)*4);
    g.save();g.translate(cos(a)*travel,sin(a)*travel+age**2*28);g.rotate(age*(noise(seed+1)-.5)*8);
    g.scale(scale*cos(age*8*noise(seed)),scale);g.translate(cos(a)*j*37,sin(a)*j*37);
    g.globalAlpha=(1-ramp(age,.46,1))*.88;
    g.beginPath();g.moveTo(0,0);g.lineTo(v[0],v[1]);g.lineTo(w[0],w[1]);g.closePath();
    g.fillStyle='#028887';g.fill();g.strokeStyle='#e6ffff';g.lineWidth=.76;g.stroke();g.clip();
    g.globalAlpha*=.69;plate(g,2,j%2,-112-80*noise(seed),-57-49*noise(seed+1),260,130);
    g.fillStyle='#6effff9d';g.fillRect(-50,-50,100,100);
    g.restore();
   }
  }
  g.restore();flare(s,430,117,'#19dcfa',14+age*150,-.18);
 }
 function isol(s,t){
  const g=s.c;
  if(t<535){
   const q=ramp(t,0,535);
   camera(g,1.07+.26*q,313,122,-.017);plate(g,2,0);
   g.save();g.translate(259,50);g.rotate(-.33);
   ribbon(g,0,0,-338,-54,7,26,t*.016,'#25e1ed','#b3fdfb');
   ribbon(g,8,45,-319,36,10,31,t*.015,'#056c84','#9bffff');g.restore();
   flare(s,390-10*q,166-25*q,'#25e9ff',41*sin(q*PI),1.2);
   for(let i=0;i<3;i++){
    g.save();g.translate(361,112);g.rotate(q*2-i);
    g.beginPath();g.ellipse(0,0,72+q*85+i*25,56+q*65,0,0,4.1);
    g.lineWidth=i===0?1.7:.7;g.strokeStyle='#93fcffa1';g.setLineDash([27,2,2,3,1,3,53,9]);g.stroke();g.restore();
   }
  }else if(t<1394){
   const q=ramp(t,535,1394),blip=ramp(t,1020,1140);
   camera(g,1.13+q*.32,293,116,.021*q);
   plate(g,2,1);
   if(blip>0&&blip<1)for(let i=0;i<11;i++){
    const y=67+12*i;
    g.save();g.beginPath();g.rect(0,y,512,4+8*noise(i));g.clip();plate(g,2,1,67*(noise(i)-.5),0);g.restore();
   }
   memories(s,t,ramp(t,555,750)*(1-ramp(t,1300,1394)));
   flare(s,294,122,'#00fbf3',18+68*sin(PI*blip),.22);
   if(t>1060)for(let j=0;j<40;j++){
    const x=noise(j)*520,y=fract(noise(j+18)-t*.0014)*290;
    stroke(g,[x,y,x+3,y-19],'#a6fbffcd',.73);
   }
   flash(g,.7*(1-ramp(t,535,620)),'#c1f7ff');
  }else{
   const q=ramp(t,1394,2000);camera(g,1.34-.28*q,325,113,-.058+.072*q);
   plate(g,2,2);ribbon(g,214,23,-253,18,4,11,t*.019,'#0ca8cb','#7dfbff');
   rays(g,q,430,117,'#6dffff85',28);shatter(s,t);
   flash(g,.76*(1-ramp(t,1394,1464)),'#8deeff');
  }
 }
 // Dokyeong — a forced-perspective rail shot. Sleeper spacing, window
 // parallax and headlamp size all use the same near-plane projection.
 function track(s,u){
  const g=s.c;
  g.fillStyle=grad(g,0,0,0,256,'#09081c','#612740','#180d1e','#0c0616');
  g.fillRect(-256,-200,1024,640);
  g.save();g.translate(94,128);g.rotate(-.084);
  for(let j=0;j<2;j++){
   for(let i=0;i<46;i++){
    const x=fract(i*.038+.058*j+.14*u*(j+1))*760-141,y=-12-noise(i+j*27)*(j?47:95);
    g.fillStyle=j?'#1c1425':'#372038';g.fillRect(x,y,26,116);g.fillRect(x+9,y-5,3,9);
    g.fillStyle=j?'#974645':'#ea7861';for(let k=0;k<6;k++)g.fillRect(x+5,y+6+8*k,noise(k+11*i)*10,.72);
   }
  }
  g.fillStyle='#130d1d';g.fillRect(-220,0,913,238);
  for(let i=0;i<35;i++){
   const z=1/(.86+fract(i/35-u*.41)*57),xx=730*z,yy=-201*z;
   stroke(g,[-60*z,yy-9*z,xx,yy],'#0e0b15',8*z);
  }
  for(let i=0;i<6;i++)stroke(g,[0,0,615-i*133,-276],'#080914',.63);
  for(let i=0;i<30;i++){
   const z=1/(.8+fract(i/30-u*.35)*56);
   const y=z*168,x=y*1.39;
   poly(g,[x-214*z,y,x+179*z,y,x+200*z,y+z*7,x-217*z,y+z*7],'#64354a');
  }
  for(let i=0;i<8;i++){
   const k=1/(.56+fract(i/8-u*.42)*17);
   const h=k*331,x=k*524;
   g.fillStyle='#090714';
   g.fillRect(x,-h,18*k,h+143*k);
   g.fillRect(-140*k,-h*.72,680*k,9*k);
   g.fillStyle='#e04330';g.fillRect(x,-h,3*k,h+143*k);
   disc(g,x,-.52*h,7*k,'#f44328');flare(s,x,-.52*h,'#ef2d1c',61*k);
  }
  for(let i=0;i<2;i++){
   const x=i?600:89;
   poly(g,[0,0,x,193,x+56,207],'#e34936');
   stroke(g,[0,0,x,193],'#ffd391',2);
  }
  for(let i=0;i<15;i++){
   const rad=fract(noise(i)-u*.98);let x=-154+rad*840;
   g.fillStyle='#ff6c636e';g.fillRect(x,42+noise(i+7)*116,99*rad,2);
  }
  const z=1/(3.72-3.32*u),w=584*z,edge=w*.72;
  const im=atlases.express;
  if(im.naturalWidth)g.drawImage(im,edge-w,-w*.365,w,w*.562);
  const y=-.103*w;
  for(const x of [.403*w,.565*w]){
   flare(s,x,y,'#ff651c',w*.172);
   g.globalCompositeOperation='lighter';
   poly(g,[x,y,x+w*.75,y+w*.68,x+w*.23,y+w*.56],grad(g,x,y,x+w*.37,y+w*.38,'#ffaf6b98','#ff856201'));
  }
  g.restore();rays(g,u,102,128,'#fe805931',31);
 }
 function dk(s,t){
  const g=s.c;
  if(t<474){
   const q=ramp(t,0,474);
   camera(g,1.08+.27*q,186,126,.045*(1-q));
   plate(g,3,0);flare(s,150+145*q,60+11*q,'#ffbe48',42*sin(PI*q),.05);
   flare(s,181,138,'#a545ff',35*ramp(t,265,455),.31);
   ribbon(g,71,-8,-85,170,5,19,t*.014,'#21152f','#654866');
  }else if(t<1170){
   const q=ramp(t,474,1170);
   camera(g,1.18-.13*q,312+133*q,134,-.016);
   plate(g,3,1);
   ribbon(g,237,38,-278,105,9,19,t*.014,'#261d3c','#e66b6a');
   ribbon(g,203,38,-292,58,7,30,t*.014+.93,'#352a47','#f98374');
   flare(s,308,138,'#ffb440',26*sin(PI*q),-.43);
   const k=ramp(t,980,1090);
   g.save();g.translate(456,104);g.scale(.9,1);disc(g,0,0,22,'rgba(25,9,24,'+(1-k)+')');g.restore();
   flare(s,456,104,'#ff3e1e',k*110,-.15);flash(g,.82*ramp(t,1100,1170),'#ff351e');
  }else if(t<1560){
   const q=ramp(t,1170,1560);
   camera(g,1.046-.026*q,201,10,.003);plate(g,3,2);
   flare(s,291,20,'#ff340a',29+11*q,-.44);
   for(let j=0;j<2;j++)flare(s,383+43*j,123,'#ff9e22',37*q+15);
   flash(g,.79*(1-ramp(t,1170,1230)));
  }else track(s,clamp((t-1560)/440));
 }
 function rail(s,p,t){
  const g=s.c;
  g.save();g.translate(800,p.y);g.scale(p.dir,1);
  const k=clamp((t-.18)/1.01),v=1/(1.89-1.47*k);
  const edge=-810+1370*(v-.46)+Math.max(0,t-1.19)*7400;
  const w=930*v;
  g.globalAlpha=ramp(t,0,.4)*(1-ramp(t,1.22,1.59));
  for(let i=0;i<2;i++){
   const y=-49+67*i;poly(g,[-1180,-28,1320,y+5,1320,y-7],'#ff3c14');
   stroke(g,[-1180,-28,1320,y-4],'#fff6d7',2);
  }
  const im=atlases.express;
  if(im.naturalWidth)g.drawImage(im,edge-w,-.545*w,w,w*.562);
  g.globalCompositeOperation='lighter';
  for(let i=0;i<2;i++){
   const x=edge-(.31-.16*i)*w,y=-.283*w;
   flare(s,x,y,'#ff5221',w*.186,.04);
   poly(g,[x,y,x+1400,y-91,x+1400,y+74],'#ffa85335');
  }
  for(let i=0;i<20;i++){
   const x=edge-66-w*noise(i+13),y=-w*(.17+.21*noise(i));
   g.fillStyle=i%3?'#ed5c462e':'#ffd14e6e';
   g.fillRect(x-w*.43,y,.43*w,1+i%6);
  }
  g.restore();
 }
 function insert(s,id,t){[seo,hae,isol,dk][id](s,t)}
 return {insert,plate,flare,rail,ribbon};
})();


;
'use strict';
// 512 × 256 local photography for the middle 1.90 seconds of each ultimate.
// Distances below are in scene units. All phase, wind, sparks and depth are
// derived from the shot clock so a skipped frame cannot change the next pose.
const SpaceCut=(()=>{
 const PI=Math.PI,T=2*PI,{sin,cos,abs,min,max,pow,floor}=Math;
 const mix=(x,y,k)=>x+(y-x)*k,unit=x=>max(0,min(1,x)),frac=x=>x-floor(x);
 const phase=(t,a,b)=>unit((t-a)/(b-a));
 const S=(t,a=0,b=1)=>{const u=phase(t,a,b);return u*u*(3-2*u)};
 const out=(t,a,b)=>1-(1-phase(t,a,b))**3;
 const gate=(t,a,b,c,d)=>S(t,a,b)*(1-S(t,c,d));
 const seeds=Array.from({length:2048},(_,i)=>frac(sin(1.735+i*498.578)*44437.1));
 const rnd=i=>seeds[i&2047];
 // Camera travels fast between 1.08 and 1.64 s, braking over the last 110 ms.
 // Scenery, reflections and embedded effects retain a little independent motion.
 function cam(t){
  return S(phase(t,975,1740)**2.15);
 }
 function grad(g,x,y,a,b,...colors){
  const fill=g.createLinearGradient(x,y,a,b);
  colors.forEach((color,i)=>fill.addColorStop(i/(colors.length-1),color));
  return fill;
 }
 function box(g,x,y,w,h,color){
  g.fillStyle=color;g.fillRect(x,y,w,h);
 }
 function path(g,p){
  g.beginPath();g.moveTo(p[0],p[1]);
  for(let i=2;i<p.length;i+=2)g.lineTo(p[i],p[i+1]);
 }
 function fill(g,p,color){
  path(g,p);g.closePath();g.fillStyle=color;g.fill();
 }
 function ln(g,p,color,w=1){
  path(g,p);g.lineWidth=w;g.strokeStyle=color;g.stroke();
 }
 function line(g,x,y,a,b,color,w=1){
  g.beginPath();g.moveTo(x,y);g.lineTo(a,b);g.lineWidth=w;g.strokeStyle=color;g.stroke();
 }
 function oval(g,x,y,w,h,color,stroke=0,start=0,end=T){
  g.beginPath();g.ellipse(x,y,max(.001,w),max(.001,h),0,start,end);
  if(stroke){g.strokeStyle=color;g.lineWidth=stroke;g.stroke()}
  else{g.fillStyle=color;g.fill()}
 }
 function glow(g,x,y,r,col,a=1,aspect=1){
  if(r<=.01||a<=0)return;
  g.save();g.translate(x,y);g.scale(1,aspect);
  g.globalAlpha*=a;
  const grd=g.createRadialGradient(0,0,0,0,0,r);
  grd.addColorStop(0,col);grd.addColorStop(.34,col+'66');grd.addColorStop(1,col+'00');
  box(g,-r,-r,2*r,2*r,grd);
  g.restore();
 }
 function glint(g,x,y,r,col,angle=0,hot=1){
  if(r<=.1||hot<=0)return;
  g.save();g.translate(x,y);g.rotate(angle);g.globalAlpha*=hot;
  g.globalCompositeOperation='lighter';
  glow(g,0,0,r,col,.8);
  glow(g,0,0,2.2*r,col,.8,.028);
  fill(g,[-r,0,-r*.06,-.7,0,-r*.26,r*.037,-.7,r,0,r*.04,.5,0,r*.26,-r*.05,.65],'#fff3db');
  g.restore();
 }
 function bank(g,x,y,angle,zoom=1){
  g.translate(x,y);g.rotate(angle);g.scale(zoom,zoom);g.translate(-256,-128);
 }
 // True pinhole projection. x/y world units on a plane at z are multiplied
 // by focal/z. Poles, floor panels, beams and the cast share that projection.
 function lens(x,y,f){
  return {x,y,f,k:z=>f/z,p:(u,v,z)=>[x+u*f/z,y+v*f/z]};
 }
 function beam(g,l,x,y,w,dx,dy,col,z0=28,z1=3400){
  fill(g,[...l.p(x,y,z0),...l.p(x+dx*w,y+dy*w,z0),...l.p(x+dx*w,y+dy*w,z1),...l.p(x,y,z1)],col);
 }
 function plane(g,l,x,y,z,draw){
  const k=l.k(z);
  g.save();g.translate(l.x+x*k,l.y+y*k);g.scale(k,k);
  draw(k);g.restore();
 }
 function pass(g,l,travel,period,near,count,draw){
  const shift=frac(travel/period),index=floor(travel/period);
  for(let i=count;i>=1;i--){
   const z=near+(i-shift)*period;
   plane(g,l,0,0,z,k=>draw(index+i,z,k));
  }
 }
 function texture(g,key,x,y,w,h){
  const im=atlases[key];if(!im?.naturalWidth)return;
  g.drawImage(im,x,y,w,h);
 }
 function plate(g,x,y,w,h,key='bridge'){
  texture(g,key,x,y,w,h);
 }
 // Crop bounds and the actual hip registration point in each independent
 // exposure. The long cloth and the tips of the boots must not drive motion.
 const shots=[
  [[17,40,430,464,235,270],[478,50,920,460,690,274],[948,88,1531,454,1190,297],[42,471,447,978,281,764],[474,530,918,1002,690,823],[1024,536,1468,1002,1260,789]],
  [[34,12,441,460,240,244],[518,0,974,467,730,257],[1018,1,1532,468,1240,271],[112,471,410,1022,260,768],[534,531,924,1017,694,831],[1030,506,1535,1019,1264,758]],
  [[12,22,489,493,258,270],[534,1,990,490,761,255],[1037,0,1536,496,1260,279],[32,474,448,1020,262,770],[499,516,1038,1023,768,812],[1048,529,1493,1022,1270,799]],
  [[3,9,465,469,240,260],[477,12,928,476,709,260],[940,42,1534,468,1214,282],[64,450,358,1022,230,785],[475,509,991,1022,744,763],[1056,513,1480,1015,1260,780]],
  [[26,62,434,475,249,286],[486,54,938,478,728,282],[936,87,1529,466,1195,291],[27,476,447,1004,272,786],[486,594,929,1012,701,862],[1038,482,1451,1011,1219,763]],
  [[6,76,451,461,253,289],[499,28,958,474,740,258],[993,39,1526,466,1210,264],[33,458,463,1018,261,766],[484,601,957,1014,720,820],[1000,469,1413,1018,1225,743]],
  [[12,30,548,463,294,270],[519,33,969,490,804,291],[1027,25,1453,490,1307,276],[13,529,563,981,294,777],[520,543,969,1011,804,804],[1026,528,1475,1015,1309,777]]
 ];
 function person(g,id,fr,x,y,h,a=0,mirror=false){
  const im=atlases[id===6?'run0':'move'+id];
  if(!im?.naturalWidth)return;
  const [x0,y0,x1,y1,ax,ay]=shots[id][fr],w=x1-x0,d=y1-y0;
  g.save();g.translate(x,y);g.rotate(a);g.scale((mirror?-1:1)*h/d,h/d);
  g.translate(-ax,-ay);
  // Two adjacent strides overlap in x but never at the same height.
  if(id===6){
   const row=fr<3?0:512;
   if(fr%3===0){
    path(g,[x0,y0,515,y0,515,row+335,x1,row+355,x1,y1,x0,y1]);g.clip();
   }else if(fr%3===1){
    path(g,[x0,y0,x1,y0,x1,y1,575,y1,575,row+353,x0,row+335]);g.clip();
   }
  }
  if(id===3&&fr===3){
   path(g,[x0,480,192,480,192,y0,x1,y0,x1,y1,x0,y1]);g.clip();
  }
  g.drawImage(im,x0,y0,w,d,x0,y0,w,d);
  g.restore();
 }
 function reflection(g,base,fn,opacity=.38){
  g.save();g.translate(0,2*base);g.scale(1,-1);g.globalAlpha*=opacity;
  fn();g.restore();
 }
 function rain(g,t,amount,dx,dy,color){
  g.save();g.strokeStyle=color;
  for(let layer=0;layer<3;layer++){
   g.globalAlpha=.25+layer*.25;g.lineWidth=.34+.25*layer;g.beginPath();
   for(let i=layer;i<amount;i+=3){
    const f=.31+.37*layer+.25*rnd(i*3),q=t*.000031*f;
    const x=frac(rnd(i+275)+dx*q)*800-140;
    const y=frac(rnd(i+711)+dy*q)*480-112;
    g.moveTo(x,y);g.lineTo(x+f*dx,y+f*dy);
   }
   g.stroke();
  }
  g.restore();
 }
 function streaks(g,x,y,t,color,speed,n,near,far){
  if(speed<=.005)return;
  g.save();g.translate(x,y);g.globalAlpha*=speed;
  for(let i=0;i<n;i++){
   const a=rnd(4*i+15)*T,q=frac(t*.0023*(.78+rnd(i))+.3*rnd(i+91)+i*.614);
   const r=near+(far-near)*q*q,l=r*(.07+.63*q)*speed;
   const dx=cos(a),dy=sin(a),w=mix(.17,2.6,q*q)*rnd(i+74);
   fill(g,[dx*r,dy*r,dx*(r+l)-dy*w,dy*(r+l)+dx*w,dx*(r+l)+dy*w,dy*(r+l)-dx*w],color);
  }
  g.restore();
 }
 function grit(g,t,x,y,n,color,speed,drift){
  g.save();
  for(let i=0;i<n;i++){
   const p=frac(t*.001*(.58+rnd(i+31))+rnd(i)),z=1+.8*rnd(3*i+745);
   const ox=(rnd(i+215)-.5)*380,oy=(rnd(i+123)-.5)*220;
   const a=x+ox*p*z+speed*p,b=y+oy*p*z+drift*p*p;
   g.globalAlpha=sin(PI*p)*.88;
   line(g,a,b,a+ox*.04+speed*.06,b+oy*.04+drift*.1*p,color,.3+z*.6);
  }
  g.restore();
 }
 function streaklight(g,x,y,l,w,color){
  const gr=grad(g,x,y,x+l,y,color+'00',color+'be',color+'00');
  fill(g,[x,y,x+l*.62,y-w,x+l,y,x+l*.38,y+w],gr);
 }
 function drum(g,t,x,y,z,angle,phase){
  g.save();g.translate(x,y);g.rotate(angle);g.scale(z,z);
  const w=26;
  fill(g,[-w,-340,w,-340,w,330,-w,330],grad(g,-w,0,w,0,'#0e0c22','#1c2237','#101123','#212235'));
  box(g,-w*.8,-340,2,680,'#36355b');
  box(g,w*.89,-340,1.1,680,'#685877');
  for(let i=-5;i<=5;i++){
   const cy=i*84+phase;
   box(g,-w+2,cy,2*w-4,1.5,'#010512');
   for(const k of [-17,17])oval(g,k,cy+5,1.35,1.35,'#6c6178');
  }
  g.restore();
 }


 // 01 / Rain. A side travelling camera pulls away from the runner, then
 // cuts behind a passing pier onto the axis of the elevated road.
 function rainRoad(g,t){
  const away=S(t,35,850),z=1.56-.79*away,v=t*.001;
  const h=155*z,x=186+88*away;
  const foot=248-48*away;
  const step=t/49,fr=floor(step)%6;
  const lift=5*z*sin(PI*(step-1.5)/3)**2+S(t,714,870)*70;
  const y=foot-[.42,.424,.439,.42,.423,.45][fr]*h-lift;
  g.save();
  bank(g,256,128,-.083+.087*away);
  box(g,-220,-140,940,620,'#191b35');
  texture(g,'roof',-112-t*.069,-156+64*away,827,467);
  box(g,-200,-200,900,540,grad(g,0,-15,0,foot,'#0c0a22bb','#0d194c1e','#20244168'));
  // Two levels of flyover, passing lampposts and reflected steel.
  const datum=foot-33*z,run=t*.67;
  for(let i=0;i<7;i++){
   const k=(i-frac(run/360))*151-134;
   const y=datum-32-13*sin(k*.005);
   line(g,k,y,k,y-66,'#171734',2.7);
   line(g,k,y-66,k+12,y-70,'#28283f',3);
   glint(g,k+12,y-70,9,'#ff9141',-.1,.75);
  }
  box(g,-130,datum-41,780,46,'#181a2c');
  box(g,-130,datum-43,780,2,'#727490');
  for(let i=0;i<8;i++){
   const k=(i-frac(run/164))*126-168;
   fill(g,[k,datum+7,k+4,datum-112,k+38,datum-112,k+42,datum+7],grad(g,k,0,k+43,0,'#11132a','#2a3048','#101427','#090d20'));
   line(g,k+29,datum-112,k+31,datum,'#554550',1);
   for(let j=0;j<4;j++)box(g,k+3,datum-j*30,35,1,'#131320');
  }
  const top=datum-107;
  fill(g,[-100,top-55,630,top-32,630,top+30,-100,top+14],'#080f1e');
  line(g,-100,top+2,620,top+19,'#434363',4);
  line(g,-100,top+12,620,top+27,'#3d3456',1.4);
  for(let j=0;j<4;j++){
   const xx=(j-frac(run/225))*242-68;
   box(g,xx,top+16+xx*.023,95,1.5,'#cee2ff');
   glow(g,xx+45,top+16+xx*.023,70,'#69a2ff',.67,.16);
  }
  const floorY=foot-11;
  box(g,-100,floorY,780,198,grad(g,0,floorY,0,floorY+122,'#52617d','#131b39','#353257','#0d0b20'));
  for(let i=0;i<6;i++){
   const a=i*161-128-frac(run/164)*161;
   fill(g,[a,floorY,a+52,floorY,a+154,floorY+188,a+53,floorY+188],'#0d17359c');
  }
  const kick=()=>person(g,6,fr,x,y,h,-.078);
  reflection(g,foot,kick,.53);
  for(let i=0;i<110;i++){
   const f=rnd(i+811)**1.8,k=frac(rnd(i+991)-run*(1+f)*.0016)*810-190;
   box(g,k,floorY+5+f*107,8+f*112,rnd(i+9)*1.3,i%7?'#8da2fe38':'#ff997b80');
  }
  glow(g,x+22,y-4,h*.73,'#5292e8',.5);
  // The shoe catches water every third exposure. Drops keep their world
  // momentum when the foot rises and the camera passes them.
  for(let j=0;j<3;j++){
   const age=frac((step-1.52)/3)+j;
   const cx=x+h*(.18-age*.75);
   if(t-age*147>725)continue;
   oval(g,cx,foot,age*61+2,age*4.2+.6,'#c8e7fa8a',.75);
   for(let i=0;i<25;i++){
    const a=age+.11*rnd(13*i),xx=cx-a*rnd(i+11)*63;
    const yy=foot+(a*a*14-a*rnd(i+77)*52)*z;
    if(yy<=foot)line(g,xx,yy,xx-3.8*z,yy+(a-1)*1.8,'#c0eaffbb',.43+rnd(i)*.9);
   }
  }
  kick();
  glint(g,x+.22*h,y-.311*h,12,'#ff693d',-.21,.84);
  streaklight(g,x-.91*h,y-.26*h,h,.57,'#ff814d');
  rain(g,t,209,-44,21,'#c6d9ff85');
  // The last girder masks the axis change.
  const edge=256-(t-831)*6.1;
  drum(g,t,edge,132,-4.4,.036,22);
  drum(g,t,edge-142,132,.85,.036,6);
  g.restore();
 }
 function underpass(g,t){
  const pr=phase(t,810,1750),push=cam(t);
  const dx=76*(1-pr)-41*push,dy=29-54*push;
  const travel=220+pr*480+push*1640;
  const l=lens(256+dx,128+dy,232);
  g.save();bank(g,256,128,-.27+.39*S(t,910,1740),1.034);
  box(g,-150,-160,840,690,'#121c34');
  const w=723+155*push;
  plate(g,l.x-w*.558,l.y-w*.415,w,w*.563);
  // Road coaming and lane glints are painted at projected depth.
  const horizon=l.y+6;
  box(g,-160,horizon,900,330,grad(g,0,horizon,0,332,'#6596ba00','#134166a0','#0a122aeb'));
  for(const sign of [-1,1]){
   beam(g,l,sign*136,-109,67,sign,0,'#0c142e');
   beam(g,l,sign*134,-109,5,0,-1,'#797290');
   beam(g,l,sign*135,-103,3,0,-1,'#111528');
   beam(g,l,sign*127,37,6,sign,0,'#dda278a0');
   for(let j=0;j<3;j++)beam(g,l,sign*(116+j*23),27-j*8,1.3,sign,0,j===1?'#bac1e5ab':'#172738ad');
  }
  pass(g,l,travel,184,22,12,(i,z,k)=>{
   for(const s of [-1,1]){
    const x=s*141;
    box(g,x-10,-116,20,156,'#0b1729');
    box(g,x-8,-115,7,153,'#2b3752');
    box(g,x+s*9,-155,1.4,186,'#b8d7ed9c');
    fill(g,[x-4*s,-116,x+42*s,-116,x+13*s,-98,x,-77],'#0b1326');
    box(g,x-6,-72,11,17,i%2?'#f38a51':'#93cfef');
    if(k>.43)glow(g,x,-63,22,'#ff8758',.6);
    box(g,x-18,32,33,7,'#14243b');
    box(g,x-22,39,37,33,'#1d355596');
   }
   if(i%3===1){
    box(g,-146,-132,292,24,'#0d1427');
    box(g,-146,-110,292,2,'#8daabc');
    box(g,-87,-108,49,1.8,'#b8f3ff');
   }
  });
  const jump=S(t,889,1190),tight=S(t,1290,1728);
  const x=123+123*jump+35*tight;
  const y=122-49*jump+72*tight;
  const h=83-42*S(t,830,1110)+198*push;
  const frame=t<976?1:t<1160?0:t<1310?5:3;
  const spin=-.46+.85*S(t,930,1320)-.66*S(t,1380,1715);
  const act=()=>person(g,0,frame,x,y,h,spin);
  reflection(g,201,act,.26);
  glow(g,x,y,h*.85,'#8bc9eb',.55);
  // Silk wake. Its width and slope carry the arc through the pose cuts.
  for(let j=0;j<3;j++){
   const p=[];
   for(let i=0;i<=28;i++){
    const f=i/28;
    p.push(x-6-f*(124+j*24),y-h*.15+f*(62-j*8)+f*30*sin(5*f-t*.008+.38*j));
   }
   ln(g,p,j?'#ffa4779c':'#fc462d9c',j?1.1:3.2);
  }
  act();
  const flash=S(t,1420,1540);
  glint(g,x-h*.12,y-h*.478,16+10*flash,'#ffbb80',-.39,flash);
  rain(g,t,150,-5,24,'#b1e6ff80');
  streaks(g,l.x,l.y,t,'#cff8ff9f',gate(t,1050,1330,1550,1750),77,79,393);
  drum(g,t,256-(t-831)*6.1,130,-4.4,.036,22);
  g.restore();
 }
 function seo(g,t){
  if(t<831)rainRoad(g,t);else underpass(g,t);
 }


 // 02 / Dynamo. The camera looks through two rotating rings of machinery
 // into the open turbine pit. Diamond-shaped holes reveal the opposite wall.
 function gear(g,x,y,r,rotation,n,style,spokes=false){
  if(r<4)return;
  g.save();g.translate(x,y);g.rotate(rotation);
  const teeth=[];
  for(let i=0;i<n;i++){
   for(const [j,k] of [[0,.91],[.14,1],[.58,1],[.68,.91]]){
    const a=T*(i+j)/n;
    teeth.push(r*k*cos(a),r*k*sin(a));
   }
  }
  path(g,teeth);g.closePath();g.moveTo(r*.742,0);g.arc(0,0,r*.742,0,T);
  g.fillStyle=grad(g,-r,-r,r,r,...style);g.fill('evenodd');
  g.strokeStyle='#07091b';g.lineWidth=r*.01;g.stroke();
  oval(g,0,0,r*.874,r*.874,'#ffc56f86',r*.009);
  oval(g,0,0,r*.786,r*.786,'#0d071d',r*.041);
  oval(g,0,0,r*.763,r*.763,'#f69d4d',r*.006);
  for(let i=0;i<8;i++){
   g.rotate(PI/4);
   if(spokes){
    fill(g,[0,-.13*r,r*.754,-.056*r,r*.755,r*.056,0,.13*r],'#232234');
    line(g,r*.17,-r*.108,r*.731,-r*.046,'#b78a6599',r*.011);
   }
   oval(g,r*.836,0,r*.019,r*.019,'#070a1f');
   oval(g,r*.836,-.006*r,r*.012,r*.012,'#ea955866');
   oval(g,0,0,r*.816,r*.816,'#fff6bd8a',r*.012,.04,.23);
  }
  if(spokes){
   oval(g,0,0,r*.19,r*.19,'#161624');
   oval(g,0,0,r*.16,r*.16,'#ae5d34',r*.012);
   oval(g,0,0,r*.117,r*.117,'#07091a');
  }
  g.restore();
 }
 function arc(g,x1,y1,x2,y2,n,t,hot=1){
  if(hot<.01)return;
  const a=Math.atan2(y2-y1,x2-x1),d=Math.hypot(y2-y1,x2-x1);
  const phase=floor(t/51)*37+n;
  const pts=[0,0];
  for(let i=1;i<13;i++)pts.push(d*(i+.66*rnd(phase+17*i))/13,(rnd(phase+i*7)-.5)*min(33,d*.25));
  pts.push(d,0);
  g.save();g.translate(x1,y1);g.rotate(a);g.globalAlpha*=hot;
  g.globalCompositeOperation='lighter';
  ln(g,pts,'#fa44044d',6.3);
  ln(g,pts,'#ff7610',1.76);
  ln(g,pts,'#fff8d2',.7);
  for(let j=4;j<21;j+=8){
   const x=pts[j],y=pts[j+1],v=(rnd(n+j)-.5)*39;
   ln(g,[x,y,x+7,y+v*.42,x+4,y+v*.52,x+12,y+v],'#ffab46',.68);
  }
  g.restore();
 }
 const iron=['#121528','#403444','#121223','#5a3f43','#120e21'];
 const copper=['#321321','#c9733e','#54242d','#ce7048','#13101e'];
 function turbine(g,t,l,flight,pull,advance){
  const tilt=sin(t*.0015)*.18;
  g.save();g.translate(l.x,l.y);
  glow(g,0,0,250,'#ff5225',.88);
  for(let i=0;i<9;i++){
   g.rotate(T/9);
   fill(g,[8,-1,480,15,480,98,18,8],grad(g,0,0,264,16,'#cf5b2d','#573044','#161128','#0d1020'));
   line(g,31,3,440,12,'#ed924a99',1.54);
   line(g,28,8,440,81,'#05081b',6);
   line(g,31,7,440,71,'#976b679c',2);
   if(i%3!==0){
    line(g,47,5,460,29,'#ff9036ad',2);
    line(g,47,5,460,29,'#ffc887',.8);
   }
  }
  g.rotate(tilt-t*.00072);
  for(let i=0;i<13;i++){
   g.rotate(T/13);
   fill(g,[4,-2,47,-13,51,2,17,3],grad(g,8,-2,43,-8,'#fff083','#fd7934','#741715'));
  }
  oval(g,0,0,40,40,'#ffef9a',1);
  glow(g,0,0,36,'#fff490',.98);
  g.restore();
  pass(g,l,advance,152,26,9,(j,z,k)=>{
   const r=123;
   oval(g,0,0,r+7,r+7,'#170d20',11);
   oval(g,0,0,r+3,r+3,'#725063',1.8);
   oval(g,0,0,r+1,r+1,'#ffc868',.85);
   const a=t*.00054*(j%2?1:-1)+j*.17;
   for(let i=0;i<12;i++){
    const f=a+i*PI/6;
    oval(g,0,0,r+8,r+8,i%2?'#ff8738':'#ffa14175',2,f,f+.21);
   }
   if(j%3===0)gear(g,0,0,162,a,32,iron);
  });
 }
 function hae(g,t){
  const pull=out(t,0,1070),zoom=cam(t);
  const motion=gate(t,830,1300,1510,1740);
  const center=327-31*pull-7*zoom;
  const l=lens(center,184-61*pull-58*zoom,215);
  const travel=t*.19+1500*zoom;
  box(g,0,0,512,256,'#0f0f1b');
  g.save();
  bank(g,256,128,-.35+.29*pull+.18*zoom);
  turbine(g,t,l,motion,pull,travel);
  // The ledge recedes above her, with fixed yellow and black markings.
  const edge=-29+209*(1-S(t,208,758));
  const wd=614-398*pull,xx=l.x-wd*.72;
  box(g,xx,edge-20,wd,19,'#261528');
  box(g,xx,edge-19,wd,3,'#ea9e5d');
  for(let i=0;i<18;i++){
   const x=xx+wd*i/18;
   fill(g,[x,edge,x+5,edge,x+13,edge-13,x+8,edge-13],'#ff9a35');
  }
  line(g,xx,edge,xx+wd,edge,'#070a16',3);
  const flight=S(t,270,1070);
  const x=232-28*sin(PI*flight)+7*zoom;
  const y=101+54*flight-10*zoom-28*sin(PI*flight);
  const h=145-69*pull+135*zoom;
  const angle=-.08+.77*flight-.86*S(t,1140,1715);
  const fr=t<257?0:t<558?3:t<1410?1:2;
  const h2=fr===3?h*1.35:h;
  glow(g,x,y,h*.77+9,'#46395c',.93);
  glow(g,x,y-h*.22,h*.61,'#96ccff',.8);
  // A rim of corona separates the traveller's profile from the turbine.
  glow(g,x+12,y-h*.11,h*.55,'#fff9bd',.7);
  glow(g,l.x,l.y,83,'#ff7f2c',.5);
  if(t>480&&t<1580){
   const halo=gate(t,480,700,1320,1580);
   for(let j=0;j<14;j++){
    const theta=(j+1.55)*T/14+3*flight,r=h*(.59+.09*rnd(j+29));
    const px=x+r*cos(theta),py=y+r*sin(theta);
    line(g,px,py,px-h*.36*halo,py-h*.68*halo,'#9bdaff8a',.56);
   }
  }
  if(t>701){
   for(let i=0;i<3;i++){
    arc(g,x-66+30*i-45*zoom,y-167-i*18,x+(i-1)*h*.20,y-h*.18,i*78,t,
     gate(t,700+i*87,912+i*83,1520,1755)*.76);
   }
  }
  person(g,1,fr,x,y,h2,angle);
  // Final current leaps to the contact on her glove. The projected
  // electrode and the fist move in the same rotated coordinate system.
  if(fr===2){
   const px=x+h*(.54*cos(angle)+.246*sin(angle)),py=y+h*(.54*sin(angle)-.246*cos(angle));
   const k=S(t,1430,1650);
   arc(g,px+112,py-76,px,py,12,t,k*.76);
   arc(g,px+80,py+161,px,py,9,t,k*.79);
   glint(g,px,py,31,'#ff820c',.47,k*.88);
  }
  if(t<735){
   // Fly out of the aperture between two rotating contact wheels.
   const release=S(t,26,695);
   gear(g,419+310*release,273+40*release,194,t*.0015,21,copper,true);
   gear(g,50-release*231,223,153,-t*.0021,17,iron,true);
   gear(g,-18-release*111,-63,132,t*.002,13,copper,true);
   arc(g,178-115*release,209,247+158*release,175,1,t,1-release);
   glint(g,216,189,36,'#fb7614',-.3,1-release);
  }
  if(t>950){
   const r=86*pow(phase(t,970,1630),1.6);
   gear(g,-22,231,1.75*r,t*.0021,21,iron,true);
   gear(g,511,-55,1.78*r,t*-.0026,19,copper,true);
  }
  grit(g,t,l.x,l.y,56,'#ffa03b',-112,-135);
  streaks(g,l.x,l.y,t,'#ffdd928b',motion,64,67,452);
  g.restore();
 }


 // 03 / Cold archive. A suspended drop reflects the archivist's eye,
 // while labelled cells rotate in real perspective through the room.
 function droplet(g,x,y,r,t,opacity,hero=false){
  if(r<.45||opacity<.02)return;
  g.save();g.translate(x,y);g.scale(r,r);g.globalAlpha*=opacity;
  const stretch=hero?.12*(1+sin(t*.012)):0;
  g.beginPath();g.moveTo(-.94,.07);
  g.bezierCurveTo(-.96,-.46,-.5,-.87,0,-1-stretch);
  g.bezierCurveTo(.45,-.76,.95,-.28,.91,.21);
  g.bezierCurveTo(.91,1.21,-.88,1.25,-.94,.07);
  g.closePath();
  g.fillStyle=grad(g,-.7,-.9,.8,.8,'#6df9ff','#113051','#211433','#30a6bc','#afffff');
  g.fill();
  g.save();g.clip();
  if(hero&&r>4){
   const im=atlases.cut2;
   const offset=sin(t*.006)*.168;
   if(im?.naturalWidth)g.drawImage(im,2,515,1019,507,-2.44+offset,-1.11,4.38,2.18);
   box(g,-1,-1,2,2,grad(g,0,-.84,0,.97,'#2af5ff6b','#00264415','#0a1a2730','#11fffdcf'));
  }else if(r>4&&atlases.station?.naturalWidth){
   g.globalAlpha*=.79;g.scale(1,-1);
   texture(g,'station',-1.8,-1.02,3.6,2.12);
  }
  g.restore();
  oval(g,-.05,0,.81,.86,'#bcfffd',.022,2.39,3.41);
  oval(g,.31,-.24,.13,.073,'#ffffffd4');
  oval(g,.16,-.09,.034,.021,'#ffffffde');
  oval(g,-.03,.11,.86,.79,'#6fffebc7',.054,.58,1.85);
  g.restore();
 }
 function cabinet(g,l,d,s,i,lit){
  const a=s*121,b=s*139;
  const z=d+116;
  const hue=lit?'#94fffd':'#245067';
  const side=(y,h,color)=>fill(g,[...l.p(a,y,d),...l.p(a,y+h,d),...l.p(a,y+h,z),...l.p(a,y,z)],color);
  side(-175,332,grad(g,...l.p(a,0,d),...l.p(a,0,z),'#122537','#07101d','#1a3342'));
  for(let j=0;j<7;j++){
   const yy=-119+j*36;
   side(yy,2.2,'#265166');
   side(yy+2,2,'#060819');
   side(yy+7,.72,lit?'#8fccd2d9':'#53618077');
   if(l.k(d)>.25){
    const label=(x,y,w,h,c)=>fill(g,[...l.p(a,y,d+x),...l.p(a,y+h,d+x),...l.p(a,y+h,d+x+w),...l.p(a,y,d+x+w)],c);
    label(29,yy+13,49,11,'#030a13');
    label(34,yy+13,39,3,'#7a9aa2');
    label(42,yy+19,23,2,'#175061');
    label(85,yy+11,7,13,rnd(i*6+j)>.35?hue:'#ff8159');
   }
  }
  fill(g,[...l.p(a,-180,d),...l.p(a,147,d),...l.p(b,147,d),...l.p(b,-180,d)],'#0f182a');
  ln(g,[...l.p(a,-112,d),...l.p(a,101,d)],hue,max(.36,l.k(d)*1.9));
 }
 function fileCard(g,l,x,y,z,w,h,angle,twist,key,hot){
  const ca=cos(angle),sa=sin(angle),ct=cos(twist),st=sin(twist);
  // Rotate about y, then bank the page about the sightline.
  const pt=(u,v)=>l.p(x+ct*u*ca-st*v,y+st*u*ca+ct*v,z+sa*u);
  const rect=(u,v,r,b,c)=>fill(g,[...pt(u,v),...pt(r,v),...pt(r,b),...pt(u,b)],c);
  const left=-w/2,right=w/2,top=-h/2,bottom=h/2;
  const corners=[...pt(left,top),...pt(right,top),...pt(right,bottom),...pt(left,bottom),...pt(left,top)];
  if(corners[0]<-160||corners[0]>650)return;
  fill(g,corners,hot?'#b0fff0c2':'#15556bc4');
  ln(g,corners,hot?'#f4fffc':'#64fbfac7',max(.3,w*l.k(z)*.014));
  rect(left+w*.061,top+h*.1,left+w*.26,bottom-h*.1,hot?'#13a7a4':'#69faff');
  for(let i=0;i<3;i++){
   const v=top+h*(.24+i*.21);
   rect(left+w*.35,v,right-w*(.12+.26*rnd(i+14*key)),v+h*.056,hot?'#047779c7':'#9afffc');
  }
 }
 function isol(g,t){
  const u=S(t,126,917),push=cam(t),burst=gate(t,1120,1444,1580,1762);
  const space=90+t*.137+push*759;
  const l=lens(193+81*u-55*push,96+33*u-5*push,235);
  g.save();
  bank(g,256,128,-.28+.53*u-.41*push,1.05);
  box(g,-220,-240,960,780,grad(g,0,-94,0,360,'#070917','#122033','#063551','#0a2231','#06111d'));
  glow(g,l.x,l.y,200,'#4193b6',.75);
  for(let i=11;i>=1;i--){
   const z=15+(i-frac(space/116))*116;
   for(const s of [-1,1])cabinet(g,l,z,s,i+floor(space/116),(i+floor(space/116))%3===0);
  }
  for(const s of [-1,1]){
   for(const y of [-107,100]){
    beam(g,l,120*s,y,4,-s,0,'#408da1');
    beam(g,l,82*s,y,1,-s,0,'#467480');
   }
   beam(g,l,11*s,-107,5,s,0,'#aeffffcc');
   beam(g,l,11*s,100,12,s,0,'#47ecff2d');
  }
  for(let i=0;i<11;i++){
   const z=46+(i+1-frac(space/104))*104;
   for(const y of [-107,100])ln(g,[...l.p(-121,y,z),...l.p(121,y,z)],y>0?'#287783b5':'#050818',l.k(z)*1.23);
  }
  const h=159-98*u+165*push;
  const px=332-87*u-13*push,py=139-17*u+24*push-6*sin(t*.003);
  const frame=t<424?5:t<875?0:t<1215?3:t<1490?4:2;
  const cards=front=>{
   for(let i=31;i>=0;i--){
    const a=i*T/7+t*.0026*(i%3?1:-1)+push;
    const d=49+frac(rnd(i+916)-space/824)*824;
    if((d<202)!==front)continue;
    const x=(71+rnd(i+21)*41)*cos(a),y=(62+rnd(i+38)*29)*sin(a);
    fileCard(g,l,x,y,d,27,13,a*.79+1.3*push,i*.84+prism(t),i,i%3===1);
   }
  };
  function prism(now){return now*.00184+push*.63}
  cards(false);
  glow(g,l.x,l.y,121,'#6295ec',.28);
  const act=()=>person(g,2,frame,px,py,h,.03-.16*u+.16*push);
  glow(g,px,py-15,h,'#38e4ee',.6);
  reflection(g,py+h*.425,act,.32);
  act();
  for(let i=0;i<38;i++){
   const y=frac(i*.3759+t*.000077+rnd(i+907)*.1);
   const x=frac(rnd(i+7)+t*.000034+push*.066)*614-59;
   droplet(g,x,y*403-70,1.4+7*rnd(391+i)**3,t,.34+.48*rnd(720+i));
  }
  cards(true);
  if(t>1260){
   const q=S(t,1260,1710);
   for(let i=0;i<7;i++){
    const a=i*.4-1.18;
    const rad=124+164*(1-q);
    const o=l.p(136+rad*cos(a),-38+rad*sin(a),225);
    const tx=(o[0]-l.x)/l.k(165),ty=(o[1]-l.y)/l.k(165);
    glint(g,o[0],o[1],7,'#55eacc',-.31,q*.7);
    fileCard(g,l,tx,ty,165,24,33,a*.58,a*.72,i,i%2===1);
   }
  }
  // The large droplet picks up the eye and travels into the distance.
  const r=101*(1-u)+3;
  const x=194+132*u,y=129-48*u;
  glow(g,x,y,r*1.32,'#66fff4',.29);
  droplet(g,x,y,r,t,1-S(t,707,880),true);
  glint(g,x+r*.35,y-r*.27,r*.34,'#80efff',.1,.72);
  if(burst>0){
   streaks(g,l.x,l.y,t,'#ccffffbd',burst,54,103,402);
   for(let i=0;i<22;i++){
    const a=i*2.26;
    const r=66+235*frac(t*.0013+rnd(i+123));
    const x=l.x+r*cos(a),y=l.y+r*sin(a);
    line(g,x,y,x+26*burst*cos(a),y+26*burst*sin(a),'#36ffe577',.75);
   }
  }
  if(t>1430)glint(g,px+.49*h,py-.25*h,33,'#55efff',.265,S(t,1490,1700));
  g.restore();
 }


 // 04 / Last express. Rails, sleepers and overhead lamps move in reverse
 // against the camera. The train approaches on an oblique second track.
 function lamp(g,x,y,color,lit){
  box(g,x-2,y-5,4,120,'#0d0a19');
  box(g,x-6.8,y-18,13.6,35,'#111424');
  for(let i=-1;i<=1;i++){
   oval(g,x,y+10*i,4.1,4.1,lit===i?color:'#353345');
   oval(g,x,y+10*i,3.7,3.7,'#0d101b',.86);
  }
  glow(g,x,y+lit*10,12,color,.7);
 }
 function train(g,x,y,w,t){
  if(w<2||!atlases.express?.naturalWidth)return;
  const h=w*.5628;
  g.save();g.translate(x,y);
  // The tail, not the front, is registered at the distant bend.
  const ox=-w*.01,oy=-h*.822;
  fill(g,[ox,oy+h*.85,ox+w*.94,oy+h*1.02,ox+w*1.12,oy+h*1.34],'#160e22df');
  const draw=()=>texture(g,'express',ox,oy,w,h);
  reflection(g,h*.175,draw,.23);
  draw();
  for(const q of [.683,.836]){
   const a=ox+q*w,b=oy+h*.467;
   const u=.86+.14*sin(t*.027);
   g.save();g.globalCompositeOperation='lighter';
   fill(g,[a,b,a+.74*w,b-.13*h,a+.75*w,b+.42*h],grad(g,a,b,a+.62*w,b,'#ffab495f','#ff9e3933','#ff832300'));
   glint(g,a,b,w*.114,'#fb6d21',.05,u);
   glow(g,a,b,w*.384,'#ff6d27',.32,.39);
   g.restore();
  }
  g.restore();
 }
 function dk(g,t){
  const pull=S(t,20,980),charge=cam(t);
  const rush=gate(t,836,1275,1550,1740);
  const l=lens(38+51*pull-76*charge,177-44*pull+60*charge,211);
  const travel=236-t*.56-charge*1838;
  box(g,0,0,512,256,'#080818');
  g.save();bank(g,256,128,.116-.23*pull+.17*charge);
  glow(g,l.x,l.y,165,'#a46387',.81);
  // Lined tunnel and the lights at the crown.
  for(let j=0;j<18;j++){
   const a=PI+j*PI/18,b=a+PI/18;
   fill(g,[l.x+cos(a)*16,l.y+sin(a)*17,l.x+cos(a)*746,l.y+sin(a)*765,
    l.x+cos(b)*746,l.y+sin(b)*765,l.x+cos(b)*16,l.y+sin(b)*17],
    grad(g,l.x,l.y,l.x+cos(a)*270,l.y+sin(a)*285,'#422e51','#171028',j%2?'#18172e':'#21213a'));
  }
  for(const sign of [-1,1]){
   for(let j=0;j<4;j++)beam(g,l,sign*116,-29+j*5,1.52,0,1,j===1?'#e26b43':'#030714');
   beam(g,l,sign*122,10,34,0,1,'#1b1526');
   beam(g,l,sign*120,7,1,0,1,'#ff7245');
   beam(g,l,sign*49,-111,2,0,1,'#4e566d');
  }
  for(let j=0;j<7;j++){
   const x=94+7*j;
   beam(g,l,x,-114,1.6,0,1,j%2?'#080b19':'#554068');
  }
  const road=grad(g,0,l.y,0,l.y+122,'#2c2534','#14152e','#291326');
  box(g,-102,l.y,820,340,road);
  pass(g,l,travel,39,12,24,(j,z,k)=>{
   if(k>.15){
    box(g,-170,39,340,2.6,'#070b19');
    box(g,-170,38.4,340,.67,'#724856');
    if(k>.5)for(const x of [14,60,95])box(g,x,36.7,9,3.3,'#311828');
   }
   if(j%4===0){
    oval(g,0,0,127,118,'#060616',7,PI,T);
    oval(g,0,0,127,118,'#73435f',1.38,PI,T);
    box(g,121,-17,8,55,'#0b091e');
    box(g,122,-16,2,49,'#63283d');
    for(const side of [-1,1]){
     box(g,side*82-7,-90,14,3.21,'#ffdba9');
     if(k>.26)glow(g,side*82,-90,13,'#ff882f',.95,.58);
    }
    if(k>.3){
     for(const s of [-1,1]){
      box(g,s*118,-37,6,73,'#101025');
      box(g,s*118+2,-34,.76,67,'#745977');
      box(g,s*118-1,-22,9,12,'#31263f');
      for(let j=0;j<3;j++)box(g,s*118,-21+j*3,6,1,'#0e081b');
     }
    }
    if(j%8===0)lamp(g,107,-26,'#ff2717',-1);
   }
  });
  for(const x of [-73,-34,18,61,103]){
   beam(g,l,x,38,4,1,0,'#020a1e');
   beam(g,l,x,35,2.3,1,0,'#c24d38');
   beam(g,l,x,34.6,.63,1,0,'#ffe6b8');
  }
  beam(g,l,42,-109,1.8,0,1,'#8d546f');
  for(const s of [-1,1]){
   for(let i=0;i<3;i++){
    const x=124*s,y=6+i*5;
    beam(g,l,x,y,1.7,0,1,i===2?'#a2454799':'#090919b8');
   }
  }
  // Curved line departing the main track.
  for(const offset of [24,43]){
   const p=[];
   for(let i=1;i<16;i++){
    const q=i/16;
    p.push(l.x+q*(650-l.x),l.y+(offset*q+q*q*65));
   }
   ln(g,p,'#0b0914',6);
   ln(g,p,'#f088518c',1.3);
  }
  const tw=41+177*S(t,420,1030)+244*charge;
  const tx=l.x,ty=l.y+9;
  train(g,tx,ty,tw,t);
  for(let j=0;j<2;j++){
   const p=frac(t*.00071+j*.5),k=1/(1.51-1.28*p);
   if(t<1400&&t>310){
    g.save();g.globalAlpha=gate(t,310,502,936,1170);g.translate(l.x+443*k,l.y-89*k);g.scale(k*1.8,k*1.8);
    lamp(g,0,0,'#ff452d',-1);g.restore();
   }
  }
  const h=214-139*pull+122*charge;
  const x=206-94*pull+47*charge,y=151-13*pull-5*charge;
  const fr=t<325?3:t<845?0:t<1370?1:4;
  const angle=-.16+.19*pull-.081*charge;
  const act=()=>person(g,3,fr,x,y,h,angle);
  glow(g,x,y-h*.21,h*.65,'#8a68b3',.69);
  reflection(g,y+h*.49,act,.21);
  act();
  if(fr===4){
   glint(g,x+.41*h,y-.306*h,38,'#fd401c',-.12,.87);
   streaklight(g,x+.32*h,y-.296*h,h*.92,.9,'#ff6530');
  }
  if(t>637){
   g.save();g.globalCompositeOperation='lighter';
   grit(g,t,tx+tw*.77,ty+tw*.091,51,'#ff7039',-234,43);
   g.restore();
  }
  streaks(g,l.x,l.y,t,'#fe6e5799',rush,63,59,564);
  g.restore();
 }


 // 05 / Freight lift. Red fabric carries the eye from the landing through
 // the cage. Both edges are sampled in world space so every twist has depth.
 function cloth(g,points,back){
  for(let i=1;i<points.length;i++){
   const a=points[i-1],b=points[i];
   if((a.z+b.z>0)!==back)continue;
   const c=(a.w+b.w)*.5;
   const strip='rgb('+floor(158+4.7*c)+','+floor(23+1.15*c)+','+floor(42+.93*c)+')';
   fill(g,[...a.p,...a.q,...b.q,...b.p],strip);
   ln(g,[...a.p,...b.p],back?'#fc493e99':'#ff836c',.84);
   ln(g,[...a.q,...b.q],'#9d1824',.68);
   ln(g,[...a.p,...a.q],strip,.76);
  }
 }
 function weave(l,px,py,h,a,branch,t){
  const w=[];
  const origin=235,dx=(px-l.x)/l.k(origin),dy=(py-l.y)/l.k(origin);
  for(let i=0;i<=70;i++){
   const u=i/70;
   const b=branch*PI+u*8.1+a+sin(5*u+t*.004)*.18;
   const r=h*.24+u*(162+u*46);
   const x=dx+cos(b)*r*1.52;
   const y=dy+r*sin(b)*.71-26*u;
   const z=origin+sin(b)*r*.62+u*14;
   const twist=cos(u*8.2+branch*3.4+t*.002);
   const width=(.9+u*.53)*(.15+.85*S(u,0,.14))*11;
   const k=twist*width;
   w.push({p:l.p(x+k*cos(b),y+k*sin(b),z+width*sin(u*5)),q:l.p(x-k*cos(b),y-k*sin(b),z-width*sin(u*5)),z:(y<dy+h*.07&&abs(x-dx)<h*.72)?1:z-origin,w:k});
  }
  return w;
 }
 function shaft(g,l,t,travel){
  // Opposing guide rails and cable banks are continuous through floors.
  for(const s of [-1,1]){
   beam(g,l,147*s,0,35,s,.25,'#122235');
   for(const p of [-1,1]){
    const x=129*s,y=p*84;
    beam(g,l,x,y,26,s,0,'#302437');
    beam(g,l,x,y,3,0,p,'#9a8790');
    beam(g,l,x-4*s,y,2,0,p,'#04091e');
    beam(g,l,x,y-2,1.5,0,p,'#ff6559');
    for(let j=0;j<4;j++){
     const u=x-(12+j*4)*s;
     beam(g,l,u,y-12*p,1.8,s,0,'#080916');
     beam(g,l,u,y-12*p,.42,s,0,'#677282');
    }
    beam(g,l,x,-3*p,19,.1,p,'#26283e');
    beam(g,l,x,-6*p,1.8,0,p,'#ae5964');
   }
  }
  pass(g,l,travel,151,13,10,(j,z,k)=>{
   for(const s of [-1,1]){
    // Steel landing and inspection hatches.
    const x=s*132;
    fill(g,[x,-76,x,77,...deep(x,77),...deep(x,-76)],j%2?'#1c2438':'#290e21');
    for(let v=0;v<4;v++){
     const a=39+v*10;
     ln(g,[x,-a,...deep(x,-a)],v%2?'#0a0919':'#272037',3.4);
     ln(g,[x,a,...deep(x,a)],v%2?'#262f43':'#060b16',3.4);
    }
    fill(g,[x,-35,x,35,...deep(x,35),...deep(x,-35)],j%2?'#492032':'#351e25');
    ln(g,[x,-75,...deep(x,72)],'#08091a',5);
    ln(g,[x,75,...deep(x,-72)],'#495168',2.6);
    function deep(a,b){return [a*z/(z+151),b*z/(z+151)]}
    box(g,x-8,-93,16,186,'#0b111f');
    box(g,x-10,-86,20,5,'#514458');
    box(g,x-10,81,20,5,'#514458');
    box(g,x-7,-34,13,65,'#3b283b');
    box(g,x-5,-26,9,34,'#130d1b');
    box(g,x-2,-24,3,31,'#ff4e35');
    for(let p=0;p<4;p++){
     const dy=40+8*p;
     box(g,x-4,dy,9,2,p%2?'#642b35':'#7a4649');
     if(k>.41)box(g,x-6,-dy,10,.93,'#8590b2');
    }
    if(k>.32)glow(g,x,-11,22,'#ef192d',.64);
    const y=84*s;
    box(g,-141,y-8,282,16,'#080f22');
    box(g,-138,y-5,276,1.5,'#926679');
    box(g,-138,y+4,276,2.3,'#36283c');
    for(let d=0;d<4;d++)box(g,-109+d*60,y-2,39,2,j%3===1?'#ffc3a4':'#b61728');
    if(k>.54&&j%2===0){
     g.fillStyle='#ffdec5';g.font='bold 8px monospace';g.textAlign='center';
     box(g,-22,y-7,44,14,'#622236');
     g.fillText('B'+String((j+9)%100).padStart(2,'0'),0,y+3);
    }
   }
  });
 }
 function jaein(g,t){
  const spread=S(t,116,962),push=cam(t);
  const banked=1.17*spread-1.24*push-.19;
  const l=lens(173+102*spread-55*push,163-41*spread+21*push,226);
  const travel=t*.28+push*1330;
  box(g,0,0,512,256,'#100b1a');
  g.save();
  bank(g,256,128,banked);
  const d=354-214*spread+101*push;
  g.save();g.globalAlpha=.52;
  texture(g,'bridge',l.x-.54*d,l.y-.36*d,d,d*.5628);
  g.restore();
  glow(g,l.x,l.y,158,'#b32847',.78);
  shaft(g,l,t,travel);
  const h=190-112*spread+141*push;
  const px=268-32*spread+4*push,py=131-13*spread+22*push;
  const a=.22+min(t,1728)*.00156+2.19*push;
  const drape=[weave(l,px,py,h,a,0,t),weave(l,px,py,h,a,1,t)];
  drape.forEach(c=>cloth(g,c,true));
  const fr=t<315?5:t<582?0:t<1190?1:t<1463?3:2;
  const rot=.22-.93*spread+.90*push;
  glow(g,px,py-12,.68*h+23,'#ffa680',.74);
  glow(g,px+15,py-14,.41*h+17,'#b0c6ff',.42);
  person(g,4,fr,px,py,h*(fr===2?.78:1),rot);
  drape.forEach(c=>cloth(g,c,false));
  if(fr===2){
   glint(g,px+h*.397,py-h*.107,32,'#f42215',-.14,S(t,1500,1700));
  }
  grit(g,t,l.x,l.y,27,'#ff8c6a',-163,-50);
  streaks(g,l.x,l.y,t,'#ffafb666',gate(t,580,938,1610,1742),66,85,380);
  g.restore();
 }


 // 06 / Silent platform. The sound travels down the station in three
 // pulses. Each lamp, reflection and pane samples the wave at its own x.
 const beats=[145,608,1075,1490];
 function vibration(x,t){
  let value=0;
  for(const beat of beats){
   const age=t-beat-abs(x)*1.09;
   if(age>=0&&age<437)value+=sin(min(1,age/437)*PI)**2*(1+.5*cos(age*.025));
  }
  return min(1,value*1.14);
 }
 function equalizer(g,t,cx,y,width,amplitude,flip=false){
  for(let i=-54;i<=54;i++){
   const x=i*8.8;
   if(x+cx< -135||x+cx>637)continue;
   const heat=vibration(x,t);
   const h=(.32+.64*rnd(i+461)+.14*cos(t*.017+i*.4))*amplitude;
   const top=(h*heat+1.45)*(flip?-1:1);
   box(g,cx+x,y,6.6,-top,
    grad(g,0,y,0,y-top,(flip?'#c5fa2133':'#6b9eff1e'),(flip?'#dae03200':'#deff72d3')));
   if(!flip&&heat>.14){
    box(g,cx+x,y-top,6.7,.94,'#e5ffa8');
    if(i%5===0)glow(g,cx+x+3,y-top,8,'#e9fc58',.74);
   }
  }
 }
 function pulseWave(g,t,cx,base,k){
  for(const beat of beats){
   const u=phase(t,beat,beat+828);
   if(u<=0||u>=1)continue;
   const r=441*pow(u,.93);
   g.save();g.globalAlpha=(1-u)**1.47;
   for(let j=0;j<5;j++){
    const a=j*T/5;
    oval(g,cx,base-(j%2)*6,r+j*.9,r*.175+j*.32,j%2?'#c780fe':'#defd76',j%3?1.63:3,a+u,a+u+1.1);
   }
   const w=grad(g,cx-r,0,cx+r,0,'#f7ff6f','#9077ff','#ffffff','#9077ff','#f7ff6f');
   oval(g,cx,base,r*.97,r*.17,w,1.74);
   for(let j=0;j<24;j++){
    const a=T*rnd(j+9),h=12+29*rnd(j+41);
    const x=cx+r*cos(a),y=base+r*.15*sin(a);
    const dy=h*sin(PI*u);
    line(g,x,y,x,y-dy,j%3?'#fafcad':'#bd90ff',.73);
    box(g,x-1,y-dy,2,1,'#ffffcc');
   }
   g.restore();
  }
 }
 function soundRipple(g,t,x,y,k,opacity){
  g.save();g.translate(x,y);g.rotate(-.16);g.scale(k,k);
  g.globalAlpha*=opacity;
  g.globalCompositeOperation='lighter';
  for(let i=0;i<3;i++){
   const p=[],ofs=t*.009+PI*i*.35;
   for(let xx=-380;xx<=380;xx+=4){
    const v=vibration(xx,t);
    const yy=(13+v*52)*(.47*sin(ofs+xx*.025)+.29*sin(xx*.045-ofs)+.15*sin(xx*.074+ofs));
    p.push(xx,yy);
   }
   ln(g,p,i===0?'#b4ff53':'#9e66ff98',i===0?1.32:2.3);
  }
  g.restore();
 }
 function yeoul(g,t){
  const pull=S(t,16,952),push=cam(t),motion=gate(t,851,1172,1570,1740);
  const angle=-.13+.204*pull-.201*push;
  const zoom=1.89-.88*pull+.66*push;
  const cx=215+49*pull-33*push;
  const base=239-58*pull+56*push;
  const w=713*zoom,h=w*.5628;
  const left=cx-w*(.428+.062*pull+.07*push);
  const head=base-h*.743;
  g.save();bank(g,256,128,angle);
  box(g,-171,-160,924,663,'#0f1127');
  texture(g,'station',left,head,w,h);
  box(g,-158,-176,901,656,grad(g,0,-26,0,294,'#260c5299','#5113636c','#22225b5d','#310f3d88'));
  const scale=w/512;
  g.save();
  g.globalCompositeOperation='lighter';
  // Fixtures coincide with their painted housings in station.png.
  for(const off of [.081,.437,.86]){
   const x=left+w*off,y=head+h*.149;
   const pulse=vibration(x-cx,t),light=S(pulse,.10,.62);
   glow(g,x,y,48*scale,'#bfb1ff',.44+pulse*.4,.26);
   box(g,x-31*scale,y,62*scale,1.7*scale,`rgb(${196+38*light},${151+104*light},${255-170*light})`);
   fill(g,[x-31*scale,y,x+31*scale,y,x+89*scale,base,x-70*scale,base],
    grad(g,x,y,x,base,`rgba(${132+82*light},${122+133*light},${240-156*light},${.33+.21*light})`,'#9423dc00'));
   glow(g,x,base+16,76,'#c798ff',.55,.21);
  }
  g.restore();
  // Roof trusses and low track, moving with separate depth.
  const travel=84*pull+157*push;
  const y=23+9*pull-79*push;
  box(g,-180,y-41,910,49,'#100d2296');
  box(g,-180,y+8,910,2,'#7c61af');
  for(let i=0;i<16;i++){
   const x=-184+64*i-travel%64;
   ln(g,[x,y-34,x+32,y+6,x+64,y-34],'#090d1c',4.8);
  }
  const strength=vibration(0,t);
  glow(g,cx,base-47,202,'#9f58ff',.34+.44*strength);
  equalizer(g,t,cx,base-8,w,46+22*motion);
  equalizer(g,t,cx,base+6,w,38,true);
  box(g,-120,base-5,821,2,'#bcd2ba');
  box(g,-120,base,821,1.7,'#1f1c3c');
  for(let i=0;i<52;i++){
   const x=-115+15*i-travel%15,hot=vibration(x-cx,t);
   fill(g,[x,base-6,x+5,base-6,x+9,base-2,x+4,base-2],hot>.4?'#f1fd66':'#8c85a2');
  }
  for(let i=0;i<3;i++){
   const yy=base+10+18*i;
   box(g,-114,yy,763,3.4,'#111124');
   box(g,-114,yy+2,763,.92,i%2?'#745d9e':'#aea5ad');
  }
  const size=226-145*pull+160*push;
  const hop=53*gate(t,517,840,987,1291);
  const px=cx+17*push,py=base-size*(.453-.091*S(t,1418,1520))-hop-5*sin(PI*phase(t,0,1700));
  const fr=t<375?5:t<610?0:t<993?1:t<1288?3:t<1418?4:2;
  const lift=fr===2?.81:fr===0||fr===4?.76:1;
  const act=()=>person(g,5,fr,px,py,size*lift,-.15*S(t,586,896)+.237*S(t,992,1612));
  soundRipple(g,t,cx,py-size*.16,1,.65);
  glow(g,cx,py,size*.78,'#e2b9ff',.74);
  reflection(g,base,act,.34);
  act();
  pulseWave(g,t,cx,base,1);
  // Inertial shiver in the floating debris is strongest at the wavefront.
  g.save();g.globalCompositeOperation='lighter';
  for(let i=0;i<86;i++){
   const x=frac(rnd(i+164)+t*.000031)*683-88;
   const v=vibration(x-cx,t);
   const z=.31+.85*rnd(i+132);
   const y=base-rnd(613+i)*(79+161*v)-z*6;
   g.globalAlpha=.33+v*.63;
   box(g,x,y,1.75*z,(1.5+6.2*v)*z,i%2?'#d9ff62':'#ab98ff');
  }
  g.restore();
  if(t>1380){
   const k=S(t,1424,1705);
   const x=px+.585*size*lift,y=py-.139*size*lift;
   for(let j=0;j<3;j++){
    const r=14+13*j+16*(1-k);
    oval(g,x,y,r*.45,r,'#f6ff9bb0',.68+j*.5,-1.34,1.42);
   }
   glint(g,x,y,32,'#b6e535',-.17,k);
  }
  if(t>664&&t<1559){
   const x=811-(t-664)*2.04;
   drum(g,t,x,138,.65,.115,0);
   glint(g,x-16,75,11,'#e6fc48',.1,.88);
  }
  g.restore();
 }


 // 07 / Daybreak rescue. The attitude of the wing roots, the mechanical
 // feathers and the body are separate. Hinges move before their long tips.
 // New cels come from the main renderer so that updates to the sheets keep
 // the precise isolation margins around both capes and the articulated gear.
 function guest(g,id,fr,h){
  const crop=typeof cels==='undefined'?null:cels[id]?.[fr];
  const im=crop?atlases['move'+id]:atlases[id===6?'chaerin':'miryeong'];
  if(!im?.naturalWidth)return;
  const [x,y,w,d]=crop||[0,0,im.naturalWidth,im.naturalHeight];
  const anchor=guestHips[id-6]?.[fr]||[.52,.54];
  g.drawImage(im,x,y,w,d,-anchor[0]*h*w/d,-anchor[1]*h,h*w/d,h);
 }
 const guestHips=[
  [[.45,.55],[.54,.46],[.43,.56],[.51,.5],[.42,.51],[.52,.53]],
  [[.59,.53],[.56,.52],[.58,.52],[.59,.53],[.574,.52],[.56,.54]]
 ];
 function siren(g,x,y,k,t,phase=0){
  if(k<.025)return;
  const d=cos(t*.015+phase),r=.32+.68*d**8;
  g.save();g.translate(x,y);g.scale(k,k);
  box(g,-3,-1,6,48,'#111738');
  box(g,0,5,1.1,41,'#dc915a');
  box(g,-7,3,14,3,'#60627c');
  box(g,-8,0,16,4,'#15132c');
  oval(g,0,-5,6.7,6.3,'#f26e38');
  box(g,-6.7,-5,13.4,5,grad(g,-7,0,7,0,'#ba3513','#fff2bc','#e2310c'));
  for(let i=-4;i<=4;i+=4)box(g,i,-9,.7,9,'#9b2916');
  oval(g,0,-6,3.1,4.4,'#ffedab');
  g.globalCompositeOperation='lighter';
  glow(g,0,-5,32,'#ff4b12',.59*r+.17);
  fill(g,[0,-5,190*d,-24,190*d,-2],grad(g,0,-5,190*d,-5,'#ff6c2f97','#ff381007'));
  glint(g,0,-6,17,'#f74011',-.052,r);
  g.restore();
 }
 function wingPlate(g,j,side,u,bend,foreshorten){
  // Each plate is hinged about its reinforced spar. Blade incidence is visible
  // in its projected width and in the exposed navy underside on the downstroke.
  const flip=side===-1?-1:1;
  const sweep=1.73*(1-u)+(.12+.266*j)*u-.31+bend*.19;
  g.save();g.scale(flip,1);g.translate(13,-1);g.rotate(sweep);
  const length=(94-j*14)*(.86+.14*u);
  g.scale(foreshorten,.76+.36*cos(bend+.14*j));
  const n=length;
  fill(g,[-7,-5,n*.27,-13,n*.8,-8,n,2,n*.59,6,n*.11,7,-7,4],
   grad(g,0,-10,0,7,'#171740','#323a66','#152449','#050c24'));
  fill(g,[4,-7,n*.21,-13,n*.65,-13,n*.86,-8,n-.6,.8,n*.71,-1,n*.57,2,n*.24,2,9,5],
   grad(g,0,-13,n,2,'#647497','#ffebd7','#9fb0ce','#fff3db'));
  fill(g,[10,-5,n*.24,-10,n*.61,-10,n*.39,-5,n*.28,1,14,2],'#7c95bd');
  fill(g,[n*.32,-13,n*.69,-13,n*.82,-9,n*.59,-10,n*.41,-10],'#fff8dc');
  fill(g,[n*.38,-5,n*.47,-8,n*.79,-7,n*.66,-4,n*.61,-2,n*.35,1],'#124569');
  ln(g,[n*.41,-4,n*.54,-6,n*.753,-6],'#49faff',1.43);
  ln(g,[n*.44,-4,n*.58,-6,n*.66,-6],'#ecffff',.54);
  fill(g,[n*.81,-8,n*.86,-6,n-.9,.5,n*.8,-3],'#f7781b');
  line(g,n*.18,-12,n*.68,-13,'#fff5c8',.85);
  oval(g,8,-1,4.6,4.6,'#16203d');
  oval(g,8,-1,2.7,2.7,'#7cfffb',1.2);
  if(u>.75)glow(g,n*.55,-5,16,'#66ffff',.32,.33);
  g.restore();
 }
 function rig(g,t,spread,dive){
  const a=.46*sin(t*.006-1.5)+dive*.55;
  for(const side of [1,-1]){
   g.save();g.translate(side*4,-4);
   g.rotate(side*(-.39+.23*sin(t*.0046)-.27*dive));
   const ratio=side<0?.9:mix(.59,.86,spread);
   for(let j=2;j>=0;j--){
    const k=S(spread,.11*j,.79+.095*j);
    wingPlate(g,j,side,k,a,ratio);
   }
   g.save();g.scale(side,1);
   fill(g,[-5,-3,14,-9,21,1,12,10,-6,5],'#152343');
   fill(g,[1,-5,12,-7,21,1,11,5],'#e3e5f2');
   oval(g,11,0,4.4,4.4,'#172b50');
   oval(g,11,0,3.25,3.25,'#63fff3',1.1);
   g.restore();g.restore();
  }
 }
 // Multi-plane high-rises below the deck. Distant window spacing follows
 // focal distance; rooftop antennas break up the main horizontal silhouette.

 function tower(g,x,y,t,k){
  g.save();g.translate(x,y);g.scale(k,k);
  // Stepped observation decks, aerial and two offset microwave platforms.
  fill(g,[-4,11,-1.8,-48,1.8,-48,4,11],grad(g,-4,0,4,0,'#23254e','#484064','#b47470'));
  line(g,0,-48,0,-95,'#462956',1.73);
  for(let j=0;j<3;j++){
   const w=[9,7,5][j];
   fill(g,[-w,-51-6*j,w,-51-6*j,w-1.2,-46-6*j,-w+1.2,-46-6*j],'#39365a');
   box(g,-w,-51-6*j,2*w,.86,'#f7926a');
   for(let i=0;i<3;i++)box(g,4*i-w+2,-50-6*j,1.2,1,'#ffde95');
  }
  box(g,-3,-72,6,2,'#463451');
  box(g,-2,-78,4,1,'#8b595f');
  glint(g,0,-95,4,'#ff6135',0,.57+.4*cos(t*.011));
  g.restore();
 }
 function skyway(g,t,y,dive){
  // An upper roadway sweeps through the foreground during the climb, with
  // separate lane edges, railings and strobes at different depths.
  g.save();g.translate(0,y);
  const a=cos(t*.0027)*.03;
  g.rotate(a);
  for(let i=0;i<7;i++){
   const x=i*137-186-t*.08;
   fill(g,[x,-2,x+46,-2,x+25,16,x+21,144,x+9,144,x+9,16],'#19172f');
   box(g,x+12,8,1.4,125,'#786181');
   for(let j=0;j<4;j++){
    const k=x+34*j;
    line(g,k,-16,k,1,'#361d34',1.85);
   }
  }
  box(g,-240,-10,1030,11,'#181732');
  box(g,-240,-11,1030,1.5,'#e38a66');
  box(g,-240,-15.6,1030,1.3,'#231632');
  for(let i=0;i<7;i++){
   const ox=i*142-141-t*.16;
   line(g,ox,-8,ox+60,-8,'#63536a',.72);
   box(g,ox,-16,3,3,'#ff5b22');
   glow(g,ox,-13,8,'#ff6237',.7);
  }
  g.restore();
 }
 function seoul(g,lineY,t,amount,phase,dive){
  const haze=['#736180','#4e4167','#1f2147'];
  for(let row=0;row<3;row++){
   const step=24+18*row;
   if(row===1)tower(g,107-t*.018,lineY-20,t,.79+.12*dive);
   const advance=t*.013*(1+row*2)+dive*42*row;
   const shift=frac(advance/step);
   const n0=floor(advance/step)+row*120;
   for(let j=-2;j<2+680/step;j++){
    const k=j+n0+91;
    const x=-90+(j-shift)*step;
    const y=lineY+row*22-(27+45*rnd(k*3+7))*amount;
    const w=step+3;
    if(y>331)continue;
    box(g,x,y,w,340-y,haze[row]);
    box(g,x,y,w*.19,340-y,'#ffb07238');
    box(g,x+w*.24,y-4,w*.37,5,haze[row]);
    if(rnd(k)<.39){
     line(g,x+w*.44,y,x+w*.44,y-24,'#352947',1.5);
     box(g,x+w*.44-1,y-25,2,2,'#ff5c30');
    }
    for(let f=0;f<6;f++)if(rnd(k*5+f*92)>.4){
     const a=x+5+rnd(k+f*20)*9;
     box(g,a,y+5+f*6,w*.42,1.2,rnd(f+k)>.5?'#ff9d7499':'#7dabda73');
    }
   }
  }
 }
 // Clouds are independent silhouettes. The frayed edge inherits the light
 // direction but the inner shadow stays cool, even in front of the sun.
 // Fifteen fixed, hand-constructed cloud contours share one 4 MiB surface.
 // The camera still moves every stratum independently. Applying opacity to
 // the finished silhouette avoids stacking dark circles at overlapping lobes.
 const cloudCells=new Map();
 let cloudBank;
 function cloud(g,x,y,w,h,seed,alpha){
  if(alpha<.002)return;
  if(!cloudBank){
   cloudBank=document.createElement('canvas');
   cloudBank.width=1024;cloudBank.height=512;
   const c=cloudBank.getContext('2d');
   // Build the entire sheet before its first draw, avoiding copy-on-write
   // snapshots between individual tiles on hardware-accelerated canvases.
   const add=(key,light,shade)=>{
    const n=cloudCells.size,sx=(n%4)*256,sy=floor(n/4)*128;
    c.save();c.translate(sx,sy);c.beginPath();c.rect(0,0,256,128);c.clip();
    formCloud(c,16,84,208,80,key,light,shade);
    c.restore();cloudCells.set(key,[sx,sy]);
   };
   for(let j=0;j<8;j++)add(23*j+18,'#ffce94',j%2?'#925975':'#755878');
   for(let j=0;j<5;j++)add(17*j+165,'#fff1bc',j%2?'#f9b695':'#ef9276');
   add(139,'#fff3c8','#cba1b5');add(814,'#ffe8b8','#b998ba');
  }
  const [sx,sy]=cloudCells.get(seed);
  g.save();g.globalAlpha*=alpha;
  g.drawImage(cloudBank,sx,sy,256,128,x-w*16/208,y-h*84/80,w*256/208,h*128/80);
  g.restore();
 }
 function formCloud(g,x,y,w,h,seed,lit,shadow,alpha=1){
  if(alpha<.002)return;
  g.save();g.translate(x,y);g.scale(w/100,h/40);
  g.globalAlpha*=alpha;
  const p=[];
  for(let i=0;i<=34;i++){
   const u=i/34;
   p.push(u*100,-(12+13*rnd(seed+floor(i/4))+4*rnd(seed+i)+7*sin(i*.56+seed))*sin(u*PI));
  }
  p.push(96,4,86,7,73,6,65,9,40,6,18,8,5,4,0,0);
  fill(g,p,grad(g,0,-34,0,10,lit,shadow,shadow));
  for(let j=1;j<32;j+=3){
   const yy=p[2*j+1],xx=p[2*j];
   const k=sin(PI*j/34);
   oval(g,xx,yy+4.8*k,8.3*k,9*k,
    grad(g,xx-5,yy-4,xx,yy+11,lit,shadow,shadow));
   if(j%2===0)line(g,xx-2,yy+5,xx+9,yy+5,shadow,1.6);
  }
  // Feather the underside and add narrow bands of light taken from the
  // upward-facing rim. This detail is calculated only once per cloud.
  g.globalAlpha=.22;
  for(let i=0;i<21;i++){
   const a=seed+19*i;
   const u=rnd(a)*77,v=-12+18*rnd(a+1),span=2+17*rnd(a+2);
   const q=v-1.8*rnd(a+3);
   fill(g,[u,v,u+span*.43,q,u+span,v-.55],lit);
  }
  g.globalAlpha=.91;
  for(let i=0;i<6;i++){
   const x=rnd(seed+i*6)*69,y=8+rnd(i*8+seed)*9;
   fill(g,[x,y,x+31,y-2,x+6,y+1.1],shadow);
  }
  g.restore();
 }
 function dawn(g,t,pull,flight,dive){
  const rise=S(t,182,867),y=78+rise*94-56*dive,x=377-91*rise-12*dive;
  const lineY=y+21+51*pull;
  const sky=grad(g,x,-105,x,263,'#0b174a','#254581','#e38a85','#ffe3ad','#ffd5ad');
  box(g,-340,-260,1280,920,sky);
  // Move the painted Seoul skyline against the upper strata without scaling
  // the figure. The far spire disappears into the cloud layer on ascent.
  g.save();g.globalAlpha=.72*(1-pull*.73);
  texture(g,'roof',-178-61*pull,lineY-256,864,486);
  g.restore();
  glow(g,x,y,266,'#ff943e',.73);
  for(let j=0;j<8;j++){
   const m=rnd(j*44+84),xx=-172+j*116-t*.021;
   const yy=-24+74*m+rise*105-dive*29;
   cloud(g,xx,yy,132+m*125,43+35*m,23*j+18,.63);
  }
  const r=24+pull*42-21*dive;
  glow(g,x,y,r*2.66,'#ffe585',.94);
  oval(g,x,y,r,r,grad(g,0,y-r,0,y+r,'#fffdeb','#fff5a6','#ffae52'));
  g.save();g.globalCompositeOperation='lighter';
  for(let i=0;i<23;i++){
   const a=.4*i+.053*t/1000,l=r*(2.35+rnd(431+i)*3.44);
   fill(g,[x+r*cos(a),y+r*sin(a),x+l*cos(a-.065),y+l*sin(a-.065),
    x+l*cos(a+.044),y+l*sin(a+.044)],
    grad(g,x,y,x+l*cos(a),y+l*sin(a),'#ffd37551','#f7bb4800'));
  }
  glow(g,x,y,240,'#ff9a30',.76,.085);
  g.restore();
  seoul(g,lineY,t,1-.89*pull+.52*dive,rise,dive);
  if(pull<.82)skyway(g,t,lineY-7+125*pull,dive);
  for(let j=0;j<5;j++){
   const m=rnd(j*33+717);
   const a=-201+j*177+t*.042;
   const b=y+49+m*78+40*pull;
   cloud(g,a,b,274,39+41*m,17*j+165,.94*pull);
  }
  return [x,y];
 }
 function rescueDeck(g,t,pull){
  // Launch rail, warning masts, wind meter and a polished landing strip.
  const lift=S(t,206,607),height=212+288*lift,side=148*t*.001;
  if(height>363)return;
  g.save();g.translate(-side,height);
  for(let j=0;j<4;j++){
   const x=42+178*j;
   siren(g,x,-57,.9,t,.35*j);
   box(g,x-3,-30,6,31,'#1a1936');
   box(g,x-10,-13,20,11,'#424161');
   box(g,x-9,-7,18,2,'#211d39');
  }
  for(let i=0;i<3;i++)box(g,-93,-31+11*i,901,i?1:2,'#3b3454');
  box(g,-142,-3,960,250,grad(g,0,-4,0,99,'#bea696','#313359','#16172c','#171e40'));
  box(g,-127,-5,896,3.1,'#211f39');
  for(let j=0;j<18;j++){
   const x=-106+47*j;
   fill(g,[x,4,x+12,4,x+33,10,x+17,10],j%2?'#376080':'#ffc37d');
   line(g,x,10,x+118,87,'#171c39',.86);
  }
  g.restore();
 }
 function chaerin(g,t){
  const pull=S(t,140,1030),lift=S(t,201,801),dive=cam(t),peak=gate(t,881,1218,1530,1743);
  const h=175-122*pull+162*dive;
  const x=182+110*lift-48*dive;
  const y=133-39*lift+43*dive-25*sin(lift*PI);
  const fr=t<277?0:t<741?1:t<1254?3:t<1490?1:4;
  const angle=-.38*sin(PI*lift)+.7*peak+.135*dive;
  const wing=S(t,37,440)-.28*peak;
  g.save();
  bank(g,256,128,-.095-.18*lift+.39*dive);
  const [sx,sy]=dawn(g,t,pull,lift,dive);
  rescueDeck(g,t,pull);
  if(t>225&&t<806){
   const u=phase(t,225,806);
   const yy=-175+u*746;
   ln(g,[-109,yy-87,96,yy-9,275,yy+9,627,yy-112],'#17182b',1.8);
   ln(g,[-109,yy-91,96,yy-15,275,yy+5,627,yy-116],'#17182b',.76);
   siren(g,416-202*u,yy-57,1.13,t,1.5);
  }
  const figure=()=>{
   g.save();g.translate(x,y);g.rotate(angle);
   g.save();g.scale(h/146,h/146);
   rig(g,t,wing,dive);
   g.restore();
   guest(g,6,fr,h);
   g.restore();
  };
  if(t<390)reflection(g,217+281*S(t,207,592),figure,.31);
  const v=S(t,255,464)*(1-S(t,1419,1634));
  if(v>.01)for(const side of [-1,1]){
   const p=[];
   for(let j=0;j<36;j++){
    const f=j/35;
    p.push(x+side*(h*.21+56*f)+17*sin(t*.005+f*7)*f-58*f*f,y+f*(334-642*dive)+5);
   }
   ln(g,p,'#83f2ff4d',4.6*v);
   ln(g,p,'#ffffffe0',1.2*v);
  }
  glow(g,x,y,h*.68,'#4679af',.37);
  figure();
  glint(g,sx+11,sy-27,27,'#ffab4b',-.11,gate(t,52,257,1370,1598)*.76);
  if(t>423){
   const p=phase(t,442,1280);
   cloud(g,-236+p*187,-62+p*429,435,83,139,gate(t,498,628,938,1173)*.98);
   cloud(g,390-p*71,-130+343*p,390,123,814,gate(t,488,762,1070,1450)*.94);
  }
  streaks(g,282,95,t,'#fff9ddce',peak,84,64,408);
  if(dive>0){
   g.save();g.globalAlpha=dive;
   siren(g,455,401-318*dive,1.6,t,1.9);
   box(g,443,467-318*dive,24,197,'#26274a');
   box(g,445,465-318*dive,4,197,'#e87b43');
   g.restore();
  }
  g.restore();
 }


 // 08 / The ward sleeps. The bell lamp is a rigid bob on a fixed-length
 // chain. The pendant inside it and the long silk tassel trail the motion.
 function lampPosition(t){
  const a=-.698*cos((t-436)*PI/667);
  return {x:256+340*sin(a),y:-184+340*cos(a),angle:a};
 }
 function sleepLantern(g,t,bob,k,alpha){
  if(alpha<.006||k<.003)return;
  const glowLevel=gate(t,561,892,1618,1847);
  const x=bob.x,y=bob.y;
  g.save();
  g.globalAlpha*=alpha;
  g.translate(x,y);g.rotate(-bob.angle);
  const length=343/k;
  g.scale(k,k);
  // The suspended chain ends at the top ring. The bob changes apparent
  // size with the camera's depth, but the suspension point is fixed.
  line(g,0,-length,0,-89,'#221429',3);
  line(g,1,-length,1,-89,'#cf9383',1.1);
  for(let i=0;i<36&&92+9*i<length;i++){
   const yy=-90-i*9;
   oval(g,0,yy,i%2===0?2.65:1.5,6,'#d09f87',1.04);
  }
  const brass=grad(g,-34,0,33,0,'#351328','#db976a','#502637','#ffdfa6','#653642','#e29f7c','#432036');
  oval(g,0,-77,13,13,'#341222',4);
  oval(g,0,-77,13,13,brass,2);
  box(g,-3,-72,6,12,brass);
  const pulse=.76+.2*cos(t*.007)+.04*cos(t*.025);
  glow(g,0,2,103,'#ef245f',pulse*.58);
  // Rear wall and the convex glass. The crystal floats inside the cage.
  oval(g,0,38,30,7,'#572446');
  box(g,-29,-42,58,84,grad(g,-29,0,29,0,'#f1a3bba6','#6d285796','#210e3380','#6b1d55aa','#ffe5f485'));
  for(const side of [-1,1]){
   line(g,13*side,-41,13*side,41,'#381123c9',2.6);
   line(g,13*side,-41,13*side,41,'#fc898676',.63);
  }
  g.save();g.translate(0,-38);
  g.rotate(bob.angle*.38+sin(t*.009)*.081);
  line(g,0,0,0,11,'#ffd9a0',1.05);
  oval(g,0,10,2.4,2.4,'#803942',1.3);
  oval(g,0,10,2.4,2.4,'#ffdcbd',.6);
  const facet=[0,12,14,42,10,56,0,64,-10,56,-14,42];
  fill(g,facet,grad(g,-10,20,8,63,'#e42161','#5d123f','#ff1868','#fa9bb3'));
  fill(g,[-14,42,-2,34,0,12],'#ffc8cf');
  fill(g,[-2,34,9,47,0,62,-8,47],'#f7267b');
  fill(g,[0,61,9,47,13,46,10,56],'#ffa1b8');
  ln(g,[...facet,0,12],'#ffd1ce',.75);
  ln(g,[0,12,-2,34,14,42,9,47,-8,47,-14,42,-2,34,-8,47,0,64],'#ffe0e3af',.64);
  g.save();g.globalCompositeOperation='lighter';
  glow(g,0,44,30,'#ff104d',pulse+.11);
  glint(g,-4,49,15,'#f94f84',bob.angle,.63+.35*glowLevel);
  g.restore();g.restore();
  const cap=()=>{
   oval(g,0,-44,33,7,brass);
   box(g,-33,-50,66,9,brass);
   oval(g,0,-50,33,5,brass);
   fill(g,[-29,-52,-22,-58,-8,-63,-5,-68,5,-68,8,-63,22,-58,29,-52],
    grad(g,-13,-62,19,-48,'#ac614b','#ffd2a2','#551c36','#321329'));
   oval(g,0,-54,26,5,'#ffdbb5',.8,PI,T);
   oval(g,0,-49,31,4.5,'#fdead2',1.09,0,PI);
   oval(g,0,-45,32,5,'#361026',1.34,0,PI);
   box(g,-29,-43,58,1.62,'#572035');
   for(const side of [-1,1]){
    box(g,side*28-2.2,-43,4.4,21,brass);
    oval(g,side*28,-22,2.2,1.7,'#ffe7b2');
    box(g,side*31,-51,1.54,11,'#ffbf96');
   }
   box(g,-5,-69,10,4,brass);
  };
  cap();g.save();g.scale(1,-1);cap();g.restore();
  for(const side of [-1,1]){
   box(g,side*27,-27,1.5,54,'#f8bac3');
   box(g,side*23,-38,1.24,75,'#ffdfdbaa');
   line(g,side*20,-32,side*26,-28,'#fee4fa9f',.8);
  }
  g.save();g.translate(0,68);
  g.rotate(sin(t*.0046+.2)*.25+bob.angle*.53);
  for(let j=0;j<4;j++)oval(g,0,j*4+2,j%2?2.4:1.74,2,'#c8815d',1.06);
  box(g,-4,16,8,5,brass);
  fill(g,[-3,21,3,21,5,50,-5,50],brass);
  for(let j=0;j<7;j++)line(g,j-3,21,(j-3)*1.48,51+j%3,'#a05559',.6);
  g.restore();
  glint(g,18,-52,16,'#ff8158',.17,.63);
  g.restore();
 }
 function wardLights(g,t,x,y,w,h,off){
  const strips=[[.539,.143,.13],[.545,.311,.078],[.554,.398,.051],[.556,.446,.034],[.558,.474,.019]];
  for(let i=0;i<strips.length;i++){
   const [u,v,size]=strips[i],xx=x+u*w,yy=y+v*h,a=w*size;
   const power=1-S(t,193+(4-i)*109,282+(4-i)*109);
   // The darkness moves down the corridor one fixture at a time.
   const k=power*(1-.5*off);
   if(k<.001)continue;
   g.save();
   g.globalCompositeOperation='lighter';
   g.globalAlpha*=k;
   box(g,xx-a/2,yy-1.1,a,2.2,'#c9ffff');
   glow(g,xx,yy,a*.87,'#7bdcff',.41,.22);
   fill(g,[xx-a*.49,yy,xx+a*.49,yy,xx+a*.82,yy+a*2.91,xx-a*1.63,yy+a*2.91],
    grad(g,xx,yy,xx,yy+a*2.91,'#9ae4ff66','#74dde300'));
   g.restore();
  }
 }
 function midnight(g,t,pull,dive,bob){
  const k=1.272-.272*pull+.45*dive;
  const w=742*k,h=w*.5628;
  const x=314-w*.56-34*pull+17*dive,y=133-h*.553+14*pull;
  const off=S(t,125,812),twilight=S(t,1093,1480);
  texture(g,atlases.ward?.naturalWidth?'ward':'clinic',x,y,w,h);
  box(g,-177,-157,888,596,grad(g,0,-10,0,260,'#10082093','#16103152','#08041872'));
  g.save();g.globalAlpha*=off;
  box(g,-177,-157,888,596,grad(g,0,-67,0,272,'#070712ee','#10042092','#080616d8'));
  g.restore();
  wardLights(g,t,x,y,w,h,off);
  const vpX=x+w*.562,vpY=y+h*.532;
  // The lamp's wake turns the ordinary reflection upside down. A narrow
  // band of inverted colour travels with the bob and never fills the frame.
  if(twilight>.002){
   g.save();
   const edge=580-677*twilight;
   path(g,[edge,-96,762,-96,762,398,edge-143,398]);g.clip();
   g.globalCompositeOperation='screen';g.globalAlpha*=.67;
   box(g,-155,-132,842,580,grad(g,0,67,0,252,'#391433','#9b225d','#280724'));
   g.translate(0,2*vpY);g.scale(1,-1);
   g.globalAlpha=.32;
   texture(g,atlases.ward?.naturalWidth?'ward':'clinic',x,y,w,h);
   g.restore();
   g.save();g.globalCompositeOperation='difference';
   g.globalAlpha=.43;
   fill(g,[edge,-96,edge+32,-96,edge-112,398,edge-143,398],'#ff7599');
   g.restore();
   line(g,edge,-96,edge-143,398,'#ffc3a8ad',1.2);
  }
  glow(g,vpX,vpY,165,'#c74580',.42*twilight);
  // Lit contours of the empty corridor. The silhouettes remain in place.
  const z=gate(t,792,1048,1590,1750);
  if(z>0){
   g.save();g.translate(vpX,vpY);g.globalAlpha=z*.61;
   for(let j=0;j<7;j++){
    const f=frac(.143*j+t*.00064+1.2*dive),v=53+356*f*f;
    const w=v*.88;
    g.globalAlpha=z*.64*sin(PI*f);
    ln(g,[-w,-v*.46,-w,-v*.72,w,-v*.72,w,.7*v,w*.77,.7*v],'#f5a6b2',.4+.92*f);
    box(g,-w*.51,-v*.719,w*.63,2*f,'#ff669a');
    line(g,w*.68,.74*v,-w*.61,.74*v,'#fc8393',.24+f*.84);
   }
   g.restore();
  }
  glow(g,bob.x,228,132,'#fa245f',off*.54,.19);
  for(let i=0;i<31;i++){
   const y=175+107*rnd(i+54),x=bob.x+65*(rnd(76*i+11)-.5);
   line(g,x-13,y,x+19,y,'#ff90b23a',.8);
  }
 }
 function lullaby(g,x,y,t,scale,hot){
  if(hot<.003)return;
  g.save();g.translate(x,y);g.rotate(-.061);g.scale(scale,scale);
  g.globalCompositeOperation='lighter';
  g.globalAlpha*=hot;
  for(let j=0;j<3;j++){
   const q=frac(t*.00094+j/3),d=33+143*q;
   const alpha=sin(PI*q);
   g.globalAlpha*=alpha;
   oval(g,0,0,d,d*.173,'#fa4f77',.94,3.5,8.3);
   oval(g,0,0,d*.94,d*.158,'#ffabaf',.54,4.42,8.94);
   g.globalAlpha=hot;
  }
  g.restore();
 }
 function miryeong(g,t){
  const pull=S(t,43,930),dive=cam(t);
  const bob=lampPosition(t);
  const h=175-96*pull+138*dive;
  const x=162+94*pull+25*dive,y=137-6*pull+7*dive;
  const fr=t<336?0:t<906?3:t<1304?1:4;
  const turn=.094-.237*pull+.2*dive;
  const swell=gate(t,321,572,1550,1750);
  const lampSize=.21+.62*pull+.92*dive;
  const lit=S(t,278,694);
  g.save();
  bank(g,256,128,turn);
  box(g,-120,-170,804,611,'#0c0c21');
  midnight(g,t,pull,dive,bob);
  const figure=()=>{g.save();g.translate(x,y);g.rotate(-turn*.62);guest(g,7,fr,h);g.restore()};
  const lamp=()=>sleepLantern(g,t,bob,lampSize,lit);
  const floor=y+h*.453;
  glow(g,x,y-h*.1,h*.75,'#f176a6',.32+.49*swell);
  if(t<1102)lamp();
  reflection(g,floor,figure,.29);
  lullaby(g,x,floor,t,.89,gate(t,149,488,1364,1749));
  figure();
  // The second passage of the lamp is in front of the archivist, at
  // twice the apparent distance travelled by the copper-edged reflection.
  if(t>=1102){
   g.save();g.globalCompositeOperation='lighter';
   for(let n=1;n<=4;n++){
    const tail=lampPosition(t-n*26);
    glow(g,tail.x,tail.y,65,'#fa246e',.31/n);
   }
   g.restore();
   lamp();
  }
  g.save();g.globalCompositeOperation='lighter';
  for(let i=0;i<56;i++){
   const d=.46+rnd(i+231);
   const p=frac(rnd(i+475)-t*.000183*d-dive*.17);
   const x0=624*frac(rnd(i+911)+.047*cos(p*T)+.098*dive)-64;
   const y0=377*p-61;
   const a=i*.217+cos(t*.003+i)*.23;
   const len=(2+4*rnd(i))*d;
   g.globalAlpha=lit*sin(PI*p)*(.22+.63*sin(i+t*.004)**2);
   fill(g,[x0-len*cos(a),y0-len*sin(a),x0,y0-1.3,x0+len*cos(a),y0+len*sin(a),x0+.4,y0+1.1],i%3?'#ff6c95':'#ffe9c8');
  }
  g.restore();
  if(t>1340)glint(g,x+.405*h,y-.307*h,32,'#fa3e6c',-.18,S(t,1390,1670));
  g.restore();
 }
 function draw(s,id,t){
  const g=s.c;
  g.save();
  g.lineJoin='round';g.lineCap='round';
  g.beginPath();g.rect(0,0,512,256);g.clip();
  // Hold the composition for the last 150 ms. The final few degrees
  // of cloth, rain and sparks coast through the hold. The 3-D dolly is
  // already at rest at t=1740, so the pose does not drift with them.
  const time=max(0,min(1900,t));
  const q=phase(time,1650,1750);
  const local=time<=1650?time:1650+100*(q+.966*q*q*(1-q))+.034*max(0,time-1750);
  [seo,hae,isol,dk,jaein,yeoul,chaerin,miryeong][id](g,local);
  g.restore();
 }
 return {draw};
})();


;
'use strict';
// The 7.10 s move has one real clock. Drawn exposures are held selectively
// on that clock; the lens, weather, light and parallax run on every repaint.
// 0–600 stage, 600–2450 close shots, 2450–4350 environment, 4350–5220
// payoff, 5220–5550 transition, 5550 contact, 7100 recovered.
const Reel=(()=>{
 const {sin,cos,PI}=Math;
 const sweep=SweepCinema;
 const lens=(g,q,x=256,y=128,roll=0,dx=0,dy=0)=>{
  g.translate(x+dx,y+dy);g.rotate(roll);g.scale(q,q);g.translate(-x,-y);
 };
 const marks=[
  [[0,92,168,275,395,468,547,707,867],[0,137,252,332,379,414,461,528,591]],
  [[0,132,197,284,414,520,656,754,831],[0,67,164,280,387,469,516,561,613]],
  [[0,108,178,242,362,494,577,649,824],[0,137,226,289,346,404,481,550,595]],
  [[0,108,207,311,412,495,605,690,815],[0,88,168,278,355,423,476,524,592]],
  [[0,100,183,228,279,375,576,698,856],[0,104,173,253,328,381,435,508,605]],
  [[0,97,194,281,365,484,550,659,807],[0,115,208,294,349,400,471,560,610]],
  [[0,111,194,270,409,547,662,762,856],[0,91,191,280,357,417,480,534,591]],
  [[0,163,245,322,406,489,573,693,835],[0,107,175,249,327,425,507,573,620]]
 ];
 function plate(g,id,slot,x=0,y=0,w=512,h=256){
  const im=atlases['cut'+id];if(!im?.naturalWidth)return;
  const cell=im.naturalHeight/3;
  g.drawImage(im,3,slot*cell+3,im.naturalWidth-6,cell-6,x,y,w,h);
 }
 // Individual exposures, never a cross dissolve between two faces. The
 // actor turns, shifts their weight and changes expression in the art itself.
 function cel(g,id,type,ms){
  const keys=marks[id][type];
  const n=Math.max(0,keys.findLastIndex?keys.findLastIndex(k=>ms>=k):keys.filter(k=>ms>=k).length-1);
  const key=(type?'strike':'turn')+id+'h'+Math.floor(n/3);
  const im=atlases[key];
  if(!im?.naturalWidth){plate(g,id,type?2:1);return}
  const w=im.naturalWidth,h=im.naturalHeight/3;
  // Each drawing occupies an entire 1024 px row. Exclude the four-pixel
  // registration margin to keep the adjacent exposure out of the lens.
  g.drawImage(im,8,n%3*h+4,w-16,h-8,0,0,512,256);
 }
 function colors(g,col,alpha){
  g.save();g.globalAlpha=clamp(alpha);g.fillStyle=col;g.fillRect(-6,-6,524,268);g.restore();
 }
 // Moving weather fades before the focal plane. A spark on the cheek
 // otherwise looks like a second catchlight in the held HD close-ups.
 const outside=(x,y)=>ramp(((x-296)/148)**2+((y-104)/92)**2,.55,1.52);
 function motes(s,id,ms,scale=1){
  const g=s.c;
  g.save();g.globalCompositeOperation='lighter';
  if([0,2,4].includes(id)){
   for(let j=0;j<52;j++){
    const speed=.0006+.00084*noise(j+20),u=fract(ms*speed+noise(j));
    let x=fract(noise(j+1)-u*.076)*540,y=u*320-33;
    if(id===2)y=256-y;
    g.globalAlpha=sin(PI*u)*.44*outside(x,y);
    const size=8+11*noise(j+93);
    g.strokeStyle='#d2e9ff';g.lineWidth=.26+.55*noise(j+83);
    g.beginPath();g.moveTo(x,y);g.lineTo(x+size*.19,y+size*(id===2?1:-1));g.stroke();
    if(id===2&&j%5===1){
     g.fillStyle='#71eaff';g.beginPath();g.arc(x,y,2.16*noise(j+1),0,PI*2);g.fill();
    }
   }
  }else if(id===6){
   for(let j=0;j<31;j++){
    const v=fract(ms*(.0008+noise(j)*.0007)+noise(41+j)),size=scale*(3+noise(j+52)*8);
    g.save();
    const x=560-620*v,y=272*noise(j+13)+47*sin(4*v+j)+16*v;g.translate(x,y);
    g.rotate(-.22+.32*cos(3*v+j)+.62*v);
    g.globalAlpha=.52*sin(v*PI)*outside(x,y);g.fillStyle=j%3?'#9ae6ff':'#f8d692';
    g.beginPath();g.moveTo(-size*2.2,-.6);g.quadraticCurveTo(-.2*size,-.35*size,size*.8,.13*size);
    g.quadraticCurveTo(.07*size,.47*size,-size*2.2,-.6);g.fill();
    g.restore();
   }
  }else if(id===7){
   for(let j=0;j<27;j++){
    const v=fract(ms*(.00027+noise(32+j)*.00041)+noise(62+j)),d=(.6+noise(j+1)*3)*scale;
    const x=520*noise(j+10)+24*sin(v*6.27+j),y=286-v*325;
    g.save();g.globalAlpha=sin(PI*v)*(.42+.3*cos(v*6.3+j)**2)*outside(x,y);
    g.translate(x,y);
    g.rotate(cos(v*5+j)*.45);g.scale(d,d);
    if(j%4===1)s.glow(0,0,6,'#f4649d');
    g.fillStyle=j%3?'#fa85c6':'#ffbf7c';g.beginPath();g.moveTo(0,-2);g.quadraticCurveTo(1.2,.88,0,1.36);g.quadraticCurveTo(-1.3,.78,0,-2);g.fill();g.restore();
   }
  }else if(id===5){
   const col=tints[id];
   for(let j=0;j<70;j++){
    const h=(1.6+5*noise(j)+6*sin(ms*.011+j*.37)**4)*scale;
    g.globalAlpha=(.27+.4*sin(ms*.005+j*.24)**2)*.74;
    g.fillStyle=col;g.fillRect(j*7.5,223-h*.5,2.5,h);
   }
  }else{
   for(let j=0;j<24;j++){
    const u=fract(ms*.00087+noise(j+12)),x=noise(j+5)*585-u*66,y=243-u*(150+110*noise(j));
    g.globalAlpha=.57*sin(PI*u)*outside(x,y);
    if(j%6===0)s.glow(x,y,6*scale,'#fe641c');
    g.fillStyle='#ffb650';g.fillRect(x,y,1+noise(j)*2*scale,1.7);
   }
  }
  g.restore();
 }
 // Act on the drawing before restoring its lens. These catches belong to
 // the final turn cell only, not to the preceding blink or a face cutaway.
 // The signal at the platform and the retrieval tape already have painted light.
 const iris=[
  [246,106,7,'#9edbff'],[253,108,8,'#ffd88e'],[306,101,7,'#72ebff'],null,
  null,[286,100,5,'#ffeb92'],[290,116,6,'#a0eeff'],[303,102,6,'#ffadcf']
 ];
 function catchlight(s,id,ms){
  const eye=iris[id],start=marks[id][0][8];
  if(!eye||ms<=start||ms>=970)return;
  const g=s.c,[x,y,rx,color]=eye;
  const q=(ms-start)/(970-start);
  g.save();g.globalCompositeOperation='lighter';g.globalAlpha=.49*sin(q*PI)**2;
  g.beginPath();g.ellipse(x,y,rx,rx*.51,[.11,-.29,.31,0,0,.24,.30,.30][id],0,PI*2);
  g.clip();s.glow(x+rx*(q-.5)*.62,y-.47,rx*.89,color);g.restore();
 }
 function opening(s,id,t){
  const g=s.c,q=clamp((t-600)/405);
  if(id===0)sweep.insert(s,0,510+q*618);
  if(id===1)sweep.insert(s,1,607*q);
  if(id===2)sweep.insert(s,2,531*q);
  if(id===3)sweep.insert(s,3,472*q);
  if(id>=4){
   lens(g,1.08+smooth(q)*.27,id===4?211:id===7?218:267,131,.024*(1-q));
   plate(g,id,0);
  }
 }
 function face(s,id,t){
  const g=s.c,ms=t-1005,q=clamp(ms/978);
  const roll=[-.039,.04,.035,-.038,.024,-.031,-.046,.027][id]*(1-q);
  g.save();
  const zoom=[.14,.16,.106,.1,.14,.11,.13,.104][id];
  lens(g,1.059+zoom*.78*(id===3?1-q:q),297,104,roll,-5*q,-2*sin(q*PI));
  cel(g,id,0,ms);
  if(atlases['turn'+id+'h2']?.naturalWidth)catchlight(s,id,ms);
  g.restore();motes(s,id,ms);
 }
 function insert(s,id,t){
  const g=s.c,u=clamp((t-1983)/467);
  if(id===0){
   sweep.insert(s,id,76+388*u);
  }else if(id===1){
   lens(g,1.19-.14*u,276,96,.015-u*.025);
   plate(g,1,0);g.save();g.scale(.37,.37);g.globalCompositeOperation='lighter';g.globalAlpha=.24+u*.29;
   for(let i=0;i<3;i++)s.bolt(907,355,508*cos(t*.002+i*2.4),400*sin(t*.003+i*1.95),'#ff7608',t,i+10);
   g.restore();sweep.flare(s,336,131,'#ff902d',38*u,.2);
  }else if(id===2)sweep.insert(s,id,597+793*u);
  else if(id===3)sweep.insert(s,id,1214+341*u);
  else{
   lens(g,1.19-.135*u,260,115,.02*(1-u));plate(g,id,1);
   motes(s,id,t,.75);
  }
 }
 function terminal(s,id,t){
  const g=s.c,ms=t-4350;
  if(ms<188){
   // One held anticipation drawing, offset against the rushing foreground.
   const f=ramp(ms,0,188);g.save();lens(g,1.19-.14*f,282,99,.039*(1-f));
   plate(g,id,[0,1,1,0,0,0,0,1][id]);
   g.restore();motes(s,id,t);return;
  }
  const k=clamp((ms-188)/682),acc=ramp(k,.26,.98);
  g.save();
  const z=(id===0?.14:id===3?.075:.125)*acc;
  lens(g,1.065+z,256,122,(.5-k)*(id%2?.08:-.084),2*k,2*k);
  cel(g,id,1,ms-188);g.restore();
  // The HD strike cells include the blade, signal and wing streaks. A
  // second screen-space slash used to cross the actor's eyes at 5.01 s.
  motes(s,id,t,.77);
 }
 function edge(s,a){
  const g=s.c,t=a.t,col=tints[a.id],h=s.h;
  const into=t<600;
  if(into&&t<432||!into&&t>5581)return;
  const k=into?ramp(t,432,606):1-ramp(t,5220,5412);
  g.save();
  if(k>0){
   g.globalAlpha=k*.96;g.fillStyle='#070819';g.fillRect(0,0,1600,h);
   g.translate(800,h*.5);g.rotate(-.18+a.id*.027);
   g.globalCompositeOperation='lighter';g.scale(1,.042+sin(k*PI)*.31);
   s.glow((k-.5)*1510,0,650*k,col);
  }
  g.restore();
  if(!into&&t>=5482){
   const r=t-5550;
   // Keep the contact pose legible. Ease through neutral instead of cutting
   // between a full-screen black accent and a full-screen white flash.
   if(r<-9)colorsOnStage('#080817',.18*ramp(r,-68,-34)*(1-ramp(r,-34,-9)));
   else colorsOnStage(col,.105*ramp(r,-9,1)*(1-ramp(r,1,31)));
   function colorsOnStage(ink,amount){
    g.save();g.globalAlpha=amount;g.fillStyle=ink;g.fillRect(0,0,1600,h);g.restore();
   }
  }
 }
 function draw(s,a){
  const t=a.t,g=s.c,id=a.id,h=s.h,col=tints[id];
  const frameH=Math.min(802,h*.93),top=(h-frameH)*.5;
  g.fillStyle='#050612';g.fillRect(0,0,1600,h);
  if(s.small){
   g.save();
   g.translate(800,h*.5);g.scale(1,2.4);g.globalAlpha=.3;s.glow(0,0,980,col);g.restore();
  }
  g.save();g.translate(0,top);g.beginPath();g.rect(0,0,1600,frameH);g.clip();
  g.translate(800,frameH*.5);g.scale(3.125,3.125);g.translate(-256,-128);
  g.save();
  if(t<1005)opening(s,id,t);
  else if(t<1983)face(s,id,t);
  else if(t<2450)insert(s,id,t);
  else if(t<4350){
   if(typeof SpaceCut!=='undefined')SpaceCut.draw(s,id,t-2450);
   else {plate(g,id,1);motes(s,id,t)}
  }
  else terminal(s,id,t);
  g.restore();
  if(t<706)colors(g,'#070716',1-ramp(t,600,706));
  if(t>5127)colors(g,'#070716',ramp(t,5127,5220));
  const dim=g.createLinearGradient(0,0,0,256);
  dim.addColorStop(0,'#02061470');dim.addColorStop(.2,'#05061100');dim.addColorStop(.77,'#05061400');dim.addColorStop(1,'#05061796');
  g.fillStyle=dim;g.fillRect(0,0,512,256);g.restore();
  g.save();g.globalAlpha=ramp(t,628,841)*(1-ramp(t,3925,4220));
  g.lineJoin='round';g.strokeStyle='#020617bc';g.shadowColor='#000610';g.shadowBlur=8;g.lineWidth=5;
  const baseY=s.small?top-67:top+69;
  g.save();g.translate(61-37*(1-ramp(t,627,875)),baseY);
  g.fillStyle=col;g.fillRect(0,12,ramp(t,683,948)*145,3);g.textAlign='left';g.font='820 '+(s.small?78:40)+'px Pretendard';
  const title=people[id].ult;g.strokeText(title,0,0);g.fillStyle='#fff';g.fillText(title,0,0);g.restore();
  const readUntil=[3100,3280,3480,3500,3100,4020,4165,3850][id];
  g.globalAlpha=ramp(t,837,1029)*(1-ramp(t,readUntil,readUntil+262));
  const capY=s.small?top+frameH+113:top+frameH-45;
  g.font='680 '+(s.small?58:32)+'px Pretendard';g.textAlign='center';
  g.strokeText(lines[id],800,capY);g.fillStyle='#fff';g.fillText(lines[id],800,capY);
  g.restore();
 }
 return {draw,edge};
})();

;
'use strict';
// The play result already exists. This layer announces it once, with separate
// clocks for contact, the reaction pose, secondary fragments and legibility.
const Impact=(()=>{
 const PI=Math.PI,TAU=PI*2,{sin,cos,abs,max,min}=Math;
 function point(v,k=.5){return [v.x,v.y-v.lift-v.h*k]}
 function blade(g,x,y,r,angle,w,col){
  const dx=r*cos(angle),dy=r*sin(angle),ex=w*sin(angle),ey=w*cos(angle);
  g.beginPath();g.moveTo(x,y);g.lineTo(x+dx*.3-ex,y+dy*.3+ey);g.lineTo(x+dx,y+dy);g.lineTo(x+dx*.26+ex*.56,y+dy*.26-ey*.56);g.closePath();g.fillStyle=col;g.fill();
 }
 function ring(g,x,y,r,ell,rot,w,col){
  if(r<=0||ell<=0)return;
  g.strokeStyle=col;g.lineWidth=w;g.beginPath();g.ellipse(x,y,r,r*ell,rot,0,TAU);g.stroke();
 }
 function ribbon(g,x0,y0,x1,y1,amp,t,w,col){
  g.beginPath();
  for(let dir of [1,-1])for(let j=0;j<=26;j++){
   const k=dir===1?j/26:1-j/26,s=sin(k*PI),q=sin(k*7.3-t);
   g.lineTo(lerp(x0,x1,k),lerp(y0,y1,k)+s*(amp*q+dir*w*(.25+.75*abs(cos(k*6.5-t)))));
  }
  g.closePath();g.fillStyle=col;g.fill();
 }
 // Work in target-local units, from the attacker's side toward the far side.
 // Long strokes belong behind the pose. Only the rim and short trailing
 // segments pass in front. The real clock keeps moving while poses hold.
 const ease=t=>1-(1-clamp(t))**3;
 function line(g,x,y,xx,yy,width,color){
  g.beginPath();g.moveTo(x,y);g.lineTo(xx,yy);g.lineWidth=width;g.strokeStyle=color;g.stroke();
 }
 function fill(g,col){g.closePath();g.fillStyle=col;g.fill()}
 function diamond(g,x,y,w,h,col){
  g.beginPath();g.moveTo(x,y-h);g.lineTo(x+w,y);g.lineTo(x,y+h);g.lineTo(x-w,y);fill(g,col);
 }
 function arc(g,x,y,r,a,b,w,col){
  if(r<=0||b<=a)return;
  g.beginPath();g.arc(x,y,r,a,b);g.strokeStyle=col;g.lineWidth=w;g.stroke();
 }
 function sail(g,x,y,m,n,u,v,width,col){
  const d=Math.atan2(v-y,u-x),hx=width*sin(d),hy=width*cos(d);
  g.beginPath();g.moveTo(x,y);g.quadraticCurveTo(m-hx,n+hy,u,v);
  g.quadraticCurveTo(m+hx,n-hy,x,y);fill(g,col);
 }
 // White-hot edge and coal-dark back, a single continuous cut. Splinters
 // inherit the direction of the edge instead of exploding in all directions.
 function seam(g,b,u,k){
  const a=ease(u*2.6),z=ramp(u,.21,.91),reach=147*k;
  g.rotate((k<1?-.12:k<1.2?-.43:-.61)+.29*a);
  if(b){
   const end=reach*(1.16+a*1.2);
   g.globalAlpha*=1-z;
   sail(g,-reach*(1.2-z),29,reach*.28,-4,end,-76,48*k*(1-u),'#6e1e25');
   sail(g,-reach*(1.2-z),20,reach*.35,-18,end,-76,31*k*(1-u),'#ff4e21');
   sail(g,-reach*.85,24,reach*.51,-18,end,-76,7*k,'#ffda80');
   sail(g,-reach,-21,reach*.38,-50,end*.91,-103,4.4,'#ff9768');
  }else{
   g.globalAlpha*=1-z;
   const edge=reach*(1+a*.65);
   const start=-38+reach*z;
   sail(g,start,11,reach*.69,-17,edge,-60,15*(1-z)+1,'#8f3024');
   sail(g,start,11,reach*.69,-20,edge,-60,8*(1-z)+1,'#ff8850');
   sail(g,start,10,reach*.69,-22,edge,-60,2.8,'#fff3c8');
   for(let j=0;j<7;j++){
    const r=noise(j+3),t=clamp((u-j*.014)*1.34);
    const x=36+(111+142*r)*ease(t)*k,y=-x*.28+t*(noise(35+j)-.5)*232+t*t*126;
    blade(g,x,y,(18+r*42)*(1-t),-.24+(r-.5)*.38,1+r*3,j%2?'#ffab59':'#ffdca4');
   }
  }
 }
 // Short arcs travel along the outside of a broken conductor. Animate their
 // joints continuously to avoid the strobing of independent random samples.
 function circuit(g,b,u,k){
  const q=ease(2.4*u),jolt=(1-ramp(u,.34,.82))*(.68+.32*cos(33*u)),rad=99+q*35*k;
  g.globalAlpha*=.6+.4*jolt;
  g.rotate(-.24+u*.14);
  const branches=b?(k<1?1:3):(k<1?1:2);
  for(let i=0;i<branches;i++){
   const start=b?-.88+i*2.07:.08-i*.6,sign=i%2?-1:1;
   const points=[];
   for(let j=0;j<=14;j++){
    const f=j/14,angle=start+sign*f*(1.32+q*.59);
    const amp=sin(f*PI);
    const r=(b?rad+12:rad-24)+amp*(18*sin(j*7.3+i+u*29)+10*cos(j*31-u*24));
    const x=cos(angle)*r*(b?1.15:.87),y=sin(angle)*r*(b?1.28:.95);
    points.push([x,y]);
   }
   for(const [col,w] of [['#e7681599',8],['#ffb624',3.8],['#fff6cf',1.55]]){
    g.beginPath();for(const p of points)g.lineTo(...p);
    g.lineWidth=w*jolt+.7;g.strokeStyle=col;g.stroke();
   }
   if(!b){
    const [x,y]=points[5+Math.floor(q*5)],dx=27+13*sin(17*u+i);
    line(g,x,y,x+dx,y-16*sign,3,'#ffdf93');
    line(g,x+dx,y-16*sign,x+dx*1.6,y-9*sign,1.9,'#ffb432');
    diamond(g,x,y,5,10,'#fff8d1');
   }
  }
  if(b&&k>=1){
   for(let j=0;j<8;j++){
    g.save();g.rotate(j*PI/4-u*1.2);
    const r=rad+18+4*(j%2);
    arc(g,0,0,r,.14,.63,5,'#85361a');arc(g,0,0,r,.16,.59,2,'#ffcc62');
    g.fillStyle='#ffb133';g.fillRect(r-4,-3,8,7);g.restore();
   }
  }
 }
 function memory(g,b,u,k){
  // Water lens and readable, individually tumbling film tabs.
  const q=ease(u*2.07),r=89+q*49*k;
  g.rotate(-.31);
  if(b){
   g.save();g.scale(1.18,1);
   const lens=g.createRadialGradient(0,0,0,0,0,r);
   lens.addColorStop(0,'#00365803');lens.addColorStop(.77,'#113d7540');lens.addColorStop(1,'#00dbeb68');
   g.fillStyle=lens;g.beginPath();g.arc(0,0,r,0,TAU);g.fill();
   arc(g,0,0,r,0,TAU,2,'#6bf8ff');
   arc(g,0,0,r-8,3.82,5.85,5,'#c5fbff');
   g.restore();
   ring(g,0,74,132+q*69,.27,.06,2,'#4adfff');
  }
  const count=k<1?4:k<1.18?6:9;
  for(let j=0;j<count;j++){
   const a=TAU*j/count+u*2.8,p=cos(a),d=sin(a);
   if(b!== (d<0))continue;
   const h=(1+noise(j+31)*.5);
   const x=p*(r*1.29+u*62),y=d*r*.55+(u*u*145-62*u)*h-28*sin(a*3+u*6);
   if(!b&&abs(x)<58&&y<40)continue;
   g.save();g.translate(x,y);g.rotate(.32*p+u*u*j*.65);
   g.scale((.4+.6*abs(cos(u*5+j)))*h,.95);
   g.fillStyle='#072d46d9';g.fillRect(-23,-13,46,26);
   g.lineWidth=1.9;g.strokeStyle='#5feefe';g.strokeRect(-23,-13,46,26);
   g.fillStyle='#c1ffff';g.fillRect(-19,-8,9,16);g.fillRect(-5,-5,22,2);g.fillRect(-5,1,12,2);
   g.restore();
  }
  if(!b){
   for(let j=0;j<9;j++){
    const a=j*2.4+u,r=(103+noise(j)*96)*(.67+q);
    const x=cos(a)*r,y=sin(a)*r-93*u+122*u*u;
    ring(g,x,y,2+5*noise(41+j),1.21,.34,1.4,'#9cffff');
   }
  }
 }
 function station(g,b,u,k){
  const q=ease(u*1.55);
  // Perspective sleepers recede toward the lower-right impact. The signal
  // travels on the far side so the amber and violet markings frame the pose.
  if(b&&k<1){
   for(let i=0;i<4;i++)sail(g,-97,37+i*17,15,28+i*14,135+54*q,i*11,3.5,i%2?'#e48fff':'#ffc786');
  }else if(b){
   g.save();g.translate(0,117);g.rotate(-.12);
   for(const side of [-1,1]){
    const y=side*46;
    sail(g,-338*k,y*2.3,127,y*.67,329*k,y*.12,8,'#4e2d70');
    sail(g,-338*k,y*2.3-2,127,y*.67-2,329*k,y*.12-2,3,'#e8b2ff');
   }
   for(let i=0;i<13;i++){
    const z=fract(i/13+u*.69),x=k*(338-z*z*655),h=10+z*z*102;
    line(g,x-9,-h,x+9,h,1+z*4,'#be9cf196');
   }
   g.restore();
   for(let j=0;j<5;j++){
    const x=53+40*j+q*92;
    line(g,x,-181-17*j,x-36,99-j*11,j%2?2:5,j%2?'#ff858d':'#b28af9');
   }
  }else{
   g.translate(72+q*73,93-q*27);g.rotate(-.23);
   const lens=sin(u*6+.4);
   line(g,9,18,9,-140,5,'#603868');line(g,9,18,9,-140,1.6,'#d7b3ff');
   g.fillStyle='#271c3c';g.fillRect(-4,-180,26,52);
   for(let j=0;j<2;j++){
    const y=-166+23*j;
    g.beginPath();g.arc(9,y,7,0,TAU);
    g.fillStyle=j?(lens>0?'#ff654c':'#914331'):'#ffe7a7';g.fill();
   }
   for(let j=0;j<4;j++){
    const x=(j-3)*26+21;
    g.beginPath();g.moveTo(x,8);g.lineTo(x+16,26);g.lineTo(x,44);g.lineTo(x+10,44);
    g.lineTo(x+26,26);g.lineTo(x+10,8);fill(g,j%2?'#eec2ff':'#ff6879');
   }
  }
 }
 function barricade(g,b,u,k){
  // Twist the printed retrieval tape around the subject. Its far half
  // disappears under the sprite, the near half crosses below the waist.
  const q=ease(u*2.8),t=u*4.1;
  for(let j=0;j<(b&&k>1?2:1);j++){
   g.save();g.rotate(j?.49:-.29+.17*u);
   const rad=122+q*51*k;
   const at=f=>{
    const angle=(b?PI:0)+PI*f;
    return [cos(angle)*rad,(b?-23:36)+sin(angle)*58+13*sin(t+f*6+j)];
   };
   let prev=at(0);
   for(let i=1;i<=34;i++){
    const f=i/34,p=at(f),th=12+10*abs(sin(t+f*4)),[x,y]=p;
    const inside=sin(f*6+t)<-.3;
    line(g,...prev,x,y,th+4,'#651730');
    line(g,...prev,x,y,th,inside?'#a52347':'#df294c');
    line(g,prev[0],prev[1]-th*.3,x,y-th*.3,1.5,'#ffa897');
    if(!inside&&i%2&&(i>2&&i<32))
     line(g,x-4,y+th*.34,x+4,y-th*.23,3,'#ffb092');
    prev=p;
   }
   g.restore();
  }
  if(b&&k>1){
   for(let i=0;i<(k>1.19?4:2);i++){
    g.save();g.rotate(-.36+i*1.51+u*.28);
    const x=91+q*29,end=x+(42+142*k)*q;
    ribbon(g,x,0,end,-44,29,t+i,10,'#ed3051');
    ribbon(g,x,0,end,-47,28,t+i,2,'#ff967e');g.restore();
   }
  }
 }
 function speaker(g,b,u,k){
  const e=ease(u*1.5),r=79+e*118*k;
  if(b){
   for(let i=0;i<(k<1?1:3);i++){
    const q=clamp((u-.046*i)*1.9);
    if(q>0&&q<1){
     g.save();g.globalAlpha*=1-q;
     ring(g,0,5,61+189*ease(q)*k,.85,.04,2+5*(1-q),'#cbfb60');g.restore();
    }
   }
  }
  // Vibrating sample bars, moving harmonic node, and pinched sound envelope.
  g.rotate(-.15);
  for(let j=-22;j<=22;j++){
   const x=r*j/22,z=j/22;
   if(b?(abs(z)>.71):(abs(z)<=.71&&j%2))continue;
   const h=5+(b?45:26)*(1-z*z)*abs(sin(j*.32-u*14)*cos(j*.7+u*5));
   const y=b?18:97+sin(j*.15-u*6)*13;
   g.fillStyle=j%3?'#b8ef4c':'#f8ffb1';
   g.fillRect(x-1.7,y-h,3.4,h*2);
  }
  if(!b&&k>1)for(const sign of [1,-1]){
   g.save();g.scale(sign,1);g.rotate(-.07);
   arc(g,0,3,r*.87,-.94,.64,3,'#daff67');arc(g,0,3,r*.93,-.68,.40,1.5,'#faffdf');g.restore();
  }
 }
 function slipstream(g,b,u,k){
  const q=ease(u*2.2);
  g.rotate(-.24+u*.19);
  if(b){
   // Convergent strokes follow a diving wing, never a radial flash.
   for(const side of [-1,1])for(let j=0;j<(k<1?3:6);j++){
    const off=side*(j*13+54),x=-414*k+q*260+noise(19+j)*87;
    const end=(101+q*226+noise(j)*88)*k;
    const y=off*(.67+.19*q);
    sail(g,x,off*1.64,88,y*.9,end,off*.25,3+j*.48,j===1?'#ffd897':'#49bdfc');
    sail(g,x+109,off*1.49,115,y*.91,end,off*.25,1.5,'#c9fbff');
   }
  }else{
   // Feather leading edges on the outside of the target, with a brief
   // warm navigation light on alternating vanes.
   for(const side of [-1,1])for(let j=0;j<(k<1?2:4);j++){
    const lan=side*(15+j*14),x0=40+q*76+18*j;
    const x1=(156-j*13+q*(111-j*9))*k;
    const y=lan*(1.13+q*.78);
    const tail=side*(54+37*j)*q;
    sail(g,x0,lan*.38,x1*.80,y,x1,tail,11-j,'#236dbd');
    sail(g,x0,lan*.38,x1*.80,y+side*2,x1,tail,6-j*.9,j%3?'#95edff':'#ffdc96');
   }
   for(let i=0;i<10;i++){
    const f=noise(i+17),s=i%2?1:-1;
    const x=48+(97+188*f)*q,y=s*(33+noise(i)*122)*q+u*u*121;
    g.save();g.translate(x,y);g.rotate(-.16+s*(.73+f)*u*2.7);
    sail(g,-16,0,2,-7,17+13*f,0,4.5,i%4?'#78ecff':'#ffcf83');
    line(g,-12,-1,9,-2,1,'#fff9d6');g.restore();
   }
  }
 }
 function moon(g,r,col){
  g.beginPath();g.arc(0,0,r,-1.45,1.45);
  g.bezierCurveTo(r*.92,r*.49,r*.92,-r*.49,r*cos(1.45),-r*sin(1.45));fill(g,col);
 }
 function night(g,b,u,k){
  const q=ease(u*2.19),r=108+33*q*k,phi=-.83+u*2.9;
  if(b){
   // Pendulum pivot behind the shoulders. The chain moves with the bob,
   // while the inclined orbit returns on the near side of the legs.
   const angle=.57*cos(5.8*u+.17),len=293;
   g.save();g.translate(0,-222);g.rotate(angle);
   line(g,0,0,0,len,4,'#482036');line(g,0,0,0,len,1.7,'#e998bc');
   for(let i=1;i<13;i++)diamond(g,0,i*23,2.8,4.8,'#ffd08b');
   g.translate(0,len);g.rotate(-angle*.6);
   diamond(g,0,0,22,43,'#532144');diamond(g,0,0,18,38,'#fd83bb');
   diamond(g,0,0,10,25,'#fff0ba');ring(g,0,0,27,1,0,2,'#ffb7ad');
   g.restore();
   g.save();g.rotate(-.32);g.scale(1,.63);
   arc(g,0,0,r*1.25,PI,TAU,2.4,'#ff7abc');
   arc(g,0,0,r*1.25-9,PI*1.05,TAU*.97,1,'#ffc786');g.restore();
   if(k>1){g.save();g.rotate(phi-PI);moon(g,r*.99,'#c82c74');g.restore()}
  }else{
   g.save();g.rotate(-.32);g.scale(1,.63);
   arc(g,0,0,r*1.25,0,PI,2.9,'#ff8ec8');
   for(let i=0;i<14;i++){
    const a=PI*fract(i/14+.41*u);
    diamond(g,cos(a)*r*1.25,sin(a)*r*1.25,2,i%3?4:8,'#ffcf9c');
   }
   g.restore();
   if(k>1){
    const angle=.57*cos(5.8*u+.17);
    g.save();g.translate(-293*sin(angle),293*cos(angle)-222);g.rotate(-angle*.24);
    g.globalAlpha*=ramp(u,.08,.26)*(1-ramp(u,.67,.94));
    diamond(g,0,0,16,28,'#712343');diamond(g,0,0,13,23,'#ffb772');
    diamond(g,0,0,7,15,'#fff8d9');ring(g,0,0,21,1,0,1.6,'#ffb3a8');
    g.restore();
   }
   g.save();g.rotate(phi);moon(g,r,'#f257a3');
   arc(g,0,0,r+.9,-1.39,1.38,2.5,'#ffccae');
   arc(g,0,0,r+8,-.9,.86,1.25,'#fedb8f');
   diamond(g,r+7,0,5.6,10.9,'#fff0b8');g.restore();
   for(let i=0;i<7;i++){
    const a=i*2.4+u*.88,d=106+(34+noise(i)*64)*q;
    diamond(g,cos(a)*d,sin(a)*d-48*u,3,4+8*noise(i+6),'#ffc6cc');
   }
  }
 }
 const accents=[seam,circuit,memory,station,barricade,speaker,slipstream,night];
 function behind(s,a,poses,hits,r){
  const g=s.c,p=poses[a.event.actor],col=tints[a.id];
  const life=a.ult?790:a.basic?333:494;
  if(r>=life||r<-(a.ult?224:104))return;
  const close=ramp(r,a.ult?-215:-85,-3),fade=1-ramp(r,13,a.ult?244:125);
  g.save();
  // One ink wash per attack, including a multi-target hit.
  if(fade>0){
   g.globalAlpha=(a.ult?.35:.22)*close*fade;g.fillStyle='#0a091e';g.fillRect(-400,-500,2400,s.h+1000);
  }
  for(const hit of hits){
   const v=poses[hit.i],u=clamp(r/life),k=a.ult?1.32:a.basic?.88:1.09;
   const unit=v.h/360;
   g.save();g.translate(...point(v,.46));g.scale(p.dir*unit,unit);
   g.globalCompositeOperation='lighter';
   g.globalAlpha=(.32+.32*fade)*close*(1-u);
   s.glow(19,11,(164+96*ease(u))*k,col);
   // Low-angle bounce from the wet floor, under both silhouettes.
   g.save();g.translate(36,164+v.lift/unit);g.scale(1,.094);
   g.globalAlpha*=.66;s.glow(0,0,(142+75*ease(u))*k,col);g.restore();
   if(r>=0){
    g.save();
    const angle=[-.53,-.87,-.13,.11,-.25,.13,-.32,.41][a.id];
    g.rotate(angle);
    const offset=58+73*ease(u*2.35);
    g.translate(offset,0);g.scale(1.38,.58);
    g.globalAlpha*=.88;s.glow(0,0,k*128,col);g.restore();
   }
   g.globalCompositeOperation='source-over';
   if(r>=0){
    g.globalAlpha=(hits.length>1?.68:a.basic?.75:.95)*(1-ramp(u,.14,.89));
    accents[a.id](g,true,u,k);
   }
   g.restore();
  }
  g.restore();
 }
 function signature(s,id,u,k){
  const g=s.c;
  g.save();g.globalCompositeOperation='source-over';
  g.globalAlpha*=1-ramp(u,.27,.89);accents[id](g,false,u,k);g.restore();
 }
 function burst(s,v,r,dir,id,power,ult){
  const g=s.c,basic=power<1.26,life=ult?620:basic?332:477;
  if(r>=life||r<0)return;
  const u=r/life,crit=power>(ult?2:basic?1:1.45);
  const k=(ult?1.32:basic?.88:1.09)*(crit?1.06:1);
  g.save();g.translate(...point(v,.46));g.scale(dir*v.h/360,v.h/360);
  // A constant moving rim remains through the old sprite-fade interval.
  // Alpha is fully scoped to this target. The caller restores its own pass.
  const a=ult?.97:basic?.84:.9;
  g.globalAlpha=a;
  signature(s,id,u,k);
  // An advancing glint follows the material. Keep it clear of the face
  // and the actor's hand. It does not pulse while the attack is held.
  const q=ease(u*2.1),x=[51+113*q,74+42*q,106+61*q,81+73*q,21+107*q,10+65*q,74+50*q,106+31*q][id];
  const y=[-24-61*q,62-42*q,19,48,83-51*q,104,4,27][id];
  g.globalCompositeOperation='lighter';g.globalAlpha=a*(1-ramp(u,.11,.61))*.57;
  s.glow(x,y,75*k,tints[id]);
  g.restore();
 }
 function clean(s,v,r){
  if(r>=722)return;
  const g=s.c,q=r/722;g.save();g.translate(...point(v));g.globalCompositeOperation='lighter';
  for(let i=0;i<3;i++){
   const b=clamp(q*1.5-i*.18);g.globalAlpha=sin(b*PI)*.88;
   ring(g,0,v.h*(.38-b*.88),v.h*(.3+.08*sin(b*PI)),.23,.06,4*(1-b)+1,i===1?'#f4feca':'#aff533');
  }
  for(let i=0;i<11;i++){
   const b=fract(i*.46+q*1.1);g.fillStyle='#c8ff7e';g.globalAlpha=sin(q*PI)*sin(b*PI);
   g.fillRect(v.h*(noise(i)-.5)*.76,v.h*(.54-b),3,37);
  }
  g.restore();
 }
 function flares(s,a,poses,hit,r){
  const v=poses[hit.i],g=s.c,large=hit.crit||a.ult;
  const until=large?419:a.basic?185:289;
  if(r>=until||r<0)return;
  const q=r/until,col=tints[a.id],phase=1-ramp(r,5,large?97:64);
  g.save();g.translate(...point(v,.46));g.scale(poses[a.event.actor].dir*v.h/360,v.h/360);
  if(phase>0){
   g.save();g.translate([-44,-28,-34,-48,-47,-61,-67,-27][a.id],
    a.id===1&&!a.basic?116:[12,9,-2,6,33,8,4,16][a.id]);g.rotate([-.52,.12,.37,.08,-.32,.04,-.42,.42][a.id]);
   g.globalAlpha=.81*phase;
   g.globalCompositeOperation='lighter';s.glow(0,0,large?91:53,col);
   g.globalCompositeOperation='source-over';
   const k=(large?1.15:.92)*phase;
   diamond(g,0,0,14*k,5*k,'#fff3c6');g.restore();
  }
  // A few short particles leave the far side of the target. The signature
  // animation carries the rest of the movement.
  if([0,1,3,4].includes(a.id)){
   const count=large?9:5;
   g.globalAlpha=.84*(1-q);
   for(let i=0;i<count;i++){
    const angle=-.45+.91*sin(i*2.39+a.id),z=noise(i+41),speed=(52+167*z);
    const x=31+cos(angle)*speed*ease(q),y=13+sin(angle)*speed*ease(q)+121*q*q;
    blade(g,x,y,5+z*22,angle+PI+.82*q,1.4+2*noise(i+20),i%3?col:'#ffdfae');
   }
  }
  g.restore();
 }
 function caption(s,x,y,msg,color,sz){
  const g=s.c;g.lineJoin='round';g.textAlign='center';
  g.font='850 '+sz+'px Pretendard';g.lineWidth=sz*.195;g.strokeStyle='#030915ea';
  g.strokeText(msg,x,y);g.fillStyle=color;g.fillText(msg,x,y);
 }
 function readout(s,v,fx,t,life,stagger=0){
  if(t<0||t>life)return;
  const g=s.c,crit=fx.crit,heal=fx.shield!==undefined;
  const f=clamp(t/life),p=clamp(t/(crit?188:148));
  const z=(s.small?1.31:1)*(crit?1.13:1)*(.76+.24*ramp(p,0,.3)+.28*sin(PI*p));
  // Clamp after camera zoom and shake. The world-space edge is outside
  // the phone viewport during knockback, notably on the last target.
  const view=g.getTransform(),pad=(crit?79:64)*z;
  const left=max(100,-view.e/view.a+pad),right=min(1500,(s.el.width-view.e)/view.a-pad);
  const x=min(right,max(left,v.x-33*v.dir));
  const y=max(s.h*.234,v.y-v.lift-v.h*(s.small?.97:.85))-(49*sin(f*2.46))+(stagger||0);
  g.save();g.translate(x,y);g.scale(z,z);g.globalAlpha=ramp(t,-14,41)*(1-ramp(f,.61,1));
  const label=heal?fx.shield?'+'+fx.shield:'유지':fx.loss?String(fx.loss):'흡수';
  const color=heal?'#93efff':crit?'#ff9c4a':fx.burn?'#ff795e':'#ffefc1';
  g.save();g.transform(1,0,-.15,1,0,0);g.textAlign='center';g.lineJoin='round';
  g.font=(label==='유지'||label==='흡수'?'800 35px Pretendard':(crit?76:62)+'px Anton');
  const shade=g.createLinearGradient(0,-60,0,3);
  shade.addColorStop(0,'#ffffff');shade.addColorStop(.46,color);shade.addColorStop(1,crit?'#ff3819':color);
  g.strokeStyle='#110e20';g.lineWidth=10;g.strokeText(label,0,1);g.fillStyle=shade;g.fillText(label,0,1);g.restore();
  if(crit)caption(s,7,-69,'치명타','#ffbd66',23);
  const note=fx.burn?'화상':fx.applied?fx.ailment:fx.resisted?'저항':fx.blocked?'흡수 '+fx.blocked:heal?'보호막':'';
  if(note)caption(s,2,32,note,heal?'#abe8ff':fx.resisted?'#d6e1ed':fx.applied==='fear'?'#dda1ff':fx.applied==='stun'?'#f7d773':'#ffc0a0',24);
  g.restore();
 }
 function finish(s,a,poses,hits,r){
  for(const hit of hits)flares(s,a,poses,hit,r);
  // The status tick belongs to the acting unit. It must never move the
  // contact camera or prompt a second attack on the same silhouette.
  for(const fx of a.event.effects){
   const age=fx.burn?a.t-a.total+385:r-(a.ult?194:a.basic?61:104);
   readout(s,poses[fx.i],fx,age,fx.burn?385:a.ult?1220:a.basic?610:811,fx.burn?-65:0);
  }
 }
 function condition(s,v,u,t){
  if(!u.burn&&!u.stun&&!u.fear&&!u.echo)return;
  const g=s.c;g.save();g.translate(...point(v));g.globalCompositeOperation='lighter';
  if(u.burn){
   for(let i=0;i<10;i++){
    const k=fract(t*.0014+i*.16);
    g.globalAlpha=sin(k*PI)*.76;
    blade(g,v.h*(noise(i)-.5)*.57,v.h*(.47-k*.38),19+14*noise(i+4),-1.57+.4*sin(t*.004+i),3,'#ff652e');
   }
  }
  if(u.stun){
   for(let i=0;i<3;i++){
    const phi=t*.004+TAU*i/3;
    const x=cos(phi)*v.h*.225,y=v.h*(-.45+.042*sin(phi));
    for(let a=0;a<4;a++)blade(g,x,y,15,PI*.5*a+phi,3.5,'#ffd965');
   }
  }
  if(u.fear){
   for(let j=0;j<4;j++)ribbon(g,-.29*v.h,(j-1.5)*22,.3*v.h,(j-1.5)*22,25,t*.004+j,4,'#965dee98');
  }
  if(u.echo){
   for(let j=0;j<3;j++){const k=fract(t*.0008+j/3);g.globalAlpha=.5*sin(PI*k);ring(g,0,.36*v.h,k*v.h*.41,.18,0,2,'#d4ff81')}
  }
  g.restore();
 }
 function response(s,a,now){
  const g=s.c,v=s.position(a.event.actor),r=a.t-a.contact,u=s.s.units[a.event.actor];
  const f=ramp(a.t,0,114)*(1-ramp(a.t,a.total-180,a.total)),[x,y]=point(v);
  g.save();g.globalAlpha=f;
  if(a.guard){
   s.shield(v,now,1);g.save();g.globalCompositeOperation='lighter';
   const h=ramp(r,-206,26),l=1-ramp(r,20,529);
   g.translate(x,y);g.globalAlpha*=l;
   ring(g,0,0,v.h*.56*h,.82,.05,8*l+1,'#83f8ff');
   g.scale(.4,1.2);s.glow(0,0,v.h*h,'#67e3ff');g.restore();
  }
  const name=a.guard?'방어':u.stun?'기절　·　행동 불가':'시간 초과';
  caption(s,800,s.h*.25,name,a.guard?'#a6f8ff':'#ffb572',s.small?60:36);
  for(const fx of a.event.effects)readout(s,v,fx,r,650);
  g.restore();
 }
 return {behind,burst,signature,clean,finish,condition,response};
})();



;
'use strict';
// Optional warm-up for the first showcase or a loading screen. Never await
// from commit(), the turn timer or Direction.play(). A new action cancels
// the next rehearsal frame. No DOM attachment, storage, audio or input.
const ReelPrep=(()=>{
 const ready=new Set(),pending=new Set();
 const frame=()=>new Promise(resolve=>requestAnimationFrame(resolve));
 const poses=[105,665,860,1060,2011,2168,2215,2493,2615,3197,3285,3710,4050,4648,5570,5755,5804,5840,5917,5965];
 async function warm(s,id=s.s.units[s.s.actor].id){
  const key=id+'/'+s.el.width+'/'+s.el.height;
  if(ready.has(key)||pending.has(key)||typeof createImageBitmap!=='function')return false;
  const busy=()=>s.finished||s.playing||!s.h||document.hidden||!s.el.isConnected;
  if(busy())return false;
  pending.add(key);
  let cv;
  try{
   const keys=new Set([s.place,'effects',...s.s.units.flatMap(v=>[files[v.id],'move'+v.id]),...reelKeys(id)]);
   // Reuse only images belonging to this scene. Requests are scheduled by warmScene.
   if([...keys].some(k=>!atlases[k]?.src))return false;
   await Promise.all([...keys].map(k=>atlases[k].decode()));
   if(busy())return false;
   cv=document.createElement('canvas');
   cv.width=s.el.width;cv.height=s.el.height;
   const c=cv.getContext('2d',{alpha:false});
   const actor=s.s.actor,target=s.s.units.findIndex(u=>u.hp&&u.side!==s.s.units[actor].side);
   if(target<0)return false;
   const event={mode:'ult',actor,target,effects:[{i:target,loss:1,blocked:0}]};
   const a={id,total:7100,contact:5550,event,ult:true,basic:false,after:s.s};
   const scene=Object.assign(Object.create(s),{el:cv,c,playing:null});
   for(const t of poses){
    await frame();
    if(busy()||s.el.width!==cv.width||s.el.height!==cv.height)return false;
    c.setTransform(cv.width/1600,0,0,cv.height/s.h,0,0);
    a.t=t;
    if(t<5220)scene.film(a);
    else if(s.kind==='demo')scene.draw(performance.now(),a);
    else continue;
    // Let the browser submit the work instead of dropping a detached frame.
    // Avoid a costly canvas-to-CPU pixel copy.
    (await createImageBitmap(cv)).close();
   }
   ready.add(key);return true;
  }catch{
   // Warm-up is an optimization. Existing readiness checks remain authoritative.
   return false;
  }finally{
   pending.delete(key);
   if(cv){cv.width=1;cv.height=1}
  }
 }
 return {warm};
})();

;
'use strict';
// The native HUD and the stage use a single registration point under each
// character's feet. The two ranks trade breadth for height in portrait.
const Formation=(()=>{
 function slot(i,s,small=innerHeight>innerWidth,short=innerHeight<=730,H=1600*innerHeight/innerWidth){
  const u=s.units[i],size=s.units.length/2,j=i%size,d=u.side?-1:1;
  let x,y,h;
  if(size===4){
   if(small){
    x=[.371,.351,.126,.14][j];
    y=(short?[.613,.392,.589,.371]:[.641,.408,.611,.38])[j];
    h=Math.min([525,437,493,418][j],H*(j%2?.138:.154));
   }else{
    x=[.382,.282,.18,.083][j];y=[.711,.543,.726,.559][j];
    h=Math.min(316,H*.328)*[1,.875,1,.88][j];
   }
  }else{
   x=small?[.365,.24,.105][j]:[.335,.207,.095][j];
   y=small?[.605,short?.366:.398,.559][j]:[.711,.591,.734][j];
   h=small?[530,445,511][j]:Math.min(382,H*.36)*[1,.85,1.02][j];
  }
  return {x:u.side?1-x:x,y,h:h*(u.id===1?.87:u.id===4?1.045:1),j,d};
 }
 return {slot};
})();

;
'use strict';
// Character animation cells are registered at ground contact, not the image centre.
const files=["seo","haeon","isol","dk","jaein","yeoul","chaerin","miryeong","move0","move1","move2","move3","move4","move5","move6","move7","cut0","cut1","cut2","cut3","cut4","cut5","cut6","cut7","roof","alley","bridge","express","station","ward","clinic","effects","run0","roofdance","rest0","rest1","rest2","rest3","rest4","rest5","rest6","rest7","mood0","mood1","mood2","mood3","mood4","mood5","mood6","mood7","turn0h0","turn0h1","turn0h2","strike0h0","strike0h1","strike0h2","turn1h0","turn1h1","turn1h2","strike1h0","strike1h1","strike1h2","turn2h0","turn2h1","turn2h2","strike2h0","strike2h1","strike2h2","turn3h0","turn3h1","turn3h2","strike3h0","strike3h1","strike3h2","turn4h0","turn4h1","turn4h2","strike4h0","strike4h1","strike4h2","turn5h0","turn5h1","turn5h2","strike5h0","strike5h1","strike5h2","turn6h0","turn6h1","turn6h2","strike6h0","strike6h1","strike6h2","turn7h0","turn7h1","turn7h2","strike7h0","strike7h1","strike7h2","lab","record","meeting","thaw","firstcall","restrain","pencil"];
const atlases={},reduced={};
function artKey(key){
 const el=atlases[key];
 if(el.dataset.path)return el.dataset.path;
 let url;
 if(typeof STATIC_SITE!=='undefined')url=artPaths[key];
 else if(typeof ART_BUNDLE==='undefined')url='art/'+key+'.png';
 else{
  const data=ART_BUNDLE[key],comma=data.indexOf(','),raw=data.slice(comma+1);
  const bytes=typeof Uint8Array.fromBase64==='function'?Uint8Array.fromBase64(raw):decodePng(raw);
  url=URL.createObjectURL(new Blob([bytes],{type:data.slice(5,data.indexOf(';'))}));
  delete ART_BUNDLE[key];
 }
 el.dataset.path=url;return url;
}
for(const key of files){
 const img=atlases[key]=new Image();
 img.decoding='async';
 if(files.indexOf(key)<8)img.onload=()=>{
  const cv=document.createElement('canvas');cv.height=480;cv.width=Math.round(480*img.width/img.height);
  const g=cv.getContext('2d');g.imageSmoothingQuality='high';g.drawImage(img,0,0,cv.width,cv.height);reduced[key]=cv;
 };
 if(files.indexOf(key)<8||['alley','roof','station'].includes(key))document.documentElement.style.setProperty('--'+key,'url("'+artKey(key)+'")');
}
function ensureArt(key,priority='auto'){
 const im=atlases[key];
 if(!im)return;
 if(im.src&&(!im.complete||im.naturalWidth))return;
 im.fetchPriority=priority;im.src=artKey(key);
}
function readyArt(name){
 if(!name.startsWith('arena'))return;
 ensureArt('effects','low');
}
function reelKeys(id){
 return ['cut'+id,...['turn','strike'].flatMap(k=>[0,1,2].map(j=>k+id+'h'+j)),...[['bridge','run0'],['roof'],['station','alley','roof','cut0'],['express','station'],['bridge'],['station'],['roof'],['ward','clinic']][id]];
}
const loadedCuts=[];
function retainCut(id){
 const idx=loadedCuts.indexOf(id);
 if(idx>=0)loadedCuts.splice(idx,1);
 loadedCuts.push(id);
 while(loadedCuts.length>2){
  const old=loadedCuts.shift();
  for(const tag of ['turn','strike'])for(let strip=0;strip<3;strip++){
   const el=atlases[tag+old+'h'+strip];
   el.removeAttribute('src');
  }
 }
}
function locationArt(s,kind){
 return kind==='field'?'alley':s.patrol?(s.level>=7?'station':s.level>=4?'roof':'alley'):'roof';
}
function warmScene(s,kind){
 const ids=[...new Set(s.units.map(v=>v.id))];
 ensureArt(locationArt(s,kind),'high');
 for(const id of ids){ensureArt(files[id],'high');ensureArt('move'+id)}
 // Limit the heavier full-screen sheets to the visible cast. Warm up the
 // current ultimate on entering the turn, before input is committed.
 const actor=s.units[s.actor]?.id;
 if(actor!=null&&(kind!=='battle'||s.units[s.actor].energy>=1)){
  retainCut(actor);
  for(const k of reelKeys(actor))ensureArt(k,'low');
 }
}
function decodePng(encoded){
 const raw=atob(encoded),bytes=new Uint8Array(raw.length);
 for(let n=0;n<raw.length;n++)bytes[n]=raw.charCodeAt(n);
 return bytes;
}
const cels=[
 [[8,30,448,440],[470,22,466,444],[944,82,590,382],[22,473,440,510],[468,513,455,491],[1010,520,470,480]],
 [[28,9,420,449],[515,0,470,467],[1018,0,518,470],[80,470,350,550],[525,516,401,502],[1038,502,498,515]],
 [[8,18,470,477],[533,0,460,492],[1029,0,507,495],[25,508,420,512],[500,507,519,513],[1040,522,467,498]],
 [[0,5,462,470],[471,0,463,469],[940,38,596,430],[53,447,326,575],[470,494,524,526],[1048,511,443,509]],
 [[32,73,389,399],[495,60,440,408],[941,94,581,363],[32,477,401,522],[1047,488,390,517],[493,614,428,388]],
 [[13,83,432,376],[506,33,444,436],[997,47,521,416],[44,464,407,549],[1012,471,386,539],[495,607,449,399]],
 [[105,48,302,425],[530,54,429,412],[1010,63,472,404],[107,513,334,481],[531,555,449,429],[1065,544,402,443]],
 [[13,39,436,426],[523,24,436,450],[1005,56,518,418],[59,495,329,504],[534,519,465,480],[1072,541,408,455]]
];
const tints=['#ff6733','#ffb92c','#36ebff','#bd80ff','#ff4561','#cbf449','#4ccfff','#ff4f93'];
const lines=["다신… 그 이름 못 지워!","어라? 아직도 전원이 들어와?","이 빗소리… 누가 기억하죠?","승객 여러분, 종착역입니다!","이송 중지! 여기서 멈춰요!","잘 들어. 이게 네 목소리야.","시야 확보! 내가 먼저 내려갈게!","쉿… 이제 불을 끌 시간이에요."];
const battleCalls=[["거기예요!","길을 열게요!","지금이에요!"],["찌릿!","따끔할걸?","어라, 꺼졌네?"],["찾았어요.","하나 더 겹쳐요.","기억나요?"],["비켜요!","제 뒤로 오세요!","안전선 안으로!"],["거기까지!","이송은 보류해요!","한 발 물러서요!"],["들리지?","숨 한 번 고르고.","다시, 같이."],["나 먼저!","고도 올릴게!","꽉 잡아!"],["조용히.","꿈을 꿨나요?","눈 감아요."]];
const clamp=x=>Math.min(1,Math.max(0,x)),smooth=x=>clamp(x)**2*(3-2*clamp(x)),lerp=(a,b,t)=>a+(b-a)*t;
const ramp=(t,a,b)=>smooth((t-a)/(b-a));
const fract=n=>n-Math.floor(n),noise=n=>fract(Math.sin(n*184.17)*92345.63);
let show=null;
function attachScene(s,kind='battle'){
 const node=$('#action');
 if(!node)return;
 const scene=show=new Direction(node,s,kind),prior=cleanup;
 cleanup=()=>{scene.end();prior()};
 return scene;
}
class Direction{
 constructor(node,state,kind){
  this.el=node;this.c=node.getContext('2d',{alpha:false});this.s=state;this.kind=kind;this.place=locationArt(state,kind);warmScene(state,kind);
  this.playing=null;this.last=0;this.frame=this.frame.bind(this);this.frame(performance.now());
  const u=this.s.units[this.s.actor];
  if(kind==='demo'&&!loopDemo||kind==='field'||this.s.patrol&&u?.energy>=1&&!u.side){
   requestAnimationFrame(()=>{if(!this.finished&&this.s===state&&!this.playing&&u)void ReelPrep.warm(this)});
  }
 }
 end(){this.finished=true;cancelAnimationFrame(this.raf)}
 play(event,after,done){
  if(this.playing)return;
  const id=this.s.units[event.actor].id,ult=event.mode==='ult',basic=event.mode==='hit',skip=event.mode==='skip';
  const guard=event.mode==='guard';
  if(ult)retainCut(id);
  const keys=Array.from(new Set([this.place,'effects',...this.s.units.flatMap(v=>[files[v.id],'move'+v.id]),...(ult?reelKeys(id):[])]));
  keys.forEach(k=>ensureArt(k,'high'));
  this.playing={event,id,after,done,ult,basic,guard,skip,keys,t:0,contact:skip?82:guard?232:ult?5550:basic?480:720,total:skip?840:guard?1050:ult?7100:basic?1190:1720};
  game.classList.add('rolling');this.last=performance.now();this.paused=false;
 }
 frame(now){
  if(this.finished)return;
  this.raf=requestAnimationFrame(this.frame);
  let a=this.playing;
  if(this.paused||document.hidden||dialog.open&&this.kind==='field'){this.last=now;return}
  if(!a&&now-this.last<32)return;
  if(a&&!a.ready){
   if(a.keys.some(k=>!atlases[k]?.complete)&&now-(a.loadSince??=now)<6000){
    this.last=now;
    if(now-a.loadSince>230)game.classList.add('loadingAction');
    return;
   }
   a.ready=true;game.classList.remove('loadingAction');
  }
  let dt=Math.min(85,Math.max(0,now-this.last));this.last=now;
  const w=this.el.clientWidth,h=this.el.clientHeight;
  if(!w||!h)return;
  const res=Math.min(devicePixelRatio,2560/w,1800/h,Math.sqrt(3950000/(w*h)));
  if(this.el.width!==Math.round(w*res)||this.el.height!==Math.round(h*res)){
   this.el.width=Math.round(w*res);this.el.height=Math.round(h*res);
  }
  this.c.imageSmoothingQuality='medium';
  this.w=1600;this.h=1600*h/w;this.small=h>w;this.c.setTransform(this.el.width/1600,0,0,this.el.height/this.h,0,0);
  if(a){
   const before=a.t;a.t+=dt;
   const cue=x=>before<x&&a.t>=x;
   const side=this.s.units[a.event.actor].side;
   if(cue(1)){
    if(a.skip){if(this.s.units[a.event.actor].stun)playFX('tick',.8)}
    else if(!a.guard){
     combatSound(a,false,side);
     if(!a.ult&&this.kind!=='field')battleCall(a,this.kind==='demo');
    }
   }
   if(a.ult&&cue(900))voiceLine(lines[a.id]);
   if(cue(a.contact)&&!a.skip){
    if(a.guard)playFX('guard');
    else combatSound(a,true,side);
    if(a.event.effects.some(f=>f.crit))playFX('crit',.85);
   }
   if(cue(a.total-385)&&a.event.effects.some(f=>f.burn))playFX('tick',.8);
   if(a.t>=a.total){
    this.playing=null;this.s=a.after;game.classList.remove('rolling');a.done?.();return;
   }
  }
  if(a?.ult&&a.t>=600&&a.t<5220)this.film(a);
  else if(a?.skip||a?.guard)this.pass(now,a);
  else this.draw(now,a);
 }
 // World positions and sizes in a constant-width coordinate system.
 position(i){
  const u=this.s.units[i],D=this.kind==='battle',dir=u.side?-1:1;
  const shape=D?Formation.slot(i,this.s,this.small,this.el.clientHeight<=730,this.h):{
   x:u.side?.74:.26,y:.685,h:Math.min(this.h*.405,585)*(u.id===1?.87:u.id===4?1.045:1)
  };
  return {x:shape.x*1600,y:shape.y*this.h,h:shape.h,id:u.id,dir,frame:-1,lift:0,alpha:1};
 }
 draw(now,a){
  const c=this.c,H=this.h,field=this.kind==='field',s=this.s;
  const poses=s.units.map((v,i)=>this.position(i));
  const real=a,clock=a?a.t-a.contact:0;
  if(a&&clock>=0){
   // Hold the accent pose, but keep debris, light and audio on the realtime
   // clock. Recover that time before the next turn opens.
   const hold=(a.ult?118:a.basic?42:69)*(a.event.effects.some(v=>v.crit)?1.15:1);
   const debt=Math.min(clock,hold)*(1-ramp(clock,hold,a.total-a.contact-130));
   a={...a,t:a.t-debt};
  }
  let zoom=1,focus=800,k=0,t=0,r=0,p,targets=[],strength=0,col;
  if(a){
   const {event:e,id,contact,total,ult,basic}=a;
   p=poses[e.actor];col=tints[id];t=a.t;r=t-contact;
   const d=p.dir,support=(id===3||id===5)&&!basic&&!ult,area=support||(!basic&&[2,3,5].includes(id))||ult&&id===7;
   k=ramp(t,0,270)*(1-ramp(t,total-375,total-30));
   strength=(basic?1:ult?2:1.45);
   targets=e.effects.filter(f=>f.loss!==undefined&&!f.burn);
   const single=poses[targets[0]?.i],victim=single&&!area;
   const driver=ult?5220:0,phase=clamp((t-driver)/(contact-driver));
   const aimY=H*(this.small?.607:.724);
   const size=this.small?(area?590:id===7||id===2?624:653):Math.min(465,H*(basic?.4:.376));
   const reach=size*[basic?.55:.523,basic?.436:.548,1.21,.53,basic?.88:1,1.10,basic?.75:.61,basic?.99:1.14][id];
   const centre=800;
   // Reblock singles so the contact point doesn't jump with the lineup.
   if(area&&this.kind==='demo'&&single){
    single.x=lerp(single.x,centre+d*309,k);
    single.y=lerp(single.y,aimY,k);
    single.h=lerp(single.h,size*(single.id===1?.88:1),k);
   }
   if(victim){
    single.x=lerp(single.x,centre+d*reach*.49,k);
    single.y=lerp(single.y,aimY,k);
    single.h=lerp(single.h,size*(single.id===1?.88:single.id===4?1.045:1),k);
   }
   const near=area?centre-d*(support?140:310):centre-d*reach*(id===1?.39:.54);
   const startX=lerp(p.x,centre-d*(this.small?393:area?450:476),k);
   p.rest=[p.x,p.y];
   p.y=lerp(p.y,aimY,k);
   p.h=lerp(p.h,size*(id===1?.88:1),k);
   p.x=0;
   Acting.beat(a,p,size,startX);
   p.x+=lerp(startX,near,p.travel||0);
   if(r>=0)for(const f of targets){
    const v=poses[f.i];
    Acting.knock(v,d,r,total-contact,strength,f.loss);
    if(!a.after.units[f.i].hp)v.alpha=1-ramp(r,160,total-contact-60);
   }
   poses.forEach((v,i)=>{
    if(!field&&i!==e.actor&&!e.effects.some(f=>f.i===i))v.alpha=1-k*(area?.65:.93);
   });
   const kick=strength*.035*ramp(r,-60,38)*(1-ramp(r,38,240));
   if(this.small){
    // Hold the camera near the leading hand. Open up again on the way back
    // so the hem and the struck figure do not cross opposite edges together.
    const rush=ramp(phase,.22,.8)*(1-ramp(r,66,basic?290:458));
    const nearShot=[.245,.24,.064,.21,.155,.09,.22,.114][id];
    zoom=1+k*(area?.014:.034+nearShot*rush)+kick*.56;
    focus=800+d*k*((area?3:-19)*(1-phase)+34*ramp(r,0,130)*(1-ramp(r,157,360)));
   }else{
    zoom=1+k*(area?.07:.225)+kick;
    focus=lerp(800,area?800:800-d*92*(1-phase),k);
   }
  }
  const hurt=targets.length||field,heavy=targets.some(f=>f.crit);
  const shake=clock>=0&&a&&hurt?Math.exp(-clock/125)*strength*(heavy?13:9):0;
  c.save();c.translate(800+Math.sin(clock*.119)*shake,H*.565+Math.cos(clock*.153)*shake*.54);c.scale(zoom,zoom);c.translate(-focus,-H*.565);
  this.backdrop(now,field,zoom,k);
  if(a&&hurt)Impact.behind(this,real,poses,targets,clock);
  const order=poses.map((_,i)=>i).sort((i,j)=>poses[i].y-poses[j].y);
  if(a)order.push(...order.splice(order.indexOf(a.event.actor),1));
  poses.forEach(v=>v.clock=now);
  for(const i of order){
   const v=poses[i],u=s.units[i];
   if(!u.hp)continue;
   const active=(!a&&s.result===null&&i===s.actor),targeted=!a&&$('#f'+i)?.classList.contains('marked');
   
   c.save();c.globalAlpha=v.alpha;
   this.shadow(v,active,targeted,now);
   if(a&&i===a.event.actor&&v.frame===1){
    const trail=v.dir*v.h*(r>0?-.135:.18);
    for(let j=3;j>0;j--){
     c.globalAlpha=(r>0?.122:.222)/j;
     this.sprite({...v,x:v.x-trail*j,lift:v.lift*(1-.17*j),ghost:true});
    }
    c.globalAlpha=v.alpha;
   }
   this.sprite(v);
   if(u.shield)this.shield(v,now,.33);
   if(!a&&v.id===2)this.orbit(v,now,.29);
   if(!a)Impact.condition(this,v,u,now);
   c.restore();
  }
  if(field)this.tether?.(now,a,poses);
  if(a){
   Acting.approachFX(this,p,a,poses,targets);
   const f=clamp(1+r/(a.basic?220:395));
   if(r<0&&f>0){
    const color=tints[p.id];this.charge(p,f,color,strength);
    if(p.id===2)this.orbit(p,now,f);
    if(p.id===3&&a.ult)this.rail(p,f);
   }
   if(clock>=0){
    if(a.ult&&a.id===3)this.rail(p,1+clock/620);
    for(const fx of a.event.effects){
     if(fx.burn)continue;
     const v=poses[fx.i];
     if(fx.shield!==undefined){
      if(a.id===5)Impact.clean(this,v,clock);
      this.shield(v,now,1-ramp(clock,310,670));
     }else{
      const q=clock/(a.ult?1.32:1);
      if(q<790){
       c.save();
       c.globalAlpha=1-.81*ramp(q,28,90)*(1-ramp(q,130,208));
       this.burst(v,q,p.dir,a.id,strength*(fx.crit?1.16:1),a.ult);
       c.restore();
      }
     }
    }
   }
   Impact.finish(this,real,poses,targets,clock);
  }
  c.restore();
  if(a){
   if(a.ult)Reel.edge(this,real);
   this.bars(a,k);
  }
 }
 backdrop(now,field,zoom,k){
  const c=this.c,H=this.h,img=atlases[this.place];
  c.fillStyle='#101525';c.fillRect(-600,-H,2800,H*3);
  let w=Math.max(1620,H*1.54),h=w*.5625;
  const anchor=this.kind!=='battle'?.614:this.small?.376:.56;
  const offY=H*(this.small?lerp(anchor,.535,k):anchor)-h*.724;
  c.save();c.translate(800,H*.55);c.scale(1/zoom**.52,1/zoom**.52);c.translate(-800,-H*.55);
  if(img.naturalWidth){
   c.drawImage(img,(1600-w)/2,offY,w,h);
   c.drawImage(img,0,img.naturalHeight-60,img.naturalWidth,60,(1600-w)/2,offY+h-1,w,H);
  }
  if(this.place==='roof'){
   c.save();c.translate(800-w/2,offY);c.scale(w/1672,h/941);
   const x=1690-(now*.067)%1700;
   c.beginPath();c.rect(912,260,760,218);c.clip();
   c.translate(x,465-(x-907)*.114);c.rotate(-.113);c.globalAlpha=clamp((x-669)/560)*.69;
   for(let j=0;j<6;j++){
    c.fillStyle='#343657';c.fillRect(j*95,-19,93,18);
    c.fillStyle='#ffd699';for(let m=0;m<9;m++)c.fillRect(j*95+5+m*10,-15,6,7);
   }
   this.glow(2,-9,19,'#ffcca5');c.restore();
  }
  c.restore();
  const grad=c.createLinearGradient(0,0,0,H);
  grad.addColorStop(0,'#050c1b99');grad.addColorStop(.28,'#07102b08');grad.addColorStop(.56,'#08122432');grad.addColorStop(.74,'#06092165');grad.addColorStop(.98,'#030716');
  c.fillStyle=grad;c.fillRect(-200,-100,2100,H+240);
  if(k){c.fillStyle='rgba(4,6,25,'+k*.58+')';c.fillRect(-200,-100,2100,H+240)}
  if(config.rain){
   c.strokeStyle='#b9ddff44';c.lineWidth=1;
   for(let i=0;i<45;i++){
    let t=fract(now*.0013+i*.38);
    c.globalAlpha=(1-t)*.6;c.beginPath();c.ellipse(noise(i)*1600,H*(.63+.2*noise(i+44)),2+t*23,t*3.1,0,0,Math.PI*2);c.stroke();
   }c.globalAlpha=1;
  }
 }
 shadow(v,on,aim,now){
  const c=this.c,x=v.x,y=v.y,w=v.h*.36;
  c.save();c.translate(x,y);c.scale(1,.17);
  const g=c.createRadialGradient(0,0,1,0,0,w*1.4);g.addColorStop(0,'#050619ee');g.addColorStop(1,'#05061900');
  c.fillStyle=g;c.fillRect(-w*1.5,-w*1.5,w*3,w*3);
  if(on||aim){
   c.strokeStyle=on?'#82edff':'#ff8263';c.lineWidth=5;c.beginPath();c.arc(0,0,w*.92,0,Math.PI*2);c.stroke();
   c.lineWidth=2;c.setLineDash([25,8]);c.lineDashOffset=-now*.1;c.beginPath();c.arc(0,0,w,0,Math.PI*2);c.stroke();
  }
  c.restore();
 }
 sprite(v){
  const c=this.c,id=v.id,fr=v.frame,im=atlases[fr<0?files[id]:'move'+id];
  if(!im.naturalWidth)return;
  const low=fr<0&&v.h*this.el.width/1600<435&&reduced[files[id]];
  let crop=fr<0?[0,0,low?low.width:im.naturalWidth,low?low.height:im.naturalHeight]:cels[id][fr];
  // Keep the red baton and rear boot on their own exposure in the sheet.
  if(id===3&&fr===0)crop=[0,5,462,454];
  const h=v.h*(fr<0?1:[[.74,.72,.62,1,.78,.82],[.8,.84,.83,1,.84,.88],[.86,.9,.95,1,.92,.91],[.89,.88,.8,1.13,1,.94],[.77,.80,.71,1.02,1,.75],[.70,.81,.78,1.02,1,.74],[.74,.75,.76,1,.81,.88],[.74,.81,.835,1.02,.95,.88]][id][fr]);
  const w=h*crop[2]/crop[3];
  c.save();c.translate(v.x,v.y-v.lift);c.scale(v.dir,1);
  const dx=-w*(fr>=0?.5:[.564,.518,.562,.554,.406,.512,.585,.607][id]);
  const floor=fr<0?[.005,.013,.006,.006,.004,.003,.005,.006][id]:[[15,14,19,16,11,12],[5,8,10,7,12,8],[11,14,10,8,9,10],[0,5,7,10,8,20],[4,4,4,4,4,4],[4,4,4,4,4,4],[4,44,4,4,4,5],[4,4,4,4,4,4]][id][fr]/crop[3];
  const layer=mirror=>{
   c.save();c.rotate(v.angle||0);c.translate(0,h*floor);
   if(id===3&&fr===3){
    c.beginPath();c.moveTo(dx,-h*.966);c.lineTo(dx+w*.343,-h*.966);
    c.lineTo(dx+w*.343,-h);c.lineTo(dx+w,-h);c.lineTo(dx+w,0);c.lineTo(dx,0);
    c.closePath();c.clip();
   }
   if(!mirror&&fr<0&&v.clock!=null)Acting.idle(this,v,im,w,h,dx);
   else if((!mirror||id>=6)&&fr>=0&&v.elbow!=null)Acting.strike(c,v,im,crop,w,h,dx);
   else c.drawImage(low||im,...crop,dx,-h,w,h);
   c.restore();
  };
  layer(false);
  if(!v.ghost&&v.lift<v.h*.5){
   c.translate(0,v.lift*1.53);c.scale(1,-.53);
   c.globalAlpha*=.135*(1-clamp(v.lift/(v.h*.5)));
   layer(true);
  }
  c.restore();
 }

 glow(x,y,r,col){
  const c=this.c,g=c.createRadialGradient(x,y,0,x,y,r);
  g.addColorStop(0,'#ffffffe0');g.addColorStop(.19,col+'bb');g.addColorStop(1,col+'00');c.fillStyle=g;
  c.fillRect(x-r,y-r,2*r,2*r);
 }
 shield(v,t,amount){
  const c=this.c;c.save();c.translate(v.x,v.y-v.h*.47);c.globalCompositeOperation='lighter';c.globalAlpha*=amount;
  for(let i=0;i<3;i++){
   c.lineWidth=i===1?5:1.7;c.strokeStyle=i===1?'#b784ff':'#abeaff';
   c.beginPath();
   for(let j=0;j<=6;j++){
    const a=j*Math.PI/3+t*.0003*(i-1);
    c.lineTo(Math.sin(a)*v.h*(.38+.035*i),Math.cos(a)*v.h*(.56+.035*i));
   }c.stroke();
  }
  c.restore();
 }
 orbit(v,t,power){
  const c=this.c;c.save();c.translate(v.x,v.y-v.h*.52);c.globalCompositeOperation='lighter';
  for(let i=0;i<7;i++){
   let a=t*.002+i*.8976;
   c.save();c.translate(Math.sin(a)*v.h*.53,Math.cos(a)*v.h*.19);c.rotate(-.12+Math.cos(a)*.45);
   c.globalAlpha=power*(.68+.32*Math.cos(a));
   c.fillStyle='#29bdecaa';c.fillRect(-12,-20,24,40);
   c.lineWidth=2;c.strokeStyle='#81eeff';c.strokeRect(-12,-20,24,40);c.fillStyle='white';c.fillRect(-9,11,17,3);c.restore();
  }c.restore();
 }
 charge(v,t,col,strength){
  const c=this.c;c.save();c.translate(v.x,v.y-v.lift-v.h*.44);c.globalCompositeOperation='lighter';
  for(let j=0;j<32;j++){
   const a=61*j+t,r=(1-fract(t+j*.23))*v.h;
   c.globalAlpha=t*.82;c.rotate(a);c.fillStyle=col;c.fillRect(r,0,4+36*noise(j),2.3);c.rotate(-a);
  }
  this.glow(0,0,t*110*strength+1,col);c.restore();
 }
 rail(p,t){SweepCinema.rail(this,p,t)}
 arc(col,angle,r,width,t){
  const c=this.c;c.save();c.rotate(angle);c.scale(r,r);
  c.globalAlpha*=1-ramp(t,.12,1);c.fillStyle=col;c.beginPath();
  c.moveTo(-1,.39);c.quadraticCurveTo(0,-.43,1,-.26);c.quadraticCurveTo(-.14,-.29+width,-1,.39);c.fill();
  c.restore();
 }
 bolt(x,y,dx,dy,col,t,n){
  const c=this.c;c.save();c.translate(x,y);c.beginPath();c.moveTo(0,0);
  for(let i=1;i<12;i++){
   const q=i/12,j=(noise(n+i+Math.floor(t*.025)*.4)-.5)*.16;
   c.lineTo(dx*q+dy*j,dy*q-dx*j);
  }
  c.lineTo(dx,dy);
  c.strokeStyle=col;c.lineWidth=10;c.stroke();c.strokeStyle='white';c.lineWidth=3;c.stroke();
  c.restore();
 }
 burst(v,r,dir,id,power,ult){Impact.burst(this,v,r,dir,id,power,ult)}
 sparks(age,col,power){
  const c=this.c;
  for(let j=0;j<52;j++){
   const a=j*7.7,v=power*(130+noise(j)*885),vx=Math.cos(a)*v,vy=Math.sin(a)*v-338;
   const px=vx*age,py=vy*age+age*age*774;
   c.beginPath();c.moveTo(px,py);c.lineTo(px-vx*.036,py-(vy+age*1548)*.036);
   c.lineWidth=j%5===1?3.4:1.65;c.strokeStyle=j%4?col:'white';c.stroke();
  }
 }
 pass(now,a){
  this.draw(now,null);Impact.response(this,a,now);
 }
 bars(a,k){
  const c=this.c,H=this.h;
  c.fillStyle='#030511';c.fillRect(0,0,1600,H*.083*k);c.fillRect(0,H-H*.083*k,1600,H*.083*k);
  c.save();c.fillStyle='white';c.textAlign='center';c.font='700 '+(this.small?60:27)+'px Pretendard';
  c.fillText(actionName(this.s,a.event),800,H*.96);
  if(a.bark){
   c.fillStyle=tints[a.id];c.textAlign='left';c.font='650 '+(this.small?46:23)+'px Pretendard';
   c.fillText(people[a.id].name+'　“'+a.bark+'”',60,H*.957);
  }
  c.restore();
 }
 film(a){Reel.draw(this,a)}
}


;
'use strict';
// Rest portraits use 512 × 768 art coordinates. Parts are cut once at source
// resolution, then moved as rigid layers. A joint has a small hidden overlap.
// Nothing in the idle loop rescales the illustration or reads back its pixels.
const LoungeMotion=(()=>{
 const turn=(c,[x,y],a)=>{c.translate(x,y);c.rotate(a);c.translate(-x,-y)};
 const fade=(x,a,b)=>{x=Math.max(0,Math.min(1,(x-a)/(b-a)));return x*x*(3-2*x)};
 const config=[
  {pace:2.05,cycle:5.73,blink:4.43,
   waist:[346,250],belt:[0,289,249,286,298,273,356,256,387,248,438,247,512,248],
   neck:[307,128],chin:[0,158,213,156,259,154,289,128,310,128,347,121,354,106,408,89,512,101],
   hair:[268,158,.019,0,0,223,0,254,52,256,76,283,123,279,150,236,186,194,193,133,165,88,162,0,158],
   hem:[223,407,.013,0,418,118,394,184,379,227,374,259,381,270,418,237,498,217,566,186,631,143,735,96,752,0,752],
   hand:[370,127,.021,355,87,409,81,435,186,409,184,389,148,368,137,367,118],
   eyes:[[312,92.8,10.6,4.6,-.36,'#ebc4c1'],[347.8,79.5,8.3,4.7,-.48,'#f3cec9']]
  },
  {pace:2.86,cycle:4.37,blink:3.34,
   waist:[295,367],belt:[0,355,146,359,270,376,315,377,377,364,512,348],
   neck:[295,144],chin:[0,128,191,127,241,118,277,137,312,144,332,141,355,159,392,139,512,140],
   hair:[219,56,.076,0,0,215,0,219,34,213,54,214,78,201,112,172,123,136,172,0,184],
   hem:[203,515,.061,119,483,137,479,163,477,183,480,207,490,198,525,213,542,202,585,130,621,113,566],
   hand:[396,186,.081,375,162,373,89,493,85,490,190,418,181,407,188,399,180],
   eyes:[[329,91,7.8,10.6,.22,'#f8d7c7']]
  },
  {pace:1.86,cycle:6.08,blink:4.75,
   waist:[323,293],belt:[0,280,209,276,265,284,310,293,366,290,430,290,512,276],
   neck:[287,151],chin:[0,122,212,126,253,118,268,133,282,143,299,151,340,158,380,124,512,117],
   hair:[237,52,.026,0,0,227,0,246,34,230,55,224,97,232,157,194,218,166,249,172,301,179,322,132,365,92,395,0,402],
   hem:[223,347,.022,0,403,130,397,164,332,209,303,244,328,223,355,211,391,166,415,109,464,97,545,93,644,0,644],
   hand:[388,282,.062,370,267,367,140,446,123,457,223,414,279,399,280,390,303,376,304],
   eyes:[[287,113.6,10.7,4.3,-.19,'#f9d8d1'],[317.9,106.2,6.9,4.2,-.51,'#f2ccc7']]
  },
  {pace:1.77,cycle:6.71,blink:5.41,
   waist:[324,252],belt:[0,283,209,277,255,264,296,252,347,245,389,249,512,250],
   neck:[299,122],chin:[0,136,228,128,264,124,291,116,316,119,316,104,343,88,380,84,512,87],
   hair:[270,56,.03,131,0,264,0,283,35,271,62,247,88,260,121,236,126,191,134,117,133],
   hem:[202,503,.013,0,353,113,370,173,389,163,451,148,476,206,501,155,549,73,648,0,655],
   eyes:[[281.1,81,10.4,4.3,-.31,'#ebc4bf'],[319.7,68,9.1,4.2,-.43,'#f5d1c9']]
  },
  {pace:2.12,cycle:4.96,blink:4.79,
   waist:[308,254],belt:[0,243,131,248,210,244,251,239,303,239,345,236,387,247,512,251],
   neck:[262,126],chin:[0,124,209,121,244,116,268,123,300,136,359,139,512,156],
   hair:[239,56,.038,120,0,250,0,253,34,226,64,240,104,240,118,177,119,128,104],
   hem:[132,520,.018,0,406,65,416,90,448,110,480,146,522,134,670,0,673],
   prop:[395,110,.155,367,113,390,111,399,108,410,117,407,153,400,173,361,181,354,146],
   hand:[386,223,.064,358,94,390,54,466,52,465,211,422,232,390,224,375,208,378,181,365,170],
   eyes:[[288.7,62,10.1,3.7,.41,'#e8bfb6']]
  },
  {pace:2.44,cycle:4.11,blink:3.19,
   waist:[322,282],belt:[0,295,144,300,227,268,294,274,347,281,396,295,512,284],
   neck:[292,134],chin:[0,91,180,97,217,126,243,133,282,130,303,136,323,145,354,136,381,83,512,79],
   hem:[154,387,.032,0,317,62,315,126,305,161,329,171,363,131,407,95,452,0,518],
   hand:[398,179,.052,346,90,399,64,449,105,427,167,412,181,391,176,387,145,369,139],
   eyes:[[314.7,77.8,10.1,3.5,.4,'#f3c6cc']]
  },
  {pace:2.26,cycle:4.65,blink:3.73,
   waist:[339,272],belt:[0,262,134,266,225,266,290,262,340,274,385,283,512,291],
   neck:[302,125],chin:[0,140,224,145,264,131,284,121,312,124,337,137,387,112,431,79,512,78],
   hair:[262,54,.036,0,0,243,0,279,16,270,43,268,78,281,110,275,125,242,139,182,164,130,191,77,210,70,255,0,259],
   hem:[195,452,.035,0,422,99,417,143,398,212,395,231,432,204,467,183,510,110,596,49,679,0,673],
   hand:[413,151,.078,393,132,404,100,425,26,445,0,512,0,512,168,428,177,402,162],
   eyes:[[314.4,73.5,10.3,3.8,.32,'#f4c8b5'],[340.8,82.8,6.6,3.5,.42,'#efbfae']]
  },
  {pace:1.84,cycle:6.09,blink:5.32,
   waist:[317,281],belt:[0,289,208,285,255,287,294,293,353,278,399,277,512,289],
   neck:[300,147],chin:[0,152,229,152,268,145,292,145,314,149,332,152,388,164,512,166],
   hair:[241,67,.024,0,0,264,0,257,44,243,93,259,133,252,151,231,171,221,236,213,266,168,282,105,312,79,346,78,376,0,387],
   hem:[113,671,.022,0,639,60,598,119,602,136,653,125,748,113,766,0,766],
   prop:[442,146,.175,427,148,440,142,447,147,467,184,486,240,473,276,431,275,429,232,418,197],
   hand:[398,215,.049,372,120,403,85,505,108,501,213,436,242,420,212,411,216,395,206,389,202],
   eyes:[[319,93.4,10.8,3.8,.43,'#edbfc0']]
  }
 ];
 const ctx=(x,y,w,h)=>{
  const cv=document.createElement('canvas');
  cv.width=w*2;cv.height=h*2;
  const c=cv.getContext('2d');c.setTransform(2,0,0,2,-2*x,-2*y);
  return {x,y,w,h,cv,c};
 };
 function draw(c,part){
  c.drawImage(part.cv,part.x,part.y,part.w,part.h);
 }
 function split(base,data,pad=3,wide=false){
  const [px,py,,...coords]=data;
  const clip=new Path2D(),xs=[],ys=[];
  for(let i=0;i<coords.length;i+=2){
   const x=coords[i],y=coords[i+1];
   if(i===0)clip.moveTo(x,y);else clip.lineTo(x,y);
   xs.push(x);ys.push(y);
  }
  clip.closePath();
  const x=Math.min(...xs),y=Math.min(...ys);
  const part=ctx(x,y,Math.max(...xs)-x,Math.max(...ys)-y);
  part.c.save();part.c.clip(clip);draw(part.c,base);part.c.restore();
  const c=base.c;
  // Keep only the edge under the fold. A detached wrist or metal chain has
  // no hidden surface beyond its hinge.
  const edge=ctx(x,y,part.w,part.h);
  edge.c.lineWidth=(wide?pad:Math.max(pad,5))*2;
  edge.c.stroke(clip);edge.c.globalCompositeOperation='source-in';
  draw(edge.c,part);
  if(!wide){
   // Erode the lip at transparent boundaries. A moving outline must
   // not leave a second stationary silhouette behind it.
   edge.c.globalCompositeOperation='destination-in';
   for(const [ox,oy] of [[3,0],[-3,0],[0,3],[0,-3]]){
    edge.c.drawImage(base.cv,base.x+ox,base.y+oy,base.w,base.h);
   }
   edge.c.globalCompositeOperation='source-over';
   edge.c.beginPath();edge.c.arc(px,py,15,0,Math.PI*2);edge.c.clip();
   edge.c.globalCompositeOperation='source-over';
   edge.c.drawImage(part.cv,part.x,part.y,part.w,part.h);
  }
  c.save();c.globalCompositeOperation='destination-out';c.fill(clip);c.restore();
  draw(c,edge);edge.cv.width=1;
  return part;
 }
 let cache=null;
 function build(im,id){
  if(cache)for(const p of Object.values(cache.parts))if(p?.cv)p.cv.width=1;
  const r=config[id],root=ctx(0,0,512,768);
  root.c.drawImage(im,0,0,512,768);
  const parts={root};
  for(const key of ['prop','hand','hair','hem']){
   if(r[key])parts[key]=split(root,r[key],key==='prop'?1:key==='hem'?5:4);
  }
  parts.head=split(root,[...r.neck,0,...r.chin,512,0,0,0],3,true);
  parts.coat=split(root,[...r.waist,0,...r.belt,512,0,0,0],4,true);
  cache={im,id,parts};
  return parts;
 } function blink(c,[x,y,w,h,rotation,color],amount,id){
  if(amount<.038)return;
  c.save();c.translate(x,y);c.rotate(rotation);
  const close=fade(amount,.07,.77),smile=id===1||id===5;
  const bright=id===1;
  // Soft light across a fitted lid. The far eye is narrower under the bangs.
  const shade=c.createLinearGradient(0,-h*1.34,0,h*1.17);
  shade.addColorStop(0,bright?'#d9a691':'#cc9398');
  shade.addColorStop(.38,color);shade.addColorStop(1,color);
  c.fillStyle=shade;
  c.beginPath();
  if(bright){
   c.moveTo(-7.7,4.1);c.bezierCurveTo(-9.3,-5.7,-4.6,-13.6,3.7,-13.3);
   c.quadraticCurveTo(9.4,-11.2,7.9,2);
   c.quadraticCurveTo(8,9,2.6,11);
   c.quadraticCurveTo(-5.2,12,-7.7,4.1);
  }else{
   c.moveTo(-w*1.12,-h*.18);
   c.bezierCurveTo(-w*.52,-h*1.69,w*.67,-h*1.53,w*1.088,-h*.17);
   c.bezierCurveTo(w*.78,h*1.38,-w*.56,h*1.53,-w*1.12,-h*.18);
  }
  c.closePath();
  c.save();c.globalAlpha*=Math.min(1,close*1.36);
  c.fill();c.restore();
  const down=h*(-.92+close*(smile?.59:1.35));
  c.globalAlpha*=close;
  c.fillStyle='#2b1924';
  if(bright)c.rotate(-.29);
  const edge=h*(smile?.21:-.11);
  const lash=bright?5.44:2.74;
  c.beginPath();c.moveTo(-w*1.06,edge-.39);
  c.quadraticCurveTo(.07*w,down*1.7-lash*.43,w*1.08,edge-.19);
  c.quadraticCurveTo(.04*w,down*1.64+lash*.72,-w*.89,edge+.41);c.closePath();c.fill();
  if(x>322||id===4||id===5||id===7||id===6||id===2&&x>300){
   c.save();
   const toward=(x<322||id===6&&x<330)?-1:1;
   c.scale(toward,1);
   c.beginPath();c.moveTo(.67*w,down*.31);c.lineTo(w*1.31,edge-.92);
   c.lineTo(.89*w,edge+.16);c.fill();c.restore();
  }
  c.restore();
 }
 function luminous(c,x,y,r,alpha,color){
  c.save();c.globalAlpha*=alpha;
  const g=c.createRadialGradient(x,y,0,x,y,r);
  g.addColorStop(0,'#fff6cd');g.addColorStop(.21,color);g.addColorStop(1,color+'00');
  c.fillStyle=g;c.fillRect(x-r,y-r,r*2,r*2);c.restore();
 }
 const pulseLine=new Path2D('M234 219L237 216 240 227 244 194Q244 181 251 181L258 180 262 165 266 183 269 176 277 173 288 165');
 function trace(c,t){
  const at=t%1.51;
  const beat=Math.exp(-((at-.312)**2)/.009)+.46*Math.exp(-((at-.57)**2)/.014);
  c.save();c.lineJoin=c.lineCap='round';c.strokeStyle='#e20846';
  c.lineWidth=2.6;c.globalAlpha*=beat*.28;c.stroke(pulseLine);c.restore();
  c.save();c.lineJoin=c.lineCap='round';c.strokeStyle='#ff2853';
  c.lineWidth=.89;c.globalAlpha*=.46+beat*.54;c.stroke(pulseLine);
  c.setLineDash([21,167]);c.lineDashOffset=34-194*at;c.strokeStyle='#fff3d4';
  c.lineWidth=1.11;c.stroke(pulseLine);c.restore();
  luminous(c,262,172,19,.34*beat,'#ff2242');
  return beat;
 }
 function paint(c,im,id,t){
  if(!im?.naturalWidth||!config[id]||!Number.isFinite(t))return false;
  const r=config[id],p=cache?.im===im&&cache.id===id?cache.parts:build(im,id);
  const time=t*.001+id*.617,phase=time*r.pace+.103*Math.sin(time*.74);
  const b=Math.sin(phase),gust=.62*Math.sin(2.32*time)+.27*Math.sin(3.74*time+.91)+.11*Math.cos(5.16*time);
  const glance=time%r.cycle;
  const nod=fade(glance,.34,.98)*(1-fade(glance,1.24,2));
  const at=time%r.blink;
  const lid=q=>fade(q,.01,.087)*(1-fade(q,.132,.239));
  const close=lid(at)+(id===1||id===6?lid(at-.286):0);
  let pulse=0;
  c.save();
  try{
   function part(k,amp,after){
    if(!p[k])return;
    c.save();turn(c,r[k],r[k][2]*amp);draw(c,p[k]);after?.();c.restore();
   }
   part('hem',id===1?.77*Math.sin(phase-.55)+.58*nod:gust);
   draw(c,p.root);
   turn(c,r.waist,(.0041*b+.0022*nod)*(id===1?1.3:1));
   c.translate(0,.69*b);
   part('hair',gust-.19*nod);
   draw(c,p.coat);
   if(id===7)pulse=trace(c,time);
   if(id===3)luminous(c,295,323,14,.11+.23*nod,'#ffb742');
   c.save();
   turn(c,r.neck,(.0067*Math.sin(phase-.59)+.003*gust)+nod*[.011,-.027,.017,-.006,.024,-.015,-.018,.017][id]);
   draw(c,p.head);
   for(const eye of r.eyes)blink(c,eye,close,id);
   if(id===5)luminous(c,264,84,13,.16+.27*Math.abs(Math.sin(8*time)),'#a8ff11');
   c.restore();
   const reach=.236*Math.sin(phase-.72)-nod*.73;
   part('hand',reach,()=>{
    if(id===1)luminous(c,423,131,10,.19+.37*nod,'#ffc737');
    if(id===2)luminous(c,403,178,22,.13+.38*nod,'#8befff');
    if(id===6)luminous(c,469,30,17,.17+.26*nod,'#7cefff');
    part('prop',.46*Math.sin(3.7*time-.34)+.41*Math.sin(6.21*glance-.62)*nod,()=>{
     if(id===4)luminous(c,390,142,11,.16+.22*nod,'#ffdb74');
     if(id===7){
      const glow=.18+.73*pulse;
      luminous(c,451,212,25,glow,'#ff1938');
      luminous(c,451,202,13,glow,'#ff384e');
     }
    });
   });
  }finally{c.restore()}
  return true;
 }
 return {paint};
})();


;
'use strict';
// A keepsake is a preferred portrait for the title screen. Neither the archival
// outfit nor the order of visits changes the combat roster or the story.
const Keepsake=(()=>{
 const code=['SEOHA','HAEON','ISOL','DOGYEONG','JAEIN','YEOUL','CHAERIN','MIRYEONG'];
 const fabrics=['비가 갠 뒤','공구함 소풍','유리창의 붓꽃','자정의 호각','두 분 빠른 시계','뒷면의 마지막 곡','푸른 시간','잠을 묶는 매듭'];
 const colors=['#ff9870','#ffc657','#6be7e0','#e9bf86','#ff8d93','#d3f58c','#77ccff','#ff82b2'];
 const team=['제07 회수반','제07 회수반','제07 회수반','제07 회수반','제09 회수반','소리 기록실','옥상 구조대','수면 기록실'];
 const tags=[
  ['이름표','서류철','우산','한 쌍'],
  ['수리비','비밀','영업 중','발명품'],
  ['라디오','잡음','사진','화분'],
  ['안전선','안내','고양이','도착'],
  ['정각','단속','시곗줄','지각'],
  ['졸음','녹음','뒷면','첫눈'],
  ['활주로','신호','종이','착륙'],
  ['진자등','맥박선','침묵','비밀']
 ];
 const lines=[
  ['성함을 한 번만 더 불러 봐도 돼요? 저, 글씨하고 목소리를 같이 외우거든요.','이 핀이요? 서류철에서 뺀 거예요. 잠깐만요. 앞머리, 제가 꽂아 드릴게요.','어, 우산도 가져오셨어요? 하나로 같이 써도 됐는데.','핀은 두 개가 한 쌍이었어요. 동생이 하나 가져갔는데…… 어디다 꽂았을까.'],
  ['어라, 선배? 또 전원도 안 켜고 고장 신고했어?','수리비 비싸게 받을 건데? 캔 복숭아 두 조각! 한 조각은 선배 거야.','이거 태엽 감는 중이거든? 자꾸 건드리면 선배도 한 바퀴 감아 버린다.','짜잔! 집을 들고 다니는 애한텐 귀가 시간이 없잖아. 얘, 천재지?'],
  ['라디오가 끊겼다고요? 잠깐만요.','치직, 치지직…… 여기서 두 박자 쉬고 다음 곡이에요. 아직 8년 치쯤 남았어요.','저기 이 꽃. 어제까지 흰색이었는데…… 원래 푸른색이었다고요?','그럼 한 송이씩 그려요. 꽃병이 두 개면 되잖아요.'],
  ['발밑을 조심하시고, 꼬리가 문에 끼지 않도록……','아, 방금 그 안내는 고양이 승객을 위한 겁니다.','이분은 매일 같은 역에서 내려요. 역이 사라진 다음에도.','오늘은 제가 같이 내려 볼까요. 다녀오면 어디서 내렸는지 알려 드릴게요.'],
  ['제 시계가 이 분 빠르다고요?','알아요. 제가 일찍 도착하려고요. 먼저 와서 기다리는 건 벌점이 없거든요.','고장 난 줄 알고 맞추셨어요? ……곤란하네.','네, 그냥 둬요. 늦은 사람한테 핑계가 하나쯤 있어도 괜찮겠죠.'],
  ['눈 감아 봐요. 내가 제일 좋아하는 소리 틀어 줄게.','……들려요? 마지막 겨울에 녹음한 건데.','아, 뒷면이었네. 그쪽은 내가 코 고는 소리…… 얼른 돌려줘요!','첫눈 내리는 소리. 거의 안 들리죠? 그래서 좋아해요.'],
  ['비었는지 한 번만 더 볼게요. 옥상 끝에 걸린 게 수건인지, 누가 흔드는 건지.','저 위에선 팔 아플 때까지 흔들어도 안 보일 때가 있거든요.','내 종이비행기 주웠어요? ……거기 적힌 것도 읽었어요?','그럼 저녁에 봐요! 이번엔 정말 내려갈게요. 같이 걸어서 돌아오죠.'],
  ['꿈에 나온 사람 말고, 꿈을 꾼 분의 성함은요?','어깨에 그린 줄 알았어요? 잘 봐요. 등이 흔들리면 따라서 뛰죠.','등을 끄면 조금 빨라져요. 이쪽이 원래 제 맥박이에요.','오늘은 저도 꿈 얘기 하나 할까요? 당신은 빈손이니까, 적어 두진 못하겠네요.']
 ];
 const getPin=()=>{const v=read('pinned',null);return Number.isInteger(v?.id)&&people[v.id]&&typeof v.rest==='boolean'?v:null};
 const saved=()=>read('clothes',{})||{};
 const current=()=>{const v=read('remember',0);return Number.isInteger(v)&&people[v]?v:0};
 const image=(i,rest)=>rest?'rest'+i:files[i];
 let member=0,casual=false,index=0,origin='',lastArt;
 function stage(el,id,off=false){
  if(!el)return;
  const key=image(id,off),im=atlases[key];
  ensureArt(key,'high');
  const c=el.getContext('2d',{alpha:true}),still=matchMedia('(prefers-reduced-motion: reduce)').matches;
  let stop=false,handle,then=-100,ticked=false,failed=false,count=0;
  const scene={c,glow:Direction.prototype.glow};
  const pose={dir:1,id,clock:0};
  function render(t){
   if(stop||!el.isConnected)return;
   if(!ticked||!still)handle=requestAnimationFrame(render);
   if(im.complete&&!im.naturalWidth&&++count>2&&!failed){
    failed=true;el.closest('button')?.classList.add('inkError');return;
   }
   if(!im.naturalWidth||document.hidden||t-then<32||ticked&&dialog.open)return;
   then=t;
   const h=Math.min(1536,Math.ceil(el.clientHeight*devicePixelRatio/3)*3);
   if(!h)return;
   if(el.height!==h||el.width!==h*2/3){el.height=h;el.width=h*2/3}
   c.setTransform(h/768,0,0,h/768,0,0);c.clearRect(0,0,512,768);
   c.imageSmoothingEnabled=true;c.imageSmoothingQuality='high';
   c.save();
   try{
    if(off){
     if(failed||still||typeof LoungeMotion==='undefined'||!LoungeMotion.paint(c,im,id,t))c.drawImage(im,0,0,512,768);
    }else if(still||failed)c.drawImage(im,0,0,512,768);
    else {pose.clock=t;c.translate(0,768);Acting.idle(scene,pose,im,512,768,0)}
   }catch(e){if(!failed)console.warn('Portrait',key,e.message);failed=true}
   c.restore();
   if(!ticked){el.classList.add('ready');ticked=true}
  }
  handle=requestAnimationFrame(render);
  const prev=cleanup;
  cleanup=()=>{stop=true;cancelAnimationFrame(handle);el.width=1;el.height=1;prev()};
 }
 function title(){
  const v=getPin();
  if(!v)return;
  const {id,rest}=v,name=people[id].name;
  $('#back').className=rest?'roofdance':'onDuty';
  const card=button('archive('+id+')','<canvas width="512" height="768"></canvas><span>'+name+'　'+icon('next')+'</span>','bannerPortrait','aria-label="'+name+' 기억보관소 열기"');
  game.insertAdjacentHTML('afterbegin',card);
  const el=$('.bannerPortrait canvas');
  el.style.setProperty('--focus',[-.105,-.064,-.065,-.044,.033,-.092,-.081,-.11][id]*100+'%');
  stage(el,id,rest);
 }
 function photo(m){
  if(!Number.isInteger(m)||!tags[member][m])return;
  index=m;
  const list=game.querySelectorAll('.expression');
  list.forEach((e,i)=>e.setAttribute('aria-pressed',String(i===m)));
  const qt=$('.talkbox');
  qt.style.setProperty('--u',m%2?'100%':'0%');qt.style.setProperty('--v',m>=2?'100%':'0%');
  const t=$('#quote');t.textContent='“'+lines[member][m]+'”';
  if(!matchMedia('(prefers-reduced-motion:reduce)').matches)t.animate([{opacity:0,transform:'translateY(3px)'},{opacity:1,transform:'translateY(0)'}],{duration:240});
 }
 function next(){photo((index+1)%4)}
 function pin(){
  const same=getPin(),keep=!(same?.id===member&&same?.rest===casual);
  const ok=save('pinned',keep?{id:member,rest:casual}:null);
  $('#lobbyPin').innerHTML=pinText();$('#lobbyPin').setAttribute('aria-pressed',String(!!getPin()&&!keep?false:ok&&keep));
  $('#libraryAck').textContent=ok?(keep?people[member].name+'의 '+(casual?'특별':'현장')+' 차림을 타이틀에 표시합니다.':'기본 타이틀로 돌아갑니다.'):'저장 공간을 확인해 주세요.';
 }
 const pinned=()=>getPin()?.id===member&&getPin()?.rest===casual;
 const pinText=()=>icon(pinned()?'check':'pin')+(pinned()?'타이틀 해제':'타이틀 지정');
 function costume(v){
  const s={...saved(),[member]:v};save('clothes',s);open(member,v);
 }
 function closeArt(){
  dialog.close();
  if(lastArt?.focus)lastArt.focus({preventScroll:true});
 }
 function enlarge(onlyFace=false){
  lastArt=document.activeElement;
  const name=people[member].name;
  const body=onlyFace?`<div class="majorFace" role="img" aria-label="${name}의 표정" style="background-image:url('${artKey('mood'+member)}');background-position:${index%2?'100%':'0%'} ${index>=2?'100%':'0%'}"></div>`:
   `<img src="${artKey(image(member,casual))}" alt="${name}의 ${casual?fabrics[member]:'현장복'} 원화">`;
  dialog.innerHTML=`<div class="largeInk" data-face="${onlyFace}">${body}<div class="artHeader">${ib('Keepsake.closeArt()','back','원화 닫기')}<b>${name}</b><span>${onlyFace?'표정　'+pad(index+1):casual?fabrics[member]:'현장복'}</span>${onlyFace?'':button('Keepsake.zoomArt()',icon('full')+'확대','zoomArt btn')}</div>
  <div class="artSwitch">${ib('Keepsake.flipArt(-1,'+onlyFace+')','back','이전 원화')}${ib('Keepsake.flipArt(1,'+onlyFace+')','next','다음 원화')}</div></div>`;
  if(!dialog.open)dialog.showModal();
  dialog.scrollTop=0;
  $('.largeInk').addEventListener('click',e=>{if(!e.target.closest('button')&&e.target.tagName==='IMG')zoomArt()});
 }
 function flipArt(v,only){
  if(only)photo((index+v+4)%4);else costume(!casual);
  enlarge(only);
 }
 function zoomArt(){
  const view=$('.largeInk'),on=view.classList.toggle('zoom');
  if(on)view.scrollLeft=(view.scrollWidth-view.clientWidth)/2;
  $('.zoomArt').innerHTML=icon('full')+(on?'맞춤':'확대');
 }
 function open(id=current(),as=null){
  if(!Number.isInteger(id)||!people[id])id=0;
  if(screenName!=='archive')origin=screenName;
  member=id;casual=as??(saved()[id]!==false);
  save('remember',id);index=casual?2:0;
  ensureArt(image(id,casual),'high');
  const img=artKey('mood'+id),p=people[id];
  const menu=people.map((v,i)=>button('archive('+i+')',face(i)+'<b>'+v.name+'</b>','selAgent','aria-pressed="'+(i===id)+'" aria-label="'+v.name+'"')).join('');
  const opts=[['현장복',false],['특별 의상',true]].map(([label,v])=>button('Keepsake.costume('+v+')',label,'stitch','aria-pressed="'+(v===casual)+'"')).join('');
  const expressions=tags[id].map((n,i)=>button('Keepsake.photo('+i+')','<i></i>','expression','title="'+n+'" aria-label="'+p.name+' 표정 '+(i+1)+' '+n+'" style="--u:'+(i%2?'100%':'0%')+';--v:'+(i>=2?'100%':'0%')+'"')).join('');
  const tools=`<div class="tools">${button('memories()',icon('book')+'회수 기록','btn fileLink')}${button('artbook()',icon('photo')+'삽화','btn fileLink')}${ib('settings()','settings','환경 설정')}</div>`;
  const content=header('기억보관소','ARCHIVE','home()',tools)+`
   <section class="archives" data-id="${id}" style="--ink:${colors[id]};--card:url('${img}')">
   <div class="rollCall" aria-label="대원 선택">${menu}</div>
   <div class="galleryStage">
     <div class="emboss" aria-hidden="true">${code[id]}</div>
     <div class="locator" aria-hidden="true"></div>
     <button class="standee" onclick="Keepsake.enlarge()" aria-label="${p.name} 전신 원화 확대"><canvas width="512" height="768"></canvas></button>
     <div class="printTag"><small>${casual?'NOCTURNE':'FIELD'} &nbsp; / &nbsp; ${pad(id+1)}</small><strong>${casual?fabrics[id]:p.equipment}</strong></div>
     ${ib('Keepsake.enlarge()','full','원화 확대')}
   </div>
   <aside class="register">
    <div class="reg-strip"><small>${team[id]} &nbsp; / &nbsp; ${pad(id+1)}</small><div class="costumes">${opts}</div></div>
    <div class="reg-name"><h1>${p.name}</h1><span>${p.role}</span></div>
    <div class="reg-details">${p.era} 동결　·　${p.age}세　　　${Duel.element(id)}　/　${p.equipment}</div>
    <div class="fileCopy"><p>${p.bio}</p><p>${p.body}</p></div>
    <div class="emotes">${expressions}${button('Keepsake.pin()',pinText(),'btn place','id="lobbyPin" aria-pressed="'+pinned()+'"')}</div>
    <div class="talkbox"><button class="thumbFace" aria-label="현재 표정 확대" onclick="Keepsake.enlarge(true)"></button>
    ${button('Keepsake.next()','<span id="quote" aria-live="polite"></span>'+icon('next'),'turnQuote')}</div>
    <div class="fileCommands">${button('Gear.open('+id+')',icon('archive')+'장비','btn')}${button('showcase('+id+')',icon('play')+'기술','btn')}${button('Keepsake.night()',icon('moon')+'의상 설정','btn dusk')}</div>
    <div id="libraryAck" aria-live="polite">${casual?'의상 설정에서 본편 대화에 입힐 수 있습니다.':p.quote}</div>
   </aside></section>`;
  view('archive',casual?'roofdance':'onDuty',content);
  stage($('.standee canvas'),id,casual);
  photo(index);
 }
 function night(){wardrobeHelp(member)}
 return {open,title,photo,pin,next,enlarge,flipArt,zoomArt,closeArt,night,costume};
})();
function archive(id){Keepsake.open(id)}
Object.assign(icons,{
 moon:'M20 14A9 9 0 0 1 10 4a8.6 8.6 0 1 0 10 10 M19 3v5 M16.5 5.5h5',
 photo:'M3 4h18v16H3z M3 16l5-5 3.5 4 3.5-5 6 7 M11 8a1 1 0 1 0-.01 0',
 eyeOff:'M3 3l18 18M5 7.5Q3.1 9 2 12q6 9 14 6 M9 5.5Q16 3 22 12l-2.6 3 M10 10q-2 5 4 4',
 eye:'M2 12Q12-2 22 12Q12 26 2 12z M15 12a3 3 0 1 1-6 0a3 3 0 1 1 6 0'
});


;
'use strict';
function wardrobeHelp(id){
 const use=!!config.useClothes;
 const list=people.map((p,i)=>'<span>'+p.name+'　<b>'+(read('clothes',{})?.[i]===false?'현장복':'특별 의상')+'</b></span>').join('');
 popup('이야기 속 의상',
  '<p>평소에는 장면마다 어울리는 옷을 입습니다. 기억보관소에서 고른 옷으로 일반 대화에 등장하게 할 수도 있어요.</p>'+
  '<div class="suitPref">'+['장면에 맞춰 입기','보관소에서 고른 차림'].map((s,i)=>button("setOpt(\'useClothes\',"+!!i+");wardrobeHelp("+id+")",(use===!!i?icon('check'):'')+s,'btn '+(use===!!i?'primary':''),'aria-pressed="'+(use===!!i)+'"')).join('')+'</div>'+
  '<div class="suitRoster">'+list+'</div><p>전투와 삽화는 장면에 맞는 의상으로 고정됩니다. 타이틀 지정은 별도로 저장됩니다.</p>'+button('dialog.close()',people[id].name+'에게 돌아가기','btn'));
}
function storyUnit(id,chapter=story.chapter){
 const night=config.useClothes?read('clothes',{})?.[id]!==false:chapter>=8;
 if(!night)return unit(id);
 return `<i class="unit rest r${id}" style="background-image:url('${artKey('rest'+id)}')"></i>`;
}
const Album=(()=>{
 // key, episode, first occurrence, print caption, left and right actors' focus
 const cells=[
  ['thaw',0,'ep0_0','가장 먼저 녹은 것',60,60],
  ['firstcall',0,'carbon','네 자리',33,67],
  ['meeting',1,'cups','인쇄소 처마 아래',23,79],
  ['restrain',1,'shut','문이 닫히기 전에',26,74],
  ['lab',2,'radio','주파수 너머',26,80],
  ['record',2,'thread','복사지 없는 종이',29,72],
  ['pencil',3,'mute','소리가 멎은 자리',30,71]
 ];
 let saved=read('prints',[]);
 const prints=new Set(Array.isArray(saved)?saved.filter(k=>typeof k==='string'):[]);
 let index=0,caller,btn;
 function opened(row){
  const state=mainStory||story;
  return prints.has(row[0])||state.chapter>row[1]||read('unlocked',0)>row[1];
 }
 function mark(key){
  if(!prints.has(key)){prints.add(key);save('prints',[...prints])}
 }
 function get(scene){return cells.find(x=>x[0]===scene)}
 function open(){
  const seen=cells.filter(opened).length;
  const body=cells.map((row,i)=>{
   const [k,ch,,title]=row, unlocked=opened(row),ep=pad(ch+1);
   const label=unlocked?title:'아직 열리지 않은 장면';
   return button('Album.show('+i+')',`<div>${unlocked?'<img loading="lazy" decoding="async" alt="" src="'+artKey(k)+'">':icon("photo")}</div><span><small>EP. ${ep}</small><b>${label}</b></span>`,'printCard',unlocked?'':'disabled');
  }).join('');
  caller=document.activeElement;
  popup('삽화 보관함',`<div class="printRoll"><div class="rollNote">이야기에서 만난 장면을 다시 볼 수 있습니다.<small>${pad(seen)} / ${pad(cells.length)}</small></div><section>${body}</section></div>`);
  dialog.scrollTop=0;
 }
 function show(i){
  const row=cells[i];if(!row||!opened(row))return;
  if($('.printRoll'))btn=document.activeElement;
  index=i;
  const [key,ep,,label]=row;
  const many=cells.filter(opened).length>1;
  dialog.innerHTML=`<div class="filmLight" tabindex="0">
    <div class="photograph"><img draggable="false" src="${artKey(key)}" alt="${label}" onclick="Album.hud()"></div>
    <div class="photoTitle">${ib('Album.back()','back','삽화 목록')}<div><small>EP. ${pad(ep+1)}</small>${label}</div>${ib('Album.hud()','eyeOff','메뉴 감추기')}${button('Album.zoom()',icon('full')+'확대','ib pgZoom')}${ib('dialog.close()','close','닫기')}</div>
    ${many?'<div class="filmNav">'+ib('Album.step(-1)','back','이전 삽화')+ib('Album.step(1)','next','다음 삽화')+'</div>':''}
   </div>`;
  const p=$('.filmLight');p.focus({preventScroll:true});
  p.addEventListener('keydown',e=>{
   if(p.classList.contains('magnified'))return;
   if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();step(e.key==='ArrowLeft'?-1:1)}
  });
  p.addEventListener('click',e=>{if(!e.target.closest('img,button'))hud()});
 }
 function back(){
  const i=index;open();const target=dialog.querySelectorAll('.printCard')[i];
  if(target)target.focus();else btn?.focus();
 }
 function step(n){
  let i=index;
  do{i=(i+n+cells.length)%cells.length;if(opened(cells[i])){if(i!==index)show(i);return}}while(i!==index);
 }
 function hud(){$('.filmLight')?.classList.toggle('quiet')}
 function zoom(){
  const on=$('.filmLight').classList.toggle('magnified');
  const view=$('.photograph');
  view.scrollLeft=(view.scrollWidth-view.clientWidth)/2;
  view.scrollTop=(view.scrollHeight-view.clientHeight)/2;
  $('.pgZoom').innerHTML=icon('full')+(on?'맞춤':'확대');
 }
 return {open,get,mark,show,step,hud,zoom,back};
})();
function artbook(){Album.open()}


function framePrint(setting,who,key){
 const data=Album.get(setting);if(!data)return;
 const [,episode,,title,left,right]=data,back=$('#back');
 const leftSide=['meeting','record'].includes(setting)?who===0:
  setting==='lab'||setting==='pencil'?who===1||who==='공방 문간':
  setting==='restrain'?who!==4&&who!=='강재인':
  setting==='handover'?who!==4:setting==='platformpair'?who===5:
  setting==='firstlight'||setting==='intercom'?who!==3:setting==='quietcall'?who!==5:
  setting==='phonograph'?who!==5:setting==='snailparty'?who===0||who===2:who!==6;
 const focus=setting==='firstcall'?({3:13,2:85,0:67,1:37}[who]??50):leftSide?left:right;
 const mobile=matchMedia('(max-aspect-ratio:1/1)').matches;
 if(back.dataset.print!==setting||!back.style.getPropertyValue('--print')){
  back.style.setProperty('--print',"url('"+artKey(setting)+"')");
  back.dataset.print=setting;
 }
 back.style.setProperty('--focal',focus+'%');
 game.classList.add('illustrated');
 document.querySelector('.storyScene').setAttribute('aria-label',title);
 Album.mark(setting);
}
function quietStory(){
 if(screenName!=='story')return;
 const quiet=game.classList.toggle('noChrome');
 if(quiet&&autoRead)toggleAuto();
 if(quiet&&typing)reveal();
 $('#back').classList.toggle('stillPrint',quiet);
}
document.addEventListener('keydown',e=>{
 if(screenName!=='story'||dialog.open||e.repeat)return;
 if(e.key==='Escape'&&game.classList.contains('noChrome')||e.code==='KeyH'){
  e.preventDefault();e.stopImmediatePropagation();quietStory();
 }
},true);


;
'use strict';
let historyData=read('last',null),teams=[Duel.defaultTeam.slice(),Duel.defaultTeam.slice()],pilots=[0,1],match,command,locked=false,replayIndex=0;
const labels=['직접 조작','집중형 자동','보호형 자동','외부 모델 · 복사'];
const side=i=>'AB'[i],who=(state,i)=>people[state.units[i].id],actionName=(s,e)=>({skip:s.patrol?'기절':'시간 초과',guard:'방어',hit:who(s,e.actor).basic,skill:who(s,e.actor).skill,ult:who(s,e.actor).ult}[e.mode]);
// The seat removed from team A also leaves team B. Keep the second
// team's independent turn order when switching back to the full roster.
let reserveSeat=null;
function chooseTeamSize(n){
 if(n===teams[0].length||![3,4].includes(n))return;
 if(n===3){
  const id=teams[0].pop(),index=teams[1].indexOf(id);
  reserveSeat={id,index};
  teams[1].splice(index,1);
 }else{
  const absent=id=>!teams[0].includes(id);
  const id=reserveSeat&&absent(reserveSeat.id)?reserveSeat.id:people.findIndex((_,i)=>absent(i));
  teams[0].push(id);
  teams[1].splice(reserveSeat?.index??3,0,id);
 }
 setup();
}
function setup(){
 const n=teams[0].length;
 const sizing=[4,3].map(count=>button('chooseTeamSize('+count+')',count+' 대 '+count,'formatChoice','aria-pressed="'+(n===count)+'"')).join('');
 const squad=i=>`<div class="squad s${i}"><div class="row"><h2>${side(i)}팀 <small>${i?'후공　◆ '+Duel.initialShield(n):'선공'}</small></h2><select aria-label="${side(i)} 조작 방식" onchange="pilots[${i}]=+this.value">${labels.map((v,k)=>'<option value="'+k+'" '+(pilots[i]===k?'selected':'')+'>'+v+'</option>').join('')}</select></div>
 <div class="lineup">${teams[i].map((id,j)=>button('choose('+i+','+j+')',face(id)+'<b>'+people[id].name+'</b><small>0'+(j+1)+'　↔</small><em>'+people[id].role+'</em>','slot')).join('')}</div></div>`;
 view('setup','bridge dim',header('전술 대전','TACTICAL ARENA','home()',ib('rules()','info','대전 규칙'))+`
 <section class="setupPanel tacticsSetup"><div class="brief"><div class="serial">LOCAL　 /　 ${n} VS ${n}</div><div class="formatRow"><h1>상위 관람석</h1><div role="group" class="formatPicker" aria-label="대전 인원">${sizing}</div></div>
 <p>회수반의 ‘데이터’를 편성해 다른 상위 AI와 겨루세요. 양측은 같은 대원과 장비를 사용합니다.</p>
 <p class="setupHelp">초상화를 눌러 기술을 확인하고 대원과 행동 순서를 바꿀 수 있습니다. 두 팀을 직접 조작하거나 자동 판단을 맡기세요.</p>
 <div class="row compact roomButtons">${typeof STATIC_SITE==='undefined'?button('onlineMenu()',icon('swords')+'친구 대전','btn'):''}${button('rules()',icon('info')+'대전 규칙','btn')}${button('review()',icon('repeat')+'지난 대전','btn',historyData?'':'disabled')}</div></div>
 <div class="roster">${squad(0)}${squad(1)}${button('begin()',icon('swords')+'대전 시작','btn primary go')}</div></section>`);
}
// The combat HUD reads targeting and all projected changes from the same
// engine used by the referee. Selecting a technique never submits a move.
const moveKeys=['hit','skill','ult','guard'],moveKinds=['기본 공격','기본 스킬','궁극기','공통 행동'];
const aimNames={enemy:'상대 한 명',ally:'아군 한 명',self:'자신',enemies:'상대 전원',allies:'아군 전원'};
const fighterLabel=(s,i)=>(s.patrol?(s.units[i].side?'잔상 ':'회수반 '):side(s.units[i].side)+' · ')+who(s,i).name;
const squadSymbol=(s,v)=>s.patrol?(v.side?'잔':'회'):side(v.side);
const currentRules=s=>s.rules===2;
const unitStatus=u=>Duel.statuses(u);
function seal(id,n,cost=''){
 const offset=id%2*100;
 return '<span class="seal'+(n===3?' guardSeal':' act'+id)+'" style="--x:'+n*50+'%;--y:'+offset+'%">'+(n===3?icon('shield'):'')+(cost?'<em>'+cost+'</em>':'')+'</span>';
}
function abilityCards(id,s=null,i=0){
 const u=s?.units[i];
 return moveKeys.map((m,n)=>{
  const skill=Duel.ability(id,m,s?.patrol),limit=u?(!u.hp?'전투불능':Duel.reason({...s,actor:i,result:null},m)):'';
  const charge=u?.fear&&m!=='guard'?'공포 · 충전 불가':u?.energy===2?'충전 최대':'게이지 +1';
  const hint=[charge,charge+' · 본인 2회 대기','게이지 −2',charge+' · 연속 사용 불가'][n];
  const state=u?(s.result!==null?'':limit?'불가 · '+limit:'사용 가능'):'';
  return '<section class="ability'+(limit?' unavailable':'')+'">'+seal(id,n)+'<div><small>'+moveKinds[n]+'</small><b>'+skill.name+'</b>'+(state?'<strong class="readyTag">'+state+'</strong>':'')+'<p>'+skill.desc+'</p><em>'+aimNames[skill.target]+'　·　'+hint+'</em></div></section>';
 }).join('');
}
// A real tap target, not a scrollbar-only cue. Keep the button in the
// dialog header so the last technique and the roster stay unobstructed.
let abilityWatcher,abilityController;
function skillPager(pane){
 abilityWatcher?.disconnect();
 const row=dialog.querySelector(':scope > .row'),cards=[...pane.querySelectorAll('.ability')];
 if(!cards.length)return;
 const more=document.createElement('button');
 more.type='button';more.className='skillScroll';
 row.insertBefore(more,row.lastElementChild);
 const top=()=>pane===dialog?row.getBoundingClientRect().bottom:pane.getBoundingClientRect().top;
 function update(){
  if(!more.isConnected)return;
  const edge=pane.getBoundingClientRect().top+pane.clientHeight;
  const next=cards.find(c=>c.getBoundingClientRect().bottom>edge+1);
  const below=next&&next.getBoundingClientRect().top+next.offsetHeight*.55<=edge?cards.find(c=>c.getBoundingClientRect().top>=edge-8)||next:next;
  const start=!next||pane.scrollTop+pane.clientHeight>=pane.scrollHeight-2;
  more.hidden=pane.scrollHeight-pane.clientHeight<3;
  more.textContent=start?'↑ 처음으로':'↓ '+['기술 더 보기','기술 더 보기','궁극기·방어','방어 보기'][cards.indexOf(below)];
  more.onclick=()=>pane.scrollTo({top:start?0:pane.scrollTop+below.getBoundingClientRect().top-top()-3});
 }
 abilityController?.abort();abilityController=new AbortController();
 const {signal}=abilityController;
 pane.addEventListener('scroll',update,{passive:true,signal});
 abilityWatcher=new ResizeObserver(update);
 abilityWatcher.observe(pane===dialog?dialog.querySelector('.inspect'):pane);
 cards.forEach(card=>abilityWatcher.observe(card));
 dialog.addEventListener('close',()=>{if(!dialog.open){abilityController.abort();abilityWatcher.disconnect()}},{signal});
 update();
}
function nextSeat(i,j,k){return teams[i][j]===k?'현재':teams[i].includes(k)?'순서 교환':'양 팀 교체'}
function choose(i,j,k=teams[i][j]){
 const p=people[k],action=nextSeat(i,j,k),old=people[teams[i][j]];
 const candidates=people.map((person,id)=>button('choose('+i+','+j+','+id+')',face(id)+'<b>'+person.name+'</b><small>'+nextSeat(i,j,id)+'</small>','pick'+(k===id?' picked':''),'aria-pressed="'+(id===k)+'"')).join('');
 const foot=action==='현재'?'편성된 대원은 순서를 바꿀 수 있습니다.':action==='순서 교환'?side(i)+'팀에서 두 대원의 행동 순서만 바뀝니다.':'양 팀 모두 '+old.name+' 대신 '+p.name+' 편성';
 popup(side(i)+'팀　·　'+(j+1)+'번 대원','<div class="selection"><div class="pickSide"><div class="pickPortrait" aria-hidden="true">'+unit(k)+'</div><div class="candidateGrid">'+candidates+'</div></div>'+
 '<section class="bioPanel"><div class="row"><h2>'+p.name+'</h2><small>'+p.role+'　/　'+p.equipment+'</small></div>'+
 '<div class="vitals">체력 '+p.hp+'　·　기본 공격 '+p.power+'</div>'+abilityCards(k)+'</section>'+
 '<div class="confirmPick row"><p>'+foot+'</p>'+button('swap('+i+','+j+','+k+')',action==='현재'?'돌아가기':action,'btn primary')+'</div></div>');
 dialog.scrollTop=0;skillPager(dialog.querySelector(".bioPanel"));
}
function swap(i,j,k){
 const team=teams[i],idx=team.indexOf(k),old=team[j];
 if(idx===-1){const other=teams[1-i];other[other.indexOf(old)]=k}
 else team[idx]=old;
 team[j]=k;setup();
}
function rules(){
 const s=Duel.start(teams,0),n=Duel.teamSize(s);
 const order=Duel.turnOrder(s).map(i=>side(s.units[i].side)+(i%n+1)).join(' → ');
 popup('대전 규칙','<div class="duelGuide"><p>양 팀이 같은 대원 '+n+'명과 전용 장비로 겨룹니다. '+order+' 순서로 행동하며 전투불능 대원은 건너뜁니다. 후공인 B팀 대원은 각각 보호막 '+Duel.initialShield(n)+'을 받고 시작합니다. 상대 전원이 전투불능이면 승리합니다. 양측에 대원이 남아 있으면 '+Duel.turnLimit(s)+'턴 후 무승부입니다.</p>'+
 '<b>한 턴에 60초</b><p>기술을 고르고 화살표가 뜬 대원을 누르면 즉시 확정됩니다. 여러 명에게 쓰는 기술은 표시된 대원 한 명만 누르면 됩니다. 방어는 자신을 누르세요. 기본 공격은 처음부터 선택되어 있습니다.</p>'+
 '<p>상단 초상화에서 양측의 기술과 남은 대기 횟수를 볼 수 있습니다. 예상 결과는 현재 상태에서 계산하며 전투에 난수는 없습니다. 정보 창을 열어도 시간이 흐릅니다. 시간이 끝나면 차례를 넘기며 수락된 행동은 바꿀 수 없습니다.</p>'+
 '<b>충전과 방어</b><p>각 대원은 게이지 한 칸으로 시작합니다. 기본 공격, 기본 스킬, 방어로 한 칸을 채우면 두 칸을 소모해 궁극기를 쓸 수 있습니다. 기본 스킬은 본인 차례가 두 번 지난 뒤 다시 쓸 수 있습니다. 방어는 연속으로 쓸 수 없습니다.</p>'+
 '<p>보호막은 먼저 피해를 흡수하며 더 큰 값으로만 갱신됩니다.</p><p><b>방어</b>　'+Duel.ability(0,'guard').desc+'</p>'+['mark','hold','echo'].map(key=>{const info=unitStatus({[key]:1})[0];return '<p><b>'+info.label+'</b>　'+info.desc+'</p>'}).join('')+
 '<b>자동 조작</b><p>집중형은 상대의 남은 체력을, 보호형은 아군 보호를 우선합니다. 외부 모델을 고르면 공개 상태를 복사하고 행동 번호를 붙여 넣을 수 있습니다.</p></div>');
 dialog.scrollTop=0;
}
function begin(){
 match={frames:[Duel.start(teams,Date.now())],events:[],pilots:pilots.slice()};
 startTurn();
}
function startTurn(){
 locked=false;
 const s=match.frames.at(-1);
 if(s.result!==null){historyData=match;save('last',match);return review(match.events.length)}
 s.deadline=Date.now()+60000;
 command=Duel.commands(s).find(c=>c.mode==='hit');
 const bot=match.pilots[s.units[s.actor].side]%3;
 view('arena','bridge combat',header('전술 대전','TURN '+pad(s.turn)+' / '+Duel.turnLimit(s),'abandon()',`<div class="tools">${ib('settings()','settings','환경 설정')}${ib('battleLog()','log','행동 기록')}${ib('statusBoard()','info','전투 정보')}</div>`)+
 '<div class="clock"><b id="seconds">60</b><small>SEC</small></div>'+stage(s)+turnBar(s)+'<section id="deck"></section>');
 refresh();
 if(!dialog.open&&match.pilots[s.units[s.actor].side]===3)exchange();
 const timer=setInterval(()=>{
  if(locked)return;
  const left=s.deadline-Date.now();
  if(dialog.open&&$('#inspectClock'))$('#inspectClock').textContent=Math.max(0,Math.ceil(left/1000))+'초';
  if(dialog.open&&$('#leftTime'))$('#leftTime').textContent=Math.max(0,Math.ceil(left/1000))+'초';
  $('#seconds').textContent=pad(Math.max(0,Math.ceil(left/1000)));$('.clock').classList.toggle('danger',left<=10000);
  if(left<=0)commit(s.turn,null);
  else if(bot&&left<=58600)commit(s.turn,Duel.ai(s,bot));
 },100);
 cleanup=()=>clearInterval(timer);attachScene(s);
}

// The patrol keeps its own session. Never write to the PvP replay slot.
// Only the committed state is checkpointed, before its animation starts.
function beginPatrol(state,title,lastEvent=null){
 match={patrol:true,title,lastEvent,pilots:[0,1],frames:[state],events:[]};
 drawPatrolTurn();
}
function drawPatrolTurn(){
 const s=match.frames.at(-1),u=s.units[s.actor];
 locked=false;
 if(s.result!==null)return patrolFinish(s);
 const tools=ib('settings()','settings','환경 설정')+ib('battleLog()','log','행동 기록')+ib('statusBoard()','info','전투 정보');
 const toggle=button('switchPatrolAuto()','','patrolAuto');
 const previous=match.events.at(-1)||match.lastEvent;
 const report=previous?lastPatrolMove(s,previous):'오른쪽은 보존국이 재구성한 행동 잔상입니다.';
 const banner=button(previous?'battleLog()':'patrolGuide()',report+icon('next'),'lastMove');
 const headerText=header(match.title,'유실 구역','patrolHome()','<div class="tools">'+tools+'</div>');
 view('arena','bridge combat',headerText+toggle+stage(s)+turnBar(s)+banner+'<section id="deck"></section>');
 game.classList.add('expedition');
 setPatrolPilot();
 // Time spent reading a skill or in a hidden tab never counts towards
 // an automatic move. Turning automation off cancels any pending move.
 const timer=setInterval(()=>{
  if(document.hidden||dialog.open||locked||!(u.stun||match.pilots[u.side]))return;
  if(--match.wait<=0)commit(s.turn,command);
 },100);
 cleanup=()=>clearInterval(timer);
 attachScene(s);
}
function setPatrolPilot(switched=false){
 const s=match.frames.at(-1),u=s.units[s.actor],auto=match.pilots[0],b=$('.patrolAuto');
 b.setAttribute('aria-pressed',String(!!auto));
 b.setAttribute('aria-label',auto?'아군 자동 전투 끄기':'아군 자동 전투 켜기');
 b.innerHTML=icon('repeat')+(auto?'자동 ON':'자동 OFF');
 if(locked||(switched&&(u.side||u.stun)))return;
 match.wait=u.stun?13:11;
 command=u.stun||match.pilots[u.side]?Duel.ai(s):Duel.commands(s).find(c=>c.mode==='hit');
 refresh();
}
function switchPatrolAuto(){
 if(!match?.patrol)return;
 match.pilots[0]=match.pilots[0]?0:1;
 setPatrolPilot(true);
}
function lastPatrolMove(s,e){
 const actor=s.units[e.actor],name=(actor.side?'잔상 ':'')+who(s,e.actor).name;
 const hits=e.effects.filter(f=>f.loss!=null&&!f.burn);
 const shields=e.effects.filter(f=>f.shield>0);
 const outcome=[];
 if(hits.length){
  const total=hits.reduce((n,h)=>n+h.loss,0);
  const whoHit=hits.length===1?who(s,hits[0].i).name:hits.length+'명';
  const block=hits.reduce((n,h)=>n+h.blocked,0);
  outcome.push(whoHit+' −'+total+(hits.some(f=>f.crit)?' 치명':'')+
   (hits.some(f=>f.applied)?' · '+hits.find(f=>f.applied).ailment:hits.some(f=>f.resisted)?' · 저항':'')+(block?' · 흡수 '+block:''));
 }
 if(shields.length)outcome.push((shields.length===1?who(s,shields[0].i).name:shields.length+'명')+' ◆ +'+shields.reduce((n,h)=>n+h.shield,0));
 const burn=e.effects.find(f=>f.burn);
 if(burn)outcome.push('화상 −'+burn.loss);
 if(!outcome.length)outcome.push(e.mode==='skip'?'행동 불가':'상태 갱신');
 return '<b class="s'+actor.side+'">'+name+' · '+actionName(s,e)+'</b><span>'+outcome.join('　')+'</span>';
}
function patrolGuide(){
 const s=match.frames.at(-1);
 popup('유실 구역 전투','<div class="duelGuide">'+
 '<b>회수반과 행동 잔상</b><p>오른쪽은 보존국이 대원들의 과거 행동으로 만든 잔상입니다. 잔상이 모두 멈추면 전투가 끝납니다. '+Duel.turnLimit(s)+'턴 안에 승부가 나지 않으면 무승부입니다.</p>'+
 '<b>직접 조작과 자동 전투</b><p>기술을 고르고 화살표가 뜬 대원을 누르면 발동합니다. 방어는 자신을 누르세요. 대원 초상화를 누르면 양측의 자세한 기술과 효과를 볼 수 있습니다.</p>'+
 '<p>시간제한은 없습니다. 자동 전투를 끄면 이미 시작한 동작이 끝난 뒤 다음 아군부터 직접 조작합니다. 왼쪽 위 화살표로 구역에 돌아가도 지금 차례부터 이어갈 수 있습니다.</p>'+
 '<b>속성 상성</b><p>광열은 음파, 음파는 전류, 전류는 광열에 강합니다. 유리하면 피해가 15% 늘고 불리하면 15% 줄어듭니다. 치명타는 피해가 45% 늘어납니다.</p>'+
 '<b>상태 이상</b><p>기절하면 한 차례 쉬고 다음 한 차례는 기절에 면역입니다. 공포는 다음 행동의 공격을 25% 낮추고 게이지 충전을 막습니다. 화상은 두 차례 동안 행동을 마칠 때마다 체력 8을 잃게 합니다.</p>'+
 '<p>기술 설명의 확률은 기본값입니다. 예상 결과에서 상대의 저항을 반영한 확률을 볼 수 있습니다.</p></div>');
 dialog.scrollTop=0;
}
// Short, two-line field copy. Full conditions and projected effects are
// always available from the forecast or a unit's turn portrait.
function skillCaption(u,m,skill){
 // Use the live ability description for every number. Keep the full text
 // in the detail view, including bonus triggers and secondary targets.
 const lines=skill.desc.split(' · ');
 const ailment=skill.desc.match(/ · (화상|기절|공포) [0-9]+%/);
 if(ailment)lines.pop();
 const take=m==='skill'?[2,2,3,3,3,4,2,3][u.id]:m==='hit'&&u.id===7||m==='ult'&&u.id===3?3:2;
 const summary=lines.slice(0,take).join(' · ')
  .replace('자신의 보호막을 최대','내 보호막 최대').replace(' 소모해 그만큼 추가 피해','을 피해로 전환')
  .replace('자신 보호막','내 보호막').replace('자신에게 메아리 부여','내게 메아리')
  .replace('체력 비율이 가장 낮은 아군','체력 비율 최저 아군').replace('상대 전원','전체')
  .replace('대상 메아리를 가져옴','메아리 탈취').replace('대상 충전','충전')
  .replace('표식 소모 시 해당 대상','표식 대상');
 const brief=m==='guard'?lines.slice(0,3).join(' · ').split(', ').slice(0,3).join(' · ').replace('자신의 ','').replace(' 전부','').replace('받는 ',''):
  u.id===6&&m==='hit'&&u.shield?lines[0]+' · 내게 메아리':summary;
 const chance=ailment?ailment[0].replace(/ /g,'&nbsp;'):'';
 return '<b>'+skill.name+'</b>　<span class="techFull">'+skill.desc+'</span><span class="techShort">'+brief+chance+'</span>';
}
function patrolDeck(s,pilot,m,selected){
 const u=s.units[s.actor],isSkipped=!!u.stun;
 const role=u.side?'행동 잔상':pilot?'자동 전투':'회수반';
 const tag=role+'　/　'+u.element;
 const note=isSkipped?'기절로 이번 차례에 행동할 수 없습니다.':pilot?(command.target!==null?fighterLabel(s,command.target):aimNames[selected.target])+' 대상':selected.desc;
 const desc=pilot||isSkipped?'<b>'+selected.name+'</b>　'+note:skillCaption(u,m,selected);
 const limits=moveKeys.map(k=>Duel.reason(s,k)||(pilot?' ':''));
 const actions=button('projectMove()',icon('info')+'예상 결과','estimate',isSkipped?'disabled':'')+button('patrolGuide()',icon('book')+'전투 안내','help');
 const extra=isSkipped?'차례를 넘깁니다':pilot?'잠시 후 발동합니다':'';
 return deck(u.id,tag,desc,extra,techButtons(u.id,'mode',isSkipped?'':m,limits,true),actions);
}
function patrolAttributes(u){
 return '<div class="elements"><b>'+u.element+'</b><span>공격 '+(u.atk>0?'+':'')+u.atk+'%</span><span>치명타 '+u.crit+'%</span><span>저항 '+u.resist+'%</span></div>';
}
function patrolOdds(f){
 if(f?.critChance==null)return '';
 const relation=f.affinity===1?'유리 +15%':f.affinity===-1?'불리 −15%':'상성 보통';
 const proc=f.ailment?'　'+f.ailment+' '+f.chance+'%':'';
 return '<em class="odds">'+relation+'　치명타 '+f.critChance+'%'+proc+'</em>';
}

// The renderer and the DOM use the same floor coordinates. Recalculate
// immediately on rotation, including replay, spectating, and resumed patrols.
let actorsState;
function actorBounds(s,i,el=null){
 const small=innerHeight>innerWidth;
 const {x,y,h}=Formation.slot(i,s,small,innerHeight<=730);
 const style={left:(100*x)+'%',top:(100*y)+'%',height:(h/16)+'vw'};
 if(el){Object.assign(el.style,style);return}
 return 'left:'+style.left+';top:'+style.top+';height:'+style.height;
}
window.addEventListener('resize',()=>{
 if(!actorsState)return;
 document.querySelectorAll('.actors>.actor').forEach((btn,i)=>{
  actorBounds(actorsState,i,btn);
 });
});
function stage(s,replay=false){
 actorsState=s;
 const n=Duel.teamSize(s);
 return '<canvas id="action"></canvas><div class="actors'+(n===4?' quartet':'')+'">'+s.units.map((v,i)=>{
  const p=people[v.id],tags=unitStatus(v).filter(f=>f.key!=='shield');
  const visible=v.shield?1:2;
  const codes=tags.slice(0,visible).map(f=>'<em class="'+(f.bad?'bad':'gain')+'">'+f.label+'</em>').join('');
  const extra=Math.max(0,tags.length-visible)+(v.cd&&(tags.length>=visible)?1:0);
  const guard=v.shield?'<b>◆'+v.shield+'</b>':'';
  return '<button class="actor s'+v.side+' slot'+i%n+(v.hp?'':' eliminated')+(s.actor===i&&s.result===null?' acting':'')+'" style="'+actorBounds(s,i)+'" onclick="'+(replay?'inspectUnit('+i+')':'target('+i+')')+'" id="f'+i+'" aria-label="'+fighterLabel(s,i)+'">'+
   '<span class="hpHint" aria-hidden="true"></span><span class="nameplate"><span>'+p.name+'　<b>'+(v.hp||'전투불능')+'</b></span>'+bar(v.hp,v.maxHp||p.hp)+
   '<span class="charge"><i class="'+(v.energy>0?'lit':'')+'"></i><i class="'+(v.energy>1?'lit':'')+'"></i></span>'+
   '<small class="marks">'+guard+codes+(extra?'<i>+'+extra+'</i>':v.cd?'<i>대기'+v.cd+'</i>':'')+'</small></span></button>';
 }).join('')+'</div>';
}
function techButtons(id,fn,sel='',limits=[],patrol=false){
 const list=fn==='mode'?moveKeys:moveKeys.slice(0,3);
 return '<div class="techs">'+list.map((key,j)=>{
  const skill=Duel.ability(id,key,patrol),label=skill.name,cost=limits[j],title=moveKinds[j]+' · '+label;
  return button(fn+"('"+key+"')",seal(id,j,cost?.trim())+'<b>'+label+'</b>','tech '+(sel===key?'chosen':''),'aria-label="'+title+'" aria-pressed="'+(sel===key)+'" title="'+title+'　'+skill.desc+'" '+(cost?'disabled':''));
 }).join('')+'</div>';
}
function deck(id,tag,desc,extra,buttons,submit){
 const p=people[id];
 return `<div class="console" style="--accent:${tints[id]}"><div class="avatar">${face(id)}</div><div class="intro"><small>${tag}</small><h2>${p.name}</h2><p>${desc}</p><div class="predict">${extra}</div></div>${buttons}<div class="submit">${submit}</div></div>`;
}
function liveOrder(s){
 const ord=Duel.turnOrder(s),offset=ord.indexOf(s.actor);
 return ord.slice(offset).concat(ord.slice(0,offset)).filter(i=>s.units[i].hp);
}
function turnBar(s){
 return '<div class="order'+(Duel.teamSize(s)===4?' quartet':'')+'" role="group" data-round="'+pad(s.turn)+'/'+Duel.turnLimit(s)+'" aria-label="'+s.turn+'턴 · 행동 순서 · 대원 기술 보기">'+(s.patrol?'<small class="roundCount">'+pad(s.turn)+'<i>/'+Duel.turnLimit(s)+'</i></small>':'')+liveOrder(s).map((i,k)=>{
  const v=s.units[i],p=people[v.id],label=(k?k+'차례 뒤':'이번 차례')+' · '+fighterLabel(s,i)+' · 체력 '+v.hp+' · 기술 보기';
  return button('inspectUnit('+i+')',face(v.id)+'<span>'+squadSymbol(s,v)+'</span>','coin s'+v.side+(v.stun?' stunned':''),'title="'+label+'" aria-label="'+label+'"');
 }).join('')+'</div>';
}
function analysisClock(){return '<span id="inspectClock">'+(Number($('#seconds')?.textContent)||0)+'초</span>'}
function statusLine(v){
 const tags=unitStatus(v);
 return tags.map(f=>'<div class="stateLine"><b class="'+(f.bad?'bad':'gain')+'">'+f.label+'</b><span>'+f.desc+'</span></div>').join('');
}
function availability(s,i){
 const v=s.units[i];
 if(!v.hp)return '전투불능';
 if(s.result!==null)return '전투 종료';
 if(!currentRules(s))return '이전 규칙';
 const position=liveOrder(s).indexOf(i);
 return position===0?'이번 차례':position===1?'다음 차례':(position+1)+'번째 행동';
}
function inspectUnit(i){
 const replay=screenName==='arena replay',s=replay?historyData.frames[replayIndex]:match.frames.at(-1),u=s.units[i],p=people[u.id];
 const list=s.units.map((v,j)=>button('inspectUnit('+j+')',face(v.id)+'<span>'+squadSymbol(s,v)+'</span>','coin s'+v.side+(j===i?' chosen':'')+(v.hp?'':' defeated'),'aria-label="'+fighterLabel(s,j)+'" aria-pressed="'+(i===j)+'"')).join('');
 const info=s.patrol?(u.side?'행동 잔상':'회수반')+'　·　'+s.turn+'턴':(replay?'복기　·　'+pad(replayIndex)+'턴':'대원 분석　·　'+analysisClock());
 popup(info,'<div class="inspect"><div class="rosterTabs'+(Duel.teamSize(s)===4?' quartet':'')+'">'+list+'</div><div class="row"><h2>'+fighterLabel(s,i)+'</h2><b>체력 ' +u.hp+' / '+(u.maxHp||p.hp)+'　◆ '+u.shield+'</b></div>'+bar(u.hp,u.maxHp||p.hp)+(s.patrol?patrolAttributes(u):'')+
 '<div class="vitals"><b>'+availability(s,i)+'</b>　·　게이지 '+(u.energy||0)+'/2　·　'+(s.patrol?(u.side?'잔상':'장비')+' 보정 체력 +'+(u.maxHp-p.hp):p.equipment)+'</div>'+
 (currentRules(s)?statusLine(u)+abilityCards(u.id,s,i):'<p>이전 규칙의 기록입니다. 당시 체력과 행동은 저장된 값으로 표시합니다.</p>')+
 '<small>'+(s.patrol?'정보를 보는 동안 전투를 멈춥니다.':replay?'기록을 살펴보는 중입니다.':'확인 중에도 판단 시간이 흐릅니다.')+'</small></div>');
 dialog.scrollTop=0;skillPager(dialog);
}
function commandFor(s,i,m){
 const v=s.units[i],actor=s.units[s.actor],skill=Duel.ability(actor.id,m);
 if(!v?.hp)return;
 const single=skill.target==='ally'||skill.target==='enemy';
 if(skill.target==='self'?i!==s.actor:(v.side===actor.side)!==['ally','allies'].includes(skill.target))return;
 return Duel.commands(s).find(c=>c.mode===m&&c.target===(single?i:null));
}
function canAim(s,i,m){return !!commandFor(s,i,m)}
function previewTarget(i,aiIntent=false){
 if(locked||screenName!=='arena')return;
 const s=match.frames.at(-1),u=s.units[s.actor];
 if(u.stun||(!aiIntent&&match.pilots[u.side]%3))return;
 const c=aiIntent?command:commandFor(s,i,command.mode),skill=Duel.ability(u.id,command.mode);
 const info=$('.predict');
 const help={enemy:'상대 한 명',ally:'아군 한 명',enemies:'상대 전원',allies:'아군 전원',self:'자신'}[skill.target];
 const data=(c||command.target===null)?Duel.preview(s,c||command):null;
 if(!aiIntent&&c&&c.target!==null){
  const next=data.state.units[i],v=s.units[i];
  info.textContent=who(s,i).name+'　체력 '+v.hp+' → '+next.hp+'　◆ '+v.shield+' → '+next.shield;
 }else if(!aiIntent)info.textContent=help+' · 표시된 대원을 누르면 즉시 발동';
 // Touch has no hover. Preview each legal target independently, and also
 // show any allied changes shared by every legal single-target choice.
 const choices=data?[]:Duel.commands(s).filter(a=>a.mode===command.mode).map(a=>Duel.preview(s,a));
 for(const [j,v] of s.units.entries()){
  const b=$('#f'+j),hint=b.querySelector('.hpHint');
  let preview=data||choices.find(p=>p.event.target===j);
  if(!preview&&choices.length&&v.hp){
   const first=choices[0].state.units[j];
   if(choices.every(p=>['hp','shield','mark','hold','echo'].every(k=>p.state.units[j][k]===first[k])))preview=choices[0];
  }
  const next=preview?.state.units[j];
  b.classList.toggle('intent',aiIntent&&!!preview?.event.effects.some(f=>f.i===j&&!f.burn));
  const diff=next?v.hp-next.hp:0,shield=next?next.shield-v.shield:0;
  const msg=[];
  if(next&&v.hp){
   if(!next.hp)msg.push('불능');
   else{
    if(diff)msg.push('−'+diff);
    if(shield)msg.push('◆'+(shield>0?'+':'−')+Math.abs(shield));
    if(msg.length<2){
     const status=['hold','mark','echo','guarded'].find(k=>next[k]&&!v[k]);
     if(status)msg.push(unitStatus({[status]:1})[0].label);
     else if(!msg.length&&preview.event.effects.some(f=>f.i===j))msg.push('유지');
    }
   }
  }
  b.classList.toggle('benefit',shield>=0&&!diff&&!!next&&v.side===u.side);
  b.classList.toggle('fatal',!!(v.hp&&next&&!next.hp));
  hint.textContent=msg[0]||'';
  if(msg[1]){const sub=document.createElement('span');sub.textContent=' '+msg[1];hint.append(sub)}
  const pct=x=>x*100/(v.maxHp||who(s,j).hp)+'%';
  b.style.setProperty('--cutFrom',pct(next?.hp??v.hp));
  b.style.setProperty('--cutTo',pct(v.hp));
 }
}
function refresh(){
 const s=match.frames.at(-1),a=s.actor,u=s.units[a],pilot=u.stun||match.pilots[u.side]%3,m=command.mode;
 const selected=Duel.ability(u.id,m,s.patrol);
 const desc=skillCaption(u,m,selected);
 const limits=moveKeys.map(k=>Duel.reason(s,k)||(pilot?' ':''));
 const label=side(u.side)+'팀　/　'+(match.online&&pilot?'상대':labels[match.pilots[u.side]]);
 const actions=pilot?'<small>판단 중</small>':button('projectMove()',icon('info')+'예상 결과','estimate')+button('exchange()',icon('bolt')+'외부 모델','transfer');
 $('#deck').innerHTML=s.patrol?patrolDeck(s,pilot,m,selected):deck(u.id,label,pilot?'행동 분석 중…':desc,pilot?(match.online?'상대의 행동을 기다립니다':'공개된 전투 상태로 판단 중'):'',techButtons(u.id,'mode',pilot?'':m,limits),actions);
 s.units.forEach((v,i)=>{
  const b=$('#f'+i),valid=!pilot&&canAim(s,i,m);
  b.classList.toggle('marked',valid&&command.target===null);
  b.classList.toggle('valid',valid);
  b.onpointerenter=e=>{if(e.pointerType!=='touch')previewTarget(i)};
  b.onfocus=()=>previewTarget(i);
  b.onpointerleave=b.onblur=()=>previewTarget(-1);
  b.tabIndex=valid?0:-1;
  b.setAttribute('aria-disabled',String(!valid));
  b.setAttribute('aria-label',fighterLabel(s,i)+' · 체력 '+v.hp+' · 보호막 '+v.shield+(valid?' · '+selected.name+' 즉시 사용':''));
 });
 previewTarget(-1,!!(pilot&&s.patrol));
}
function target(i){
 if(locked)return;
 const s=match.frames.at(-1),c=commandFor(s,i,command.mode);
 if(s.units[s.actor].stun||match.pilots[s.units[s.actor].side]%3||!c)return;
 commit(s.turn,c);
}
function mode(m){
 if(locked)return;
 const s=match.frames.at(-1),c=Duel.commands(s).find(c=>c.mode===m);
 if(!c||s.units[s.actor].stun||match.pilots[s.units[s.actor].side]%3)return;
 command=c;refresh();
}

function commit(turn,c){
 if(locked)return;
 if(match.online)return onlineCommit(turn,c);
 const s=match.frames.at(-1),result=Duel.accept(s,turn,c,Date.now());if(!result)return;
 if(!keepDialog('arena')||$('#inspectClock'))dialog.close();locked=true;
 const {state,event}=result;
 match.frames.push(state);match.events.push(event);
 if(s.patrol&&!patrolCheckpoint(state,event))return;
 show.play(event,state,s.patrol?drawPatrolTurn:startTurn);
}
function effects(s,e){
 return e.effects.map(f=>fighterLabel(s,f.i)+(f.burn?' 화상':'')+(f.shield!==undefined?' ◆ +'+f.shield:' −'+f.loss+(f.blocked?' (흡수 '+f.blocked+')':''))).join('　');
}
function actionNotes(e){
 return (e.notes||[]).length?'<div class="moveNotes">'+e.notes.join('　·　')+'</div>':'';
}
function outcome(s,state,e){
 const changes=s.units.map((u,i)=>{
  const v=state.units[i],numbers=[];
  const diff=(key,label)=>{if(u[key]!==v[key])numbers.push(label+' '+u[key]+' → '+v[key])};
  diff('hp','체력');diff('shield','◆');diff('energy','충전');diff('cd','대기');
  const before=unitStatus(u),after=unitStatus(v);
  const delta=(a,b,sign)=>a.filter(x=>!b.some(y=>x.key===y.key)).forEach(x=>numbers.push(sign+x.label));
  delta(after,before,'+');delta(before,after,'−');
  const impact=e.effects.find(x=>x.i===i);
  if(e.effects.some(x=>x.i===i&&x.burn))numbers.push('화상 피해 포함');
  if(impact?.blocked)numbers.push('흡수 '+impact.blocked);
  if(!numbers.length&&!impact)return '';
  return '<div class="change '+(s.patrol?'patrolChange ':'')+'s'+u.side+'"><b>'+fighterLabel(s,i)+'</b><span>'+(numbers.join('　')||'변화 없음')+(u.hp&&!v.hp?'　<strong>전투불능</strong>':'')+patrolOdds(impact)+'</span></div>';
 }).join('');
 const next=state.result===null?'다음 행동　'+fighterLabel(state,state.actor):state.result===2?'무승부':s.patrol?(state.result?'잔상 우세':'회수반 승리'):side(state.result)+'팀 승리';
 return changes+actionNotes(e)+'<small>'+next+'</small>';
}
function projected(s,c,chosen=false){
 const result=Duel.preview(s,c);
 if(!result)return '';
 const ability=Duel.ability(s.units[s.actor].id,c.mode);
 const label=c.target===null?aimNames[ability.target]:fighterLabel(s,c.target);
 return '<section class="forecast'+(chosen?' actual':'')+'"><b>'+ability.name+'　›　'+label+(chosen?'　✓ 실제 선택':'')+'</b>'+outcome(s,result.state,result.event)+'</section>';
}
function projectMove(){
 if(locked)return;
 const s=match.frames.at(-1),id=s.units[s.actor].id,skill=Duel.ability(id,command.mode,s.patrol);
 popup('예상 결과　·　'+(s.patrol?s.turn+'턴':analysisClock()),'<div class="tactDetail">'+(s.patrol?'<p>치명타와 확률 효과가 없을 때의 수치입니다. 피해는 상성을, 발동률은 저항과 연계 조건을 반영합니다.</p>':'')+'<p><b>'+who(s,s.actor).name+'　·　'+skill.name+'</b><br>'+skill.desc+'</p>'+
 Duel.commands(s).filter(c=>c.mode===command.mode).map(c=>projected(s,c)).join('')+
 (s.patrol?'':'<p>남은 시간이 흐릅니다. 전장으로 돌아가 대원을 누르면 즉시 확정됩니다.</p>')+button('dialog.close()','전장으로','btn primary')+'</div>');
 dialog.scrollTop=0;
}
function abandon(){
 popup('대전 중단','진행 중인 경기 기록은 남지 않습니다. 판단 시간은 계속 흐릅니다.<br><br>'+button('setup()','대전 중단','btn primary')+' '+button('dialog.close()','계속하기','btn'));
}
function statusBoard(){
 const s=match.frames.at(-1);popup(s.patrol?'전투 정보　·　'+s.turn+'턴':'공개 전투 정보　·　'+analysisClock(),statusText(s));dialog.scrollTop=0;
}
function statusText(s){
 return '<div class="reportTable"><p>대원을 누르면 기술과 남은 효과를 확인할 수 있습니다.</p>'+s.units.map((v,i)=>
  button('inspectUnit('+i+')',face(v.id)+'<div><b>'+fighterLabel(s,i)+'</b>　'+(v.hp?'체력 '+v.hp+'/'+(v.maxHp||who(s,i).hp):'전투불능')+'　◆ '+v.shield+
  '<br>'+availability(s,i)+'　·　충전 '+(v.energy||0)+'/2'+(v.hp&&s.result===null&&currentRules(s)?'　·　스킬 '+(Duel.reason({...s,actor:i},'skill')||'준비')+'　·　궁극기 '+(Duel.reason({...s,actor:i},'ult')||'준비'):'')+(v.element?'　'+v.element:'')+(unitStatus(v).map(x=>'　<span class="'+(x.bad?'bad':'gain')+'">'+x.label+'</span>').join(''))+
  '</div>'+icon('next'),'reportUnit s'+v.side)).join('')+'</div>';
}
function battleLog(){
 const isReplay=screenName==='arena replay',src=isReplay?historyData:match;
 const carried=src.patrol&&src.lastEvent;
 const items=carried?[carried,...src.events]:src.events;
 const rows=items.map((e,i)=>{
  const s=src.frames[carried?Math.max(0,i-1):i],v=s.units[e.actor];
  const name='<small>'+pad(e.turn)+'</small>　'+fighterLabel(s,e.actor)+'　'+actionName(s,e);
  const content='<b>'+name+'</b><p>'+effects(s,e)+'</p>'+actionNotes(e);
  return isReplay?button('review('+(i+1)+')',content,'recordRow s'+v.side+(replayIndex===i+1?' actual':'')):'<section class="recordRow s'+v.side+'">'+content+'</section>';
 }).join('');
 popup('행동 기록'+(isReplay?'':src.patrol?'　·　유실 구역':'　·　'+analysisClock()),'<div class="tactDetail">'+(rows||'아직 확정한 행동이 없습니다.')+'</div>');
 if(isReplay)dialog.querySelector('.actual')?.scrollIntoView({block:'center'});else dialog.scrollTop=dialog.scrollHeight;
}
function review(n=historyData.events.length){
 replayIndex=n;
 const {frames,events}=historyData,s=frames[n],result=frames.at(-1).result;
 const replayable=n&&events[n-1].mode!=='skip';
 const e=events[n-1],txt=n?pad(e.turn)+'　'+fighterLabel(s,e.actor)+'　'+actionName(s,e)+'　'+(e.target==null?'':'→ '+fighterLabel(s,e.target)):'대전 시작 전';
 view('arena replay','bridge combat',header((result===2?'무승부':side(result)+'팀 승리'),'REPLAY　/　'+Duel.teamSize(s)+' VS '+Duel.teamSize(s)+'　/　'+events.length+' TURNS','setup()','<div class="tools">'+ib('battleLog()','log','행동 기록')+ib('replayStats()','info','전투 정보')+'</div>')+
 stage(s,true)+'<section class="dock"><div class="timeline"><p>'+txt+'</p>'+
 '<div class="row">'+button('review('+(n-1)+')','이전','btn',n?'':'disabled')+'<input aria-label="복기 턴" type="range" min="0" max="'+events.length+'" value="'+n+'" onchange="review(+this.value)"><b>'+pad(n)+'</b>'+button('review('+(n+1)+')','다음','btn',n===events.length?'disabled':'')+'</div></div>'+
 '<div class="actions">'+button('whatIf()',currentRules(s)?'다른 선택':'상세 기록','btn',n?'':'disabled')+button('replayAction()',icon('play')+'이 턴 재생','btn',replayable?'':'disabled')+button('setup()','다시 편성','btn primary')+'</div></section>');
 attachScene(s);
}
function replayAction(){
 const n=replayIndex,e=historyData.events[n-1],frames=historyData.frames;
 if(!e||show.playing||e.mode==='skip')return;
 show.s=frames[n-1];show.play(e,frames[n],()=>review(n));
}
function replayStats(){popup('복기 '+replayIndex+'턴　·　공개 정보',statusText(historyData.frames[replayIndex]));dialog.scrollTop=0}
function whatIf(){
 const s=historyData.frames[replayIndex-1],e=historyData.events[replayIndex-1],after=historyData.frames[replayIndex];
 const legacy=!currentRules(s),actual='<section class="forecast actual"><b>실제 선택　·　'+actionName(s,e)+'</b>'+outcome(s,after,e)+'</section>';
 const alternatives=legacy?'<p>이전 규칙으로 진행한 경기입니다. 당시 기록을 그대로 표시합니다.</p>':
  '<p>같은 상황에서 다른 행동을 했을 때의 결과입니다.</p>'+Duel.commands(s).filter(c=>!Duel.same(c,e)).map(c=>projected(s,c)).join('');
 popup((legacy?'상세 기록':'다른 선택')+'　·　'+e.turn+'턴','<div class="tactDetail"><b>'+fighterLabel(s,e.actor)+'</b>'+actual+alternatives+'</div>');
 dialog.scrollTop=0;
}

function exchange(){
 if(locked)return;
 const s=match.frames.at(-1),options=Duel.commands(s);
 const packet={turn:s.turn,limit:Duel.turnLimit(s),order:Duel.turnOrder(s),teamSize:Duel.teamSize(s),actor:s.actor,
  units:s.units.map((u,index)=>({index,...people[u.id],...u,maxHp:people[u.id].hp,statuses:unitStatus(u),
   abilities:Object.fromEntries(moveKeys.map(m=>[m,Duel.ability(u.id,m)]))})),
  actions:options.map((c,choice)=>{
   const {state,event}=Duel.preview(s,c);
   return {choice,...c,effects:event.effects,notes:event.notes,nextActor:state.result===null?state.actor:null,result:state.result,
    changes:state.units.map((u,index)=>({index,...u})).filter(({index,...u})=>Object.keys(u).some(k=>u[k]!==s.units[index][k]))};
  })};
 const req=Duel.teamSize(s)+'대'+Duel.teamSize(s)+' 순차 대전입니다. actor의 팀이 상대 팀 전원을 전투불능으로 만들도록 actions 중 하나를 고르세요. 행동 순서는 order로 순환합니다. 체력이 0인 대원은 건너뜁니다. hit·skill·guard는 energy +1, ult는 2를 소모합니다. cd는 skill 재사용까지 남은 본인 차례 수입니다. guard는 연속으로 사용할 수 없습니다. actions의 changes는 행동 후 바뀐 대원의 상태이며 result는 승리 팀, 2는 무승부, null은 진행 중입니다. 응답은 turn과 choice 숫자만 담은 JSON으로 주세요. 예시 {"turn":'+s.turn+',"choice":0}\n'+JSON.stringify(packet);
 popup('외부 모델　·　<span class="em" id="leftTime">'+Math.ceil((s.deadline-Date.now())/1000)+'초</span>',`<p>공개 상태를 복사해 원하는 모델에 전달하세요. 답변을 붙여 넣으면 대상과 효과를 먼저 확인할 수 있습니다. 이 창을 열어 둔 동안에도 시간은 흐릅니다.</p>
 <textarea id="req" readonly rows="3" aria-label="전투 상태"></textarea>
 <button class="btn" onclick="copyReq(this)">상태 복사</button>
 <p>모델 응답</p><textarea id="reply" rows="2" placeholder='{"turn":${s.turn},"choice":0}' aria-label="모델 응답"></textarea>
 <p id="validity" aria-live="polite"></p>
 ${button('dialog.close()','직접 조작','btn')}${button('','행동 확정','btn primary','id="sendMove" disabled')}`);
 $('#req').value=req;
 $('#reply').oninput=()=>{
  $('#sendMove').disabled=true;
  try{
   const data=JSON.parse($('#reply').value.trim().replace(/^```(?:json)?|```$/gi,''));
   if(data.turn!==s.turn||!Number.isInteger(data.choice)||!options[data.choice])throw Error();
   const pending=options[data.choice];
   const e=Duel.accept(s,s.turn,pending,s.deadline-1).event;
   $('#sendMove').onclick=()=>commit(s.turn,pending);
   $('#validity').textContent=actionName(s,e)+' · '+effects(s,e);$('#sendMove').disabled=false;
  }catch{$('#validity').textContent='현재 턴과 선택 번호가 올바른지 확인하세요.'}
 };
}
async function copyReq(btn){
 const field=$('#req');
 try{await navigator.clipboard.writeText(field.value);btn.textContent='복사 완료'}
 catch{field.select();btn.textContent=document.execCommand('copy')?'복사 완료':'선택한 내용을 복사하세요'}
}

let demoId=0,loopDemo=false;
function pair(id){
 const other=(id+1)%people.length;
 return {result:null,actor:0,units:[{id,side:0,hp:people[id].hp,shield:0},{id:other,side:1,hp:people[other].hp,shield:0}]};
}
function showcase(id=0,run=false){
 demoId=id;loopDemo=run;
 const p=people[id];
 view('arena showcase','bridge combat',header('스킬 시연','SKILL THEATER','home()',ib('settings()','settings','환경 설정'))+
 '<canvas id="action"></canvas><div class="portraits">'+people.map((person,i)=>button('showcase('+i+')',face(i),'coin '+(i===id?'chosen':''),'title="'+person.name+'" aria-label="'+person.name+'" aria-pressed="'+(id===i)+'"')).join('')+'</div>'+
 deck(id,p.role,'원하는 기술을 눌러 재생하세요.','기본 공격　/　기본 스킬　/　궁극기',techButtons(id,'demoPlay'),button('showcase(0,true)',icon('play')+'전체 재생','btn primary'))+
 button('showcase(demoId)','시연 중지','stopDemo btn'));
 attachScene(pair(id),'demo');
 if(run)demoPlay('hit');
}
function demoPlay(mode){
 if(show.playing)return;
 const id=demoId,loop=loopDemo;
 const all=['hit','skill','ult'],j=all.indexOf(mode);
 // Resolve using the same abilities as combat and display only the two
 // figures visible on this stage. No story or match data is mutated.
 const team=[id,(id+1)%people.length,(id+2)%people.length];
 const scene=Duel.start([team,[team[1],id,team[2]]],0);
 scene.units.forEach(v=>{v.shield=0;v.energy=2});
 const move=Duel.commands(scene).find(c=>c.mode===mode);
 const {event}=Duel.preview(scene,move);
 const e={...event,target:event.target===3?1:event.target,effects:event.effects.filter(f=>f.i===0||f.i===3).map(f=>({...f,i:f.i===3?1:0}))};
 if(loop)game.classList.add('loop');
 show.play(e,pair(id),()=>{
  if(loop){
   if(j<2)demoPlay(all[j+1]);
   else if(id+1<people.length){demoId=id+1;show.s=pair(demoId);demoPlay('hit')}
   else showcase(0);
  }
 });
}

;
'use strict';
const transferScript=[
 ['강재인','원본은요? 이쪽은 벌써 이송이 시작됐어요.'],
 ['윤서하','지금 찾고 있어요. 문 좀 잡아 주세요!'],
 ['강재인','서명이 떠 있는 동안엔 못 멈춰요. 두 줄이 걸리면 문이 잠겨요!'],
 ['윤서하','제가 띠를 끊을게요. 선우 씨, 우리 여기서 같이 기다려요.'],
 ['문해온','탁, 탁. 들려? 오늘 접수 원본을 여는 중이야.'],
 ['백도경','문이 닫힙니다. 잠시만요. 안내 방송을 한 번 더 틀면 돼요.'],
 ['강재인','지난번엔 늦게 데려갔다고, 내 짝이 교체됐어요.'],
 ['선우','아까처럼…… 조금만 기다려 주실래요?'],
 ['선우','그 빨간 등, 한 번만 더 가려 주세요.'],
 ['보존국 이송과','이송 지연. 책임자 서명을 요청합니다.'],
 ['문해온','찾았어. 이거, 동의서가 아니야. 접수증이야!'],
 ['백도경','문을 잡았습니다. 이솔 씨가 찾았어요. 누수 신고서예요.'],
 ['선우','저기요. 그만하세요. 나, 수리실에 안 갈래요.'],
 ['강재인','……원본이 왔어요. 중지 사유는 제가 쓸게요.'],
 ['선우','그것도…… 제가 말할게요. 받아 적어 주세요.'],
 ['윤서하','네. 선우 씨가 하신 말, 그대로 적을게요.'],
 ['윤서하','잠깐, 문이 잠겼어요! 이대로는 목소리가 안 들려요.']
];


function field(){
 autoRead=false;
 const rhythm=story.echo===0;
 const pattern=rhythm?[2,1,3,2,2]:[1,2,3,1,3];
 const power={hit:1,skill:2,ult:3},shieldPower=rhythm?1:2;
 const echoName=rhythm?'해온의 박자':'도경의 안내';
 const relay=rhythm?'접수 원본 조회':'이송문 보류';
 const quotes=[rhythm?4:5,6,story.care===0?7:8,9,rhythm?10:11];
 const state=()=>({actor:0,result:null,units:[
  // The renderer uses hp as a visibility flag. Neither person can be hit.
  {id:0,side:0,hp:1,shield:guard?1:0},{id:4,side:1,hp:1,shield:0}
 ]});
 let turn=0,heat=1,wait=0,locks=0,guard=false,spent=false,mode='hit';
 let timer,auto=false,live=true,phase='opening',part=0,stageTime=0,cut=0,blocked=0;
 const opening=[0,1,2,3],closing=[12,13,14,15];
 const script=()=>phase==='opening'?opening:phase==='closed'?[16]:closing;
 const inPlay=()=>phase==='play'&&live&&!scene.playing;
 view('arena field','bridge combat',header('이송 저지','04–071','home()',
  '<div class="tools">'+button('toggleField()','자동 OFF','ib auto fieldAuto')+
   ib('fieldGuide()','info','현장 안내')+ib('settings()','settings','환경 설정')+'</div>')+
  '<canvas id="action"></canvas><div id="transferHud"></div><section id="deck"></section>');
 const scene=attachScene(state(),'field');
 const hud=$('#transferHud'),controls=$('#deck');
 scene.tether=(now,a,poses)=>{
  if(phase==='play')drawBelts(scene,poses,now-stageTime,a,pattern[turn],cut,blocked);
 };
 const stop=cleanup;
 const keyboard=e=>{
  if(!live||e.repeat||dialog.open||e.code!=='Space'||phase==='play'||e.target.closest('button'))return;
  e.preventDefault();advance();
 };
 document.addEventListener('keydown',keyboard);
 cleanup=()=>{live=false;clearTimeout(timer);document.removeEventListener('keydown',keyboard);stop()};
 window.fieldGuide=()=>popup('이송 저지',
  '<p>다섯 차례 동안 선우 씨가 직접 말할 틈을 만드세요. 서하는 두 사람 사이의 억제 띠만 끊습니다. 놓친 띠가 두 줄이 되면 이송문이 잠깁니다.</p>'+
  '<p>위쪽 숫자는 각 차례에 날아오는 띠의 수입니다. 기술을 고른 뒤 화면 가운데의 억제 띠를 누르세요. 시간 제한은 없습니다.</p>'+
  '<p>섬광은 1줄, 백야는 2줄을 끊고 각각 한 칸씩 충전합니다. 궁극기 극야의 끝은 두 칸을 모두 써서 3줄을 끊습니다.</p>'+
  '<p><b class="em">'+echoName+'</b>　백야 사용 후 '+(rhythm?'한 차례':'두 차례')+' 쉬어야 합니다. 보호막은 전투 중 한 번, 선택한 기술과 함께 사용해 최대 '+shieldPower+'줄을 추가로 막습니다. 발동하기 전까지는 취소할 수 있습니다.</p>'+
  '<p>자동 진행 중에도 기술을 고르면 직접 조작으로 돌아옵니다.</p>');
 function setAuto(value){
  auto=value;clearTimeout(timer);
  $('.fieldAuto').textContent=auto?'자동 ON':'자동 OFF';
  $('.fieldAuto').setAttribute('aria-pressed',String(auto));
 }
 window.toggleField=()=>{
  if(!live||scene.playing)return;
  setAuto(!auto);
  if(inPlay())render();
  schedule();
 };
 function schedule(){
  clearTimeout(timer);
  if(!auto||!live||scene.playing)return;
  const action=()=>{
   if(!auto||!live||scene.playing)return;
   if(document.hidden||dialog.open||activeVoice){timer=setTimeout(action,170);return}
   if(!inPlay())return advance();
   const choice=best(turn,heat,wait,spent);
   mode=choice.mode;guard=choice.guard;scene.s=state();render();
   timer=setTimeout(()=>{
    if(!auto||!inPlay())return;
    if(dialog.open||document.hidden||activeVoice)return schedule();
    launch();
   },530);
  };
  timer=setTimeout(action,inPlay()?1380:1930);
 }
 function talk(){
  const ids=script(),n=ids[part],[speaker,text]=transferScript[n],last=part===ids.length-1;
  const openingNow=phase==='opening',failed=phase==='closed';
  const label=failed?'다시 시도':last?(openingNow?'띠 가로막기':'기록 계속하기'):'다음';
  const info=openingNow?'제09 회수반　·　이송 요청':failed?'이송문 잠김':'이송 중지　·　선우의 진술';
  const role=['제09 회수반　/　이송 담당','제07 회수반　/　응급기록사','본인 진술'][speaker==='강재인'?0:speaker==='윤서하'?1:2];
  hud.innerHTML='<div class="dispatch'+(failed?' locked':'')+'">'+info+'</div>';
  controls.innerHTML='<section class="speech fieldTalk">'+
   '<div class="speaker"><strong>'+speaker+'</strong>'+button('repeatTransfer()',icon('sound'),'readVoice','aria-label="음성 다시 듣기"')+
   '<small>'+role+'</small><small>'+pad(part+1)+' / '+pad(ids.length)+'</small></div>'+
   '<div class="read" onclick="advanceTransfer()"><p>'+text+'</p></div>'+
   '<div class="talkActions">'+(failed?'<span>세 줄을 막을 때까지 궁극기를 아껴 두세요.</span>':
    openingNow&&!last?button('startTransfer()','대사 건너뛰기','skipMeet'):'')+
   button('advanceTransfer()',label+icon('next'),'advance')+'</div></section>';
  voiceLine(text);schedule();
 }
 function advance(){
  if(!live||phase==='play'||dialog.open)return;
  if(phase==='closed')return field();
  if(++part<script().length)return talk();
  if(phase==='opening')return start();
  forward();
 }
 function start(){
  if(!live||phase!=='opening')return;
  phase='play';nextAttempt();
 }
 window.startTransfer=start;
 window.advanceTransfer=advance;
 window.repeatTransfer=()=>{if(live&&!scene.playing)voiceLine(transferScript[phase==='play'?quotes[turn]:script()[part]][1])};
 function nextAttempt(){
  stageTime=performance.now();
  scene.s=state();render();
  voiceLine(transferScript[quotes[turn]][1]);
  playFX('latch',.48,.31,.88);schedule();
 }
 function finish(failed){
  phase=failed?'closed':'record';part=0;
  if(failed)setAuto(false);
  talk();
 }
 // Solve the remaining five-beat sequence from the current state, including
 // any earlier manual choices. An unused shield and conserved energy break ties.
 function best(n,energy,cool,used){
  if(n===pattern.length)return {cost:energy*-.01};
  let pick={cost:Infinity};
  for(const m of ['hit','skill','ult']){
   if((m==='ult'&&energy<2)||(m==='skill'&&cool))continue;
   const gap=Math.max(0,pattern[n]-power[m]);
   for(const protect of [false,true]){
    if(protect&&(used||!gap))continue;
    const misses=Math.max(0,gap-(protect?shieldPower:0));
    const tail=best(n+1,m==='ult'?0:Math.min(2,energy+1),m==='skill'?(rhythm?1:2):Math.max(0,cool-1),used||protect);
    const cost=misses*(100+pattern.length-n)+tail.cost+(protect?1:0);
    if(cost<pick.cost)pick={mode:m,guard:protect,cost};
   }
  }
  return pick;
 }
 function render(){
  const count=pattern[turn],gap=Math.max(0,count-power[mode]);
  const missed=Math.max(0,gap-(guard?shieldPower:0)),fail=locks+missed>=2;
  const voice=transferScript[quotes[turn]];
  const incoming=pattern[turn+1],nextHeat=mode==='ult'?0:Math.min(2,heat+1);
  const warning=locks+missed;
  const gateState=[0,1].map(i=>i<locks?'◆':i<warning?'<i>◆</i>':'◇').join(' ');
  const steps=pattern.map((num,i)=>'<b class="'+(i<turn?'done':i===turn?'current':i===turn+1?'upcoming':'')+'">'+(i<turn?'✓':num)+'</b>').join('');
  const result=fail?'문 잠김 예상':missed?missed+'줄 통과 예상':'모두 저지';
  const call=guard?'보호막 취소':spent?'보호막 소진':'보호막 +'+shieldPower;
  hud.innerHTML='<section class="attempts"><div><strong>'+relay+'</strong><small>'+(incoming?'다음 '+incoming+'줄':'마지막')+'</small></div><div class="beatLine" aria-label="차례별 억제 띠 수">'+steps+'</div></section>'+
    '<div class="gates'+(warning?' danger':'')+'"><b>이송문</b><span>'+gateState+'</span><small>'+(fail?'발동 시 문이 잠깁니다':missed?'발동 시 한 줄 통과':locks?'한 줄 더 놓치면 잠김':'두 줄 놓치면 잠김')+'</small></div>'+
    button('repeatTransfer()','<b>'+voice[0]+'</b>　'+voice[1]+' '+icon('sound'),'dispatch radio','title="무전 다시 듣기"')+
    '<button class="tetherPick'+(missed?' danger':'')+'" onclick="cutTransfer()" aria-label="억제 띠 '+count+'줄에 기술 발동, '+result+'"><em>억제 띠 '+count+'줄</em><i></i><span>'+result+icon('next')+'</span></button>'+
    '<div class="sender">강재인<span>제09 회수반</span></div>';
  const hint=auto?'자동 저지 중':fail&&heat===2?'궁극기를 고르고 띠를 누르세요.':missed&&!spent&&!guard?'보호막으로 '+Math.min(gap,shieldPower)+'줄 더 막기 · 띠를 눌러 발동':'기술을 고르고 가운데 띠를 누르세요.';
  const title=['섬광','백야','극야의 끝'][['hit','skill','ult'].indexOf(mode)];
  const command=techButtons(0,'fieldMode',mode,['',wait?'대기 '+wait:'',heat<2?heat+' / 2':'']);
  controls.innerHTML=deck(0,echoName,'<b>'+title+'　'+power[mode]+'줄</b>'+(guard?' + 보호막 '+shieldPower+'줄':'')+'　·　충전 '+heat+' → '+nextHeat+'/2',hint,command,
    button('protect()',icon('shield')+call,'btn '+(guard?'picked':'primary'),(spent?'disabled ':'')+'aria-pressed="'+guard+'"'));
  controls.querySelectorAll('.tech').forEach((button,i)=>{
   button.title+='　·　'+(i+1)+'줄 차단';
   button.querySelector('b').innerHTML+='<em>'+(i+1)+'줄</em>';
  });
 }
 window.fieldMode=m=>{
  if(!inPlay()||(m==='skill'&&wait)||(m==='ult'&&heat<2)||!Object.hasOwn(power,m))return;
  setAuto(false);mode=m;render();
 };
 window.protect=()=>{
  if(!inPlay()||spent)return;
  setAuto(false);guard=!guard;scene.s=state();playFX('impact31',guard?.51:.26,-.25);render();
 };
 window.cutTransfer=()=>{if(inPlay()){setAuto(false);launch()}};
 function launch(){
  if(!inPlay()||dialog.open)return;
  clearTimeout(timer);stopVoice();
  cut=Math.min(pattern[turn],power[mode]);
  blocked=Math.min(pattern[turn]-cut,guard?shieldPower:0);
  const missed=pattern[turn]-cut-blocked;
  locks+=missed;
  heat=mode==='ult'?0:Math.min(2,heat+1);
  wait=mode==='skill'?(rhythm?1:2):Math.max(0,wait-1);
  spent||=guard;guard=false;
  scene.play({actor:0,mode,effects:[]},state(),()=>{
   if(!live)return;
   turn++;mode='hit';
   if(locks>=2)return finish(true);
   if(turn===pattern.length)return finish(false);
   nextAttempt();
  });
 }
 talk();
}


// The clamp is the only contact point. Its ribbons unspool from the carrier,
// whip back when released and settle under gravity at the edge of the deck.
function drawBelts(scene,poses,elapsed,a,amount,cut,blocked){
 const c=scene.c,H=scene.h,p=poses[0],agent=poses[1];
 const r=a?a.t-a.contact:-3000,n=a?.t??0;
 const scale=scene.small?1.75:Math.min(H/830,1.22);
 const x0=agent.x-agent.h*.2018,y0=agent.y-agent.h*.4896;
 const y=lerp(H*(scene.small?.545:.5),p.y-p.h*.466,ramp(n,0,230));
 const x=800+Math.min(54,p.h*.141)*ramp(n,0,275);
 c.save();
 for(let j=0;j<amount;j++){
  const lane=(j-(amount-1)/2)*scale*32;
  const deploy=ramp(elapsed,60*j,290+65*j);
  const release=Math.max(0,r-j*24),q=clamp(release/510);
  const sever=j<cut,deflected=j>=cut&&j<cut+blocked;
  const t=lerp(x0,x,deploy),endpoint=t+(sever?150:deflected?240:-460)*q;
  const wave=12*Math.sin((elapsed*.004)+j*1.97)*scale;
  const endY=y+lane+scale*(q*q*178-q*(deflected?403:107));
  const midY=y0+lane*1.36+wave+(1-deploy)*100*scale-q*scale*90;
  c.save();c.globalAlpha=deploy*(1-ramp(q,.56,.99));
  const curve=new Path2D();
  curve.moveTo(x0,y0);
  curve.bezierCurveTo(x0-85,midY,(x0+endpoint)/2,endY+wave,endpoint,endY);
  c.lineCap='butt';
  for(const [color,width] of [['#130e1c',19],['#d68170',15],['#622131',12],['#ed5041',7]]){
   c.strokeStyle=color;c.lineWidth=width*scale;c.stroke(curve);
  }
  c.lineWidth=10*scale;c.setLineDash([4*scale,27*scale]);
  c.lineDashOffset=-elapsed*.037;c.strokeStyle='#ffcd89';c.stroke(curve);c.setLineDash([]);
  c.translate(endpoint,endY);c.scale(scale,scale);
  c.rotate((1-deploy)*1.15+q*(deflected?-3:2));
  c.fillStyle='#171931';c.fillRect(-22,-13,39,26);
  c.fillStyle='#adbfcb';c.fillRect(-21,-12,37,24);
  c.fillStyle='#30364b';c.fillRect(-18,-9,31,18);
  c.fillStyle=deflected?'#9aeaff':'#ff715a';c.fillRect(-13,-6,10,12);
  c.fillStyle='#ffcd8f';c.fillRect(4,-6,3,12);c.fillRect(-22,-5,5,10);
  if(release>0&&release<175){
   c.globalCompositeOperation='lighter';
   scene.glow(0,0,95*(1-q),deflected?'#62ceff':'#ff8134');
  }
  c.restore();
 }
 if(a&&r>=0){
  const f=clamp(r/410);
  c.save();c.translate(x,y);c.scale(scale,scale);
  c.globalCompositeOperation='lighter';c.globalAlpha=1-f;
  scene.glow(0,0,(a.ult?197:110)*(1-f)+1,'#ff6225');
  for(let j=0;j<cut;j++){
   scene.arc(j%2?'#ffc28f':'#fff8dc',-.84+j*1.1,122+154*f,.13,f);
  }
  scene.sparks(f*.4,'#ff794e',1.12);
  c.restore();
  c.save();c.font='800 '+Math.round(Math.max(26,scale*31))+'px Pretendard';c.textAlign='center';c.lineWidth=7;c.strokeStyle='#151525';
  const lost=amount-cut-blocked,label=lost?'잠금 +'+lost:blocked?'보호막 저지':'띠 절단';
  const at=y-106*scale-f*40;
  c.globalAlpha=1-ramp(r,a.total-a.contact-206,a.total-a.contact-35);
  c.strokeText(label,x,at);c.fillStyle=lost?'#ff8866':blocked?'#8bedff':'#ffe8ac';c.fillText(label,x,at);
  c.restore();
 }
 c.restore();
}

const transferStyles=document.createElement('style');
transferStyles.textContent=`
.field.rolling #transferHud{visibility:hidden;pointer-events:none}
.field .attempts,.field .gates,.field .sender,.field .dispatch{position:absolute;text-shadow:0 2px 5px #080c22}
.field .attempts,.field .gates{top:14%;padding:.64em 1.12em;background:linear-gradient(110deg,#0c1734e6,#0d1725a8);border-top:var(--thin)}
.field .attempts{left:var(--edge);width:15rem}
.field .attempts>div,.field .talkActions{display:flex;align-items:center;justify-content:space-between}
.field .attempts small{color:#f5c58e}
.field .beatLine{gap:5px;margin-top:.48em}
.field .beatLine b{flex:1;text-align:center;line-height:1.55em;transform:skewX(-10deg);border-bottom:2px solid #8594aa;color:#ddd;background:#27304e}
.field .beatLine .done{color:#8de9fa;border-color:#8de9fa}
.field .beatLine .current{background:#ff844e;color:#1e1722;border-color:#ffdfb7}
.field .beatLine .upcoming{color:#ffdb99;border-color:#ffc774;background:#533a2c}
.field .gates i{font-style:normal;color:#ff6b53;text-shadow:0 0 .6em #f33417}
.field .gates{right:var(--edge);text-align:right}
.field .gates span{color:#ffb991;margin-left:.75em}
.field .gates small{display:block;font:500 .91rem Pretendard;letter-spacing:0;margin-top:.53em}
.field .gates.danger{background:#53202acc;border-color:#ff7653}
.field .sender{left:74%;top:70%;translate:-50% 0;font-weight:800}
.field .sender span{font-size:.78rem;color:#c9d6eb;margin-left:.6em}
.field .dispatch{left:50%;translate:-50% 0;top:15%;max-width:46%;font-weight:570;padding:.72em 1em;background:linear-gradient(90deg,transparent,#050919dc 8% 92%,transparent);text-align:center;line-height:1.38;pointer-events:none}
.field .dispatch.radio{pointer-events:auto;display:block;line-height:1.45}
.field .dispatch.radio .ico{margin-left:.24em;display:inline-block;vertical-align:middle;width:1em;height:1em;color:#bddcec}
.field .tetherPick:after{content:'';position:absolute;left:100%;width:42%;height:48%;top:28%}
.field .dispatch b{color:#ffb780}
.field .dispatch.locked{color:#ffad89}
.field .tetherPick{position:absolute;display:grid;justify-items:center;gap:0;left:50%;top:50%;translate:-50% -50%;width:22%;height:31%;grid-template-rows:1fr 15dvh 1fr;cursor:pointer;background:radial-gradient(ellipse closest-side,#ff9d531b,transparent)}
.field .tetherPick em{align-self:end;font-style:normal;font-weight:800;font-size:1.15rem;text-shadow:0 2px 7px #030817;white-space:nowrap}
.field .tetherPick i{width:14dvh;border:2px solid #ffb779d9;aspect-ratio:1;rotate:45deg;box-shadow:0 0 1.2rem #ff69242e,inset 0 0 1.5rem #ff572a22;clip-path:polygon(0 0,26% 0,26% 26%,74% 26%,74% 0,100% 0,100% 26%,74% 26%,74% 74%,100% 74%,100% 100%,74% 100%,74% 74%,26% 74%,26% 100%,0 100%,0 74%,26% 74%,26% 26%,0 26%);animation:aimPulse 1.45s ease infinite}
@keyframes aimPulse{50%{scale:.76;opacity:.77}}
.field .tetherPick span{align-self:start;display:flex;align-items:center;gap:.25em;background:#08283cee;border:1px solid #87deee;color:#bbf3ff;box-shadow:0 0 1.25em #082440aa;padding:.55em .68em;font-weight:780;white-space:nowrap}
.field .tetherPick.danger span{background:#371421eb;border-color:#ff906d;color:#ffc397}
.field .tetherPick:hover span{border-color:#fff;color:white;background:#af4834}
.field .tech b em{font-style:normal;color:#9fb5cf;font-size:.83em;padding-left:.56em;font-weight:580}
.field .skipMeet,.field .talkActions span{color:#b8c9dc;font-size:.88em}
.field .talkActions .advance{color:#ffba94;font-weight:800}
.field .advance .ico{height:1.15rem}
.field .tech{width:8.33vw}
@media(max-aspect-ratio:1/1){
 .field .attempts,.field .gates{top:12%;padding:.53rem .74rem;font-size:.9rem}
 .field .attempts{width:46vw}
 .field .gates small{font-size:.82rem}
 .field .dispatch{top:26%;max-width:none;width:95%;font-size:.97rem}
 .field .sender{top:68.2%;white-space:nowrap;font-size:.88rem}
 .field .tetherPick{top:54.5%;width:35%;grid-template-rows:1fr 10dvh 1fr}
 .field .tetherPick i{width:9dvh}
 .field .tetherPick:after{display:none}
 .field .tetherPick span{font-size:.88rem}
 .field .tetherPick em{font-size:1rem}
 .field .tech{width:18vw}
 .field .tech b em{padding-left:.26em}
 .field .submit .btn{padding:.39em .52em}
 .field .speaker small:not(:last-child){display:none}
 .field .predict{font-size:.9em}
 .field .talkActions span{max-width:60%}
}
@media(max-height:665px) and (orientation:portrait){
 .field .dispatch{top:25%;font-size:.9rem;padding:.36em .58em}
 .field .attempts,.field .gates{padding:.33em .5em}
 .field .gates small{font-size:.76rem}
 .field .sender{font-size:.82rem}
 .field .predict{font-size:.81em}
 .field .sender span{display:none}
 .field .intro h2{font-size:1em}
 .field .intro p{font-size:.9em;margin:.13em 0}
 .field .tech b em{display:none}
 .field .techs{gap:1vw}
 .field .submit .btn{font-size:.78rem}
}
@media(max-height:540px) and (orientation:landscape){
 .field .attempts,.field .gates{top:14.3%;font-size:.84rem;padding:.34em .61em}
 .field .attempts{width:12rem}
 .field .gates small,.field .beatLine{margin-top:.22rem;font-size:.84rem}
 .field .dispatch{top:13%;font-size:.91rem;max-width:43%;padding:.6em .4em}
 .field .tetherPick{height:35%}
 .field .tech b em{display:none}
 .field .submit .btn{padding:.3em .45em}
 .field .intro p{font-size:.91em}
 .field .console .intro h2{font-size:1rem}
}
@media(max-width:670px) and (orientation:landscape){
 .field .attempts{width:24vw;font-size:.78rem}
 .field .dispatch{max-width:40%;font-size:.83rem}
 .field .line small{display:none}
 .field .gates small{font-size:.75rem}
 .field .tech b{font-size:.75rem;white-space:nowrap}
 .field .submit .btn{font-size:.78rem}
 .field .predict{font-size:.78em}
}
`;
document.head.append(transferStyles);

;
'use strict';
// The receiver reconstructs captions of public sounds only. The save contains
// control positions and choice indices, never raw audio or entered text.
const afterhours=(()=>{
 const names=['공방 탁자','구내 방송','복도 수신기'],stops=[16,5,13];
 const peopleOnDuty=[1,3,2];
 const hints=['탁자 아래 접점','폐선 안내 채널','문밖의 수신등'];
 const marks=['두 번, 한 박자 쉬고','첫차 시각 05시 10분','끝말만 남은 요청'];
 const stages=['발신인 미상','복원 범위','환경음 복원','먼저 묻고 싶은 말','교대 쪽지','한 줄의 정정','전달 방법','교대 기록'];
 const stock=['기상 예약을 보류함','첫차 시각과 예약 시각이 같음','해온이 탁자를 두 번 두드림','본인 요청으로 기상 예약'];
 const lines=[
  ['알람 대신 물을 한 잔','문은 조금만 열어 두기','물컵은 오른손에 닿는 곳에'],
  ['누군가 문밖에 잠시 앉아 있기','해온이 아침까지 함께 있기','타닥, 탁. 그 박자만 한 번 더']
 ];
 let d,key,exit;
 const init=()=>({stage:0,ch:0,dials:[6,14,4],open:[false,false,false],first:-1,ask:-1,selected:[],delivery:-1});
 const k=(action,label,cls='btn',attr='')=>button('',label,cls,'data-ah="'+action+'" '+attr);
 const go=label=>k('next',label+icon('next'),'btn primary');
 const slip=(tag,info)=>'<div class="ah-slip"><small>'+tag+'</small>'+info+'</div>';
 const quote=(who,say)=>'<div class="ah-quote"><b>'+(typeof who==='number'?people[who].name:who)+'</b><p>'+say+'</p></div>';
 const options=(cmd,items)=>'<div class="ah-options">'+items.map((s,i)=>k(cmd+i,s+icon('next'),'btn')).join('')+'</div>';
 function install(){
  if($('#ah-style'))return;
  const style=document.createElement('style');style.id='ah-style';
  style.textContent=`
  .afterhours{background:linear-gradient(90deg,#07152856,#030a193d 24%,#050e1de3 68%),linear-gradient(#02091790,transparent 34%,#030913eb)}
  .afterhours .ah-room{position:relative;display:grid;grid-template-columns:39% 61%;width:min(91%,80rem);margin:0 auto;align-items:center;min-height:calc(100dvh - 4rem - var(--y));padding:2.2dvh 0 3dvh}
  .afterhours .ah-art{align-self:stretch;position:relative;min-height:58dvh;isolation:isolate}
  .ah-art .unit{height:min(115dvh,70vw);position:absolute;top:4%;left:46%;transform:translateX(-50%);filter:drop-shadow(12px 7px 12px #030919a8);animation:ah-in .55s}
  .ah-art{overflow:hidden;mask-image:linear-gradient(#000 75%,transparent 98%)}
  .ah-art .u1{height:min(106dvh,62vw)}
  .ah-art .ah-strip{position:absolute;top:71%;left:7%;padding:.62rem .8rem .66rem 1rem;display:grid;gap:.22rem;transform:skewX(-4deg);background:linear-gradient(95deg,#051224f2,#080c1f90);border-left:3px solid var(--fire);width:76%;box-shadow:0 8px 26px #05071166}
  .ah-art .ah-strip small{color:#ff996d}
  .ah-card{position:relative;background:linear-gradient(115deg,#12243bf5,#060d1cf7 77%);border:var(--thin);box-shadow:0 22px 72px #03071399,inset 0 2px 0 #fc885d;padding:clamp(1.15rem,2.1vw,2.3rem);display:grid;gap:.94rem;animation:ah-in .32s}
  .ah-card:before{content:'';position:absolute;left:0;top:0;width:2rem;height:6px;background:#ff7848}
  .ah-card h1{font-weight:750;font-size:clamp(1.3rem,2.03vw,2.14rem);letter-spacing:-.03em;margin:0}
  .ah-card p{line-height:1.62}
  .ah-card small{font-size:.79rem;letter-spacing:.08em}
  .ah-led{display:flex;gap:.4rem;align-items:center;color:#ff9e77;font-weight:bold;letter-spacing:.09em}
  .ah-led em{height:.45rem;width:.45rem;background:#fe7544;box-shadow:0 0 9px #fc7149;border-radius:50%}
  .ah-ticks{display:flex;flex:1;gap:.17rem;max-width:9.6rem}
  .ah-ticks i{height:4px;flex:1;background:#455a78}
  .ah-ticks i.on{background:#ff7d50}
  .ah-slip{position:relative;padding:1rem 1.3rem;color:#182234;box-shadow:0 6px 12px #02071385;background:repeating-linear-gradient(0deg,#61748710 0 1px,transparent 1px 1.8em),linear-gradient(121deg,#e2e2d7,#d4d0c0);line-height:1.63;font-weight:580;animation:ah-in .36s}
  .ah-slip:before{content:'';position:absolute;top:-.24rem;right:6%;width:4.25rem;height:1rem;background:#dca772c4;transform:rotate(5deg)}
  .ah-slip small{color:#7a4238;border-bottom:1px solid #816d6059;display:block;padding-bottom:.45rem;margin-bottom:.45rem;font-weight:700}
  .ah-slip del{color:#795858;text-decoration-color:#bd381d;text-decoration-thickness:2px}
  .ah-slip strong{display:block;font-weight:800;font-size:1.17em}
  .ah-slip .ah-time{display:flex;align-items:center;gap:1.3rem}
  .ah-time b{font:400 2.9rem Anton;letter-spacing:.025em}
  .ah-quote{position:relative;padding:0 0 0 .94rem;border-left:2px solid #658da9}
  .ah-quote b{color:#92dffd;font-size:.9em}
  .ah-quote p{margin:.16rem 0 0;font-size:1.05em;color:#fbfbfd}
  .ah-options{display:grid;gap:.5rem}
  .ah-options .btn{justify-content:space-between;text-align:left}
  .ah-card .primary{justify-self:end;min-width:40%;min-height:3.15rem}
  .ah-card .primary:disabled{background:#1a293b;color:#cad7e8;border:var(--thin);opacity:.88}
  .ah-ch{display:grid;grid-template-columns:repeat(3,1fr);gap:.5rem}
  .ah-ch button{display:grid;text-align:left;gap:.2rem;justify-content:start;padding:.58rem .74rem;font-size:.97em;line-height:1.25;border:var(--thin);background:#071121}
  .ah-ch small{color:#9eafc4}
  .ah-ch [aria-pressed=true]{color:#ffba95;background:#332333;border-color:#ff855d}
  .ah-ch button.done small{color:#80f0e8}
  .ah-scope{position:relative;border:1px solid #5faab977;border-radius:2px;overflow:hidden;background:repeating-linear-gradient(90deg,#518cb521 0 1px,transparent 1px 5%),repeating-linear-gradient(0deg,#518cb521 0 1px,transparent 1px 25%),#020b17}
  .ah-scope svg{width:100%;height:clamp(86px,13dvh,150px)}
  .ah-scope .ah-pass{position:absolute;top:0;bottom:0;left:0;width:20%;background:linear-gradient(90deg,transparent,#8eeafa20);border-right:1px solid #64f2ee6e;animation:ah-scan 3.8s linear infinite}
  .ah-dial{display:flex;gap:.9rem;align-items:center}
  .ah-dial input{flex:1;min-width:0;height:2.7rem;cursor:pointer}
  .ah-dial .btn{font-size:1.2rem;min-width:3rem;min-height:3rem;padding:0}
  .ah-card button:not(:disabled):hover{border-color:#ffd9bd}
  .ah-track{display:flex;justify-content:space-between;align-items:center;gap:.55rem;font-size:.9em;color:#b5cce3}
  .ah-track strong{font-size:1.05em;color:#ffaf90}
  .ah-track [data-locked=true]{color:#9affef}
  .ah-link{font-size:.9em;color:#d6e5f7;min-height:2.7rem;text-decoration:underline;text-underline-offset:.3em}
  .ah-select{display:grid;grid-template-columns:1fr 1fr;gap:.42rem}
  .ah-select button{justify-content:flex-start;padding:.7rem;text-align:left;line-height:1.32;font-size:.95em;position:relative}
  .ah-select span{flex-shrink:0;display:grid;place-items:center;font-size:1.1rem;width:1.25rem;height:1.25rem;border:1px solid #b6d8f7}
  .ah-select [aria-pressed=true]{background:#113639;border-color:#83e1dc}
  .ah-card .ah-note{font-size:.92rem;color:#a7d4e5}
  @keyframes ah-in{from{opacity:.42;translate:0 5px}}
  @keyframes ah-scan{from{translate:-110%}to{translate:520%}}
  @media(max-aspect-ratio:1/1),(max-width:640px){
   .afterhours .ah-room{display:block;width:91%;padding-top:.6rem;min-height:0}
   .afterhours .ah-art{height:clamp(95px,21dvh,250px);min-height:0;mask-image:none}
   .ah-art .unit,.ah-art .u1{height:clamp(420px,93dvh,138vw);left:29%;top:0}
   .ah-art .ah-strip{top:auto;bottom:9%;left:auto;right:1%;width:auto;min-width:39%;font-size:.93rem}
   .ah-card{gap:.83rem;padding:1.15rem}
   .ah-card small{font-size:.72rem}
   .ah-slip{padding:.82rem .9rem}
   .ah-select button{font-size:.9rem;padding:.52rem}
   .ah-ch button{padding:.5rem .3rem;justify-content:center}
   .ah-card .primary{min-width:53%}
   .ah-card .row{gap:.28rem}
   .ah-card .ah-link{font-size:.82rem}
   .ah-card .ah-ticks{max-width:5rem}
   .ah-time b{font-size:2.4rem}
  }
  @media(max-height:560px) and (orientation:landscape){
   .afterhours .ah-room{padding-top:.7rem;grid-template-columns:33% 67%}
   .ah-card{font-size:.96rem;gap:.58rem;padding:1rem 1.2rem}
   .afterhours .ah-art{position:sticky;top:0;height:85dvh;align-self:start}
   .ah-art .unit,.ah-art .u1{height:107dvh}
   .ah-art .ah-strip{width:90%;left:2%}
  }
  @media(prefers-reduced-motion:reduce){.ah-card,.ah-slip,.ah-art .unit,.ah-scope .ah-pass{animation:none}}
  `;
  document.head.append(style);
 }
 function transcript(){
  const ch=d.ch;
  if(ch===0)return slip('02시 11분 · 탁자 아래','탁, 탁. 잠시 조용해졌다가 다시 탁. 양철 뚜껑이 구르는 소리.')+
    quote(1,story.echo===0?'서하 선배, 이 박자 기억나? 캔 복숭아 마지막 조각까지 꺼내는 내 필살기. 공방에 있던 건 나야. 이걸 호출 신호로 받았다고?':'야, 나 천재인가 봐. 숟가락으로 양철통 두드려서 방 한 칸을 깨울 뻔했어. 이거 내 야식이잖아.')+
    quote('선우','복숭아였어요? 어쩐지. 저녁부터 자꾸 어딘가에서 여름 냄새가 나서.');
  if(ch===1)return slip('02시 12분 · 폐선 구간','지직. “이 역의 첫차는 오전 다섯 시 십 분……” 매번 같은 곳에서 가래 끓는 소리가 난다.')+
    quote(3,story.echo===1?'그 안내, 제가 했습니다. 문에서 물러서 달란 안내 뒤에 붙는 말이에요. 녹음하던 날 감기가 심해서요.':'그때 저는 감기에 걸려 있었습니다. 저렇게 오래된 방송을 아직도 트는군요. 첫차요? 그 역은 이제 지도에도 없습니다.')+
    quote('선우','그럼 저 사람도 밤마다 일어나서 같은 시간에 목이 아프겠네요.');
  return slip('02시 13분 · 복도','바퀴가 문턱에 걸린다. 스치는 종이컵. [사람 목소리 감지]　수신 중단')+
   quote('차이솔의 필담','여기서 끊었어요. 시스템은 잘린 말을 「깨워 주세요」로 채웠어요. 빈 부분은 그대로 뒀습니다.')+
   quote('선우','컵 좀 치워 달라고 했던 것도 같은데. ……그걸 확인하려고 또 듣진 말아 주세요.');
 }
 function trace(channel,delta){
  const pattern=[[.31,.43,.72],[.18,.35,.51,.76],[.24,.39,.48,.59,.8]][channel];
  let path='';
  for(let x=0;x<=620;x+=2){
   const q=(x-310-delta*12)/620+.5;
   let amp=0;
   for(let i=0;i<pattern.length;i++)amp+=(1-i*.11)*Math.exp(-((q-pattern[i])**2)*960);
   const y=64-(2+amp*54)*(.71*Math.sin(q*186)+.25*Math.sin(q*420));
   path+=(x?'L':'M')+x+' '+y.toFixed(1);
  }
  return path;
 }
 function adjust(n){
  const ch=d.ch,was=d.dials[ch];
  d.dials[ch]=Math.min(20,Math.max(0,n));
  const delta=d.dials[ch]-stops[ch],ok=!delta;
  if(was!==d.dials[ch]&&ok)fx('latch',.48);
  const txt=ok?'파형 일치':(delta<0?'오른쪽으로':'왼쪽으로')+(Math.abs(delta)<3?' 한 칸씩':' 이동');
  const slider=$('#ah-range');slider.value=d.dials[ch];
  slider.setAttribute('aria-valuetext',txt);
  $('#ah-match').dataset.locked=ok;
  $('#ah-match').textContent=txt;
  $('#ah-path').setAttribute('d',trace(ch,delta));
  $('#ah-unseal').disabled=!ok;
  $('#ah-unseal').textContent=ok?'수신 기록 열기':'파형을 맞춰 주세요';
  save(key,d);
 }
 function receiver(){
  const ch=d.ch,count=d.open.filter(Boolean).length;
  const tabs='<div class="ah-ch">'+names.map((name,i)=>k('ch'+i,'<small>0'+(i+1)+(d.open[i]?'　✓':'')+'</small><b>'+name+'</b>',d.open[i]?'done':'','aria-pressed="'+(i===ch)+'"')).join('')+'</div>';
  if(d.open[ch])return tabs+transcript()+'<div class="row"><small>복원　'+count+' / 3</small>'+(count===3?go('선우와 마주 앉기'):k('ch'+d.open.indexOf(false),'다음 채널'+icon('next'),'btn primary'))+'</div>';
  return tabs+'<p>다이얼을 움직여 주황색 신호를 하늘색 원본에 포개세요.</p>'+
    '<div class="ah-scope"><svg viewBox="0 0 620 128" preserveAspectRatio="none" aria-hidden="true"><path d="'+trace(ch,0)+'" stroke="#77e9fa" fill="none" stroke-width="4"/><path id="ah-path" stroke="#ff8953" fill="none" stroke-width="2.5"/></svg><div class="ah-pass"></div></div>'+
    '<div class="ah-track"><span>'+hints[ch]+'</span><strong id="ah-match" aria-live="polite"></strong></div>'+
    '<div class="ah-dial">'+k('less','−','btn','aria-label="왼쪽 한 칸"')+'<input id="ah-range" type="range" step="1" min="0" max="20" aria-label="수신 다이얼">'+k('more','＋','btn','aria-label="오른쪽 한 칸"')+'</div>'+
    '<div class="row">'+k('match','해온에게 맡기기','ah-link')+k('open','기록 열기','btn primary','id="ah-unseal" disabled')+'</div>';
 }
 function notes(){
  const a=lines[d.ask];
  return [stock[0],a[0],stock[1],stock[2],a[1],stock[3]];
 }
 function compose(){
  const list=notes();
  return '<p>선우가 다음 교대자에게 전하고 싶은 두 줄을 골라 보세요. 쪽지는 건네기 전에 함께 읽습니다.</p>'+
   '<div class="ah-select">'+list.map((line,i)=>{const picked=d.selected.includes(i);return k('add'+i,'<span>'+(picked?'✓':'')+'</span>'+line,'btn','aria-pressed="'+picked+'"')}).join('')+'</div>'+
   slip('교대 쪽지 · 연필 초안',[0,1].map(i=>(i+1)+'.　'+(list[d.selected[i]]||'_________________')).join('<br>'))+
   '<div class="row">'+k('back','다시 물어보기','ah-link')+k('check','먼저 보여주기','btn primary',d.selected.length===2?'':'disabled')+'</div>';
 }
 function page(){
  const a=lines[d.ask],seat=d.ask===1;
  switch(d.stage){
   case 0:return slip('제4격리동 · 자동 배정 전표　04–071','<div class="ah-time"><b>05:10</b><div><strong>기상 예약</strong>사유　본인 요청</div></div>')+
    '<p>새벽 두 시 십칠 분. 해온이 부스러기를 털며 프린터 밑에서 종이 한 장을 주웠다. '+(story.report===0?'내가 아까 거부 사유를 눌러 쓴 자리에 「본인 요청」이 인쇄돼 있었다.':'내가 비워 둔 칸을 확인하러 올 다음 반이 기상 담당으로 찍혀 있었다.')+'</p>'+
    quote('선우','이거, 제가 깨워 달라고 했어요? 컵을 어디에 놓을지 여쭤본 것까진 기억나요.')+
    quote(1,'세상에. 선배, 얘 사람 말 한마디 듣는 데 마이크를 세 개나 써. 근데 셋 다 딴소리를 듣네?')+go('복원할 범위 묻기');
   case 1:return '<p>'+(story.care===0?'나는 비를 피하던 그때처럼 바닥에 앉았다. 선우 씨가 종이컵을 조금 옮겨 내 자리를 만들어 줬다.':'천으로 감싼 컵이 내 쪽으로 밀려왔다. 나는 문간에서 한 약속대로 지금 필요한 걸 물었다.')+'</p>'+
    quote('선우','제가 잠결에 부탁한 거면 어쩌죠? 문밖에서 났던 소리만 같이 찾아볼래요. 제 목소리가 들리면 거기서 멈춰 주세요.')+
    quote(1,'그럼 선생님이 여기 앉으세요. 정지 버튼은 선생님 쪽으로 돌려 놓을게요. ……선배, 내가 앉던 방석 갖다 줘. 저 의자 엉덩이 시려.')+
    slip('차이솔의 수신 메모','복원 허용　공방과 복도에 남은 환경음<br>선우의 목소리 감지 시 즉시 차단<br>출력 방식　문자 기록만 표시')+go('수신기 켜기');
   case 2:return receiver();
   case 3:return '<p>'+['선우 씨가 손끝으로 해온의 박자를 흉내 냈다. 세 번째는 일부러 늦게.','선우 씨가 종이컵 위에 첫차 시각을 썼다. 숫자 위로 작은 기찻길이 났다.','선우 씨는 줄곧 정지 버튼에 손을 얹고 있었다. 센서에 불이 꺼지자 그제야 손을 뗐다.'][d.first]+'</p>'+
    quote('차이솔의 필담','탁자 소리로 호출이 열리고, 첫차 방송에서 시각을 받아 왔어요. 마지막엔…… 누가 부탁했는지 모릅니다.')+
    quote('선우','세 소리를 한 사람 말로 붙여 놓았군요. 그런데 저, 이제 정말 졸려요. 서하 씨, 내일 아침에 또 처음부터 설명해야 해요?')+
    '<p>나는 알람을 보류하고 전표를 뒤집었다. 오늘 밤의 부탁을 두 줄만 적어 전해도 되는지 물었다. 선우 씨가 고개를 끄덕였다.</p>'+
    options('ask',['“아침엔 어떻게 해 드릴까요?”','“여기 혼자 계셔도 괜찮아요?”']);
   case 4:return quote('선우',seat?'오늘은 누가 잠깐 문밖에 앉아 있으면 좋겠어요. 해온 씨가 밤새 계실 수 있을까요?':'저 혼자 잘 수 있어요. 문만 조금 열어 주세요. 알람 말고 물 한 잔이면 돼요.')+compose();
   case 5:return slip('선우가 선을 그은 자리',a[0]+'<br><del>'+a[1]+'</del>')+
    quote('선우',seat?'아, 잠깐만요. 그 줄은 지워 주세요. 이걸 쓰면 저 사람이 밤새 퇴근을 못 하잖아요. 저 소리만 한 번 더 들려주면 돼요.':'어라. 문 조금만 열어 달라는 건 제가 직접 할게요. 부탁이 하나 바뀌었어요. 물컵은 오른손 쪽에 두어 주세요. 왼손은 지금 자고 있어서요.')+
    quote(1,seat?'어이쿠. 내 인기 언제까지 가나 했더니 숟가락에 밀리네. 좋아요. 앙코르는 한 번만!':'그럼 오른손 선생님은 컵 받으시고요. 왼손 선생님은 이따 깨시면 복숭아 드세요. 두 분이 싸우지는 마시고.')+
    go('선우가 고친 대로 옮겨 적기');
   case 6:return slip('교대 쪽지 · 오늘 밤만',a[0]+'<br>'+a[2])+
    quote('선우','혹시 제가 자고 있으면 이 두 줄만 전해 주세요. 지금은 이름 안 써도 되죠? 이름은 제가 깼을 때 다시 물어봐 주세요.')+
    '<p>다섯 시 팔 분. 복도 끝에서 다음 반의 발소리가 들린다. 문 앞을 지나는 사람이라면 누구나 컵 밑을 들춰 볼 수 있다. 교대자의 옷깃에는 수신등이 켜져 있다.</p>'+
    quote(0,'“전하는 방법은요?”<br>“그건 서하 씨한테 맡길게요.”')+
    options('send',['컵 밑에 쪽지를 접어 두기','교대자에게 손으로 건네기']);
   case 7:return slip('04–071　/　기상 예약 보류','<strong>'+(d.delivery?'손에서 손으로':'컵 하나의 무게')+'</strong>'+a[0]+'<br>'+a[2])+
    '<p>'+(d.delivery?'교대자가 쪽지를 소매에 넣었다. 인사를 하려고 몸을 숙일 때, 옷깃의 빨간 불이 종이 모서리를 한 번 훑었다.':'종이를 두 번 접어 컵 아래 놓았다. 복도에서 발소리가 멀어졌다. 다음 반이 쪽지를 보았는지는 아직 모른다.')+'</p>'+
    '<p>'+(seat?'탁, 탁. 선우 씨가 눈을 감았다. 해온은 마지막 한 번을 치지 못한 채 한참이나 숟가락을 들고 있었다.':'선우 씨가 컵을 받아 오른쪽에 놓았다. 빈손을 이불 속에 넣고, 그 안에서 두 손을 맞잡는 모양이었다.')+'</p>'+
    quote(1,seat?'선배. 지금 내가 돌아서면 이 소리 끝나는 거잖아. ……딱 한 박자만 더 있다 가자.':'선배. 너도 자. 난 다섯 시 십 분에 일어날 거야. ……누가 괜히 또 깨우러 오나 보려고.')+
    '<p class="ah-note">나는 내 이름만 적었다. 윤서하. 이 쪽지를 접은 사람.</p>'+
    '<div class="row">'+k('replay',icon('repeat')+'다시 교대하기','btn')+k('done','기억보관소','btn primary')+'</div>';
  }
 }
 function fx(name,level){if(typeof playFX==='function')playFX(name,level)}
 function render(){
  save(key,d);
  const who=[1,2,peopleOnDuty[d.ch],0,0,1,0,1][d.stage];
  const sub=d.stage===2?'CH. 0'+(d.ch+1)+'　 /　'+names[d.ch]:'심야 교대　 /　'+pad(d.stage+1);
  const ticks=stages.map((_,i)=>'<i class="'+(i<=d.stage?'on':'')+'"></i>').join('');
  const title=['다섯 시 십 분','버튼은 선우 쪽으로','세 갈래의 소리','전표 뒷면','연필로 두 줄','잠깐만요','이름을 쓰는 자리','서하의 야간 일지'][d.stage];
  const panel='<div class="row"><div class="ah-led"><em></em><small>'+stages[d.stage]+'</small></div><div class="ah-ticks">'+ticks+'</div></div><h1>'+title+'</h1>'+page();
  if(screenName!=='afterhours'){
   view('afterhours','bridge',header('심야 교대','EX　/　04–071',exit)+
    '<div class="ah-room"><div class="ah-art" aria-hidden="true"></div><article class="ah-card"></article></div>');
   $('.ah-room').addEventListener('click',e=>{
    const b=e.target.closest('button[data-ah]');
    if(b&&!b.disabled)act(b.dataset.ah);
   });
  }
  $('#back').className=d.stage<2?'ward':d.stage===2?['bridge','bridge','ward'][d.ch]:d.stage<6?'bridge':'ward';
  const art=$('.ah-art'),card=$('.ah-card');
  if(art.dataset.id!==String(who)){
   art.innerHTML=unit(who)+'<div class="ah-strip"><small></small><b>'+people[who].name+'　·　'+people[who].role+'</b></div>';
   art.dataset.id=who;
  }
  $('.ah-strip small').textContent=sub;
  card.innerHTML=panel;
  if($('#ah-range')){
   $('#ah-range').oninput=e=>adjust(+e.target.value);
   adjust(d.dials[d.ch]);
  }
 }
 function act(cmd){
  const i=Number(cmd.slice(-1));
  if(cmd==='less'||cmd==='more'||cmd==='match')return adjust(cmd==='match'?stops[d.ch]:d.dials[d.ch]+(cmd==='less'?-1:1));
  if(cmd==='next')d.stage++;
  else if(/^ch[0-2]$/.test(cmd))d.ch=i;
  else if(cmd==='open'){
   if(d.dials[d.ch]!==stops[d.ch])return;
   if(d.first===-1)d.first=d.ch;
   d.open[d.ch]=true;fx(['move11','impact31','impact21'][d.ch],.31);
  }
  else if(cmd.startsWith('ask')){d.ask=i;d.stage=4;d.selected=[]}
  else if(cmd==='back')d.stage=3;
  else if(cmd.startsWith('add')){
   if(d.selected.includes(i))d.selected=d.selected.filter(x=>x!==i);
   else{if(d.selected.length===2)d.selected.shift();d.selected.push(i)}
   const scroll=game.scrollTop;
   render();game.scrollTop=scroll;
   $('[data-ah="'+cmd+'"]').focus({preventScroll:true});
   return;
  }
  else if(cmd==='check'){
   const other=d.selected.find(x=>x!==1&&x!==4);
   if(other!==undefined){
    const text={0:'보류는 서하 씨가 했잖아요. 그 줄은 앞장에 있고요. 뒷면엔 제가 부탁한 것만 두 줄 있으면 좋겠어요.',2:'첫차는 안 온다면서요. 저는 내일 아침에도 여기 있을지 몰라요. 시간은 안 써 주셨으면 해요.',3:'그 박자를 계속 듣고 싶긴 해요. 그래도 해온 씨 야식 먹은 것까지 근무 일지에 올라가면 좀 그렇잖아요.',5:'그 말을 누가 했는지 모른다고 같이 확인했잖아요. 제 부탁은 지금 제가 한 말이에요.'};
    popup('선우가 짚은 줄',slip('연필 초안',notes()[other])+ '<p>“'+text[other]+'”</p>'+button('dialog.close()','다시 적기','btn primary'));
    d.selected=d.selected.filter(x=>x!==other);
    render();return;
   }
   d.stage=5;
  }
  else if(cmd.startsWith('send')){d.delivery=i;d.stage=7;fx('latch',.5)}
  else if(cmd==='done')return archive(1);
  else if(cmd==='replay')d=init();
  render();game.scrollTop=0;
  if(game.scrollHeight>game.clientHeight+2&&$('.ah-card').getBoundingClientRect().bottom>innerHeight)
   game.scrollTop=Math.min(game.scrollHeight-game.clientHeight,Math.max(0,$('.ah-card').offsetTop));
 }
 return function afterhours(){
  if(!read('cleared',story.done))return popup('심야 교대','제1부를 마친 뒤 열리는 야간 기록입니다.');
  install();
  exit=screenName==='ending'?'ending()':screenName==='home'?'home()':'archive(1)';
  key='afterhours1_'+[story.care,story.echo,story.report].join('_');
  d=read(key,null)||init();
  render();
 };
})();


;
'use strict';
// Patrol inventory and progress share a single commit. No story, replay, PvP or
// audio keys participate in either a normal save or a backup restoration.
const Gear=(()=>{
 const key='sweep07_patrol_v1',capacity=90,sets=['심박','절연','공명'],slots=['장갑','외투','무전기'];
 const ranks=['표준','정밀','특수'],keys=['hp','atk','crit','resist'],names=['체력','공격력','치명 확률','상태 저항'],units=['','%','%p','%p'];
 const base=[[9,10,4,4],[17,3,3,8],[9,5,7,5]];
 const bias=[[0,2,1,0],[3,0,0,2],[0,0,2,1]];
 const focus=[2,1,1,1];
 const synergy=[[[0,3,0,0],[3,0,2,0]],[[4,0,0,3],[0,2,0,0]],[[0,0,2,0],[0,0,0,5]]];
 const tuning=[[38,49,60,72],[52,65,78,86],[68,80,91,100]];
 const maxBytes=131072;
 const engine=()=>typeof Duel!=='undefined'?Duel:require('./engine.js');
 const int=(x,lo,hi)=>Number.isSafeInteger(x)&&x>=lo&&x<=hi;
 const character=i=>int(i,0,engine().people.length-1);
 const seats=4;
 const enemies=[[2,0,1,7],[4,0,3,1],[3,1,5,6],[4,5,2,7],[1,2,6,4],[0,6,3,2],[3,1,4,5],[7,5,6,0],[3,4,5,7]];
 const foes=level=>enemies[level-1].slice();
 const teamOK=(a,n=seats)=>Array.isArray(a)&&a.length===n&&a.every(character)&&new Set(a).size===n;
 // Inactive v1 saves add one missing member. An in-flight v1 replay must
 // keep the original actors, offsets, equipment and turn limit until settled.
 function readyTeam(d){
  if(d.run===null&&d.team.length===3){
   const spare=engine().people.map((_,i)=>i).filter(id=>!d.team.includes(id));
   const worn=id=>d.items.filter(q=>q.owner===id).length;
   spare.sort((a,b)=>worn(b)-worn(a)||a-b);
   d.team=[...d.team,spare[0]];
  }
  return d;
 }
 const exact=(o,fields)=>o&&typeof o==='object'&&!Array.isArray(o)&&Object.keys(o).sort().join('|')===fields.split(' ').sort().join('|');
 const same=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
 const make=(id,set,slot,rank,trait)=>({id,set,slot,rank,trait,level:0,owner:-1,locked:false});
 function fresh(){
  return {version:1,revision:0,team:[0,1,2,3],next:1,run:null,clears:Array(9).fill(0),parts:6,seq:3,
   items:[make(1,0,0,0,1),make(2,1,1,0,0),make(3,2,2,0,2)]};
 }
 function stats(item){
  return base[item.slot].map((n,i)=>Math.max(1,Math.round((n+bias[item.set][i]+(i===item.trait?focus[i]:0))*tuning[item.rank][item.level]/100)));
 }
 function kit(d,id){return slots.map((_,j)=>d.items.find(q=>q.owner===id&&q.slot===j))}
 function total(loadout){
  const values=[0,0,0,0],counts=[0,0,0];
  function add(row){row.forEach((n,i)=>values[i]+=n)}
  for(const q of loadout)if(q){add(stats(q));counts[q.set]++}
  counts.forEach((count,j)=>{for(let i=2;i<=count;i++)add(synergy[j][i-2])});
  return values;
 }
 function summed(d,id){
  const v=total(kit(d,id));
  return Object.fromEntries(keys.map((k,i)=>[k,v[i]]));
 }
 function cost(q){return [3,6,10][q.level]+q.rank}
 function recycle(q){
  let price=0;
  for(let level=0;level<q.level;level++)price+=cost({...q,level});
  return [2,5,9][q.rank]+Math.floor(price/2);
 }
 const title=q=>sets[q.set]+' '+slots[q.slot];
 function requireThat(ok,reason='저장 내용이 올바르지 않습니다.'){if(!ok)throw Error(reason)}
 function validItem(q,last){
  return exact(q,'id set slot rank trait level owner locked')&&int(q.id,1,last)&&int(q.set,0,2)&&int(q.slot,0,2)&&int(q.rank,0,2)&&int(q.trait,0,3)&&int(q.level,0,3)&&(q.owner===-1||character(q.owner))&&typeof q.locked==='boolean';
 }
 // Reconstruct the run from legal commands. No imported names, rich text or
 // arbitrary combat objects are ever trusted on a restore.
 function replay(d,r){
  requireThat(exact(r,'level team state lastEvent commands')&&int(r.level,1,d.next)&&same(r.team,d.team));
  const D=engine(),s=r.state,n=d.team.length;
  requireThat(s&&Array.isArray(s.units)&&D.teamSize(s)===n&&int(s.seed,0,0xffffffff)&&Array.isArray(r.commands)&&r.commands.length<=D.turnLimit(s));
  const enemy=s.units.slice(n).map(q=>q?.id);
  requireThat(teamOK(enemy,n)&&(n===3||same(enemy,foes(r.level))));
  let state=D.startPatrol([d.team,enemy],0,{level:r.level,seed:s.seed,bonus:d.team.map(i=>summed(d,i))}),lastEvent=null;
  for(const c of r.commands){
   requireThat(Array.isArray(c)&&c.length===2);
   const accepted=D.accept(state,state.turn,{mode:c[0],target:c[1]},0);
   requireThat(accepted);
   state=accepted.state;lastEvent=accepted.event;
  }
  requireThat(same(s,state)&&same(lastEvent,r.lastEvent),'출동 기록과 실제 전투 결과가 일치하지 않습니다.');
 }
 function validate(d){
  const fields='version revision next team clears parts seq items run';
  // Existing v1 snapshots have no streak. Keep their exact team and run.
  if(exact(d,fields+' streak')){
   requireThat(exact(d.streak,'level count')&&int(d.streak.level,1,d.next)&&int(d.streak.count,1,999));
  }else requireThat(exact(d,fields));
  requireThat(d.version===1&&int(d.revision,0,1e12)&&int(d.next,1,9)&&(teamOK(d.team)||teamOK(d.team,3)));
  requireThat(Array.isArray(d.clears)&&d.clears.length===9&&d.clears.every(x=>int(x,0,1e8)));
  const first=d.clears.findIndex(n=>!n);
  requireThat((first<0?9:first+1)===d.next&&(first<0||!d.clears.slice(first).some(Boolean)));
  requireThat(int(d.parts,0,1e11)&&int(d.seq,3,1e9)&&d.seq===3+d.clears.reduce((a,b)=>a+b,0));
  requireThat(Array.isArray(d.items)&&d.items.length<=capacity);
  const ids=new Set(),worn=new Set();
  for(const q of d.items){
   requireThat(validItem(q,d.seq)&&!ids.has(q.id));ids.add(q.id);
   if(q.owner!==-1){
    const pair=q.owner*3+q.slot;
    requireThat(!worn.has(pair));worn.add(pair);
   }
  }
  // Every victory adds one item. Even recycling all missing items at
  // the highest rate cannot finance a larger pool or its paid upgrades.
  const earned=d.clears.reduce((sum,n,i)=>sum+n*(3+Math.floor(i/3))+(n?5:0),6);
  const paid=d.items.reduce((sum,q)=>{
   for(let j=0;j<q.level;j++)sum+=cost({...q,level:j});
   return sum;
  },0);
  requireThat(d.parts+paid<=earned+(d.seq-d.items.length)*9);
  if(d.run!==null)replay(d,d.run);
  return readyTeam(d);
 }
 function parse(raw){
  requireThat(typeof raw==='string'&&raw.length<=maxBytes);
  let data;
  try{data=JSON.parse(raw)}catch{throw Error('JSON 저장 파일을 읽을 수 없습니다.')}
  return validate(data);
 }
 let error='';
 function fail(e){
  error=e.name==='Error'&&/^[가-힣JSON]/.test(e.message)?e.message:'저장 공간에 접근할 수 없습니다. 브라우저의 저장 권한과 용량을 확인하세요.';
  return false;
 }
 function read(){
  try{
   const raw=localStorage.getItem(key);
   const d=raw===null?fresh():parse(raw);error='';return d;
  }catch(e){fail(e);return {...fresh(),invalid:true}}
 }
 function commit(data,previous){
  validate(data);
  const json=JSON.stringify(data);
  requireThat(json.length<=maxBytes,'저장 용량을 초과했습니다.');
  requireThat(localStorage.getItem(key)===previous,'다른 창에서 변경했습니다. 다시 확인하세요.');
  localStorage.setItem(key,json);
  error='';return true;
 }
 function change(fn,expected){
  try{
   const raw=localStorage.getItem(key),d=raw===null?fresh():parse(raw);
   requireThat(expected===undefined||expected===d.revision,'다른 창에서 변경했습니다. 다시 확인하세요.');
   const result=fn(d);
   d.revision++;commit(d,raw);
   return result||true;
  }catch(e){return fail(e)}
 }
 function saveTeam(team,expected){
  return change(d=>{
   requireThat(!d.run&&teamOK(team),'진행 중인 출동과 편성을 확인하세요.');
   d.team=team.slice();
  },expected);
 }
 function start(level,team,state){
  return change(d=>{
   requireThat(!d.run&&int(level,1,d.next)&&teamOK(team),'진행 중인 출동과 편성을 확인하세요.');
   d.team=team.slice();d.run={level,team:d.team,state,lastEvent:null,commands:[]};
  });
 }
 function advance(r,state,event){
  requireThat(r&&r.state.result===null&&event,'이미 처리했거나 종료한 출동입니다.');
  const next=engine().accept(r.state,r.state.turn,event,0);
  requireThat(next&&same(next.state,state)&&same(next.event,event),'현재 출동의 턴 기록과 맞지 않습니다.');
  r.commands.push([event.mode,event.target]);r.state=next.state;r.lastEvent=next.event;
 }
 function checkpoint(state,event){return change(d=>advance(d.run,state,event))}
 function abandon(){return change(d=>{requireThat(d.run,'진행 중인 출동이 없습니다.');d.run=null})}
 function roll(max){return Math.floor(Math.random()*max)}
 function drop(id,level,first){
  // Prefer the named set; any room may also contain the other two sets.
  const preferred=(level-1)%3,choice=roll(100);
  const set=(preferred+(choice<70?0:choice<85?1:2))%3;
  const chance=roll(100),special=[0,0,0,8,13,22,31,42,55][level-1];
  const standard=[65,54,42,36,26,20,14,8,0][level-1];
  let rank=chance<special?2:chance>=100-standard?0:1;
  if(first)rank=Math.max(rank,level>=6?2:1);
  return make(id,set,roll(3),rank,roll(4));
 }
 function finish(state){
  return change(d=>{
   const r=d.run;
   requireThat(r&&state&&int(state.result,0,2),'이미 정산했거나 종료 전인 출동입니다.');
   if(!same(state,r.state)){
    const D=engine();
    const last=D.commands(r.state).map(c=>D.accept(r.state,r.state.turn,c,0)).find(x=>same(x.state,state));
    requireThat(last,'마지막 턴을 확인하지 못했습니다.');advance(r,state,last.event);
   }
   d.run=null;
   const result={item:null,parts:0,first:false,converted:false};
   if(state.result!==0){
    d.streak={level:r.level,count:d.streak?.level===r.level?Math.min(999,d.streak.count+1):1};
    return result;
   }
   if(d.streak?.level===r.level)delete d.streak;
   const n=r.level;result.first=d.clears[n-1]++===0;
   d.next=Math.min(9,Math.max(d.next,n+1));
   const q=drop(++d.seq,n,result.first);
   result.parts=3+Math.floor((n-1)/3)+(result.first?5:0);
   if(d.items.length<capacity){d.items.push(q);result.item=q}
   else{result.converted=true;result.parts+=recycle(q)}
   d.parts+=result.parts;return result;
  });
 }
 function alter(action,id,who,revision){
  return change(d=>{
   requireThat(!d.run,'출동을 마치거나 중단한 뒤 정비하세요.');
   const q=d.items.find(a=>a.id===id);
   requireThat(q&&character(who),'대원과 장비를 다시 선택하세요.');
   switch(action){
    case 'equip':{
     const old=kit(d,who)[q.slot];
     if(old)old.owner=-1;
     q.owner=who;
     break;
    }
    case 'release':requireThat(q.owner===who);q.owner=-1;break;
    case 'lock':q.locked=!q.locked;break;
    case 'upgrade':
     requireThat(q.level<3&&d.parts>=cost(q),'강화 단계와 보유 부품을 확인하세요.');
     d.parts-=cost(q);q.level++;break;
    case 'salvage':
     requireThat(!q.locked&&q.owner===-1,'잠금 또는 착용 중인 장비입니다.');
     d.parts+=recycle(q);d.items=d.items.filter(x=>x!==q);break;
    default:throw Error('지원하지 않는 작업입니다.');
   }
  },revision);
 }
 // Only identical standard pieces, same trait included. Keep the latest
 // representative; locks, worn pieces and upgrades are never candidates.
 function spares(d){
  const protectedKeys=new Set(),extra=[];
  for(const q of d.items.slice().sort((a,b)=>b.id-a.id)){
   if(q.owner!==-1||q.locked||q.level!==0||q.rank!==0)continue;
   const type=q.set+'-'+q.slot+'-'+q.trait;
   if(!protectedKeys.has(type))protectedKeys.add(type);else extra.push(q);
  }
  return extra;
 }
 function reclaim(ids,revision){
  return change(d=>{
   requireThat(!d.run,'출동이 끝난 뒤 정비하세요.');
   const allowed=spares(d),chosen=new Set(ids);
   requireThat(chosen.size>0&&chosen.size===ids.length&&allowed.filter(q=>chosen.has(q.id)).length===ids.length,'분해할 수 있는 중복 장비를 다시 확인하세요.');
   d.items=d.items.filter(q=>{
    if(!chosen.has(q.id))return true;
    d.parts+=recycle(q);return false;
   });
  },revision);
 }
 function advice(d){
  const active=d.items.filter(q=>d.team.includes(q.owner));
  const summary={filled:active.length,who:d.team[0],parts:d.parts,fit:null,upgrade:null};
  for(const who of d.team){
   for(const [slot,existing] of kit(d,who).entries()){
    if(existing)continue;
    const best=d.items.filter(q=>q.owner===-1&&q.slot===slot).sort((a,b)=>b.rank-a.rank||b.level-a.level)[0];
    if(best)return {...summary,who,fit:best};
   }
  }
  const upgrade=active.filter(q=>q.level<3&&cost(q)<=d.parts).sort((a,b)=>b.rank-a.rank||a.level-b.level)[0];
  if(upgrade)return {...summary,who:upgrade.owner,upgrade};
  return summary;
 }
 function exported(){
  const d=read();if(d.invalid)return false;
  return JSON.stringify({format:'SWEEPERS-PATROL-1',data:d});
 }
 function inspect(text){
  requireThat(typeof text==='string'&&text.length<=maxBytes);
  let p;
  try{p=JSON.parse(text)}catch{throw Error('JSON 저장 파일을 읽을 수 없습니다.')}
  requireThat(exact(p,'format data')&&p.format==='SWEEPERS-PATROL-1','스위퍼즈 출동 백업 파일이 아닙니다.');
  return validate(p.data);
 }
 function restore(text,previous){
  try{
   const d=inspect(text);
   d.revision++;
   return commit(d,previous);
  }catch(e){return fail(e)}
 }
 function summary(vals){return vals.map((v,i)=>v?names[i]+' +'+v+units[i]:'').filter(Boolean).join(' · ')}
 function describe(q){return title(q)+' · '+ranks[q.rank]+' +'+q.level+'<br>'+summary(stats(q))}
 function tile(q){
  return '<span class="gr-tile gr-r'+q.rank+' gr-h'+q.set+' gr-v'+q.slot+'" role="img" aria-label="'+title(q)+' '+ranks[q.rank]+' 강화 '+q.level+'단계"><i></i><b>+'+q.level+'</b></span>';
 }
 // Workshop UI uses the same reads, previews and atomic edits as the run.
 const lockIcon=locked=>'<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><rect x="5" y="10" width="14" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0'+(locked?'v3':'')+'M12 14v3"/></svg>';
 function btn(action,label,cls='',attrs=''){return button('',label,cls,'data-gr="'+action+'" '+attrs)}
 function modal(name,body,callback){
  popup(name,'<div class="gr-modal">'+body+'</div>');
  dialog.scrollTop=0;
  const inner=dialog.querySelector('.gr-modal');
  inner.onclick=e=>{
   const target=e.target.closest('button[data-gr]');
   if(!target)return;
   if(target.dataset.gr==='cancel')dialog.close();
   else if(callback)callback(target.dataset.gr);
  };
  return inner;
 }
 const confirmRow=label=>'<div class="gr-pair">'+btn('cancel','취소','btn')+btn('accept',label,'btn primary')+'</div>';
 function message(text){modal('공방 기록','<p>'+text+'</p>'+btn('cancel','닫기','btn'))}
 function backup(){
  const before=read(),bad=before.invalid;
  const note=bad?'<p class="gr-bad">저장 내용을 확인할 수 없습니다. 복구할 정상 파일을 선택하세요.</p>':'';
  const inner=modal('출동 기록 백업',note+
   '<p>이 기기의 출동 진도, 편성, 장비와 부품, 진행 중인 전투를 한 파일로 보관합니다. 이야기와 대전 기록은 그대로 유지됩니다.</p>'+
   '<div class="gr-pair">'+btn('out','JSON 내보내기','btn',bad?'disabled':'')+btn('in','파일 가져오기','btn primary')+'</div>'+
   '<input hidden type="file" accept=".json,application/json"><p>현재 기록을 먼저 내보내면 복원 전으로 돌아갈 수 있습니다. 기기 간 자동 동기화는 지원하지 않습니다.</p>',
   act=>{
    if(act==='in'){inner.querySelector('input').click();return}
    const file=exported();
    if(!file)return message(error);
    const link=document.createElement('a'),url=URL.createObjectURL(new Blob([file],{type:'application/json'}));
    link.download='sweepers-patrol-'+new Date().toISOString().slice(0,19).replaceAll(':','-')+'.json';
    link.href=url;inner.append(link);link.click();link.remove();setTimeout(()=>URL.revokeObjectURL(url),4000);
   });
  inner.querySelector('input').onchange=async e=>{
   const file=e.target.files[0];
   if(!file)return;
   try{
    requireThat(file.size<=maxBytes,'파일이 너무 큽니다. 출동 백업 파일을 선택하세요.');
    const text=await file.text();
    if(!inner.isConnected||!dialog.open)return;
    const d=inspect(text),raw=localStorage.getItem(key);
    const brief=s=>'해금 '+s.next+'단계 · 완료 '+s.clears.reduce((a,b)=>a+b,0)+'회 · 장비 '+s.items.length+'개 · 부품 '+s.parts+'개'+' · '+s.team.length+'인'+(s.run?' 출동 중':' 편성');
    const current=raw===null?fresh():(()=>{try{return parse(raw)}catch{return null}})();
    modal('출동 기록 덮어쓰기', '<p><b>지금 이 기기</b><br>'+(current?brief(current):'손상된 기록')+'</p><p><b>가져올 기록</b><br>'+brief(d)+'</p>'+
     '<p class="gr-bad">현재 장비와 진행 중인 출동까지 교체됩니다. 이 작업은 되돌릴 수 없습니다.</p>'+confirmRow('덮어쓰기'),()=>{
      if(!restore(text,raw))return message(error);
      dialog.close();if(screenName==='gear')open(d.team[0]);else patrolHome();
      message('출동 기록을 가져왔습니다.');
     });
   }catch(err){fail(err);if(inner.isConnected&&dialog.open)message(error)}
  };
 }
 function guide(){
  modal('장비 정비 안내',
   '<p>초상화 번호는 출동 순서입니다. 대원을 고르고 보관함에서 장비를 누르면 착용 전후의 총 보너스를 비교할 수 있습니다. 장비는 출동에만 적용됩니다. 다른 대원의 장비도 확인 후 옮길 수 있습니다.</p>'+
   '<p>부품으로 +3까지 강화합니다. 잠그거나 착용한 물품은 분해할 수 없습니다. 분해하면 등급별 부품과 사용한 부품의 절반을 내림하여 돌려받습니다.</p>'+
   '<p>보관함에 똑같은 미착용 표준 장비가 쌓이면 중복 정리로 분해할 장비를 직접 고를 수 있습니다.</p>'+
   '<p>세트가 다른 장비도 함께 착용할 수 있습니다. 같은 세트 세 개를 착용하면 두 효과가 더해집니다.</p>'+
   sets.map((s,i)=>'<p><b>'+s+'</b>　2개 · '+summary(synergy[i][0])+'<br>　　　 3개 · '+summary(synergy[i][1])+'</p>').join('')+
   '<p>표준 · 정밀 · 특수 순으로 기본 성능이 높습니다. 출동에서 무인 보관함을 열면 장비를 얻습니다. '+capacity+'개를 다 모으면 새로 얻은 장비만 자동으로 부품으로 전환합니다.</p>'+
   btn('cancel','공방으로','btn primary'));
 }
 let returnAction='patrolHome()';
 function open(id=0,itemId=-1,seat=-1){
  if(screenName!=='gear'){
   returnAction=screenName==='patrolMap'&&int(seat,0,seats-1)&&character(id)?'Patrol.reopen('+seat+','+id+')':screenName==='home'?'home()':screenName==='archive'?'archive('+(character(id)?id:0)+')':'patrolHome()';
  }
  let who=character(id)?id:0,slot=-1,set=-1,order=0,selected=itemId,doc;
  const tools='<div class="tools">'+btn('backup','백업','gr-backup')+btn('guide',icon('info'),'ib','aria-label="장비 안내" title="장비 안내"')+'</div>';
  view('gear','lab dim',header('장비 공방','제07 회수반　/　출동 전용',returnAction,tools)+
   '<section class="gr-body"></section><div class="gr-toast" role="status"></div>');
  const root=game,body=$('.gr-body'),toast=$('.gr-toast');
  let timeout;
  function tell(text){
   clearTimeout(timeout);toast.textContent=text;toast.classList.add('gr-shown');
   timeout=setTimeout(()=>toast.classList.remove('gr-shown'),1550);
  }
  function item(){return doc.items.find(a=>a.id===selected)}
  function candidates(){
   const filtered=doc.items.filter(a=>(slot<0||slot===a.slot)&&(set<0||a.set===set));
   return filtered.sort((a,b)=>order===1?(b.rank-a.rank||b.level-a.level||b.id-a.id):order===2?(Number(a.owner!==-1)-Number(b.owner!==-1)||b.id-a.id):b.id-a.id);
  }
  function compare(old,proposed,caption,labels=['현재','착용 후']){
   return '<div class="gr-stats"><div><b>'+caption+'</b><span>'+labels[0]+'</span><span>'+labels[1]+'</span><span>변화</span></div>'+
    old.map((v,i)=>{
     const diff=proposed[i]-v;
     return '<div><span>'+names[i]+'</span><span>'+v+units[i]+'</span><strong>'+proposed[i]+units[i]+'</strong><em class="'+(diff>0?'gr-plus':diff<0?'gr-minus':'')+'">'+(diff>0?'+':'')+(diff||'—')+'</em></div>';
    }).join('')+'</div>';
  }
  function detail(q,worn){
   if(!q&&doc.items.length)return '<div class="gr-empty gr-filter-note"><h2>'+people[who].name+'　·　현재 출동 보너스</h2><p>'+(summary(total(worn))||'착용 중인 장비가 없습니다.')+'</p><p>필터를 해제하면 장비 '+doc.items.length+'개를 모두 볼 수 있습니다.</p></div>';
   if(!q)return '<div class="gr-empty">'+icon('archive')+'<h2>정비할 장비가 없습니다.</h2><p>출동 후 무인 보관함에서 장비를 회수하세요.</p></div>';
   const mine=q.owner===who,other=q.owner>=0&&!mine,old=worn[q.slot],future=worn.slice();
   future[q.slot]=mine?null:q;
   const available=!doc.run&&!doc.invalid;
   const owned=mine?people[who].name+' 착용 중':other?people[q.owner].name+' 착용 중':'보관 중';
   const c=worn.filter(a=>a?.set===q.set).length,n=future.filter(a=>a?.set===q.set).length;
   const full=q.level===3,disabled=available?'':'disabled';
   const purchase=full?'최대 강화':'강화 · '+cost(q);
   return '<div class="gr-art">'+tile(q)+'<div><small>'+ranks[q.rank]+'　/　'+owned+'</small><h2>'+title(q)+' <em>+'+q.level+'</em></h2>'+
    '<p>'+stats(q).map((v,i)=>'<span>'+['체력','공격','치명','저항'][i]+' +'+v+units[i]+'</span>').join('')+'</p></div></div>'+
    '<div class="gr-replace">'+(mine?'해제 시 변화':old?'교체 대상　'+title(old)+' +'+old.level:'빈 '+slots[q.slot]+' 자리에 착용')+'</div>'+
    compare(total(worn),total(future),'출동 보너스',['현재',mine?'해제 후':'착용 후'])+
    '<div class="gr-synergy"><b>'+sets[q.set]+' 세트　'+c+' → '+n+'개</b>'+
    synergy[q.set].map((v,i)=>'<span class="'+(n>=2+i?'gr-active':'')+'">'+(2+i)+'개　'+summary(v)+'</span>').join('')+'</div>'+
    '<div class="gr-actions">'+btn('lock',lockIcon(q.locked)+(q.locked?'잠금 해제':'잠금'),'gr-icon',disabled+' aria-pressed="'+q.locked+'"')+
    btn('salvage','분해','gr-icon',!available||q.locked||q.owner!==-1?'disabled':'')+
    btn('upgrade',purchase,'btn',full||!available?'disabled':'')+
    btn(mine?'release':'equip',mine?'해제':other?'옮겨 착용':old?'교체':'착용','btn primary',disabled)+'</div>';
  }
  function render(scroll=false){
   const grid=body.querySelector('.gr-grid');
   const pos=grid?[grid.scrollTop,grid.scrollLeft]:[0,0];
   doc=read();
   const disabled=doc.run||doc.invalid;
   const worn=kit(doc,who),available=candidates();
   if(!available.some(a=>a.id===selected))selected=available[0]?.id??-1;
   const q=item();
   const tabs=people.map((p,i)=>{
    const seat=doc.team.indexOf(i)+1;
    const tag=seat?'<em class="gr-number">'+seat+'</em>':'';
    return btn('who-'+i,face(i)+tag+'<b>'+p.name+'</b>','gr-tab','aria-label="'+p.name+(seat?' 출동 '+seat+'번':' 대기')+'" aria-pressed="'+(i===who)+'"');
   }).join('');
   const slotsUI=slots.map((s,j)=>{
    const piece=worn[j];
    return btn('slot-'+j,(piece?tile(piece):'<span class="gr-vacant">+</span>')+'<span><b>'+s+'</b><em>'+(piece?sets[piece.set]+' +'+piece.level:'비어 있음')+'</em></span>','gr-slot','aria-pressed="'+(slot===j)+'"');
   }).join('');
   const filter=(act,v,labels)=>'<select aria-label="'+labels[0]+'" data-gr-filter="'+act+'">'+labels.map((s,j)=>'<option value="'+j+'"'+(v===j?' selected':'')+'>'+s+'</option>').join('')+'</select>';
   const cards=available.map(a=>{
    const detailLabel=title(a)+' '+ranks[a.rank]+' +'+a.level+(a.owner<0?' 보관 중':' '+people[a.owner].name+' 착용 중')+(a.locked?' 잠금':'');
    return btn('item-'+a.id,tile(a)+(a.locked?lockIcon(true):'')+'<span>'+(a.owner===-1?ranks[a.rank]:people[a.owner].name)+'</span>','gr-card','aria-label="'+detailLabel+'" aria-pressed="'+(selected===a.id)+'" title="'+detailLabel+'"');
   }).join('');
   const count=spares(doc).length;
   const tidy=!disabled&&count?btn('tidy','중복 '+count+'개 정리','gr-tidy'):'';
   const notice=disabled?'<p class="gr-alert">'+(doc.invalid?'저장 기록을 읽을 수 없어 정비가 중지됐습니다. 백업을 확인하세요.':'출동 중에는 장비를 변경할 수 없습니다.')+'</p>':'';
   body.innerHTML='<div class="gr-tabs">'+tabs+'</div>'+notice+
    '<div class="gr-work">'+
     '<section class="gr-hero">'+unit(who)+'<div class="gr-owner"><small>'+people[who].role+'</small><b>'+people[who].name+'</b></div><div class="gr-slots">'+slotsUI+'</div></section>'+
     '<section class="gr-case"><div class="gr-shelf"><div><b>보관함</b> <strong>'+doc.items.length+'</strong> / '+capacity+'</div>'+tidy+'<span>'+icon('bolt')+'부품 <b>'+doc.parts+'</b></span></div>'+
     '<div class="gr-filters">'+filter('slot',slot+1,['전 부위',...slots])+filter('set',set+1,['전 세트',...sets])+filter('order',order,['최신순','등급순','미착용순'])+'</div>'+
     '<div class="gr-grid">'+(cards||'<div class="gr-empty">조건에 맞는 장비가 없습니다.'+btn('clear','필터 해제','btn')+'</div>')+'</div>'+
     '<div class="gr-summary"><strong>착용 세트</strong>'+sets.map((s,i)=>'<span class="gr-count'+i+'">'+s+' '+worn.filter(a=>a?.set===i).length+'/3</span>').join('')+'</div></section>'+
     '<section class="gr-detail">'+detail(q,worn)+'</section></div>';
   const pane=body.querySelector('.gr-grid');
   if(scroll){
    const cell=pane.querySelector('[aria-pressed=true]');
    if(cell){
     const off=cell.getBoundingClientRect(),box=pane.getBoundingClientRect();
     pane.scrollTop=off.y-box.y-(box.height-off.height)/2;
     pane.scrollLeft=off.x-box.x-(box.width-off.width)/2;
    }
   }else{pane.scrollTop=pos[0];pane.scrollLeft=pos[1]}
  }
  function tidy(){
   const candidates=spares(doc),rev=doc.revision;
   if(!candidates.length||doc.run||doc.invalid)return;
   const rows=candidates.map(q=>'<label><input type="checkbox" value="'+q.id+'" checked>'+tile(q)+'<span><b>'+title(q)+'　#'+q.id+'</b><br>'+summary(stats(q))+'</span></label>').join('');
   const inner=modal('중복 장비 정리',
    '<p>세트·부위·특성이 같은 표준 +0 중 최신 1개씩 남깁니다. 잠금·착용·강화 장비는 제외합니다. 분해 후 복구할 수 없습니다.</p>'+
    '<div class="gr-list">'+rows+'</div><div class="gr-pair">'+btn('cancel','취소','btn')+btn('salvageMany','분해','btn primary')+'</div>',()=>{
     const ids=getSelected();
     if(!ids.length)return;
     if(!reclaim(ids,rev)){const msg=error;render(true);message(msg);return}
     dialog.close();render(true);tell('중복 장비 '+ids.length+'개 분해 · 부품 +'+yieldParts(ids));
    });
   const getSelected=()=>[...inner.querySelectorAll('input:checked')].map(a=>+a.value);
   const yieldParts=ids=>candidates.reduce((sum,q)=>sum+(ids.includes(q.id)?recycle(q):0),0);
   const button=inner.querySelector('[data-gr=salvageMany]');
   inner.onchange=()=>{const ids=getSelected();button.disabled=!ids.length;button.textContent=ids.length+'개 분해 · 부품 +'+yieldParts(ids)};
   inner.onchange();
  }
  function interact(e){
   const b=e.target.closest('[data-gr]');
   if(!b||b.disabled||dialog.open)return;
   const [act,k]=b.dataset.gr.split('-');
   if(act==='backup')return backup();
   if(act==='guide')return guide();
   if(act==='tidy')return tidy();
   if(act==='who'){who=+k;render();return}
   if(act==='slot'){
    const piece=kit(doc,who)[+k];set=-1;
    slot=slot===+k?-1:+k;selected=piece?.id??-1;render(true);return;
   }
   if(act==='clear'){set=slot=-1;render(true);return}
   if(act==='item'){selected=+k;render();return}
   const q=item(),revision=doc.revision,person=who;
   if(!q||doc.run||doc.invalid)return;
   function apply(){
    if(screenName!=='gear'||person!==who)return;
    if(dialog.open)dialog.close();
    if(!alter(act,q.id,person,revision)){const reason=error;render();message(reason);return}
    const action={lock:q.locked?'잠금 해제':'잠금',salvage:'분해 · 부품 +'+recycle(q),upgrade:'강화 +'+(q.level+1),equip:people[person].name+' 착용',release:'착용 해제'};
    if(typeof playFX==='function')playFX(act==='upgrade'?'impact21':'latch',.4);
    render(true);tell(title(q)+'　'+action[act]);
   }
   if(act==='salvage')modal('장비 분해','<p>'+title(q)+' · '+ranks[q.rank]+' +'+q.level+'</p><p class="gr-bad">이 장비를 분해하면 부품 '+recycle(q)+'개를 얻습니다. 분해한 장비는 되돌릴 수 없습니다.</p>'+confirmRow('분해하기'),apply);
   else if(act==='upgrade'){
    const price=cost(q),enough=doc.parts>=price;
    modal(title(q)+' 강화',compare(stats(q),stats({...q,level:q.level+1}),'장비 성능',['+'+q.level,'+'+(q.level+1)])+
     '<p>보유 부품 '+doc.parts+'개　·　필요한 부품 '+price+'개</p>'+
     (enough?confirmRow('강화하기'):'<p class="gr-bad">부품 '+(price-doc.parts)+'개가 부족합니다. 장비를 분해하거나 출동해 부품을 모으세요.</p>'+btn('cancel','확인','btn')),apply);
   }else if(act==='equip'&&q.owner>=0)modal('장비 옮기기','<p>'+people[q.owner].name+'의 '+title(q)+' +'+q.level+' 장비를 해제하고 '+people[person].name+'에게 옮깁니다. 기존 장비는 보관함에 남습니다.</p>'+confirmRow('옮겨 착용'),apply);
   else apply();
  }
  function select(e){
   const f=e.target.dataset.grFilter,v=Number(e.target.value);
   if(f==='order')order=v;else if(f==='set')set=v-1;else if(f==='slot')slot=v-1;else return;
   selected=-1;render(true);
  }
  function refresh(e){if(e.key===key||e.key===null){render(true);tell('다른 창의 변경 사항을 반영했습니다.')}}
  root.addEventListener('click',interact);
  root.addEventListener('change',select);
  window.addEventListener('storage',refresh);
  const prior=cleanup;
  cleanup=()=>{clearTimeout(timeout);root.removeEventListener('click',interact);root.removeEventListener('change',select);window.removeEventListener('storage',refresh);prior()};
  render(true);
 }
 const api={read,foes,seats,advice,saveTeam,start,checkpoint,finish,abandon,bonus:id=>summed(read(),id),open,backup,tile,describe,sets,slots,capacity,get error(){return error}};
 if(typeof module!=='undefined'&&module.exports)api.testing={spares,reclaim,alter,stats,total,cost,recycle,key,exported,restore,inspect,validate,fresh,drop};
 return api;
})();
if(typeof module!=='undefined'&&module.exports)module.exports=Gear;


;
'use strict';
// The hostile figures are imprints on unattended storage locks. A patrol
// never spends story progress, changes the duel roster or replaces a replay.
const Patrol=(()=>{
 const streets=['인쇄골목','전파 중계 옥상','을지로4가 승강장'];
 const sites=[
  ['활자 보관소',Gear.foes(1),'반납된 활자 사이에 ‘님’ 자만 한 움큼 남아 있다.'],
  ['복사지 창고',Gear.foes(2),'처리 번호 밑을 문지르자 먹지에 눌린 이름이 나타난다.'],
  ['야간 인쇄실',Gear.foes(3),'종이가 다 떨어진 뒤에도 인쇄기는 출근표를 찍고 있었다.'],
  ['급전반',Gear.foes(4),'마지막 정전 때도 옥상의 수신등 하나는 켜져 있었다.'],
  ['간이 중계소',Gear.foes(5),'당직표에는 없던 사람이 매일 같은 시각에 안부를 물었다.'],
  ['예비 안테나',Gear.foes(6),'송신 금지 스티커 뒤에 누군가 답신용 주파수를 적어 뒀다.'],
  ['닫힌 개찰구',Gear.foes(7),'역이 문을 닫은 다음 날에도 정기권 한 장이 찍혔다.'],
  ['역무원 당직실',Gear.foes(8),'책상 밑의 도시락 통에는 주인이 직접 쓴 이름표가 붙어 있다.'],
  ['첫차 대기선',Gear.foes(9),'두 사람이 나란히 기다리던 자리에만 노란 선이 닳아 있다.']
 ];
 const pins=[[[14,67],[48,32],[85,55]],[[15,38],[51,66],[84,32]],[[14,63],[50,43],[86,63]]];
 const attrs=['광열','음파','전류'];
 const strength=['화상','공포','기절'];
 const lock='<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><rect x="5" y="10" width="14" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3M12 14v3"/></svg>';
 const region=level=>Math.floor((level-1)/3);
 const site=n=>sites[n-1],short=n=>(region(n)+1)+'-'+((n-1)%3+1);
 const label=n=>short(n)+'　'+site(n)[0];
 const bg=n=>['pt-alley','pt-roof','station'][region(n)]+' pt-place';
 const btn=(act,name,cls='',extra='')=>button('',name,cls,'data-pt="'+act+'" '+extra);
 const help=(act,id,name)=>btn(act,icon(id),'ib','title="'+name+'" aria-label="'+name+'"');
 const attr=id=>Duel.element(id);
 const badge=id=>'<span class="pt-attr pt-el'+attrs.indexOf(attr(id))+'">'+attr(id)+'</span>';
 const tiny=id=>'<i class="pt-face face f'+id+'" aria-hidden="true"></i>';
 const member=i=>people[i].name;
 const validLevel=n=>Number.isInteger(n)&&n>=1&&n<=9;
 const detail=(txt,cls='')=>'<p class="'+cls+'">'+txt+'</p>';
 let level=0,draft=null,revision=-1,settling=false;
 function modal(title,body,fn){
  popup(title,'<div class="pt-dialog">'+body+'</div>');
  dialog.scrollTop=0;
  dialog.querySelector('.pt-dialog').onclick=e=>{
   const t=e.target.closest('[data-pt]');
   if(!t||t.disabled)return;
   if(t.dataset.pt==='cancel')dialog.close();else fn?.(t.dataset.pt);
  };
 }
 function notice(title,reason){
  modal(title,detail(reason)+btn('cancel','확인','btn primary'));
 }
 function guide(){
  const d=Gear.read(),state=d.run?.state||snapshot(d.team,level);
  const seats=Duel.teamSize(state),legacy=seats===3?'기존 3인 출동은 마무리하거나 중단한 뒤 4인으로 전환합니다. ':'';
  modal('유실 구역',detail('보존국은 잠금장치에 대원들의 전투 동작을 심어 두었습니다. 화면 오른쪽은 그 동작을 반복하는 행동 잔상입니다. 잔상이 모두 멈추면 무인 보관함의 물품을 회수합니다.')+
   '<b>편성과 상성</b>'+detail('회수반 대원을 눌러 기술을 읽고 교체하세요. '+legacy+seats+'명의 회수반과 잔상이 1번부터 한 명씩 번갈아 행동합니다. 광열은 음파에, 음파는 전류에, 전류는 광열에 강합니다. 유리하면 피해 +15%, 불리하면 −15%입니다.')+
   '<b>전투와 이어하기</b>'+detail('기술을 고른 뒤 표시된 대상을 누르면 바로 행동합니다. 자동 전투는 직접 켜야 합니다. '+Duel.turnLimit(state)+'턴까지 승부가 나지 않으면 무승부입니다. 왼쪽 위 화살표로 구역에 돌아오면 마지막 행동 다음부터 이어갈 수 있습니다.')+
   '<b>장비 회수</b>'+detail('이미 연 보관함도 다시 도전할 수 있습니다. 처음 열면 정밀 이상, 2-3부터는 특수 장비를 보장합니다. 보관함 '+Gear.capacity+'칸이 가득 차면 새 장비만 부품으로 바꿉니다. 장비는 출동에만 적용됩니다.')+
   detail('기록은 이 브라우저에 저장됩니다. 기기를 옮기거나 저장소를 지우기 전 백업을 이용하세요.')+btn('cancel','지도 보기','btn primary'));
 }
 function snapshot(team,n,seed=0){
  return Duel.startPatrol([team,site(n)[1]],0,{level:n,seed,bonus:team.map(i=>Gear.bonus(i))});
 }
 function preview(id,u,isEnemy){
  const i=attrs.indexOf(attr(id)),strong=attrs[(i+1)%3],weak=attrs[(i+2)%3];
  const pct=n=>(n>=0?'+':'')+n+'%';
  return '<div class="pt-bio">'+tiny(id)+'<div><b>'+(isEnemy?'잔상 · ':'')+member(id)+'</b> '+badge(id)+
   '<p>'+people[id].role+'　/　'+strength[i]+' 계열</p></div></div>'+
   '<div class="pt-spec"><span>체력 '+u.hp+' / '+u.maxHp+'</span><span>공격 보정 '+pct(u.atk)+'</span><span>치명 '+u.crit+'%</span><span>저항 '+u.resist+'%</span></div>'+
   detail(strong+'에 피해 +15%　·　'+weak+'에 피해 −15%')+
   '<div class="pt-abilities">'+['hit','skill','ult'].map((mode,j)=>{
    const a=Duel.ability(id,mode,true);
    return '<div>'+seal(id,j)+'<div class="pt-kind"><small>'+['기본','기술','궁극'][j]+'</small><b>'+a.name+'</b></div><span>'+a.desc+'</span></div>';
   }).join('')+'</div>';
 }
 function lineup(seat,id=draft[seat]){
  const d=Gear.read();
  if(d.run||d.invalid||d.revision!==revision)return homeMap();
  const team=draft.slice(),other=team.indexOf(id),current=team[seat];
  if(other>=0)team[other]=current;
  team[seat]=id;
  const candidates=people.map((p,i)=>{
   const at=draft.indexOf(i);
   return btn('pick-'+i,tiny(i)+'<b>'+p.name+'</b>'+badge(i)+(at<0?'':'<em>'+ (at+1)+'</em>'),'pt-choice','aria-pressed="'+(i===id)+'"');
  }).join('');
  const units=snapshot(team,level).units;
  const act=id===current?'편성 유지':other>=0?'순서 교환':'교체';
  modal('회수반 편성　·　'+(seat+1)+'번','<div class="pt-picker"><div class="pt-uniform" aria-hidden="true">'+unit(id)+'</div><div class="pt-roster">'+candidates+'</div></div>'+
   '<div class="pt-sheet">'+preview(id,units[seat],false)+'</div>'+
   '<div class="pt-choiceend">'+btn('skills','↓ 기술 보기','btn pt-skills')+btn('gear','장비 확인','btn')+btn('use',act,'btn primary')+'</div>',action=>{
    if(action==='skills'){
     const pane=dialog.querySelector('.pt-sheet');
     pane.scrollTop=pane.scrollHeight-pane.clientHeight-pane.scrollTop<2?0:pane.scrollHeight;
     return;
    }
    if(action==='gear'){dialog.close();return Gear.open(id,-1,seat)}
    if(action.startsWith('pick-'))return lineup(seat,+action.split('-')[1]);
    if(action==='use'){
     if(id===current){dialog.close();return}
     if(!Gear.saveTeam(team,d.revision)){
      const err=Gear.error;homeMap();notice('편성 저장 실패',err);return;
     }
     const changed=Gear.read();draft=changed.team.slice();revision=changed.revision;dialog.close();paint(changed);
    }
   });
  const pane=dialog.querySelector('.pt-sheet'),more=dialog.querySelector('.pt-skills');
  const update=()=>{
   more.hidden=pane.scrollHeight<=pane.clientHeight+1;
   more.textContent=pane.scrollHeight-pane.clientHeight-pane.scrollTop<2?'↑ 능력치':'↓ 기술 보기';
  };
  pane.onscroll=update;
  if(typeof ResizeObserver!=='undefined'){
   const watcher=new ResizeObserver(()=>{
    if(!pane.isConnected||!dialog.open)watcher.disconnect();else update();
   });
   watcher.observe(pane);
  }
  update();
 }
 function inspect(u){
  modal(u.side?'보존국 행동 잔상':'출동 중인 대원',preview(u.id,u,!!u.side)+
   detail(u.side?'보존국이 대원의 동작을 복제해 만든 잠금장치입니다.':'출동이 끝나면 편성과 장비를 변경할 수 있습니다.')+btn('cancel','닫기','btn primary'));
 }
 function chooseZone(d,z){
  if(d.run)return;
  const first=z*3+1;
  level=Math.max(first,Math.min(first+2,d.next));paint(d);
 }
 function route(d,z){
  const pts=pins[z],base=z*3+1;
  function point([x,y]){return [x*6.4,y*2.9]}
  const path=pts.slice(1).map((pair,j)=>{
   const [x,y]=point(pts[j]),[tx,ty]=point(pair);
   const line='M'+x+' '+y+' C'+(x+77)+' '+y+' '+(tx-77)+' '+ty+' '+tx+' '+ty;
   return '<path class="pt-stroke" d="'+line+'"/><path class="'+(d.clears[base+j-1]?'pt-live':'pt-idle')+'" d="'+line+'"/>';
  }).join('');
  const buttons=pts.map(([x,y],j)=>{
   const n=base+j,closed=n>d.next,done=d.clears[n-1]>0,active=n===level;
   const mark=closed?lock:done?icon('check'):icon('pin');
   return btn('point-'+n,'<span class="pt-orbit"></span><b>'+short(n)+'</b><i>'+mark+'</i><strong>'+site(n)[0]+'</strong>',
    'pt-point '+(closed?'pt-sealed':done?'pt-done':'pt-next'),'style="left:'+x+'%;top:'+y+'%" aria-pressed="'+active+'" aria-label="'+label(n)+(closed?' 잠김':done?' 회수 완료':' 개방')+'" '+(d.run?'disabled':''));
  }).join('');
  return '<div class="pt-route"><svg class="pt-track" viewBox="0 0 640 290" preserveAspectRatio="none" aria-hidden="true">'+path+'</svg>'+buttons+'</div>';
 }
 function allyCards(d,units){
  const seats=d.team.length;
  return '<section class="pt-squad"><div class="pt-line"><b>회수반　'+seats+'인</b><small>'+(d.run?(seats===3?'이전 출동 · 종료 후 4인 전환':'출동 중 · 장비와 편성 고정'):'1번부터 행동 · 눌러서 교체')+'</small></div><div class="pt-members">'+
   units.slice(0,seats).map((u,i)=>btn('ally-'+i,'<div class="pt-cut">'+unit(u.id)+'</div><div class="pt-identity"><b>'+member(u.id)+'</b>'+badge(u.id)+'<span>HP '+u.hp+'</span></div><small>0'+(i+1)+'</small>',
    'pt-ally','aria-label="'+(i+1)+'번 '+member(u.id)+' '+u.element+' '+(d.run?'상세 보기':'교체')+'"')).join('')+'</div></section>';
 }
 function enemyCards(units){
  const foes=units.filter(u=>u.side===1);
  const advice=foes.map(v=>attrs[(attrs.indexOf(attr(v.id))+2)%3]);
  const many=advice.find((a,j)=>advice.indexOf(a)!==j);
  const target=foes.find((v,i)=>advice[i]===(many||advice[0]));
  const text=(many||advice[0])+' → '+attr(target.id)+'　피해 +15%';
  return '<section class="pt-echo"><div class="pt-line"><b>행동 잔상</b><span>'+text+'</span></div><p class="pt-lore">보존국이 대원의 행동을 복제해 만든 잠금장치입니다.</p><div class="pt-enemies">'+
   foes.map((u,j)=>btn('enemy-'+j,tiny(u.id)+'<span><b>'+member(u.id)+'</b>'+badge(u.id)+'</span>','pt-enemy','aria-label="행동 잔상 '+member(u.id)+' '+u.element+' 기술 보기"')).join('')+
   '</div></section>';
 }
 function loot(d,n){
  const s=(n-1)%3,first=!d.clears[n-1],parts=3+Math.floor((n-1)/3)+(first?5:0);
  const grade=first?(n>=6?'특수 확정':'정밀 이상'):'등급 무작위';
  return '<section class="pt-cache"><div class="pt-line"><b>무인 보관함</b><span>'+(first?'첫 회수':'재회수')+' · '+grade+'</span></div>'+
   '<div class="pt-drop">'+Gear.slots.map((_,slot)=>Gear.tile({set:s,slot,rank:0,level:0})).join('')+
   '<div><b>'+Gear.sets[s]+' 세트 우대</b><span>장비 1개 · 부품 '+parts+'개</span></div></div>'+
   (d.items.length>=Gear.capacity?detail('보관함이 가득 차 새 장비만 부품으로 바뀝니다.','pt-warning'):'')+'</section>';
 }
 function tuneTip(d,expanded=false){
  if(d.invalid||d.run||level>d.next)return '';
  const streak=d.streak?.level===level?d.streak.count:0;
  if(!expanded&&level===1&&!d.clears[0]){
   const spare=d.items.filter(q=>q.owner===-1).length;
   if(spare)return btn('advice','<b>미착용 장비 '+spare+'개</b><span>공방에서 착용하기</span>'+icon('next'),'pt-hint pt-starter');
  }
  if(!expanded&&level<7&&streak<2)return '';
  const a=Gear.advice(d),space=d.team.length*Gear.slots.length;
  const equipment=a.fit?member(a.who)+' · '+Gear.slots[a.fit.slot]+' 빈칸 채우기':a.upgrade?member(a.who)+' · '+Gear.slots[a.upgrade.slot]+' 강화 가능':a.filled<space&&level>1?'이전 구역에서 빈 부위 회수하기':'세트 효과와 착용 보너스 비교';
  const sub='장비 '+a.filled+'/'+space+'　부품 '+a.parts;
  const help=btn('advice','<b>'+sub+'</b><span>'+equipment+'</span>'+icon('next'),'pt-hint');
  const order=d.team.includes(2)&&d.team.includes(0)&&d.team.indexOf(2)>d.team.indexOf(0)?
   '서하가 먼저 표식을 남기면 이솔의 기본 공격에 추가 피해가 붙습니다.':
   '1번 대원이 먼저 행동합니다. 편성에서 아군을 골라 순서를 바꿔 보세요.';
  return !expanded?help:'<div class="pt-guidance">'+help+detail(order)+'</div>';
 }
 function actionBar(d){
  if(d.invalid)return '<div class="pt-go">'+detail('기록을 읽을 수 없습니다. 백업을 확인하세요.','pt-warning')+btn('backup','백업 복구','btn primary')+'</div>';
  if(d.run){
   const s=d.run.state;
   if(s.result!==null)return '<div class="pt-go">'+btn('finish','회수 결과 저장','btn primary')+'</div>';
   return '<div class="pt-go">'+btn('abandon','출동 중단','btn')+btn('resume',s.turn+'턴 이어하기'+icon('next'),'btn primary')+'</div>';
  }
  if(level>d.next)return '<div class="pt-go"><span class="pt-require">'+lock+' '+short(level-1)+' 완료 필요</span>'+btn('return','진행 구역으로','btn primary')+'</div>';
  return '<div class="pt-go">'+btn('start',(d.clears[level-1]?'다시 출동':'출동 시작')+icon('next'),'btn primary')+'</div>';
 }
 function paint(d){
  const z=region(level),n=level,[name,,storyText]=site(n);
  $('#back').className=bg(n);
  const nodes=streets.map((street,i)=>{
   const full=d.clears.slice(i*3,i*3+3).filter(Boolean).length;
   return btn('zone-'+i,'<span>'+pad(i+1)+'</span><strong>'+street+'</strong>'+(d.next<1+i*3?lock:'<em>'+full+'/3</em>'),'pt-zone','aria-pressed="'+(z===i)+'" '+(d.run?'disabled':''));
  }).join('');
  const s=d.run?.state||snapshot(draft,n);
  const progress=d.run?'출동 중':d.next<n?'미개방':d.clears[n-1]?'회수 '+d.clears[n-1]+'회':'첫 출동';
  $('.pt-area').innerHTML='<section class="pt-field"><div class="pt-zones">'+nodes+'</div>'+
   route(d,z)+allyCards(d,s.units)+'</section>'+
   '<section class="pt-brief"><div class="pt-name"><div class="pt-line"><h2><em>'+short(n)+'</em>'+name+'</h2><strong>'+progress+'</strong></div>'+detail(storyText)+'</div>'+
   enemyCards(s.units)+loot(d,n)+tuneTip(d)+actionBar(d)+'</section>';
 }
 function enter(s,last){
  beginPatrol(s,label(s.level),last||null);
 }
 function start(n){
  const d=Gear.read();
  if(d.invalid||d.run||n>d.next||revision!==d.revision){homeMap();notice('출동 기록 확인','저장된 편성과 구역을 다시 확인하세요.');return}
  const seed=new Uint32Array(1);
  crypto.getRandomValues(seed);
  const state=snapshot(draft,n,seed[0]);
  if(!Gear.start(n,draft,state)){const err=Gear.error;homeMap();notice('출동을 시작하지 못했습니다',err);return}
  level=n;enter(state);
 }
 function askAbandon(d){
  modal('출동 중단',detail(label(level)+'의 진행 중인 전투를 종료합니다. 이번 출동의 물품은 받을 수 없습니다. 기존 장비와 회수 기록은 유지됩니다.')+
   '<div class="pt-choiceend">'+btn('cancel','취소','btn')+btn('stop','중단하기','btn primary')+'</div>',()=>{
    if(Gear.read().revision!==d.revision){homeMap();return}
    if(Gear.abandon())homeMap(level);else notice('중단할 수 없습니다',Gear.error);
   });
 }
 function dispatch(e){
  const b=e.target.closest('[data-pt]');
  if(!b||b.disabled||dialog.open)return;
  const [act,value]=b.dataset.pt.split('-'),n=+value;
  if(act==='backup')return Gear.backup();
  if(act==='guide')return guide();
  if(act==='gear')return Gear.open(draft[0]);
  const d=Gear.read();
  if(d.invalid)return notice('출동 기록을 읽을 수 없습니다','백업에서 정상적인 출동 기록을 가져오거나 브라우저의 저장 권한과 공간을 확인하세요.');
  if(d.revision!==revision)return homeMap();
  if(act==='advice'){
   const t=Gear.advice(d);
   if(!t.fit&&!t.upgrade&&t.filled<d.team.length*Gear.slots.length&&level>1)return homeMap(Math.max(1,level-1));
   return Gear.open(t.who,t.fit?.id??t.upgrade?.id);
  }
  if(act==='zone')return chooseZone(d,n);
  if(act==='return'){level=d.next;return paint(d)}
  if(act==='point'&&!d.run){level=n;return paint(d)}
  if(act==='ally'&&!d.run)return lineup(n);
  if(act==='ally'||act==='enemy')return inspect((d.run?.state||snapshot(draft,level)).units[n+(act==='enemy'?d.team.length:0)]);
  if(act==='abandon'&&d.run)return askAbandon(d);
  if(act==='resume'&&d.run)return enter(d.run.state,d.run.lastEvent);
  if(act==='finish'&&d.run)return finish(d.run.state);
  if(act==='start')return start(level);
  if(act==='retry')return start(level);
  if(act==='lineup'){homeMap(level);return lineup(0)}
  if(act==='next')return homeMap(level+1);
 }
 function events(){
  const prior=cleanup;
  const sync=e=>{if(e.key==='sweep07_patrol_v1'||e.key===null)homeMap()};
  game.addEventListener('click',dispatch);window.addEventListener('storage',sync);
  cleanup=()=>{game.removeEventListener('click',dispatch);window.removeEventListener('storage',sync);prior()};
 }
 function homeMap(preferred){
  const d=Gear.read(),backToMap=screenName==='gear'||screenName==='patrolMap'||screenName==='patrolReport';
  if(d.run?.state.result!=null&&!settling)return finish(d.run.state);
  level=d.run?.level||(validLevel(preferred)?preferred:backToMap&&validLevel(level)?level:d.next);
  draft=d.team.slice();
  revision=d.revision;
  const controls='<div class="tools">'+btn('gear',icon('archive')+'장비 공방','pt-workshop')+btn('backup','백업','pt-workshop')+help('guide','info','유실 구역 안내')+'</div>';
  view('patrolMap',bg(level),header('유실 구역','서울　/　회수 작전','home()',controls)+'<div class="pt-area"></div>');
  paint(d);events();
 }
 function checkpoint(s,event){
  if(Gear.checkpoint(s,event))return true;
  const err=Gear.error;
  homeMap();notice('출동 기록 저장 실패',err+' 마지막으로 저장된 상태에서 다시 시작할 수 있습니다.');
  return false;
 }
 function finish(s){
  if(settling)return false;
  settling=true;
  const payout=Gear.finish(s);
  if(!payout){
   const err=Gear.error;
   if(screenName!=='patrolReport'){homeMap();notice('회수 기록을 확인하세요',err+' 저장 내역을 먼저 확인하세요.')}
   settling=false;return false;
  }
  settling=false;
  level=s.level;
  const d=Gear.read();
  revision=d.revision;draft=d.team.slice();
  const win=s.result===0,draw=s.result===2,advance=win&&level<9;
  const title=win?'보관함 개방':draw?'무승부':'회수 보류';
  const text=win?'행동 잔상이 멈췄다. 보관함 안에는 누군가 닦아 둔 장비가 남아 있었다.':draw?'제한 턴이 지나 잠금이 다시 걸렸다. 마지막까지 버틴 잔상의 약점을 확인하자.':'남은 잔상이 잠금장치를 재가동했다. 가져간 장비와 부품은 그대로 남았다.';
  const reward=win?'<div class="pt-gain">'+(payout.item?Gear.tile(payout.item)+'<div>'+Gear.describe(payout.item)+'</div>':detail('보관함 포화로 새 장비를 부품으로 전환했습니다.'))+'</div>'+
   '<div class="pt-line"><b>부품 +'+payout.parts+'개</b><span>'+(payout.first?'첫 회수':'재회수')+' · 저장 완료</span></div>'+
   detail(payout.first&&advance?'다음 구역 개방　'+label(level+1):level===9?'마지막 구역까지 열었습니다. 원하는 구역에 다시 출동할 수 있습니다.':'누적 회수 '+d.clears[level-1]+'회','pt-nextline'):
   tuneTip(d,true);
  const finished=s.units.filter(u=>!u.side).map(u=>u.id);
  const figures=finished.map((id,j)=>'<div class="pt-figure pt-pos'+j+'">'+unit(id)+(finished.length===4?'<b>'+member(id)+'</b>':'')+'</div>').join('');
  const actions='<div class="pt-resultnav">'+btn('gear','장비 공방','btn')+(!win?btn('lineup','편성 변경','btn'):'')+btn('retry','재도전','btn '+(advance?'':'primary'))+(advance?btn('next','다음 구역'+icon('next'),'btn primary'):'')+'</div>';
  view('patrolReport',bg(level),header('출동 결과',label(level),'patrolHome()','<div class="tools">'+btn('backup','백업','pt-workshop')+'</div>')+
   '<div class="pt-debrief"><div class="pt-group'+(finished.length===4?' pt-four':'')+'">'+figures+'</div><section class="pt-report"><small>'+label(level)+'　/　'+s.turn+'턴'+(finished.length===3?'　·　다음 출동 4인':'')+'</small><h1>'+title+'</h1>'+detail(text)+reward+actions+'</section></div>');
  if(typeof playFX==='function')playFX(win?'latch':'page',.45);
  events();return payout;
 }
 // Return from trying equipment to the same candidate, without silently
 // deploying them. Re-read the save before presenting any change.
 function reopen(seat,id){
  homeMap(level);
  if(screenName==='patrolMap'&&!Gear.read().run&&draft[seat]!==undefined)lineup(seat,id);
 }
 return {homeMap,checkpoint,finish,reopen};
})();
function patrolHome(level){return Patrol.homeMap(level)}
function patrolCheckpoint(state,lastEvent){return Patrol.checkpoint(state,lastEvent)}
function patrolFinish(state){return Patrol.finish(state)}


;
'use strict';
// The two illuminated platforms are circuit states, not trains or people.
const trackLines=[
 ['송정원','내가 멈추라고 할 때, 안내 방송만 멈춰 줘요. 사람 부르는 소리는 남겨 둬요.'],
 ['백도경','다음 역은…… 죄송합니다. 이 역은 벌써 없어졌는데.'],
 ['한여울','맞은편 보존동까지 연결돼 있어요. 첫차 안내가 울리면 거기도 깨요.'],
 ['송정원','지금이에요. 안내만 멈춰 주세요.'],
 ['백도경','송정원 씨. 제 목소리 들리세요?'],
 ['송정원','네. 아까부터 그걸 기다렸어요.']
];

function trackCase(){
 autoRead=false;
 const order=['05:09:42','05:09:48','05:09:54','05:10:00'];
 const staff=['백도경','한여울'];
 const place=['호명','방송'];
 const live=['호명 연결','방송 분리'];
 const span=[2,3];
 const start=story.signal===1?1:0;
 const notes=[
  ['혼선 수신','“정원 씨”와 첫차 안내가 겹쳤습니다. 두 길을 모두 확보하세요.'],
  ['호명 수신','호명만 옵니다. 마지막 칸까지 어느 길을 먼저 연장해야 할까요?'],
  ['혼선 수신','다음 칸은 정지에 씁니다. 두 길 모두 그때까지 유지하세요.'],
  ['정지 요청','첫차 안내가 보존동에 닿기 전, 사람 부르는 길을 남기세요.']
 ];
 // Each entry records the last covered column *inclusive*. A refresh
 // restarts the interval at the current beat. It never stacks with itself.
 let end=start?[ -1,2 ]:[ 1,-1 ],past=[],pick=-1,step=0,phase='plan',failure='',hot=false,delay;
 const tools='<div class="tools">'+ib('trackHelp()','info','운행표 읽는 법')+ib('settings()','settings','환경 설정')+'</div>';
 view('platformCase','station dim',header('을지로4가','폐역　/　첫차 신호','home()',tools)+
  '<section class="tc-stage">'+[3,5].map((i,j)=>'<div aria-hidden="true" class="tc-agent tc-a'+j+'">'+unit(i)+'</div>').join('')+
  '<div class="tc-board"></div><div class="tc-map" role="img"></div></section>'+
  '<section class="tc-desk"><div class="tc-report"></div><div class="tc-command"></div></section>');
 const root=game,board=$('.tc-board'),chart=$('.tc-map'),report=$('.tc-report'),controls=$('.tc-command');
 const talk=i=>{if(typeof voiceLine==='function')voiceLine(trackLines[i][1])};
 const effect=(id,amount)=>{if(typeof playFX==='function')playFX(id,amount)};
 const bind=(action,label,cls='',attrs='')=>button('',label,cls,'data-track="'+action+'" '+attrs);
 const clip=()=>phase==='reply'?4:phase==='end'?5:step;
 const remain=(n,i)=>Math.max(0,n[i]-step+1);
 const complete=()=>phase==='reply'||phase==='end';
 function prediction(action){
  const to=end.slice();
  const stop=action===1&&step===3;
  if(action>=0&&!stop)to[action]=step+span[action]-1;
  let risk='';
  if(to[0]<step)risk='호명선이 닫혔습니다. 정원 씨가 보내는 말을 받을 수 없습니다.';
  else if(to[1]<step&&step!==1)risk='자동 안내가 호명선에 섞였습니다. 지금 끄면 사람을 부르는 소리도 끊깁니다.';
  else if(step===3&&!stop)risk='정지 요청이 왔는데 안내가 남았습니다. 맞은편의 기상 예약이 작동합니다.';
  return {to,stop,risk};
 }
 function guidance(){
  popup('첫차 신호　·　운행표 읽기',
   '<p>열차가 끊긴 역에서 옛 안내만 반복됩니다. 첫차 방송이 맞은편 보존동까지 가면 그곳의 사람들도 깨어납니다.</p>'+
   '<p><b class="em">네 칸의 운행표</b><br>매 칸 한 사람에게 지시합니다. 위쪽은 사람을 부르는 길, 아래쪽은 자동 안내만 따로 보내는 길입니다. 빈 원은 비어 있는 길, 사선은 이번 지시로 확보할 구간입니다.</p>'+
   '<p><b>도경</b>은 호명을 두 칸 잇습니다. <b>여울</b>은 안내 방송을 세 칸 분리합니다. 지금 칸부터 세고, 연장하면 남은 칸을 새로 셉니다. 초기에 '+staff[start]+'이 맡은 길이 확보돼 있습니다.</p>'+
   '<p>① 혼선　② 호명만　③ 혼선　④ 정지 요청<br>혼선에는 두 길이 다 필요합니다. 마지막 칸은 정원 씨의 신호에 맞춰 여울이 안내만 끊는 데 씁니다. 세 번째 칸에서 두 길이 끝까지 이어졌는지 확인하세요.</p>'+
   '<p>시간 제한은 없습니다. 지시 전 예고를 살펴보고 선택을 바꾸거나, 앞선 지시를 다시 계획할 수 있습니다.</p>'+
   bind('close','현장으로','btn primary'));
 }
 window.trackHelp=guidance;
 const dialogTap=e=>{if(e.target.closest('[data-track="close"]'))dialog.close()};
 dialog.addEventListener('click',dialogTap);
 const old=cleanup;
 cleanup=()=>{clearTimeout(delay);dialog.removeEventListener('click',dialogTap);root.removeEventListener('click',handle);delete root.dataset.staff;delete root.dataset.phase;delete window.trackHelp;old()};
 function handle(e){
  const b=e.target.closest('[data-track]');
  if(!b||hot||dialog.open)return;
  const action=b.dataset.track;
  if(action==='repeat')return talk(clip());
  if(action==='guide')return guidance();
  if(action==='new')return trackCase();
  if(action==='continue')return forward();
  if(action==='answer'){
   phase='end';render();talk(5);return;
  }
  if(action==='undo'){
   if(phase==='fail'){
    phase='plan';
    if(step===3&&(end[0]<3||end[1]<3))step=end[1]<3?1:2;
   }
   else step--;
   // Rebuild from the previous safe column, even after a failed final switch.
   if(step<0)return trackCase();
   if(step<past.length){end=past[step].end.slice();past.length=step}
   pick=-1;render();talk(step);return;
  }
  if(phase!=='plan')return;
  if(action==='0'||action==='1'){
   pick=+action;
   repaint();return;
  }
  if(action!=='send'||pick===-1)return;
  const {to,risk,stop}=prediction(pick);
  hot=true;root.classList.add('tc-running');
  controls.querySelectorAll('button').forEach(btn=>btn.disabled=true);
  if(typeof stopVoice==='function')stopVoice();
  effect(stop?'impact21':'latch',stop?.32:.56);
  delay=setTimeout(()=>{
   root.classList.remove('tc-running');hot=false;
   if(risk){
    phase='fail';failure=risk;
   }else{
    past.push({end:end.slice(),who:pick});end=to;
    if(step===3)phase='reply';else step++;
   }
   pick=-1;render();if(phase!=='fail')talk(clip());
  },matchMedia('(prefers-reduced-motion: reduce)').matches?70:610);
 }
 root.addEventListener('click',handle);

 // A split subway diagram doubles as a four-column event timeline.
 // No CSS measurements are baked into hit tests. The HUD stays native DOM.
 function route(to,stop){
  const labels=['혼선','호명','혼선','정지'];
  const x=i=>196+i*142;
  const y=j=>99+j*71;
  let out='<svg viewBox="0 0 764 225" preserveAspectRatio="xMidYMid meet" aria-hidden="true">'+
   '<defs><pattern id="tcDash" patternUnits="userSpaceOnUse" width="13" height="13" patternTransform="rotate(31)"><path d="M0 0V13" stroke="#fff" stroke-width="5"/></pattern></defs>';
  out+='<path d="M13 134H64Q83 134 94 117L106 100H744M64 134Q83 134 94 151L106 170H744" stroke="#4f6886" fill="none" stroke-width="7"/>';
  out+='<g transform="translate(43 134)"><circle r="24" fill="#08111e" stroke="#bfd4df" stroke-width="2"/><path class="tc-carrier" stroke="#f9d2ab" d="M-15 1H-10L-6 -10L0 12L5 -5L8 1H16" stroke-width="3" fill="none"/></g>';
  for(let i=0;i<4;i++){
   const u=x(i),now=i===step;
   if(now)out+='<path fill="#f3733a25" stroke="#ff996d6b" d="M'+(u-57)+' 6h114v198l-57 16-57-16Z"/>';
   out+='<g fill="'+(now?'#ffaf79':i<step?'#94a5b9':'#f1f2fc')+'" text-anchor="middle"><text x="'+u+'" y="41" font-size="27" font-weight="800">'+(i<step?'✓ ':now?'▸ ':'')+labels[i]+'</text></g>';
  }
  for(let j=0;j<2;j++){
   const col=j?'#d2f877':'#94e5ff',v=y(j);
   const starts='M83 134 L109 '+v+'H';
   out+='<g><text x="68" y="'+(j?v+44:v-17)+'" font-size="26" text-anchor="middle" font-weight="800" fill="'+col+'">'+place[j]+'</text>';
   out+='<path d="M110 '+v+'H706" stroke="#061222" stroke-width="3" stroke-dasharray="6 10"/>';
   const closed=stop&&j===1;
   const through=Math.min(3,end[j]);
   const cap=closed?x(3)-22:through===3?729:x(through);
   if(through>=0)out+='<path stroke="'+col+'" class="tc-lit" fill="none" stroke-width="8" d="'+starts+cap+'"/><path stroke="#fff" class="tc-travel" stroke-dasharray="3 46" stroke-linecap="round" fill="none" stroke-width="4" d="'+starts+cap+'"/>';
   if(pick===j&&!closed){
    out+='<rect x="'+(x(step)-26)+'" y="'+(v-13)+'" width="'+(x(Math.min(3,to[j]))-x(step)+52)+'" height="26" rx="9" fill="'+col+'" opacity=".22"/>'+
    '<rect x="'+(x(step)-26)+'" y="'+(v-8)+'" width="'+(x(Math.min(3,to[j]))-x(step)+52)+'" height="16" rx="8" fill="url(#tcDash)"/>';
   }
   for(let i=0;i<4;i++){
    const u=x(i),lit=to[j]>=i,skip=j===1&&i===1;
    out+='<g transform="translate('+u+' '+v+')">'+
      '<circle r="15" fill="#081425" stroke="'+(lit?col:'#7689a0')+'" stroke-width="4"/>'+
      (closed&&i===3?'<rect x="-10" y="-10" width="20" height="20" fill="#ffc192"/>':i<step?'<path stroke="#bbcede" stroke-width="3" fill="none" d="M-8 0L-1 7L8 -6"/>':lit?'<circle r="8" fill="'+col+'"/>':skip?'<path d="M-7 0H7" stroke="#c5d7ec" stroke-width="4"/>':'')+'</g>';
   }
   if(!closed)out+='<path d="M724 '+(v-12)+'l19 12-19 12Z" fill="'+(to[j]>=3?col:'#6d859a')+'"/>';
   else out+='<path d="M676 '+(v-16)+'V'+(v+16)+'" stroke="#ff9259" stroke-width="7"/>';
   out+='</g>';
  }
  if(pick!==-1)out+='<path class="tc-dispatch" pathLength="1" d="M42 134H83L109 '+y(pick)+'H'+x(step)+'" stroke="#fffde0" stroke-linecap="round" stroke-width="6" stroke-dasharray="1" stroke-dashoffset="1" fill="none"/>';
  chart.innerHTML=out+'</svg>';
  chart.setAttribute('aria-label','시간 순으로 혼선, 호명, 혼선, 정지 요청. '+(step+1)+'번째 칸. 호명 '+Math.min(4-step,remain(to,0))+'칸, 방송 '+(stop?'정지':Math.min(4-step,remain(to,1))+'칸'));
 }
 function repaint(){
  const {to,stop,risk}=prediction(pick);
  route(to,stop);
  const projected=j=>Math.min(4-step,remain(to,j));
  const issue=pick!==-1&&risk;
  const stranded=(step===2&&(to[0]<3||to[1]<3))||(step===1&&pick===0&&to[1]<3);
  const a=controls.querySelectorAll('.tc-order');
  a.forEach((btn,i)=>{
   btn.setAttribute('aria-pressed',String(pick===i));
   btn.querySelector('em').textContent=i===1&&step===3?'정지 요청 수신':(projected(i)?'유지 '+projected(i)+'칸':'연결 필요');
  });
  const send=$('.tc-send');send.disabled=pick===-1;
  send.textContent=pick===-1?'지시 선택':issue?'그대로 진행':staff[pick]+'에게 지시';
  send.classList.toggle('tc-risk',!!issue||stranded);
  let text=notes[step][1];
  if(pick===-1&&step===0)text=staff[start]+'이 먼저 '+live[start]+' 중입니다. 혼선에는 두 길이 다 필요합니다.';
  else if(issue)text='예상　'+risk.split('.')[0]+'.';
  else if(pick!==-1&&stranded&&step===1)text='예상　다음 칸에 두 사람의 지시가 겹칩니다. 방송은 지금 연장할 수 있어요.';
  else if(pick!==-1&&stranded)text='예상　마지막 칸에 '+place[to[0]<3?0:1]+'선이 비게 됩니다. 앞선 지시를 확인하세요.';
  else if(stop)text='예상　안내 방송만 정지 · 호명은 그대로 연결';
  else if(pick!==-1)text='예상　'+place[0]+' '+projected(0)+'칸 · '+place[1]+' '+projected(1)+'칸 유지'+(step===1?'　/　정지 칸도 살피세요.':'');
  const desc=$('.tc-hint');
  desc.textContent=text;desc.classList.toggle('tc-warn',!!issue||stranded);
  root.dataset.staff=String(pick);
 }
 function render(){
  const done=complete(),lost=phase==='fail',i=clip();
  root.dataset.phase=phase;
  root.dataset.staff=String(done?0:-1);
  board.innerHTML='<div class="tc-hang"><div class="tc-stamp">204</div><b>을지로4가</b><span>폐역　·　운행 없음</span></div>'+
   '<div class="tc-clock"><b>'+order[step]+'</b><span>'+(done?'안내 정지':lost?'계획 중단':(step+1)+' / 4')+'</span></div>'+
   '<div class="tc-alert">'+(done?'호명 연결　/　기상 신호 미전송':lost?'신호 경로 재검토':'05:10　첫차 안내 → 보존동 기상')+'</div>';
  route(end,done);
  report.innerHTML=lost?'<b>재확인 필요</b><p>'+failure+'</p>':
   bind('repeat','<b>'+trackLines[i][0]+' '+icon('sound')+'</b><p>'+trackLines[i][1]+'</p>','tc-talk','title="무전 다시 읽기"');
  if(lost){
   controls.innerHTML='<div class="tc-result"><p>'+(step<2?'혼선에는 호명과 방송 두 길을 모두 준비하세요.':step===3&&end[0]>=3&&end[1]>=3?'정원 씨의 요청에 맞춰 여울에게 안내만 멈추라고 지시하세요.':'두 번째 칸에서 방송 분리를 연장하고, 세 번째 칸에서 호명을 이으면 끝까지 닿습니다.')+'</p><div>'+
     bind('new','처음부터','btn')+bind('undo','다시 계획하기','btn primary')+'</div></div>';
  }else if(done){
   controls.innerHTML='<div class="tc-result"><p>승강장 도착 열차 없음　·　호명선 유지</p><div>'+
     (phase==='reply'?bind('answer','응답 확인'+icon('next'),'btn primary'):bind('continue','기록 계속하기'+icon('next'),'btn primary'))+'</div></div>';
  }else{
   const choices=staff.map((name,j)=>{
    const last=j===1&&step===3;
    const label=last?'안내만 정지':live[j];
    return bind(String(j),face(j?5:3)+'<span><b>'+name+'</b><strong>'+label+'</strong><em></em></span><i>'+(last?'■':span[j]+'칸')+'</i>','tc-order tc-o'+j,
      'aria-pressed="false" aria-label="'+name+' '+label+(last?'':' 지금부터 '+span[j]+'칸')+'"');
   }).join('');
   controls.innerHTML='<div class="tc-cue"><b>'+notes[step][0]+'</b><span class="tc-hint" aria-live="polite"></span></div>'+
    '<div class="tc-keys">'+choices+'<div class="tc-sendgroup">'+bind('send','지시 선택','btn primary tc-send','disabled')+
     (step?bind('undo','↶ 앞선 지시 다시','tc-link'):bind('guide','운행표 읽는 법','tc-link'))+'</div></div>';
   repaint();
  }
 }
 render();talk(0);
}
