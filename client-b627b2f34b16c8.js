'use strict';
const STATIC_SITE=true,voiced={"다신… 그 이름 못 지워!":"ult0","어라? 아직도 전원이 들어와?":"ult1","이 빗소리… 누가 기억하죠?":"ult2","승객 여러분, 종착역입니다!":"ult3","이송 중지! 여기서 멈춰요!":"ult4","잘 들어. 이게 네 목소리야.":"ult5","시야 확보! 내가 먼저 내려갈게!":"ult6","쉿… 이제 불을 끌 시간이에요.":"ult7","칠 반, 물러나요! 지금 바로 이송합니다!":"belt0","안 돼요! 지금 옮기면 죽어요!":"belt1","나도 못 멈춰요. 두 줄 걸리면 문이 잠겨요!":"belt2","제가 막을게요! 해온 씨, 선우 씨 좀 봐 줘요!":"belt3","선배, 지금이야! 이 박자에 맞춰!":"belt4","문이 닫힙니다. ……아직은 안 돼.":"belt5","지난번엔 늦게 데려갔다고, 내 짝이 교체됐어요.":"belt6","아까처럼…… 조금만 기다려 주실래요?":"belt7","그 빨간 등, 한 번만 더 가려 주세요.":"belt8","이송 지연. 책임자 서명을 요청합니다.":"belt9","선배, 맥박이 돌아왔어! 아직 살아 있어!":"belt10","다섯 번째예요. 이게 마지막입니다!":"belt11","……무서워요. 나, 죽기 싫어요.":"belt12","칠 반. 누가 책임질 거예요?":"belt13","하얀 옷…… 내 손 좀, 잡아 줘요.":"belt14","윤서하입니다. 제가 책임질게요.":"belt15","잠깐, 문이 잠겼어요! 선우 씨! 선우 씨!":"belt16","거기예요!":"call00","길을 열게요!":"call01","지금이에요!":"call02","찌릿!":"call10","따끔할걸?":"call11","어라, 꺼졌네?":"call12","찾았어요.":"call20","하나 더 겹쳐요.":"call21","기억나요?":"call22","비켜요!":"call30","제 뒤로 오세요!":"call31","안전선 안으로!":"call32","거기까지!":"call40","이송은 보류해요!":"call41","한 발 물러서요!":"call42","들리지?":"call50","숨 한 번 고르고.":"call51","다시, 같이.":"call52","나 먼저!":"call60","고도 올릴게!":"call61","꽉 잡아!":"call62","조용히.":"call70","꿈을 꿨나요?":"call71","눈 감아요.":"call72"},audioPaths={"ult0":"media/ult0-086646ff82e8da.mp3","ult1":"media/ult1-111f29c4a4faec.mp3","ult2":"media/ult2-61107f5d2838c3.mp3","ult3":"media/ult3-3f0095bb59166c.mp3","ult4":"media/ult4-9fa496ff37809f.mp3","ult5":"media/ult5-7c7b58d842ab37.mp3","ult6":"media/ult6-aebca3aa58fd88.mp3","ult7":"media/ult7-35c7974a6b5547.mp3","belt0":"media/belt0-4b6c90355c2829.mp3","belt1":"media/belt1-bba55662408e91.mp3","belt2":"media/belt2-18f8ec17f84555.mp3","belt3":"media/belt3-3eba24a1268e1b.mp3","belt4":"media/belt4-cbe2cce3284a95.mp3","belt5":"media/belt5-bc910393c27bdc.mp3","belt6":"media/belt6-f60d7268a59e20.mp3","belt7":"media/belt7-333edd19920422.mp3","belt8":"media/belt8-490d862a4dd996.mp3","belt9":"media/belt9-1c7e4f7a894f2e.mp3","belt10":"media/belt10-4dea79e7b904dc.mp3","belt11":"media/belt11-8897de54e6b946.mp3","belt12":"media/belt12-8668af6c826630.mp3","belt13":"media/belt13-e4fddc24730e0b.mp3","belt14":"media/belt14-f6f704d18a942f.mp3","belt15":"media/belt15-fc509b5c64b19c.mp3","belt16":"media/belt16-c4315c16965da9.mp3","call00":"media/call00-b06b4862cf9da9.mp3","call01":"media/call01-44f3feb74233d2.mp3","call02":"media/call02-59e479840e47b3.mp3","call10":"media/call10-cd93d6e1844f8c.mp3","call11":"media/call11-ab60a9ec5bfbd7.mp3","call12":"media/call12-d7375e780044fa.mp3","call20":"media/call20-14cb14c913f0bb.mp3","call21":"media/call21-6a84fb0a2cac09.mp3","call22":"media/call22-b24d0c3f6913d7.mp3","call30":"media/call30-c06945a83de0b3.mp3","call31":"media/call31-f60de1599ae02d.mp3","call32":"media/call32-82a95f7a604979.mp3","call40":"media/call40-07a3434ddcff2e.mp3","call41":"media/call41-26bf5534093238.mp3","call42":"media/call42-2de7fff6355888.mp3","call50":"media/call50-cd620ea44c5e9c.mp3","call51":"media/call51-9191035d89c0ac.mp3","call52":"media/call52-b37653338298a0.mp3","call60":"media/call60-fccdcdf3e5dffe.mp3","call61":"media/call61-91430fde469687.mp3","call62":"media/call62-ade44ed194cfb7.mp3","call70":"media/call70-904c15c38bb02d.mp3","call71":"media/call71-9fe8879d568ce6.mp3","call72":"media/call72-f7454dbc14d1b6.mp3","margin":"media/margin-a7bb07754c527f.mp3","thaw":"media/thaw-3b7205ee604fe9.mp3","paper":"media/paper-d3dfb356bc7b73.mp3","workshop":"media/workshop-7df2a993cf4858.mp3","pencilTheme":"media/pencilTheme-8a00888f08f37d.mp3","crossing":"media/crossing-329d62a3b41608.mp3","gallery":"media/gallery-5fcce13737f5b4.mp3","press":"media/press-634e49743ec5f8.mp3","relay":"media/relay-19b0294b5ac8fa.mp3","terminus":"media/terminus-d927f3dad9980e.mp3","handoff":"media/handoff-41bbad0f0f940d.mp3","lastbell":"media/lastbell-16146656e7e63d.mp3","firstlight":"media/firstlight-3b92bbb0869a7c.mp3","nightdress":"media/nightdress-45d7350c8efc4c.mp3","ringBell":"media/ringBell-1e080093285db1.mp3","receiver":"media/receiver-fab3c0e2a2c537.mp3","punch":"media/punch-efebaf61ac66b2.mp3","sortCase":"media/sortCase-d292d68d1553b4.mp3","emptyPlaces":"media/emptyPlaces-43bd11cf198b51.mp3","typeReturn":"media/typeReturn-111d5ec29a3365.mp3","paperSeats":"media/paperSeats-044dc21b72c570.mp3","foldBag":"media/foldBag-baac86668f4138.mp3","fileClack":"media/fileClack-61ac8fc216ed2d.mp3","railBed":"media/railBed-9df7d17f16c186.mp3","windToy":"media/windToy-69cf16f4d6b58b.mp3","vinylDrop":"media/vinylDrop-22affb1788e468.mp3","heartBeat":"media/heartBeat-3bb58ace79a20d.mp3","lampOut":"media/lampOut-33c17eced58140.mp3","paperWing":"media/paperWing-5c5b05e0439ec5.mp3","awning":"media/awning-2e9d466dfc579c.mp3","indoor":"media/indoor-4bdd9eb1270b16.mp3","platform":"media/platform-ff437b132e93e3.mp3","chime":"media/chime-f1057f072b9d4f.mp3","knocks":"media/knocks-62ebc95e9a9e07.mp3","printer":"media/printer-8ffa82505e67cf.mp3","page":"media/page-32164b1c87696a.mp3","tap":"media/tap-e9113d32fe748b.mp3","latch":"media/latch-adcf5c9b6a8b51.mp3","guard":"media/guard-2d5d433b664d89.mp3","crit":"media/crit-43200d34f9dbd6.mp3","tick":"media/tick-e2025cc24c09fe.mp3","fracture":"media/fracture-d876ada29c1330.mp3","touch00":"media/touch00-c42335f90739ca.mp3","touch01":"media/touch01-53251c7478bfb8.mp3","touch10":"media/touch10-6a16f696d58532.mp3","touch11":"media/touch11-4f48884bf6db47.mp3","touch20":"media/touch20-be0b39dd86a5da.mp3","touch21":"media/touch21-304ba771c5e832.mp3","touch30":"media/touch30-e2ebd93b286ddd.mp3","touch31":"media/touch31-e008e5a553fb32.mp3","touch40":"media/touch40-89373cf5631252.mp3","touch41":"media/touch41-ffaae0b19099ce.mp3","touch50":"media/touch50-e872e3b1257279.mp3","touch51":"media/touch51-9b4f0b3751ea02.mp3","touch60":"media/touch60-3af85dd13ed420.mp3","touch61":"media/touch61-9bd32ff7195a38.mp3","touch70":"media/touch70-43f2d235e8d709.mp3","touch71":"media/touch71-f4399f8f0de013.mp3","move00":"media/move00-fe377a2d63e7a0.mp3","impact00":"media/impact00-60f6e226008297.mp3","move01":"media/move01-a720010a878a84.mp3","impact01":"media/impact01-63c427ce1cd990.mp3","move02":"media/move02-f36ac3cd6b2822.mp3","impact02":"media/impact02-ccee2ddcd902d7.mp3","move10":"media/move10-2cd4b081cafaf8.mp3","impact10":"media/impact10-4afe8458f4d547.mp3","move11":"media/move11-9e48c2649642cb.mp3","impact11":"media/impact11-3eb73471363d04.mp3","move12":"media/move12-4bb1216732d49e.mp3","impact12":"media/impact12-53837e7df925c0.mp3","move20":"media/move20-c629c9b826d6d1.mp3","impact20":"media/impact20-416b4674ce6450.mp3","move21":"media/move21-03d09e3e439b77.mp3","impact21":"media/impact21-24f30ec6d94693.mp3","move22":"media/move22-a376f87f07d910.mp3","impact22":"media/impact22-70437a367c94a1.mp3","move30":"media/move30-46308ad9466fcc.mp3","impact30":"media/impact30-2e59108841d2f0.mp3","move31":"media/move31-3c1de04801d96e.mp3","impact31":"media/impact31-2e86279213ca49.mp3","move32":"media/move32-1dde912b499110.mp3","impact32":"media/impact32-8c3f4d045ceb90.mp3","move40":"media/move40-f1fcc51d17b2fe.mp3","impact40":"media/impact40-aa6ef47521530f.mp3","move41":"media/move41-f96bd60ea54631.mp3","impact41":"media/impact41-65999611e4bab5.mp3","move42":"media/move42-8dbe5ba66d3988.mp3","impact42":"media/impact42-e12cd2317b99a6.mp3","move50":"media/move50-d7fdb4ef2bffb1.mp3","impact50":"media/impact50-a88141ee872860.mp3","move51":"media/move51-91cbff3b28141c.mp3","impact51":"media/impact51-c09ce5e50a5727.mp3","move52":"media/move52-3b452b544c4fb8.mp3","impact52":"media/impact52-c8d3610748146b.mp3","move60":"media/move60-b8e25f3a9c4bf1.mp3","impact60":"media/impact60-132fa94df17962.mp3","move61":"media/move61-f7f133143c9aab.mp3","impact61":"media/impact61-9bd3d82924ee06.mp3","move62":"media/move62-330e6cad09d25e.mp3","impact62":"media/impact62-c3d05610615879.mp3","move70":"media/move70-bac116f0a866c1.mp3","impact70":"media/impact70-988b4620676731.mp3","move71":"media/move71-f0efb742cfb2da.mp3","impact71":"media/impact71-eb7c515c22799b.mp3","move72":"media/move72-32f7a3d089831b.mp3","impact72":"media/impact72-6d886b56b87ab8.mp3"},artPaths={"seo":"art/seo-29fe07f2a034ae.webp","haeon":"art/haeon-b6c36ec1c9cbc4.webp","isol":"art/isol-3cebae555c3464.webp","dk":"art/dk-6b3cef605ff182.webp","jaein":"art/jaein-5aa5e5e59ac482.webp","yeoul":"art/yeoul-2958fd5cf4f30b.webp","chaerin":"art/chaerin-342146f7ef59f1.webp","miryeong":"art/miryeong-d62e9b0bc73f76.webp","move0":"art/move0-8091f4e514e1f1.webp","move1":"art/move1-2104054acaff51.webp","move2":"art/move2-ec7bf74c754039.webp","move3":"art/move3-b82a3298fcb89c.webp","move4":"art/move4-ca07ca85086140.webp","move5":"art/move5-00c4b4950fa2cd.webp","move6":"art/move6-648947c0b2d0d0.webp","move7":"art/move7-4b0546c81008bf.webp","cut0":"art/cut0-4813c8caac0508.webp","cut1":"art/cut1-d482c66d5f6d30.webp","cut2":"art/cut2-d74ccc6cfb1dff.webp","cut3":"art/cut3-57e65befe7afd1.webp","cut4":"art/cut4-7074eae1e7a316.webp","cut5":"art/cut5-49745f34f6e9ed.webp","cut6":"art/cut6-e6f511834333c4.webp","cut7":"art/cut7-35e128a0130bcd.webp","roof":"art/roof-4eec06a6a6b160.webp","alley":"art/alley-b6c602b6fa3d6c.webp","bridge":"art/bridge-a509233191b2b7.webp","express":"art/express-f1cf645762c958.webp","station":"art/station-95eb9a58bffe1d.webp","ward":"art/ward-f340c6ff961e9b.webp","clinic":"art/clinic-b799a3b4104dd7.webp","effects":"art/effects-8cdbbc6f9a190f.webp","run0":"art/run0-dd3495d0db77d2.webp","roofdance":"art/roofdance-c6181b233134e3.webp","rest0":"art/rest0-07f428cad45628.webp","rest1":"art/rest1-ac8e43239a5e1e.webp","rest2":"art/rest2-9456c6c5377891.webp","rest3":"art/rest3-0a5e81a293c606.webp","rest4":"art/rest4-51760c931d0bab.webp","rest5":"art/rest5-a433d12e4682ac.webp","rest6":"art/rest6-957d6983e62075.webp","rest7":"art/rest7-f9743a9e237e51.webp","mood0":"art/mood0-a28f2d1cababa0.webp","mood1":"art/mood1-baf158224ff101.webp","mood2":"art/mood2-7eb886633ff35e.webp","mood3":"art/mood3-2f90aa0c392698.webp","mood4":"art/mood4-5f5f4a0191b44a.webp","mood5":"art/mood5-bbf6ae4b672228.webp","mood6":"art/mood6-19142d78a58ab9.webp","mood7":"art/mood7-2f0e5cf9487a0b.webp","turn0h0":"art/turn0h0-8458635fdb50c1.webp","turn0h1":"art/turn0h1-4388b165048fe2.webp","turn0h2":"art/turn0h2-619c5de2e0da9b.webp","strike0h0":"art/strike0h0-51631456e0ee45.webp","strike0h1":"art/strike0h1-152e1ccc76395b.webp","strike0h2":"art/strike0h2-1b24c41d266b91.webp","turn1h0":"art/turn1h0-84185b2f7302b0.webp","turn1h1":"art/turn1h1-e913fa03668355.webp","turn1h2":"art/turn1h2-de9b6bb5883453.webp","strike1h0":"art/strike1h0-0ba736ecd9c792.webp","strike1h1":"art/strike1h1-a62da7f0c538e8.webp","strike1h2":"art/strike1h2-91aa5bd3181a0b.webp","turn2h0":"art/turn2h0-1156a3f71bc031.webp","turn2h1":"art/turn2h1-5c949d97736763.webp","turn2h2":"art/turn2h2-d79f480ff47901.webp","strike2h0":"art/strike2h0-cd8b978114ce8d.webp","strike2h1":"art/strike2h1-5b9b952ca1a01f.webp","strike2h2":"art/strike2h2-bf0c0fb6d25537.webp","turn3h0":"art/turn3h0-b023472fcdcf7b.webp","turn3h1":"art/turn3h1-3306f27b4e3c42.webp","turn3h2":"art/turn3h2-b1bf66506ea27a.webp","strike3h0":"art/strike3h0-ae16b13515d216.webp","strike3h1":"art/strike3h1-834d36df5aa3cf.webp","strike3h2":"art/strike3h2-77ea298f9bf453.webp","turn4h0":"art/turn4h0-146c87318cce05.webp","turn4h1":"art/turn4h1-0560c5cce69738.webp","turn4h2":"art/turn4h2-df818e00a9614d.webp","strike4h0":"art/strike4h0-ce0c3b8bc43fe9.webp","strike4h1":"art/strike4h1-050d2f1b802d0d.webp","strike4h2":"art/strike4h2-3ba532b8301515.webp","turn5h0":"art/turn5h0-2dd4f6b5024d3d.webp","turn5h1":"art/turn5h1-bce99f25de1f5e.webp","turn5h2":"art/turn5h2-ebf26dddb67853.webp","strike5h0":"art/strike5h0-f8867c16a3cb43.webp","strike5h1":"art/strike5h1-c45f0308fba647.webp","strike5h2":"art/strike5h2-79d540448f15e8.webp","turn6h0":"art/turn6h0-5e5cba66d16894.webp","turn6h1":"art/turn6h1-985068fc018a1a.webp","turn6h2":"art/turn6h2-19919068b56390.webp","strike6h0":"art/strike6h0-c0a01cea0d4bd2.webp","strike6h1":"art/strike6h1-60795cf99bc61e.webp","strike6h2":"art/strike6h2-bc69ffcf618af8.webp","turn7h0":"art/turn7h0-d9e84a28a0beeb.webp","turn7h1":"art/turn7h1-6a182fd11a36f0.webp","turn7h2":"art/turn7h2-55e0ce1ab29614.webp","strike7h0":"art/strike7h0-6304c78ed09b46.webp","strike7h1":"art/strike7h1-dbd75844c08357.webp","strike7h2":"art/strike7h2-8fd505e64d7bab.webp","lab":"art/lab-09e89b1c370c81.webp","record":"art/record-a7e2ec00094b64.webp","meeting":"art/meeting-531513f53f7e49.webp","thaw":"art/thaw-c17e31ef76693c.webp","firstcall":"art/firstcall-25a03fce6a7c40.webp","restrain":"art/restrain-d1df1244c9f0cf.webp","pencil":"art/pencil-66493d0f631028.webp","handover":"art/handover-b2e4c030e68aad.webp","platformpair":"art/platformpair-1786fdd212ccac.webp","intercom":"art/intercom-bca4c868ca3bd0.webp","quietcall":"art/quietcall-393dd18233cf72.webp","firstlight":"art/firstlight-0ad941a3db1236.webp","snailparty":"art/snailparty-c02c510d832a8a.webp","phonograph":"art/phonograph-5710293008a856.webp","overlook":"art/overlook-d642dcd66dbd85.webp","pulsereverse":"art/pulsereverse-8b506168ccef75.webp","listenrain":"art/listenrain-334df9abb65a63.webp","interpose":"art/interpose-ab9707be8792b0.webp","nightcare":"art/nightcare-bd13d5eef8798f.webp","nameshift":"art/nameshift-7749a4cbd8a01c.webp","lastwatch":"art/lastwatch-b60290e83b1b76.webp","returnempty":"art/returnempty-e5caff0f2224dc.webp","unsaid":"art/unsaid-9d559d22b1718e.webp","partyRun0":"art/partyRun0-730bc509e51ae4.webp","partyMove0":"art/partyMove0-995c40522bffa1.webp","partyCut0":"art/partyCut0-0f1fed2335f979.webp","partyTurn0h0":"art/partyTurn0h0-283336433e2b56.webp","partyTurn0h1":"art/partyTurn0h1-30c4b6a3680142.webp","partyTurn0h2":"art/partyTurn0h2-0f79388751d5ef.webp","partyStrike0h0":"art/partyStrike0h0-78865552005c22.webp","partyStrike0h1":"art/partyStrike0h1-5b977e50147bd2.webp","partyStrike0h2":"art/partyStrike0h2-4bd1010378a5b3.webp","partyMove1":"art/partyMove1-03231bd4ec7d94.webp","partyCut1":"art/partyCut1-601c5e365a9501.webp","partyTurn1h0":"art/partyTurn1h0-d704058fc119e9.webp","partyTurn1h1":"art/partyTurn1h1-0108b9a06bba92.webp","partyTurn1h2":"art/partyTurn1h2-c5139d72779ea3.webp","partyStrike1h0":"art/partyStrike1h0-aa9df3ffd25605.webp","partyStrike1h1":"art/partyStrike1h1-9188c745a21320.webp","partyStrike1h2":"art/partyStrike1h2-eb15e7beb36322.webp","partyMove2":"art/partyMove2-4334623d5820fe.webp","partyCut2":"art/partyCut2-26a0032005aee6.webp","partyTurn2h0":"art/partyTurn2h0-90b39128263dac.webp","partyTurn2h1":"art/partyTurn2h1-23638a67720c52.webp","partyTurn2h2":"art/partyTurn2h2-1e4253a15c07a0.webp","partyStrike2h0":"art/partyStrike2h0-0f57fb5b4c97cc.webp","partyStrike2h1":"art/partyStrike2h1-d65e0d37bd26a9.webp","partyStrike2h2":"art/partyStrike2h2-009cb0197a41f1.webp","partyMove3":"art/partyMove3-bcd1aa04d07b38.webp","partyCut3":"art/partyCut3-a304fe3470131b.webp","partyTurn3h0":"art/partyTurn3h0-27412f9100d3cb.webp","partyTurn3h1":"art/partyTurn3h1-a2741c0620c95b.webp","partyTurn3h2":"art/partyTurn3h2-b53a4a9f0a507c.webp","partyStrike3h0":"art/partyStrike3h0-8895843960e534.webp","partyStrike3h1":"art/partyStrike3h1-88e9157f0e07bb.webp","partyStrike3h2":"art/partyStrike3h2-919aebb5d64fa9.webp","partyMove4":"art/partyMove4-a14ee77ce97a9a.webp","partyCut4":"art/partyCut4-5dd5cfb0670c83.webp","partyTurn4h0":"art/partyTurn4h0-78854faedc331d.webp","partyTurn4h1":"art/partyTurn4h1-683091f9b1f61c.webp","partyTurn4h2":"art/partyTurn4h2-56db27d2931fbf.webp","partyStrike4h0":"art/partyStrike4h0-cbaad91787c1cf.webp","partyStrike4h1":"art/partyStrike4h1-53d889668aa84b.webp","partyStrike4h2":"art/partyStrike4h2-ed53bbb3fff171.webp","partyMove5":"art/partyMove5-192dbc369e982d.webp","partyCut5":"art/partyCut5-c0bc690b9c0ae5.webp","partyTurn5h0":"art/partyTurn5h0-5feb1ad1baaca2.webp","partyTurn5h1":"art/partyTurn5h1-a9bc8628e86c0b.webp","partyTurn5h2":"art/partyTurn5h2-adc0da844bcc49.webp","partyStrike5h0":"art/partyStrike5h0-7d4454d35dbc2e.webp","partyStrike5h1":"art/partyStrike5h1-72d03602f606b5.webp","partyStrike5h2":"art/partyStrike5h2-54f5e3c450b427.webp","partyMove6":"art/partyMove6-7980091190ec93.webp","partyCut6":"art/partyCut6-f73a1fc81e07ce.webp","partyTurn6h0":"art/partyTurn6h0-a42ea5a6d68e08.webp","partyTurn6h1":"art/partyTurn6h1-266c5c7324a82a.webp","partyTurn6h2":"art/partyTurn6h2-1f13402f55b8b5.webp","partyStrike6h0":"art/partyStrike6h0-2e80cec0a84eee.webp","partyStrike6h1":"art/partyStrike6h1-041d12b4490982.webp","partyStrike6h2":"art/partyStrike6h2-7f98892c65104c.webp","partyMove7":"art/partyMove7-36f05cf48a462e.webp","partyCut7":"art/partyCut7-3af0146a35ee61.webp","partyTurn7h0":"art/partyTurn7h0-ba92d73cd6a901.webp","partyTurn7h1":"art/partyTurn7h1-e18f815add56f3.webp","partyTurn7h2":"art/partyTurn7h2-330e8d580cdeab.webp","partyStrike7h0":"art/partyStrike7h0-73ee1254948fe5.webp","partyStrike7h1":"art/partyStrike7h1-14ca24c9ec4701.webp","partyStrike7h2":"art/partyStrike7h2-a4cb788af02eac.webp","metalType":"art/metalType-a6ba1030597a91.webp","testimony":"art/testimony-708167486fcf16.webp","surplus":"art/surplus-50aee9c34a56ee.webp","partyRoster":"art/partyRoster-a3fa199775409c.webp","rosterAm":"art/rosterAm-d57450c4403df2.webp","rosterBm":"art/rosterBm-51980bdf9c7564.webp"};
'use strict';
// The reader, combat state, pending dialogs and match clock stay mounted
// through rotation. A focused desktop window may be as narrow as a phone.
(()=>{
 const mobile=navigator.maxTouchPoints>0 && (navigator.userAgentData?.mobile ||
  /Android|iPhone|iPad|iPod/i.test(navigator.userAgent) || navigator.platform==='MacIntel' ||
  (matchMedia('(pointer:coarse)').matches && !matchMedia('(any-pointer:fine)').matches));
 if(!mobile)return;
 const root=document.documentElement,play=document.getElementById('game'),panel=document.getElementById('dialog');
 const portrait=matchMedia('(orientation:portrait)');
 const gate=document.createElement('dialog');
 root.classList.add('touchPlayer');
 gate.id='turnDevice';
 gate.setAttribute('aria-labelledby','turnTitle');
 gate.setAttribute('aria-describedby','turnHelp');
 gate.innerHTML=`
  <div class="turnBrand" aria-hidden="true"><i></i> SWEEPERS</div>
  <div class="turnCopy">
   <svg class="turnCue" viewBox="0 0 76 69" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
    <path d="M8 34A27 27 0 0 1 36 7h8m-7-5 7 5-7 6"/>
    <g><rect x="23" y="17" width="29" height="49" rx="4"/><path d="M33 60h9"/></g>
   </svg>
   <h1 id="turnTitle">기기를 가로로 돌려 주세요</h1>
   <p id="turnHelp" role="status"></p>
   <button type="button" autofocus><svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M9 4H4v5m11-5h5v5M4 15v5h5m6 0h5v-5"/></svg><span></span></button>
   <small>대전 중에는 판단 시간이 계속 흐릅니다.</small>
  </div>`;
 document.body.append(gate);
 const help=gate.querySelector('p'),btn=gate.querySelector('button');
 const request=root.requestFullscreen||root.webkitRequestFullscreen;
 const leave=document.exitFullscreen||document.webkitExitFullscreen;
 const full=()=>document.fullscreenElement||document.webkitFullscreenElement;
 const canLock=typeof screen.orientation?.lock==='function';
 const hint='스위퍼즈는 가로 화면에서 플레이할 수 있습니다.';
 const manual='자동 회전을 켠 뒤 기기를 옆으로 돌려 주세요.';
 const canRequest=!!request||canLock;
 btn.hidden=!canRequest;
 let covered=false,hiddenStory=false;
 function label(){
  btn.querySelector('span').textContent=full()&&leave?'전체 화면 나가기':request?'전체 화면으로 전환':'가로 화면으로 전환';
 }
 function present(){
  if(gate.open)return;
  try{gate.showModal()}catch{gate.setAttribute('open','')}
 }
 function sync(){
  const block=portrait.matches;
  if(covered===block)return;
  covered=block;
  if(block){
   label();
   help.textContent=canRequest?hint:manual;
   hiddenStory=play.matches('.story:not(.noChrome)');
   if(hiddenStory)play.classList.add('noChrome'); // Suspend automatic page advance.
   play.inert=panel.inert=true;
   present();
  }else{
   play.inert=panel.inert=false;
   if(hiddenStory)play.classList.remove('noChrome');
   if(gate.close)gate.close();else gate.removeAttribute('open');
  }
 }
 // A browser may expose these methods yet deny either operation. The physical
 // orientation, never the returned promise, decides when the game is visible.
 async function enter(){
  if(!covered||btn.disabled)return;
  btn.disabled=true;
  try{
   if(full()&&leave){await leave.call(document);return}
   if(request&&!full()){
    try{await request.call(root)}catch{/* Standalone browsers may still accept a lock. */}
   }
   if(canLock)await screen.orientation.lock('landscape');
  }catch{/* The same page works with manual rotation. */}
  finally{
   btn.disabled=false;
   label();
   sync();
   if(covered)help.textContent=manual;
  }
 }
 gate.addEventListener('cancel',e=>e.preventDefault());
 gate.addEventListener('close',()=>{if(covered)present()});
 // A modal can appear during a turn change. Keep the rotation notice last
 // in the browser's top layer without closing the underlying game dialog.
 new MutationObserver(()=>{
  if(!covered||!panel.open||!gate.close)return;
  gate.close();present();
 }).observe(panel,{attributes:true,attributeFilter:['open']});
 window.addEventListener('click',e=>{
  if(!portrait.matches)return;
  e.stopImmediatePropagation();e.preventDefault();
  if(btn.contains(e.target))enter();
 },true);
 window.addEventListener('keydown',e=>{
  if(!portrait.matches)return;
  e.stopImmediatePropagation();
  if(!gate.contains(e.target))e.preventDefault();
 },true);
 window.addEventListener('resize',sync);
 window.addEventListener('pageshow',sync);
 document.addEventListener('fullscreenchange',label);
 document.addEventListener('webkitfullscreenchange',label);
 if(portrait.addEventListener)portrait.addEventListener('change',sync);
 else portrait.addListener(sync);
 sync();
})();

;
'use strict';
const Duel=(()=>{
 const people=[
  {name:'윤서하',era:'전쟁 이전',role:'응급기록사',skill:'백야',hp:105,power:26,equipment:'백야 절단검',quote:'기록에 지우개가 달려 있으면, 안 되잖아요.',bio:'응급실에서 이름을 받아 적었다. 가족이 마지막에 한 말은 떠오르지 않는데, 그날 이송한 열세 사람의 이름은 순서대로 외운다.',body:'재생된 성대에 남은 음성 지연 0.2초. 서하는 그 짧은 틈에 이름을 한 번 더 생각한다.'},
  {name:'문해온',era:'전후 재건',role:'전력 기술자',skill:'역류',hp:112,power:22,equipment:'절연 장갑',quote:'고쳐 달란 말은…… 아직 못 들었어.',bio:'전기가 끊긴 병동에서 일했다. 예전의 해온은 사람도 설비처럼 고치면 된다고 믿었다. 아프면 두 번 두드리라고 했다. 그때는 자기가 손을 떼면 작업도 멈출 줄 알았다.',body:'오른손은 산업용 관절을 쓴다. 해온은 손끝의 감각을 끄는 스위치만큼은 직접 관리한다.'},
  {name:'차이솔',era:'의체 시대',role:'기억 감정사',skill:'중첩',hp:96,power:25,equipment:'기억 라벨',quote:'내가 기억하는 비는, 위로 내렸어요.',bio:'기억의 주인을 판별한다. 정작 자신의 기억에는 확신이 없어, 같은 날을 기억하는 사람을 찾아 늘 같은 질문을 한다.',body:'왼쪽 귀 뒤의 기억 라벨 세 장이 경추 의체와 연결된다. 가장 안쪽 라벨의 읽기 권한은 이솔만 갖고 있다.'},
  {name:'백도경',era:'멸망 직전',role:'운행원',skill:'대피선',hp:115,power:23,equipment:'신호봉',quote:'내리실 분이 계십니다. 조금만 더 기다리죠.',bio:'운행이 끝난 노선에서 마지막까지 승객을 기다렸다. 잠든 사이에도 지도에서 사라진 역의 환승 안내를 되풀이한다.',body:'양쪽 눈에 운행 경로가 겹쳐 보인다. 사라진 역을 지우겠다는 제안을 열한 차례 거절했다.'},
  {name:'강재인',era:'전후 재건',role:'이송반장',hp:113,power:21,skill:'이송 보류',equipment:'붉은 이송 띠',quote:'멈추라는 말도…… 기록에 남겨 줘요.',bio:'제09 회수반의 이송 담당 반장. 출발이 늦었다는 이유로 동료가 교체된 뒤 매번 시각부터 적는다. 그날 먼저 떠나자고 한 쪽은 자신이었다.',body:'손목의 의체가 띠의 장력을 읽는다. 재인은 결재 서명을 할 때마다 왼손으로 펜을 옮겨 쥔다.'},
  {name:'한여울',era:'의체 시대',role:'음향 복원사',hp:101,power:20,skill:'메아리',equipment:'신호 헤드셋',quote:'비어 있는 구간도 들려 드릴까요?',bio:'손상된 신고 녹음에서 사람의 목소리를 건져 냈다. 끊긴 구간을 짐작으로 메운 적이 있다. 누군가 그 한마디를 증언으로 믿었다.',body:'오른쪽 귀의 수음 장치가 여섯 초 전 소리를 반복한다. 여울은 대답하기 전 헤드셋 한쪽을 들어 올린다.'},
  {name:'유채린',era:'의체 시대',role:'활강 구조사',hp:110,power:22,skill:'상승 기류',equipment:'접이식 활공익',quote:'다시 한 바퀴 돌죠. 이번엔 제가 내려가 볼게요!',bio:'항공 구조대에서 마지막 옥상이 비었다고 보고했다. 착륙해 확인한 건 아니었다. 비가 오면 젖은 종이로 비행기를 접는다.',body:'견갑골의 잠금 장치가 활공익을 지탱한다. 날개를 접고 나서도 한동안 파란 귀무전기로 구조 요청을 듣는다.'},
  {name:'류미령',era:'전후 재건',role:'수면 기록관',hp:110,power:21,skill:'얕은 잠',equipment:'진자등',quote:'꿈에 나온 사람 말고, 꿈을 꾼 분의 성함은요?',bio:'잠에서 깬 사람들이 들려주는 꿈을 받아 적었다. 교대자에게 넘기기 싫은 꿈 하나를 자기 이름으로 적었다가, 그 주인을 영영 찾지 못했다.',body:'팔의 맥박선은 진자등이 켜지면 등불에 맞춰 뛴다. 미령은 꿈 얘기를 들을 때면 등을 끄고 가만히 웃는다.'}
 ];
 const limit=42,openingShield=12;
 const defaultTeam=Object.freeze([0,1,2,3]);
 const orders=[Object.freeze([0,3,1,4,2,5]),Object.freeze([0,4,1,5,2,6,3,7])];
 // Infer the party from the frame itself, including unmodified legacy saves.
 // The sequence contains every slot. Resolution skips incapacitated units.
 const teamSize=s=>s.units.length/2;
 // Public timing uses integer initiative points. Display refresh and the
 // server's real 60-second deadline never advance this clock.
 const rulesVersion=3,barrierAdvance=12;
 // per unit: skill/ultimate cooldowns, recovery for hit/skill/ultimate,
 // then interval offsets from the existing contact in milliseconds.
 const rhythm=[
  [[2,2],[88,95,116],[0,144],[0,145,336],[0,106,225,362,575]],
  [[1,3],[86,89,128],[0,104,238],[0,100,211,368],[0,90,182,280,412,612]],
  [[3,3],[98,115,135],[0,192],[0,132,307],[0,112,236,376,580]],
  [[3,4],[94,118,130],[0],[],[0,220,520]],
  [[2,2],[91,96,112],[0,160],[0,228],[0,124,308,565]],
  [[2,3],[91,89,119],[0,176],[],[0,155,318,560]],
  [[1,2],[78,84,101],[0,130],[0,132,310],[0,111,224,356,572]],
  [[2,3],[90,104,131],[0],[0,240],[0,156,333,616]]
 ];
 const weights=[[],[100],[36,64],[21,29,50],[14,19,25,42],[10,13,17,22,38],[8,10,12,15,20,35]];
 const fallbackTiming=Object.freeze({hits:0,cooldown:0,recovery:100,beats:Object.freeze([])});
 const plans=rhythm.map(row=>Object.fromEntries(['hit','skill','ult'].map((mode,k)=>{
  const beats=Object.freeze(row[k+2].map(offset=>offset+[480,720,5550][k]));
  return [mode,Object.freeze({hits:beats.length,cooldown:k?row[0][k-1]:0,recovery:row[1][k],beats})];
 })));
 function timing(id,mode){return plans[id]?.[mode]??fallbackTiming}
 function turnOrder(s){
  const slots=orders[teamSize(s)-3];
  if(s.rules!==rulesVersion)return slots;
  // Stable ties use the public opening order, even after a save round trip.
  return slots.slice().sort((a,b)=>{
   const x=s.units[a],y=s.units[b];
   return Number(!x.hp)-Number(!y.hp)||x.readyAt-y.readyAt;
  });
 }
 function splitHits(v,value,pierce,beats){
  const hits=[],parts=weights[beats.length];
  let assigned=0,weight=0,loss=0,blocked=0,broken=false;
  for(let k=0;k<beats.length&&v.hp>0;k++){
   weight+=parts[k];
   // Apportion after guard, affinity and critical calculations. Rounding
   // cumulative shares preserves the exact amount on low-damage group moves.
   const cumulative=Math.round(value*weight/100),raw=cumulative-assigned;
   assigned=cumulative;
   const absorb=pierce?0:Math.min(raw,v.shield),damage=Math.min(v.hp,raw-absorb);
   v.shield-=absorb;v.hp-=damage;blocked+=absorb;loss+=damage;
   const fracture=absorb>0&&!v.shield;
   if(fracture)broken=true;
   hits.push({at:beats[k],loss:damage,blocked:absorb,broken:fracture,hp:v.hp,shield:v.shield});
  }
  return {hits,loss,blocked,broken};
 }

 const turnLimit=s=>14*teamSize(s);
 // Historical saves are replayed from their original opening frame.
 function initialShield(s=4,rules=s?.rules??rulesVersion){
  if(s?.patrol)return 0;
  const n=typeof s==='number'?s:teamSize(s);
  return rules===2?(n===3?14:11):(n===3?openingShield:10);
 }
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
 function ability(id,mode,patrol=false,rules=rulesVersion){
  const base=abilityText(id,mode,patrol);
  if(rules!==rulesVersion)return {...base,hits:base.target.startsWith('enem')?1:0,cooldown:mode==='skill'?2:0,recovery:null};
  return {...base,...timing(id,mode)};
 }
 function abilityText(id,mode,patrol=false){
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
 function start(teams=[defaultTeam,defaultTeam],now=0,rules=rulesVersion){return makeState(teams,now,false,rules)}
 function startPatrol(teams=[defaultTeam,defaultTeam],now=0,{bonus,level=1,seed=0,rules=rulesVersion}={}){
  const enemy=enemyBonus(level),s=makeState(teams,now,true,rules);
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
 function makeState(teams,now,patrol,rules){
  if(rules!==2&&rules!==rulesVersion)throw Error('Invalid rules');
  if(!Array.isArray(teams)||teams.length!==2||!Number.isFinite(now))throw Error('Invalid lineup');
  const n=teams[0]?.length;
  if(n!==3&&n!==4)throw Error('Invalid lineup');
  for(const team of teams)if(!Array.isArray(team)||team.length!==n||new Set(team).size!==n||
   !Array.from(team).every(i=>Number.isInteger(i)&&i>=0&&i<people.length&&(patrol||teams[0].includes(i))))throw Error('Invalid lineup');
  const units=teams.flatMap((team,side)=>team.map(id=>({side,id,hp:people[id].hp,shield:side?initialShield(n,rules):0,cd:0,energy:1,mark:0,hold:0,echo:0,guarded:0})));
  // Spread the opening seats across the first 60 points. Even the fastest
  // action with a shield break cannot lap someone before their opening turn.
  if(rules===rulesVersion)orders[n-3].forEach((i,k)=>{
   units[i].readyAt=Math.round(k*60/(2*n-1));units[i].ultCd=0;
  });
  return {rules,units,turn:1,actor:0,deadline:now+60000,result:null};
 }
 function reason(s,mode){
  if(s.result!==null)return '대전 종료';
  const u=s.units[s.actor];
  if(s.patrol&&u.stun)return mode==='skip'?'':'기절';
  if(mode==='hit')return '';
  if(mode==='skill')return u.cd?'대기 '+u.cd:'';
  if(mode==='ult')return u.hold?'보류':u.ultCd?'대기 '+u.ultCd:u.energy<2?u.energy+' / 2':'';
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
   const kind=baseAbility(u.id,mode).target;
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
  const live=s.rules===rulesVersion,plan=timing(id,mode);
  let brokeBarrier=false,longest=0;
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
  const charged=u.echo,wide=baseAbility(id,mode).target==='enemies';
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
   let blocked,loss;
   if(live){
    const strike=splitHits(v,value,pierce,plan.beats);
    blocked=strike.blocked;loss=strike.loss;
    fx.hits=strike.hits;
    // The final hit removing the last HP also clears an unspent shield.
    if(!v.hp)fx.hits[fx.hits.length-1].shield=0;
    longest=Math.max(longest,strike.hits.length);
    if(strike.broken)brokeBarrier=true;
   }else{
    blocked=pierce?0:Math.min(value,v.shield);
    loss=Math.min(v.hp,value-blocked);
    v.hp-=loss;v.shield-=blocked;
   }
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
  if(live)u.ultCd=Math.max(0,u.ultCd-1);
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
   u.cd=live?plan.cooldown:2;
   if(id===0){
    const {marked}=hit(target,43,true);
    if(marked){u.cd=Math.max(0,u.cd-1);notes.push('백야 대기 단축')}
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
   if(live)u.ultCd=plan.cooldown;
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
  if(live){
   // One initiative refund per action. A team-wide strike is one action,
   // even if multiple opponents lose their barriers on different hits.
   if(longest)event.beats=plan.beats.slice(0,longest);
   event.recovery=plan.recovery-(brokeBarrier?barrierAdvance:0);
   if(brokeBarrier)notes.push('보호막 파괴 · 복귀 −'+barrierAdvance);
   u.readyAt+=event.recovery;
  }
  const defeatedEnemy=enemies.every(i=>!units[i].hp);
  if(!u.hp&&friends.every(i=>!units[i].hp))s.result=defeatedEnemy?2:1-u.side;
  else if(defeatedEnemy)s.result=u.side;
  else if(turn===turnLimit(s))s.result=2;
  else{
   const order=turnOrder(s);
   if(live)s.actor=order[0];
   else{
    let k=order.indexOf(actor);
    do{k=(k+1)%order.length}while(!units[order[k]].hp);
    s.actor=order[k];
   }
   s.turn++;s.deadline=s.patrol?null:now+60000;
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
   if(s.rules===rulesVersion){
    const later=after.units[actor];
    sum+=(100-event.recovery)*(safe?.115:.18);
    sum-=later.cd*(c.mode==='skill'?1.2:0);
    if(after.result===null&&after.units[after.actor].side===u.side)sum+=2;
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
 return {people,rulesVersion,barrierAdvance,timing,limit,openingShield,initialShield,defaultTeam,teamSize,turnLimit,turnOrder,start,startPatrol,enemyBonus,element,affinity,commands,accept,preview,ai,same,ability,statuses,reason};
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
function face(i){return Looks.face(i)}
function unit(i){return '<i class="unit u'+i+'"></i>'}
function read(k,def){try{return JSON.parse(localStorage.getItem('sweep07_'+k))??def}catch{return def}}
let storage=true;
function save(k,v){try{localStorage.setItem('sweep07_'+k,JSON.stringify(v));return true}catch{storage=false;return false}}
let config={combatHz:120,frameMeter:false,volume:65,sound:true,rain:true,fast:false,steady:globalThis.matchMedia?.('(prefers-reduced-motion: reduce)').matches??false,music:48,fx:78,voice:90,ambience:28,...read('config',{})},screenName='',cleanup=()=>{};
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
 popup('환경 설정',CombatPacing.controls()+'<div class="mixer">'+sliders.map(([k,label])=>`<label>${label}<input aria-label="${label}" type="range" min="0" max="100" value="${config[k]}" oninput="setOpt('${k}',+this.value);this.nextElementSibling.value=this.value"><output>${config[k]}</output></label>`).join('')+'</div>'+
 '<p>전투 대사와 현장 무전에는 한국어 합성 음성이 사용됩니다.</p>'+
 [['sound','소리 켜기'],['rain','빗줄기와 불씨'],['steady','전투 흔들림·섬광 줄이기'],['fast','대사 즉시 표시']].map(([k,t])=>`<label>${t}<input type="checkbox" ${config[k]?'checked':''} onchange="setOpt('${k}',this.checked)"></label>`).join('')+'<p>'+(storage?'이야기와 최근 대전, 장비와 출동 기록은 이 브라우저에 저장됩니다. 공방에서 장비 기록을 백업할 수 있습니다.':'브라우저의 저장 공간을 사용할 수 없어 창을 닫으면 진행이 사라집니다.')+' 대화 중에는 화면을 누르거나 Space 키로 넘길 수 있습니다.</p>'+button('SafeKeep.open()',icon('archive')+'전체 저장 관리','btn'));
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
 const menu=[['book',story.done?'이야기 다시 보기':previousNotice?'개정 본편 시작':has?'이야기 계속하기':'이야기 시작','STORY',story.done?'episodes()':'continueMain()'],['pin','유실 구역','장비 회수','patrolHome()'],['swords','전술 대전','4 VS 4','setup()'],['play','스킬 시연','SHOWCASE','showcase()'],['archive','기억보관소','대원 · 삽화','archive()']];
 view('home','title',`<header>
 <div class="brand"><svg viewBox="0 0 54 46" fill="currentColor" aria-hidden="true"><path d="M0 9h17l-4 6H4zm6 10h9l4 7h-9zm5 10h10l6 11 6-11h10L33 45H21zM54 9H37l4 6h9zm-6 10h-9l-4 7h9z"/><path fill="#ff6338" d="M23 0h8v8h7v8h-7v10h-8V16h-7V8h7z"/></svg>
 <div>제07 회수반<small>RECOVERY UNIT</small></div></div>${controls()}</header>
 <section class="lobby"><div class="wordmark"><canvas id="logo" width="1540" height="352" aria-label="SWEEPERS"></canvas>
 <div class="kr"><i></i>스위퍼즈<i></i></div></div>
 <p class="motto">누군가는, 끝까지 사람이라 불러야 하니까.</p>
 <nav>${menu.map(([id,title,sub,fn],i)=>button(fn,icon(id)+'<b>'+title+'</b><small>'+sub+'</small>'+icon('next'),'navitem '+(!i?'primary':''))).join('')}</nav><div class="bookmarks">${button("episodes()",icon("book")+"회차 선택","chapterLink")}${button("Gear.open() ",icon("archive")+"장비 공방","chapterLink")}${laterNight()?button("afterhours()",icon("play")+"심야 교대","chapterLink"):""}</div>
 </section>
 <footer><div class="location">${icon('pin')}<b>서울</b><span>2226</span><em></em>을지로 제4격리동</div><div class="version"><i></i> 전투 합성 음성 &nbsp; / &nbsp; VER 1.4.1</div></footer>`);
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
let last=0,raining=false;
function rainLoop(t){
 requestAnimationFrame(rainLoop);
 if(t-last<32)return;last=t;
 const live=config.rain&&['home','setup'].includes(screenName);
 if(!live&&!raining)return;
 raining=live;
 const w=innerWidth,h=innerHeight;
 if(rain.width!==w||rain.height!==h){rain.width=w;rain.height=h}
 ctx.clearRect(0,0,w,h);
 if(!live)return;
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
 setTimeout(()=>{if(!oldLocation)soundScene(screenName)},0);

}
// Only a requested clip or the next few playable actions can own a pending load.
// Keep pending transfers distinct from the decoded cache, so an aborted request
// cannot evict its own replacement after a rapid tab / combatant change.
const audioJobs=new Map();
const audible=bus=>config.sound&&config.volume>0&&config[bus]>0;
function cancelAudioJob(id){
 const job=audioJobs.get(id);
 if(!job)return;
 audioJobs.delete(id);
 buffers.delete(id);
 job.controller.abort();
}
function decodeSound(id,bus,warm=false){
 if(!audio||!audible(bus))return Promise.resolve(null);
 const cached=buffers.get(id),pending=audioJobs.get(id);
 if(cached){
  if(pending&&!warm)pending.warm=false;
  return cached;
 }
 const web=typeof STATIC_SITE!=='undefined';
 const src=web?audioPaths[id]:songs[id];
 if(!src)return Promise.resolve(null);
 const controller=new AbortController(),job={bus,warm,controller},signal=controller.signal;
 audioJobs.set(id,job);
 const task=(async()=>{
  // All completion paths, including synchronous decode errors, run after
  // registration. A failed transfer is never a cached silent clip.
  await Promise.resolve();
  try{
   for(let attempt=0;attempt<2&&!signal.aborted;attempt++){
    const timeout=web?setTimeout(()=>controller.abort(),bus==='music'||bus==='ambience'?45000:8000):0;
    try{
     let data;
     if(web){
      const priority=job.warm==='later'?'low':'auto';
      const res=await fetch(src,{signal,priority});
      if(!res.ok)throw Error(id);
      data=await res.arrayBuffer();
     }else data=(typeof Uint8Array.fromBase64==='function'?Uint8Array.fromBase64(src):Uint8Array.from(atob(src),c=>c.charCodeAt(0))).buffer;
     if(signal.aborted)break;
     const decoded=await audio.decodeAudioData(data);
     if(!signal.aborted)return decoded;
    }catch{
     // Retry once for a clip actually needed now. Never multiply speculative
     // failures, and do not delay explicit retries after a cancelled load.
     if(!web||signal.aborted||job.warm||attempt)break;
     await new Promise(done=>setTimeout(done,120));
    }finally{if(timeout)clearTimeout(timeout)}
   }
   if(audioJobs.get(id)===job)buffers.delete(id);
   return null;
  }finally{if(audioJobs.get(id)===job)audioJobs.delete(id)}
 })();
 buffers.set(id,task);return task;
}
function soundClip(id,bus,level=1,pan=0,loop=false,rate=1){
 const clip={id,stopped:false};
 clip.stop=(fade=.026)=>{
  if(clip.stopped)return;
  clip.stopped=true;
  if(!clip.node&&bus==='voice')cancelAudioJob(id);
  if(clip.node){gainTo(clip.amp,0,fade/4);clip.node.stop(audio.currentTime+fade)}
 };
 clip.ready=decodeSound(id,bus).then(buffer=>{
  if(!buffer||clip.stopped||!audible(bus))return false;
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
    if(clip===(bus==='music'?score:bed))buffers.delete(id);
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
 const mask=['music','ambience','fx','voice'].map(bus=>Number(audible(bus))).join('');
 if(mask!==audioMask){
  audioMask=mask;
  for(const [id,job] of audioJobs)if(!audible(job.bus))cancelAudioJob(id);
  if(oldLocation)syncSound(screenName);
 }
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
 if(!audio||!audible('fx'))return;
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
   case 3:return [seen('holdOn')?'pencilTheme':seen('isolate')?null:'sortCase','indoor'];
   case 4:return [seen('unclaimed')?null:'emptyPlaces','indoor'];
   case 5:return [null,seen('hush')?null:'indoor'];
   case 6:return [null,seen('nextOrder')?'railBed':'indoor'];
   case 7:return [seen('uncover')?null:'lastbell','railBed'];
   case 8:return [null,'railBed'];
   case 9:return [seen('bench')?'firstlight':null,'railBed'];
   case 10:return [seen('bellKick')?null:seen('notice')?'nightdress':null,'awning'];
   case 11:return [seen('extinguished')?'pencilTheme':null,'awning'];
  }
 }
 if(name==='ending')return [story.chapter===7?null:story.chapter===4?'handoff':'pencilTheme','indoor'];
 if(name==='afterhours')return [null,'indoor'];
 if(name==='platformCase')return [null,'railBed'];
 if(name==='gear')return ['workshop','indoor'];
 if(name==='patrolMap'||name==='patrolReport')return [null,'awning'];
 if(name==='archive')return ['nightdress','awning'];
 if(name==='setup')return [null,'awning'];
 return ['margin','awning'];
}
let oldLocation='',audioMask='',warmRevision=0;
function soundScene(name){
 if(!audio)return;
 stopVoice();
 for(const fx of playingFX){
  if(name!==oldLocation||!fx.node&&/^(move|impact|guard|tick|crit)/.test(fx.id))fx.stop(.115);
 }
 oldLocation=name;
 syncSound(name);
}
function syncSound(name){
 const [next,space]=soundPlan(name);
 const silent=name==='story'&&story.chapter===5&&!space;
 if(silent)for(const fx of playingFX)fx.stop(.04);
 const change=(cur,key,bus)=>{
  // A muted bus never starts a download. Already running themes keep their
  // transport, so toggling sound on does not rewind a cue or restart a coda.
  if(!audible(bus)&&!(cur?.id===key&&(cur?.node||cur?.ended)))key=null;
  if((cur?.id??null)===key)return cur;
  if(cur){
   cur.stop(silent?.06:bus==='music'?1.45:1.2);
   cancelAudioJob(cur.id);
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
 // view() is called before attachScene(). Inspect the new scene, not the
 // scene that cleanup() just retired. This also works for same-screen turns.
 const rev=++warmRevision;
 queueMicrotask(()=>{if(rev===warmRevision)warmCombat(name)});
}
function warmCombat(name){
 const plan=new Map(),push=(key,bus='fx')=>{if(audible(bus))plan.set(key,bus)};
 const field=name==='arena field',demo=name==='arena showcase',replay=name==='arena replay';
 const action=(id,n)=>{
  push('move'+id+n);
  if(n===2)push('ult'+id,'voice');
  else if(!field)push('call'+id+(n===0?0:1+deliveries[id][1]%2),'voice');
  push('impact'+id+n);
  if(Duel.timing(id,['hit','skill','ult'][n]).hits>1){
   push('touch'+id+'0');push('touch'+id+'1');push('fracture');
  }
 };
 const s=show?.s;
 if(name.startsWith('arena')&&s&&!show.finished){
  const a=show.playing;
  if(a&&!a.skip&&!a.guard)action(a.id,a.ult?2:a.basic?0:1);
  const low=navigator.connection?.saveData||/^(slow-)?2g$/.test(navigator.connection?.effectiveType);
  if(replay){
   const e=historyData.events[replayIndex-1];
   if(e&&e.mode!=='skip'){
    if(e.mode==='guard')push('guard');
    else action(s.units[e.actor].id,e.mode==='ult'?2:e.mode==='hit'?0:1);
   }
  }else if(demo||field){
   const id=s.units[s.actor].id;
   action(id,0);
   if(!low){action(id,2);action(id,1)}
  }else{
   // Only the two immediate turns, in the actual living order (including
   // the opposing side). A subsequent turn replaces this window entirely.
   for(const i of liveOrder(s).slice(0,low?1:2)){
    const u=s.units[i];
    if(u.burn||u.stun)push('tick');
    if(u.stun)continue;
    action(u.id,0);
    if(u.energy>=2&&!u.hold&&!u.ultCd)action(u.id,2);
    if(!low&&!u.cd)action(u.id,1);
    if(!u.guarded)push('guard');
    if(s.patrol)push('crit');
   }
  }
 }
 for(const [id,job] of audioJobs)if((job.warm||/^(move|impact|touch|fracture|call|ult|guard|tick|crit)/.test(id))&&!plan.has(id))cancelAudioJob(id);
 const rev=warmRevision,queue=[...plan].filter(([id])=>!buffers.has(id));
 // Leave connections free for the visible artwork, room tone and live cues.
 let urgent=3;
 const pump=()=>{
  if(rev!==warmRevision||!queue.length)return;
  const [id,bus]=queue.shift();
  decodeSound(id,bus,urgent-- > 0?'first':'later').then(pump);
 };
 let slots=3;
 for(const [id,job] of audioJobs){
  if(!job.warm)continue;
  slots--;
  buffers.get(id).then(pump);
 }
 for(let i=0;i<slots;i++)pump();
}
// Manual selection and the autoplay showcase may commit an action before
// the rest of its bank is warm. Promote only the sounds needed by this cue.
function prepareCue(a){
 if(!audio||!a||a.skip||a.guard||preparedCues.has(a))return;
 preparedCues.add(a);
 const n=a.ult?2:a.basic?0:1,id=a.id;
 decodeSound('move'+id+n,'fx');
 if(a.ult)decodeSound('ult'+id,'voice');
 else if(show?.kind!=='field')decodeSound('call'+id+(n===0?0:1+deliveries[id][1]%2),'voice');
 decodeSound('impact'+id+n,'fx');
 if(a.event?.beats?.length>1){
  decodeSound('touch'+id+'0','fx');decodeSound('touch'+id+'1','fx');
 }
 if(a.event?.effects?.some(f=>f.hits?.some(x=>x.broken)))decodeSound('fracture','fx');
}
const preparedCues=new WeakSet();
document.addEventListener('click',()=>{
 if(screenName.startsWith('arena'))prepareCue(show?.playing);
});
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
function combatSound(a,hit,side,index=0,count=1,broken=false){
 const n=a.ult?2:a.basic?0:1,sign=side===0?1:-1;
 if(!hit){
  prepareCue(a);
  return playFX('move'+a.id+n,.89,-sign*(a.ult?.085:.22));
 }
 // Layer short authored gestures, then let the last contact own the low end.
 // One barrier accent per beat even on an area move. No random gameplay draws.
 if(broken)playFX('fracture',.82,sign*.18);
 if(index<count-1){
  const p=index/(count-1);
  const key='touch'+a.id+(index%2);
  return playFX(key,(a.ult?.87:.78)+p*.19,sign*(index%2?.26:-.035),.94+p*.18);
 }
 const clip=playFX('impact'+a.id+n,a.ult?1.24:a.basic?.96:1.08,sign*(a.ult?.085:.22),count===1?1:.975);
 // Preserve the decay without letting the tail cover the next actor's voice.
 const remaining=(a.total-a.event?.beats?.[index])/1000;
 if(clip&&Number.isFinite(remaining)&&remaining>.18){
  clip.ready.then(ok=>{
   if(!ok||clip.stopped)return;
   const gain=clip.amp.gain,until=audio.currentTime+remaining;
   gain.setValueAtTime(gain.value,until-Math.min(.18,remaining*.32));
   gain.linearRampToValueAtTime(0,until);
  });
 }
 return clip;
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
// Stable line keys bind saves, record cards, illustration unlocks and story continuity checks.
const chaptersText=[
 [
  ["ep0_0","서울 · 2226년","thaw","이름표가 먼저 녹았다. 소매로 물기를 닦다가, 거기 적힌 세 글자를 알아봤다."],
  ["ep0_1","관리국 · 모집일 방송","thaw","제07 회수반. 지난 근무 중 결원 한 자리. 신규 한 기, 재가동 세 기."],
  ["ep0_2",0,"thaw","윤서하. 스물아홉. 종로 응급센터 기록 당직…… 맞아요. 근데 여긴 어디예요?"],
  ["ep0_3",1,"0,1","말 잘한다. 난 처음에 사흘 동안 혀도 못 움직였는데."],
  ["ep0_4",2,"2,3","해온 씨, 그만 좀 놀려요. 윤서하 씨 맞죠? 귀 뒤에 붙은 거 떼지 마세요. 거기로 지시가 와요."],
  ["ep0_5",3,"2,3","백도경입니다. 옆에서 눈 뜨신 순서대로 문해온, 차이솔. 신발은 앞사람 걸 신으셔야 돼요."],
  ["why",0,"0,1","앞사람이요?"],
  ["shoes",1,"0,1","응. 방금 빈자리 났대. 선배, 발 몇이야?"],
  ["calendar","윤서하의 기록","ward","신발 안쪽에 젖은 양말이 말려 들어가 있었다. 벽시계 아래 연도를 두 번 읽었다. 2226년."],
  ["yesterdayDuty",0,"0,1","……어제도 출근했는데. 정전돼서 종로에서 여기까지 걸어왔어요. 그게 어젠데."],
  ["cable",1,"0,1","종로에 전기 다시 넣은 게 난데. 전쟁 끝나고 아홉 해쯤 지나서."],
  ["cable2",2,"2,3","제가 살 때는 거기 의체 공장이 있었어요. 저희도 다 다른 때에 얼었거든요."],
  ["wall","윤서하의 기록","ward","서울 지도에는 강이 하나, 역이 세 개 남아 있었다. 우리 병원 자리에는 「관리국 제3실험동」."],
  ["war",2,"0,2","사람들이 만든 지휘망끼리 싸웠어요. 마지막까지 남은 쪽이 반대한 지휘망도, 그걸 만든 사람들도 없앴어요."],
  ["left",0,"0,2","그럼 저 밖에…… 사람은 얼마나 있어요?"],
  ["awake",2,"0,2","저도 유리 밖에 있는 사람은 오늘 처음 봐요. 이번에 깨어난 뒤로요."],
  ["bell0","관리국 · 인력 배치","ward","남은 인간은 보존과 재생산을 거쳐 ‘데이터’로 공급됩니다. 보존량이 기준 이하입니다."],
  ["ep0_7","관리국 · 정리 업무","ward","손상 ‘데이터’는 현장 수정을 우선합니다. 수행이 어려울 경우 생존 상태로 복원소에 인계하십시오."],
  ["quota","관리국 · 정리 업무","ward","폐기는 복원이 불가능한 경우에 한합니다. 임의 폐기에 따른 결손은 소속 반에 귀속합니다."],
  ["stamp","윤서하의 기록","ward","코트 주머니엔 도장이 둘 들어 있었다. 「수정」. 「폐기」. 전임자는 폐기 쪽 손잡이에만 헝겊을 감아 뒀다."],
  ["job",3,"3,1","우리 같은 정리반을 스위퍼즈라고 부릅니다. 이제 저희랑 같이 실험동 밖으로 나가시면 돼요."],
  ["ep0_8",0,"0,1","다친 사람들을 살려서 데려오는 거죠? 우리 병원도 구급차가 모자랄 땐 기록사가 현장에 같이 나갔어요."],
  ["loop",1,"0,1","……그래서 손을 그렇게 씻는구나."],
  ["loop2","윤서하의 기록","ward","손톱 밑을 긁던 엄지를 멈췄다. 수도꼭지에선 벌써 오래전부터 물이 나오지 않았다."],
  ["ep0_9",3,"2,3","처음이면 제 뒤에 서 계세요. 끝나면 제가 다 설명드리겠습니다."],
  ["ep0_10","처리 번호 04–071","ward","종이가 한 뼘쯤 기어 나오다 걸렸다. 해온이 쇠 손가락으로 끝을 집어당겼다."],
  ["call","관리국 · 회수 명령","ward","을지 인쇄소. 기억 중첩 실험 중 반응 소실. 가동 이력 여섯 회. 다음 실험 일정이 잡혀 있습니다. 원형 보존 우선."],
  ["carbon",1,"firstcall","어라. 이 번호 나 아는데. 지난번에 내가 손 고쳐 줬어."],
  ["palm",1,"firstcall","나갈 땐 혼자 우산도 폈는데."],
  ["faceaway","윤서하의 기록","firstcall","도경 씨가 종이를 뒤집었다. 뒷장에 여섯 줄이 빽빽했다. 맨 끝에 찍힌 이름은 여섯 줄이 다 같았다."],
  ["reading",0,"firstcall","백…… 도경."],
  ["bus",3,"firstcall","출발하겠습니다."]
 ],
 [
  ["ep1_0","첫날 · 오전 4시 52분","bridge","인쇄소 셔터가 반쯤 열려 있었다. 바닥에 놓인 종이컵 세 개에 빗물이 찼다."],
  ["cups","낯선 목소리","meeting","거기 밟지 마세요. 컵을 치우면 기계에 물이 들어가요."],
  ["ep1_1","낯선 목소리","meeting","아직 학교 안 끝났는데. 왜 벌써 애를 데리러…… 아니, 내가 오늘 입학했나?"],
  ["bell","윤서하의 기록","meeting","여자의 손목에서 학교 종이 울렸다. 소리가 골목 끝까지 쩌렁쩌렁했다. 왼손이 컵을 구겼다. 오른손으로 얼른 구겨진 자리를 폈다."],
  ["ep1_2","차이솔의 무전","meeting","왼쪽 손목에 강제 이식 흔적 있어요. 안에 기억이 몇 겹인지…… 잠깐만요. 아직도 세고 있어요."],
  ["bad","문해온의 무전","meeting","원래 소리 나는 손 아니야. 내가 달았어. 저거."],
  ["hello",0,"meeting","저는 서하예요. 잠깐 실례할게요."],
  ["ep1_3","윤서하의 기록","meeting","내가 몸을 낮추자 그 사람은 목에 걸린 번호표를 앞으로 내밀었다."],
  ["askcare",0,"meeting","잠깐 옆에 앉을게요."],
  ["ep1_4","낯선 목소리","meeting","……왜 안 물어봐요? 다른 사람들은 꼭 내가 틀릴 때까지 물어보던데."],
  ["ep1_5",0,"meeting","젖은 신발 좀 벗으려고요. 비가 이렇게 올 줄을 몰랐어요."],
  ["needs",0,"meeting","지금 제일 불편한 게 뭐예요?"],
  ["ep1_4b","낯선 목소리","meeting","저기 빨간 등이 깜빡일 때마다 손에서 종소리가 나요."],
  ["ep1_5b",0,"meeting","잠깐 가릴게요. 이쪽으로 보세요."],
  ["ep1_6","낯선 목소리","meeting","……선우예요. 아까 처음에 말했어야 했는데. 조금 있으면 또 헷갈려요."],
  ["school","선우","meeting","종이 울리면 뛰어가야 할 것 같아요. 애를 데리러 가는지, 내가 엄마를 찾아가는지……."],
  ["ticket","윤서하의 기록","meeting","도경 씨 코트에서 종이가 미끄러졌다. 「폐기 신청」. 신청인 백도경. 허가 칸은 비어 있었다."],
  ["request","백도경","meeting","서하 씨. 일어나세요. 이분은 여기서 끝내겠습니다."],
  ["under",0,"meeting","끝낸다니…… 아직 호흡이 있어요."],
  ["plain","백도경","meeting","압니다. 그래서 지금 제가 죽이려는 겁니다."],
  ["no","윤서하의 기록","meeting","도경 씨가 선우 씨 앞에 무릎을 꿇었다. 호루라기 줄이 내 손등을 스쳤다."],
  ["ep1_7",0,"interpose","손 떼세요!"],
  ["ep1_8",3,"interpose","비켜요. 이번에 저 문을 넘으면 일곱 번째예요."],
  ["route",0,"interpose","일곱 번째면 뭐요. 숨 쉬는 사람을 왜 죽여요!"],
  ["six",3,"interpose","제가 여섯 번을 태워 갔습니다. 멀쩡하게 걸어 나온 거 다섯 번 봤고요. 여섯 번째는 제 목소리로 살려 달라고 빌었어요."],
  ["none","선우","interpose","……나 지금도 그 말 하고 있는데."],
  ["liftbell","윤서하의 기록","interpose","등 뒤에서 금속이 부딪쳤다. 도경 씨가 내 손을 밀어내기도 전에 골목 끝 승강기가 열렸다."],
  ["line","관리국 · 자동 인계","bridge","04–071. 폐기 사유 불충분. 제09반은 즉시 복원소로 운반하십시오."],
  ["protest","윤서하의 기록","bridge","선우 씨의 고개가 툭 꺾였다. 손목에 댄 두 손가락 밑으로 아주 드물게 박동이 왔다."],
  ["shut","강재인","restrain","구 반 강재인. 인계받겠습니다. 칠 반은 물러나세요."],
  ["law",0,"restrain","잠깐만요. 이대로는 저 위까지 못 가요. 응급 처치부터 할게요."],
  ["proof","강재인","restrain","여기서 잃으면 우리 둘 다 빈자리 돼요. 복원소까지만 살아서 가면 내 일은 끝이에요."],
  ["rules","강재인","restrain","그 팔찌가 제 박자를 다섯 번 잡으면 여기서 고치는 게 더 싸대요. 그때야 문이 멈춰요."],
  ["screen","문해온의 무전","restrain","선배, 저쪽은 심장이 멎어도 문 안 열어 줘. 나 공방에서 기계 가져왔어. 다섯 번만 버텨."],
  ["previous","윤서하의 기록","restrain","문 안쪽에서 붉은 띠가 풀려 나왔다. 한 손으로 버티자 두 번째 줄이 뒤따랐다. 무전에 대고 소리쳤다."],
  ["ep1_10",1,"1,0","그래, 내가 셀게. 탁, 탁. 두 번째 소리가 나면 다음 줄이야!"],
  ["ep1_10b",3,"3,2","……네. 제가 안내를 길게 끌게요. 끝까지 버텨 보죠."],
  ["hold",0,"restrain","선우 씨, 들려요? 저 안에 안 태울게요. 얼굴 좀 봐요."],
  ["listen","윤서하의 기록","restrain","문에 비친 내 얼굴이 선우 씨 쪽을 향했다. 어제 응급실에서 하던 말이 그대로 나왔다. 괜찮아요. 저 여기 있어요."],
  ["field","field","bridge",""],
  ["copy","관리국 · 책임자 등록","restrain","제07반 윤서하. 현장 수정 72시간 배정. 기한 만료 시 복원소 이송을 재개합니다."],
  ["sign","강재인","restrain","처음 오셨구나. 지금 뭐에 이름 올렸는지 모르죠?"],
  ["separate",0,"restrain","저기 불 들어왔죠. 맥박이 돌아왔어요. 해온 씨, 공방까지 얼마나 걸려요?"],
  ["media","윤서하의 기록","bridge","재인은 내 이름 밑에 시간을 적었다. 첫날 오전 5시 10분. 종이 맨 아래에 붉은 글씨가 한 줄 더 찍혔다."],
  ["night","관리국 · 다음 실험","bridge","기억 중첩. 추가 투입분 대기 중."]
 ],
 [
  ["door","첫날 · 오전 5시 17분","nightcare","공방에서 가장 긴 탁자를 비웠다. 해온이 자기 겉옷을 말아 선우 씨 머리 밑에 넣었다."],
  ["asked",0,"nightcare","손목은 제가 잡을게요. 이 바늘, 자꾸 떨어져요. 조금 전엔 가운데쯤 있었는데."],
  ["radio",1,"nightcare","봤어. 선배, 나 저쪽 서랍에 있는 거 좀…… 됐다. 찾았어."],
  ["firstAid","윤서하의 기록","nightcare","팔찌에 불이 들어왔다. 실처럼 가늘던 파형이 종이 위에서 차츰 높아졌다. 나는 왼손으로 시간을 적고, 오른손으로 선우 씨 손을 주물렀다."],
  ["firstBreath","선우","nightcare","춥다……."],
  ["firstBreath2",0,"nightcare","추우시죠. 덮어 드릴게요. 다른 데 아픈 덴 없어요?"],
  ["firstBreath3","선우","nightcare","지금 내 손 주무르는 사람. 그 사람 손이 더 차요."],
  ["firstBreath4","윤서하의 기록","nightcare","선우 씨가 내 손을 덮었다. 그제야 떨고 있는 게 어느 쪽인지 알았다."],
  ["aside10",1,"lab","어라, 선배? 벌써 울어? 나 아직 수리비 얘기도 안 꺼냈는데."],
  ["ep2_1",2,"lab","해온 씨. 그 얘기 잠깐만 이따 해요. 여기, 지난번에 맡으셨던 수리 내역 좀 봐요."],
  ["ep2_2",1,"lab","나 알아. 왼손. 손가락도 안 굽혀지던 걸 내가 접었다 폈다 하게 해 줬거든."],
  ["knock","윤서하의 기록","lab","해온이 금속 손가락으로 탁자를 두 번 두드렸다. 칸막이 너머에서 같은 박자가 돌아왔다."],
  ["recognise","선우","lab","거기 기사님 맞죠? 아프면 두 번 두드리라고 했던 분."],
  ["hum",1,"lab","……그거 기억해요?"],
  ["answer","선우","lab","기억하죠. 이거 달고 나서 처음 배운 게 그건데. 근데 그땐 왜 안 멈춰 줬어요?"],
  ["old",1,"lab","그땐…… 나한텐 여기까지만 들렸어요. 이 다음에 벽이 닫혔거든요."],
  ["ep2_3",2,"lab","지난번 수리 뒤에 선우 씨를 어디로 보냈다고 들으셨어요?"],
  ["ep2_4",1,"lab","복원소 나와서는 집으로 간댔어. 인쇄소. 그날엔 우산도 내가 챙겨 줬다고."],
  ["return",2,"lab","거기까지 따라가 봤어요. 골목 끝 담장 뒤가 막혀 있었어요. 맞은편 창문은 안에서만 밖이 보이고요."],
  ["reportPress","관리국 · 04–071 경과","lab","제6회 수정 완료. 독립 보행 확인. 문선 작업에 적합. 사용 가능한 양손을 확보했으므로 중첩 인원을 늘립니다."],
  ["ep2_5",0,"lab","중첩 인원이…… 몇 명이에요?"],
  ["stack",2,"lab","여든일곱 명분이요. 손에서 들리는 종소리도 그중 하나예요. 이번엔 겹친 기억마다 손에 다른 일을 시키고 있어요."],
  ["ep2_6",1,"lab","……내가 손을 고쳐 줘서 양손을 다 쓸 수 있게 됐다고?"],
  ["ep2_7",3,"3,0","복원소는 다음 실험을 버틸 만큼만 되살립니다. 돌아온 뒤엔 또 망가뜨려요. 그때마다 우릴 부릅니다."],
  ["hardStop",0,"3,0","그래서 아까 죽이려고 했어요? 그거 말고 다른 방법은 생각 안 해 봤어요?"],
  ["hardStop2",3,"3,0","다섯 번째였나. 길을 잘못 들었다고 하고 두 정거장을 더 갔습니다. 제 다리가 멋대로 돌아갔어요. 운행원 몸이라서요."],
  ["hardStop3",3,"3,0","……여섯 번째엔 지름길로 갔습니다. 어차피 갈 거니까."],
  ["welcome","윤서하의 기록","nightcare","팔찌의 숫자가 정상을 가리켰다. 그 아래, 아주 작은 글씨가 흘렀다."],
  ["thread","관리국 · 현장 수정","nightcare","신체 반응 정상. 기억 혼선 잔존. 수정 완료를 보고하는 즉시 실험동에서 회수합니다."],
  ["permission",0,"nightcare","완료 안 찍을게요. 남은 사흘 동안 저 기억들을 분리해요. 다른 사람 목소리 없이 잠들 수 있게."],
  ["erase",1,"nightcare","나 손밖에 몰라, 선배. 머리는 못 고쳐."],
  ["back",0,"nightcare","그럼 손만 지켜 줘요. 이 사람이 두 번 두드리면, 이번엔 손 떼 줘요."],
  ["private",1,"nightcare","……선우 씨. 한 번만 다시 해 볼래요?"],
  ["tryTap","윤서하의 기록","nightcare","톡, 톡. 해온이 두 손을 머리 위로 번쩍 들었다. 선우 씨가 눈도 못 뜨고 피식 웃었다."],
  ["dilemma","차이솔의 필담","pencil","처음에 쓰신 기록, 아직 보내지 마세요. 제 귀로 방금 숫자를 하나 물어왔어요."],
  ["mute","윤서하의 기록","pencil","이솔 씨가 자기 귀의 수신등을 껐다. 해온이 이름을 불렀다. 한 번, 두 번. 이솔 씨는 고개를 들지 않았다."],
  ["pencil","차이솔의 필담","pencil","넣은 수야 저쪽이 더 잘 알아요. 지금 몇 사람을 따로 불러낼 수 있는지, 그걸 우리 서명으로 받겠대요."],
  ["pencil2","차이솔의 필담","pencil","적어 주면 다음번에 꼭 그만큼부터 넣어요. 비워 두면 누군가 직접 세러 올 거고요."],
  ["decide","윤서하의 기록","pencil","프린터가 양식을 뱉었다. 신체 반응 옆에 이미 동그라미가 쳐져 있었다. 그 옆, 「구별되는 기억의 수」."],
  ["ep2_10","윤서하의 기록","pencil","87. 뒤에 작게 ‘적어도’라고 덧붙였다."],
  ["ep2_10b","윤서하의 기록","pencil","숫자를 적을 칸을 비워 뒀다. 사본에도 비어 있는지 손끝으로 만져 봤다."],
  ["paperA","관리국 · 관찰 기준","pencil","구별 가능한 반응 최소 87명분. 다음 실험의 시작 인원으로 등록합니다."],
  ["paperB","관리국 · 관찰 기준","pencil","계수 누락. 다음 인계에 관찰 인력 한 명을 추가합니다."],
  ["wardTime","윤서하의 기록","pencil","고개를 들었을 때 이솔 씨는 아직 대답을 기다리고 있었다. 종이에 ‘이솔 씨’라고 써서 밀었다. 글자 위에 눈물이 한 방울 떨어졌다."]
 ],
 [
  ["nighttime","둘째 날 · 오전 7시 40분","metalType","누가 내 이름을 거꾸로 늘어놨다. 하. 서. 윤. 내가 엎드려 잔 탁자 위에."],
  ["reverse","선우","metalType","그렇게 보면 거꾸로죠. 이리 좀 줘 봐요."],
  ["ink","윤서하의 기록","metalType","선우 씨는 기록용 패드의 잉크를 묻히고, 활자 셋을 한꺼번에 내 손등에 찍었다."],
  ["firstPrint",0,"metalType","윤서하."],
  ["embarrassed","선우","metalType","아차. 하나 덜 가져왔네. 좀 일어나도 될까요?"],
  ["up",0,"metalType","어디까지 가시게요? 밤새 물 한 모금도 못 넘기셨는데."],
  ["drawer","선우","metalType","탁자 밑이요."],
  ["caseIn","윤서하의 기록","metalType","발치에 인쇄소에서 들고 온 나무 상자가 있었다. 어젯밤 침대를 들여놓다 발가락을 찧은 게 저거였구나."],
  ["typesetter","선우","metalType","나 문선공이었어요. 종이에 적힌 대로 글자 골라내는 사람. 근데 가끔은 없는 것도 넣어 줘요."],
  ["typeReturn","윤서하의 기록","metalType","상자 오른쪽 칸에 맨들맨들한 쇳조각이 딱 하나 남아 있었다. 선우 씨가 손등에 내 이름을 다시 찍었다."],
  ["endingType","선우","metalType","윤서하 님. 옛날에 청첩장 찍을 땐 저게 하루에 몇백 개씩 나갔어요."],
  ["nextType",0,"metalType","제 청첩장도 찍어 주실래요?"],
  ["actualDate","선우","metalType","그러죠. 신랑 성함이 어떻게 되는데요?"],
  ["dateNone",0,"metalType","……제가 너무 앞서갔네요."],
  ["laugh","윤서하의 기록","metalType","선우 씨가 수건에 얼굴을 파묻고 웃었다. 옆자리에서 졸던 해온이 눈도 안 뜨고 발로 상자를 밀어 줬다."],
  ["ep3_4","선우","metalType","어제 신발 아직 안 말랐죠? 창문 밑에 둬요. 바람은 거기가 제일 좋아요."],
  ["ep3_5",0,"metalType","그때 제 신발 보고 계셨어요?"],
  ["ep3_4b","선우","metalType","어제 그 불빛 가려 주셨을 때요. 손가락 사이로 불이 다 비쳤어요."],
  ["ep3_5b",0,"metalType","……어쩐지. 이번엔 두꺼운 걸로 덮을게요."],
  ["thanks","선우","metalType","내가 물 달랬더니 눈앞에 대고 손가락 몇 개냐고들 묻거든요. 어제는 아무도 안 묻길래요."],
  ["think",0,"metalType","전 일하면서 되게 많이 물어봤는데."],
  ["truth","선우","metalType","나도 물어봤어요. 어젯밤에. 해온 기사님 가리키고, 저 애가 정말 내 딸이냐고."],
  ["towel","윤서하의 기록","metalType","수건이 천천히 내려왔다. 웃느라 빨개진 눈으로 선우 씨가 나를 봤다."],
  ["seek","선우","metalType","나, 딸 있어요?"],
  ["noProof",0,"metalType","아직…… 찾아보고 있어요."],
  ["isolate","둘째 날 · 오후 3시 20분","pencil","이솔 씨는 선우 씨의 입 모양과 손목의 파형을 맞춰 쪽지 열두 장에 말을 옮겼다. 점심때까지만 해도 한 사람씩 나눌 수 있었다."],
  ["readIt","차이솔의 필담","pencil","한 사람이 하던 말을 다른 사람이 마쳐요. 방금은 아홉이 돌아가면서 애국가를 불렀어요. 첫 소절만."],
  ["different",1,"pencil","그냥 노래잖아. 같은 걸 배웠을 수도 있지."],
  ["singer","차이솔의 필담","pencil","해온 씨, 입 좀 크게 움직여 주세요. 잘 안 보여요."],
  ["askEyes","윤서하의 기록","pencil","해온이 같은 말을 천천히 했다. 이솔 씨가 아, 하고 소리 없이 입을 벌렸다. 잠시 뒤 두 손으로 귀를 감쌌다."],
  ["wake","차이솔의 필담","pencil","제가 끈 거 맞죠? 그런데 왜 아직 들려요?"],
  ["holdOn","둘째 날 · 오후 11시","record","선우 씨는 소등 방송이 끝나고도 한참 펜을 놓지 않았다. 하얀 종이 위에 손 그림자가 둘 겹쳐졌다."],
  ["sayName","선우","record","서하 씨는 가족들이 뭐라고 불러요?"],
  ["reply",0,"record","서하야, 하고요. 어머니가 꼭 두 번씩. 아침마다 자는 척하면요."],
  ["lastCall",0,"record","마지막으로 통화했을 때도…… 저보고 들어오라고 하신 것 같아요. 아니, 거기서 꼼짝 말라고 했나."],
  ["memory","윤서하의 기록","record","내가 근무를 끝낸 시각도 외우고 있었다. 정전 직전까지 전화한 환자 이름도. 엄마의 마지막 말 한마디가 두 가지였다."],
  ["write","선우","record","여기 적어 둘게요. 나 잠들면 그때 봐요. 부끄러우니까."],
  ["open","윤서하의 기록","record","열한 시 사십 분. 베개 옆 종이를 펴자 윗줄에는 「엄마」, 아랫줄에는 「선생님」이 여러 겹으로 지워져 있었다."],
  ["note","선우의 글씨","record","내일도 선우라고 두 번만 불러 주세요. 두 번째엔 꼭 대답할게요."]
 ],
 [
  ["handover","셋째 날 · 오전 5시 8분","record","빗물이 양동이에 떨어졌다. 스물일곱, 스물여덟. 서른을 세기 전에 선우 씨가 눈을 떴다."],
  ["cupNote","윤서하의 기록","record","새벽에 쓴 교대 메모가 컵 밑에 있었다. 선우 씨가 아까 자기가 했다는 말을 내려다봤다. 「실내화는 왼쪽 줄에.」"],
  ["cupBack","선우","record","이거 치우지 말아요. 이따가 내가 또 어디다 벗었냐고 물어볼 테니까."],
  ["cuffNote","윤서하의 기록","record","누가 복도 수신등에 두꺼운 종이를 붙였다. 문틈으로 보이는 소매에 내가 끼워 준 교대 메모가 반쯤 나와 있었다."],
  ["cuffBack","강재인의 무전","record","붉은 불이 켜질 때부터였다고 쓰셨죠? 이쪽은 가렸어요. 안에서도 보여요?"],
  ["noNote","윤서하의 기록","record","새벽에 한 번 큰 혼선이 왔다. 내게 활자를 정리하는 법을 가르쳐 주다가 돌연 실내화를 줄 세우기 시작했다. 잠들기 전까지 찾던 구두 한 짝이 침대 밑에 비스듬히 누워 있었다."],
  ["twoMinutes","선우","record","참. 어제 내가 준 쪽지는요? 혼자 있을 때 펴 보랬던 거."],
  ["yesterday",0,"record","읽었어요. 우리 두 시간밖에 못 잤는데…… 벌써 내일이에요?"],
  ["today","선우","record","한숨 잤으면 내일인 셈 쳐요. 나 오늘도 선우 할래요."],
  ["twice",0,"record","선우 씨."],
  ["twiceAgain",0,"record","선우 씨."],
  ["present","선우","record","네."],
  ["whyTwice","선우","record","첫 번째엔 누가 날 찾나 주위를 둘러보게 돼요. 두 번째엔 대답할 수 있어요."],
  ["askBack","선우","record","잠깐 내 옆에 앉아 봐요. 그때처럼. 서하 씨."],
  ["answerBack",0,"record","……어, 저요?"],
  ["wink","선우","record","거봐. 누가 날 부르면 다들 자기가 맞나 생각부터 한다니까요."],
  ["askBackB","선우","record","저기요. 나 이제 뭐가 제일 불편한지 알아요. 저 사람 들어오면 손부터 봐요."],
  ["answerBackB",0,"record","재인 씨요? 그날 그 빨간 띠 때문에요?"],
  ["early",4,"handover","구 반 강재인입니다. 교대 왔습니다."],
  ["wet","선우","handover","비 많이 오죠? 손이 온통 젖었네. 이거 좀 드세요. 더운 물이에요."],
  ["redSleeve",4,"handover","……이틀 전에 댁을 끌고 가려고 한 사람인데. 저 기억하세요?"],
  ["offer","선우","handover","알아요. 그러니까 그거 받아요. 두 손으로요."],
  ["freeHands","윤서하의 기록","handover","재인은 잠시 망설이다 손목에서 붉은 띠를 풀어 주머니에 넣었다. 컵을 두 손으로 받았다."],
  ["witnessA",4,"handover","보고서에 적으신 숫자 그대로 다음 실험 시작한대요. 벌써 여든일곱 명분이 대기 중이에요."],
  ["witnessB",4,"handover","보고서에 인원 칸이 비었길래 제가 세러 왔어요. 그거 적어 보내면 실험동에서 다음에 들어갈 사람 수를 정해요."],
  ["earlier",0,"handover","인계는 내일 다섯 시 십 분이에요. 아직 하루 남았어요."],
  ["watchAhead",4,"handover","기한까진 기다리죠. 밖에 있을게요. ……이 컵, 어디다 놓으면 돼요?"],
  ["watchAhead2","선우","handover","비어 있는 책상. 두 번째 줄. 이쪽은 결석이에요."],
  ["wrongHand","윤서하의 기록","handover","선우 씨가 제 손을 번쩍 들었다. 한참을 기다리더니, 부르지도 않은 이름에 네, 하고 대답했다."],
  ["arrange","셋째 날 · 오후 2시","nameshift","점심 배식 때 빌려 온 종이컵이 벌써 두 줄이었다. 선우 씨는 말을 걸어 오는 순서대로 그 사람 몫의 자리를 만들었다."],
  ["paperSeats","선우","nameshift","세모는 이쪽. 두 줄은 창가. 작은 동그라미는…… 맨 뒷자리. 학교 다닐 때 눈이 나빴대요."],
  ["backSeat",0,"nameshift","그럼 칠판 잘 보이게 앞으로 놔 드릴까요?"],
  ["noMove","선우","nameshift","가만둬요! 거기 앉으면 뒤에서 내 머리를……."],
  ["sorryCup","선우","nameshift","……미안해요. 나도 이게 누군지 모르겠어요. 저 자리에 앉았던 애인지 뒤에서 잡아당긴 애인지."],
  ["front","윤서하의 기록","nameshift","검은 동그라미를 책상에 내려놓자 선우 씨가 두 손으로 덮었다. 가느다랗게 훌쩍이던 목에서 아주 굵은 남자 목소리가 났다."],
  ["rollcall","선우","nameshift","거기. 너. 일어나. 아버지 모시고 오라고 했어, 안 했어."],
  ["rollcall2","선우","nameshift","죄송합니다, 선생님. 죄송합니다. 우리 애가…… 아직 얘 아버지 돌아가신 걸 몰라서."],
  ["rollcall3","선우","nameshift","아빠?"],
  ["onceA",1,"lab","선배, 그날 내가 다섯 번 세 줬잖아. 그 박자에다 선우 씨 목소리만 맞춰 봤거든. 여기 좀 봐."],
  ["onceB",1,"lab","선배, 도경 씨가 이송문 앞에서 끌어 준 방송 있지? 거기에 선우 씨 목소리도 들어가 있어. 방금 따로 빼 봤어."],
  ["single",1,"lab","나, 이 한 줄만 계속 찾아다녔어. 하얀 옷, 내 손 잡아 달라던 그 사람."],
  ["many","차이솔의 필담","lab","지금은 저 말에 여덟 명이 동시에 반응해요. 한 명을 떼어 내면 나머지 일곱 명도 같이 끊겨요."],
  ["byDay","차이솔의 필담","lab","어제는 열둘까지 따로 적었어요. 오늘은 한 줄도 끝까지 혼자 못 해요."],
  ["sixPhotos",1,"lab","처음 여기 왔을 때 기록도 다 열어 봤어. 손 사진만 여섯 장이야. 선우 씨가 자기 이름 부르는 건 하나도 없어."],
  ["whyNot",0,"lab","그럼 오늘 아침에 나한테 대답해 준 건……."],
  ["notMine",1,"lab","몰라. 조금 전엔 나한테 아저씨래. 자기 아빠 영정 사진을 왜 아직도 안 찾아가냐고."],
  ["shiftEnd","셋째 날 · 오후 11시 46분","nameshift","잠깐 눈을 붙인 사이에 탁자가 비었다. 선우 씨가 바닥에 무릎을 꿇고 컵 안쪽을 들여다보고 있었다."],
  ["lookFor","선우","nameshift","한 사람 빼먹었어. 아무리 세도 한 사람 자리가 없어."],
  ["lastCup",0,"nameshift","여기, 새 컵 드릴게요. 제가 써 볼게요. 어느 분이세요?"],
  ["lastCup2","선우","nameshift","두 번 부르면 온다고 했어요."],
  ["unclaimed","윤서하의 기록","nameshift","컵에 선우라고 적었다. 한 번 부르고, 잠시 기다렸다. 두 번째엔 내가 먼저 대답할 뻔했다."]
 ],
 [
  ["floorTiles","넷째 날 · 오전 3시 31분","lastwatch","선우 씨가 의자에서 미끄러져 내려온 뒤로 한 시간. 해온은 바닥에 앉아 어깨 한쪽을 빌려주고 있었다."],
  ["tilt",1,"lastwatch","선배, 내 왼쪽 좀 봐 줘. 아까부터 자꾸 기울어."],
  ["support",0,"lastwatch","여기 받칠게요. 해온 씨도 잠깐 누워요. 이러다 어깨 빠지겠어요."],
  ["hand",1,"lastwatch","괜찮아. 이쪽은 빠지면 다시 끼우면 돼."],
  ["oneMore","윤서하의 기록","lastwatch","해온이 소리 없이 입 모양으로 숫자를 셌다. 선우 씨가 숨 쉬는 횟수였다. 내가 다가갈 때마다 처음부터 다시 셌다."],
  ["passing","선우","lastwatch","일곱 시 이십 분. 실내화 주머니. 김 선생님, 이거 한 부 더. 아저씨 그 애는 안으로 들이면 안 돼요. 내가……."],
  ["passing2","선우","lastwatch","나 여기 좀 있어도 돼요?"],
  ["stay",0,"lastwatch","있어요. 저희 여기 있을게요."],
  ["separate2","선우","lastwatch","기사님, 나 한 번만 떼어 줘요."],
  ["repeat",1,"lastwatch","……뭘요?"],
  ["separate3","선우","lastwatch","저 사람들이랑 나요. 딱 한 번만. 나 혼자 좀 생각하게."],
  ["stopTime","윤서하의 기록","lastwatch","해온이 대답하기 전에 또 다른 사람 말이 나왔다. 모르는 동네의 쓰레기 버리는 날. 수요일엔 안 된다고, 어딘가에 전화를 걸었다."],
  ["fileClock","관리국 · 오전 4시 10분","lastwatch","기한 만료까지 60분. 제09반 인계 인원 도착. 보존 용기 예열을 시작합니다."],
  ["iron",1,"lastwatch","선배는 저 문 열리면 뭐 할 건데."],
  ["enough",0,"lastwatch","또 막아야죠."],
  ["still",1,"lastwatch","또 사흘 주면?"],
  ["enough2",0,"lastwatch","……모르겠어요."],
  ["openHand","윤서하의 기록","lastwatch","선우 씨가 입술을 깨물고 뭔가를 뱉어 냈다. 해온이 얼른 손을 폈다. 모서리가 닳은 활자 하나였다. 종일 주워다 모은 것 중 하나였다."],
  ["hide","선우","lastwatch","나 또 집어삼킬까 봐. 치워 줘요. 내일 다시 일 나가면 써야 되는데."],
  ["paper",1,"lastwatch","이거, 내가 갖고 있을게요. 아까처럼."],
  ["paper2","선우","lastwatch","잃어버리면 어떡해. 갈색 봉투에 넣고 겉에다 이름 적어 놔요."],
  ["paper3","선우","lastwatch","내일…… 나 일 나갈 수 있죠?"],
  ["please",1,"lastwatch","응. 선배, 아래층에 약 담는 종이봉투 있지? 그거 좀 가져올래?"],
  ["sure",0,"lastwatch","네. 금방 올게요."],
  ["wait",1,"lastwatch","선배."],
  ["wait2",0,"lastwatch","왜요?"],
  ["wait3",1,"lastwatch","……펜도."],
  ["bag","윤서하의 기록 · 오전 4시 35분","ward","승강기 문에 네 시 삼십오 분이 찍혔다. 아래층 약국엔 불이 나가 있었다. 열리지 않는 유리문을 어깨로 몇 번 밀었다. 내 코트에 펜이 세 자루나 꽂혀 있다는 게 그제야 생각났다."],
  ["foldBag","윤서하의 기록","ward","봉투를 한 장 빼고 나서 한 장 더 뺐다. 하나엔 선우 님. 다른 하나엔 문해온 님. 올라가서 보여 주려고 소매 안에 숨겼다."],
  ["hush","넷째 날 · 오전 4시 47분","returnempty","복도까지 들리던 선우 씨 목소리가 멎었다."],
  ["isShe",0,"returnempty","……잠들었어요?"],
  ["fold","윤서하의 기록","returnempty","천 끝이 발치까지 내려와 있었다. 해온이 내 쪽으로 몸을 돌렸다. 탁자 위 기록계에는 불이 들어와 있었다. 종이만 나오지 않았다."],
  ["move",0,"returnempty","거기, 잠깐 비켜 봐요. 언제부터 이렇게 됐어요? 왜 안 불렀어요?"],
  ["stillHand","윤서하의 기록","returnempty","천을 걷었다. 이름을 불렀다. 한 번, 두 번. 할 줄 아는 일을 하나도 빠뜨리지 않고 했다. 해온은 뒤에서 내 이름을 불렀다."],
  ["twist",1,"returnempty","서하야."],
  ["confess",1,"returnempty","내가 선우 씨를 죽였어."],
  ["blank","윤서하의 기록","unsaid","……."],
  ["what",0,"unsaid","그 말 정확히 해요."],
  ["error",0,"unsaid","치료하다가 무슨 일이 있었어요? 손이 잘못됐어요? 맥박, 아까 세고 있었잖아요."],
  ["own",1,"unsaid","네가 내려간 다음에. 내가 죽인 거야."],
  ["askDeath",0,"unsaid","선우 씨가 그렇게 해 달랬어요?"],
  ["askDeath2",1,"unsaid","아니."],
  ["askDeath3",1,"unsaid","죽여 달란 말은 안 했어."],
  ["promise",0,"unsaid","그럼 누구한테 물어봤어요?"],
  ["noOne",1,"unsaid","……."],
  ["twoKnocks",0,"unsaid","해온 씨. 두 번 두드리면 멈추기로 했죠."],
  ["twoKnocks2",1,"unsaid","응."],
  ["twoKnocks3",0,"unsaid","두드렸어요?"],
  ["handOpen","윤서하의 기록","returnempty","해온이 꽉 쥔 손을 폈다. 손바닥에 활자가 박힌 자국이 있었다. 내 질문엔 대답하지 않았다."],
  ["authority","관리국 · 이송과","returnempty","제07반. 04–071의 맥박이 수신되지 않습니다. 측정기를 교체하십시오."],
  ["printerNow","관리국 · 이송과","returnempty","반복합니다. 측정기를 교체하십시오."]
 ],
 [
  ["replacement","넷째 날 · 오전 5시 10분","testimony","새 측정기를 가져온 재인 씨는 침대까지 가 보지도 못했다. 관리국에서 온 종이가 복도 바닥에 둘둘 말리기 시작했다."],
  ["loss","관리국 · 04–071","testimony","원형 소실. 재생산에 필요한 기억 분리 실패. 예상 결손 87인분. 수정 담당자와 폐기 집행자를 대조합니다."],
  ["scan","윤서하의 기록","testimony","해온이 장갑을 벗고 금속 손을 탁자 위에 올렸다. 붉은 줄이 손목에서 손끝으로 지나갔다."],
  ["warrant",4,"testimony","허가가 왜 안 떠요? 누가 승인해 준 거예요?"],
  ["noStamp",1,"testimony","아무도. 내가 했어."],
  ["when",0,"testimony","……그럼 이제 얘기해요. 언제부터였어요? 그럴 생각으로 저 내보낸 거예요?"],
  ["when2",1,"testimony","봉투 가져오랬을 때."],
  ["believe",1,"testimony","아니. 그전부터. 선배한테 또 사흘 주면 어떡할 거냐고 물었을 때, 막겠다고 할까 봐 겁났어."],
  ["how",0,"testimony","그래서 선우 씨를 죽여요?"],
  ["whyKill",1,"testimony","내가 저 손을 고쳐서 여든일곱 명이 들어왔어. 벌써 다음 사람 기억을 준비해 뒀대."],
  ["whyKill2",1,"testimony","다음에 내가 고쳐야 할 게 뭘까, 그 생각이 자꾸 나서……."],
  ["whyKill3",1,"testimony","아침에 나 알아보면, 또 기사님이라고 부르면. 나 그럼 또 해 줄 거거든."],
  ["replyNo",0,"testimony","저한텐 물어봤잖아요. 또 사흘 주면 어떡할 거냐고. 선우 씨한텐 왜 안 물어봤어요?"],
  ["notSaid","윤서하의 기록","testimony","손바닥을 펼쳤다. 종이봉투 모서리가 물에 젖어 있었다. 왼쪽 소매에 숨긴 것만 꺼냈다."],
  ["arrive",3,"3,0","제가 처음에 폐기표를 냈습니다. 집행자에 제 이름 올리시죠."],
  ["duty",0,"3,0","어디 있다가 오셨어요?"],
  ["duty2",3,"3,0","……차에 있었습니다. 인계 운행을 맡으라고 해서."],
  ["room",0,"3,0","문 열어 놓고 기다리셨어요? 제가 버티면 또 실어 가시려고?"],
  ["room2",3,"3,0","문 열어 놓고…… 안 오기를 기다렸습니다."],
  ["recordStart","관리국 · 사고 조사","testimony","윤서하. 현장 수정 책임자. 마지막 관찰부터 원형 소실까지 직접 확인한 사실을 기록하십시오."],
  ["decideWitness","윤서하의 기록","testimony","아래층에서 보낸 십이 분. 내가 본 일로는 채울 수 없는 칸이었다. 종이 위에 펜을 댔다."],
  ["wroteWords","윤서하의 진술","testimony","오전 4시 47분 공방 복귀. 문해온이 “내가 선우 씨를 죽였어”라고 말함. 본인은 집행 당시 자리에 없었음."],
  ["wroteActions","윤서하의 진술","testimony","오전 4시 35분 약국으로 이동. 4시 47분 공방 복귀. 선우 씨의 사망을 확인함. 문해온이 침대 곁에 앉아 있었음."],
  ["objectA",1,"testimony","……내 목소리도 같이 갔네."],
  ["objectB",1,"testimony","선배. 한 줄이 없잖아. 내 얘기는?"],
  ["objectB2",0,"testimony","그 안에서 무슨 일이 있었는지는 당신이 적어요."],
  ["stampA","관리국 · 관찰 배정","testimony","문해온의 자기 보고와 윤서하의 반응을 짝지어 보관합니다. 다음 근무부터 두 기의 대화를 우선 수집합니다."],
  ["stampB","관리국 · 관찰 배정","testimony","책임자 공백 12분. 다음 근무부터 제07반의 모든 이동에 동행 관찰자 한 기를 추가합니다."],
  ["fileClack","관리국 · 인력 배치","testimony","제07반 결손액 누적. 잔여 근무로 상계합니다. 담당자 교체와 재동결은 허가하지 않습니다."],
  ["surplus","상층 관람석 · 재생 목록","surplus","04–071. 초기 폐기 저지부터 임의 폐기까지. 관람 연장 14석. 마지막 12분은 별도 신청."],
  ["counter","상층 관람석 · 다음 회차","surplus","같은 수리자를 다시 배치할 것. 비교를 위해 이름을 부르는 기록사도 유지할 것."],
  ["lift","윤서하의 기록","testimony","승강기에서 빈 통을 끌고 나온 사람들이 선우 씨를 데려갔다. 작업대에 기계만 남았다."],
  ["inType",0,"testimony","활자, 저 주세요."],
  ["give",1,"testimony","씻어서 줄게."],
  ["give2",0,"testimony","그냥 주세요."],
  ["turnOver","윤서하의 기록","testimony","손바닥 위에 떨어진 활자를 뒤집어 봤다. ‘님’ 자일 줄 알았다."],
  ["notName","윤서하의 기록","testimony","‘내일’의 첫 글자였다."],
  ["nextOrder","관리국 · 회수 명령","station","05–110. 을지로4가역. 안내 음성 혼선으로 중첩 실험 중단. 운행원 백도경을 현장에 투입합니다."],
  ["arrival","구내 방송","station","이번 역은 을지로4가, 을지로4가역입니다. 다음 역은……."],
  ["closeNo","백도경의 기록","station","십 년도 더 전에 사라진 역에서 내 목소리가 흘러나왔다. 끝에 붙은 기침까지 똑같았다."]
 ]
];

;
'use strict';
// Stable line keys bind saves, record cards, illustration unlocks and story continuity checks.
chaptersText.push(
 [
  ["underpass","닷새째 · 오전 5시 6분","station","역에 온 지 어느덧 하루. 운행실 바닥에서 한 시간쯤 잤다. 기침하는 소리가 들려 고개를 들었다. 또 내 목소리였다."],
  ["guardA","백도경의 기록","station","문을 열자마자 서하 씨와 해온 씨의 대화가 흘러나왔다. 「선우 씨한텐 왜 안 물어봤어요?」 관리국이 오늘의 음성 대조 자료를 잘못 보낸 모양이었다."],
  ["guardB","백도경의 기록","station","제복 왼팔을 잡은 손이 밤새 안 떨어졌다. 한 발짝 옮길 때마다 종이에 표시를 했다. 서하 씨가 자리를 비운 십이 분 때문에 붙은 입회인이었다."],
  ["mandate","관리국 · 05–110","station","유실물 창구의 안내 장치를 수정하십시오. 혼선 없이 수신되면 통화와 방송을 분리해 각각 저장합니다."],
  ["hiss","구내 방송","station","이번 역은 을지로4가, 을지로4가역입니다. 다음 역은……"],
  ["cough",3,"platformpair","크흠."],
  ["anticipate",5,"platformpair","……어. 기침도 같이 하시네요?"],
  ["newPair",3,"platformpair","소리 기록실에서 오신 분입니까?"],
  ["headset",5,"platformpair","한여울. 중간에 잘린 소리 잇는 일을 해요. 어제부터 찾으라는 게 운행원 목소리였는데. 그 표는 어디서 났어요?"],
  ["ticketFound",3,"platformpair","저 벽 앞에만 가면 다리가 오른쪽으로 돌아갑니다. 어제부터 몇 번을 왔다 갔다 하다 보니 발밑에 이게 있더군요."],
  ["hole","한여울의 채록","platformpair","누렇게 뜬 종이 승차권. 출발역은 을지로4가. 도착역은 역 이름이 들어갈 자리에 동그란 구멍이 나 있었다."],
  ["delayBeat",5,"platformpair","다음 역 이름, 아시면 좀 불러 줘요. 파일에서 그 부분만 뚝 잘렸어요."],
  ["missing",3,"platformpair","그 이름 하나만 돌아오면, 저 벽 앞에서 어느 쪽으로 꺾어야 할지 알 텐데요."],
  ["delayAnswer",5,"platformpair","……다음 역 이름, 아시면 좀…… 아, 또 내가 한 말이네."],
  ["oneEar","한여울의 채록","platformpair","오른쪽 헤드셋을 들었다. 이쪽 귀로는 늘 여섯 초 전의 세상이 들린다."],
  ["callRing","을지로4가 · 유실물 창구","station","가려던 길 반대편에서 전화벨이 울렸다. 첫 번째는 가까이에서. 두 번째는 건너편 승강장에서."],
  ["glass","백도경의 기록","intercom","창구 유리 너머로 역무원 한 사람이 노란 수화기를 들고 나를 보고 있었다. 내 앞에도 전화기가 하나 있었다."],
  ["callOp","낯선 역무원","intercom","네, 역무실입니다. 찾으시는 분 성함이 어떻게 되세요?"],
  ["samePhone",3,"intercom","벨이 울려서 와 봤는데요. 방금 그 전화, 직접 거셨어요?"],
  ["me","낯선 역무원","intercom","네. 제가 저를 좀 찾으려고요."],
  ["stationName","낯선 역무원","intercom","송정원."],
  ["answerHall","맞은편 승강장","intercom","송정원."],
  ["cover","송정원","intercom","잠깐. 내가 이쪽을 막아 볼게요. 건너편 좀 봐요."],
  ["cover2","백도경의 기록","intercom","정원 씨가 송화구를 손바닥으로 눌렀다. 입술이 세 번 움직였다. 내 수화기는 조용했다."],
  ["uncover","맞은편 승강장","intercom","하나. 둘. 셋."],
  ["notFromHere",3,"intercom","……이 전화에서 새는 게 아니었네요."],
  ["throat","송정원","intercom","여기다 붙인 뒤로 그래요. 이거 떼어 내 달랬더니 일할 때만 켜 준댔어요. 그런데 밤새 저 사람 목소리가 내 목에서 나와요."],
  ["cough2","송정원","intercom","그분 감기 걸렸었나 봐요. 자다가도 기침이 나서…… 왜 그래요?"],
  ["winter",3,"intercom","……제가 녹음하던 날이었어요. 난방이 끊긴 겨울이었습니다."],
  ["scheduled","관리국 배차실","intercom","05시 10분. 운행원 음성 송출. 보존동 28인 동시 기상. 대기 시간이 신체 반응에 미치는 영향을 관찰합니다."],
  ["noTrain","송정원","intercom","어제도 내 목으로 저 사람들 깨웠어요. 열차 한 대 안 오는데, 온종일 줄 서 있다가 한 사람씩 다시 실려 가요."],
  ["doNotCut",3,"intercom","안개 때문에 건너편이 잘 안 보입니다. ……제가 전부 꺼 버릴까요?"],
  ["doNotCut2","송정원","intercom","기다려요. 어제 다 껐을 때 나도 그대로 꺼졌어요. 눈만 뜬 채로. 누가 문 닫고 들어오는 것까지 봤는데, 소리를 못 냈어요."],
  ["keepCall","송정원","intercom","내 전화만 남겨 둬요. 그럼 내가 내 목에다 대고 소리를 낼 수 있으니까."],
  ["delayWatch","백도경의 기록","platformpair","손목시계에 방금 받은 명령이 떠 있었다. 통화와 방송을 나누고, 두 목소리를 모두 보낼 것. 나는 저장 표시를 가리켰다."],
  ["bias",5,"platformpair","이거 끈다고 저쪽에서도 안 들을지는 몰라요. 그래도 사람 목소리가 역 전체에 나가는 건 막을 수 있어요."],
  ["planRoute",5,"platformpair","이쪽은 도경 씨한테만 가는 통화선. 이쪽은 건너편으로 나가는 방송선. 둘 사이가 붙었어요. 먼저 하나는 지금 잡을 수 있는데."],
  ["plan",3,"platformpair","정원 씨와 얘기할 길을 먼저 열까요? 아니면 건너편에 목소리가 덜 가게 할까요?"],
  ["keepA","송정원","intercom","여보세요. 거기, 모자 쓴 분? ……아, 목소리가 바로 옆에서 들려요. 그렇게 있어 줘요."],
  ["keepB",5,"platformpair","건너편 소리부터 뺐어요. 잠깐 우리 쪽도 안 들려요. 저분 손 보이게, 앞으로 조금만 더 와 줘요."]
 ],
 [
  ["deskclock","역무실 · 오전 5시 9분","intercom","정원 씨가 유리에 검지를 댔다. 손바닥은 아직 오므린 채였다."],
  ["timingA","송정원","intercom","건너편이 조용해지면 그때 내 이름을 딱 한 번만 불러 봐요. 어디까지 들리는지 보게."],
  ["timingB","백도경의 기록","intercom","소리가 사라졌다. 정원 씨가 유리창에 입김을 불어 짧게 썼다. 「다시 이어요.」"],
  ["breathB","한여울의 채록","intercom","통화만 잠깐 돌렸다. 수화기에 숨소리가 돌아왔다."],
  ["nameB","송정원","intercom","아, 들려요. 건너편이 조용해지면 그때 내 이름을 딱 한 번만 불러 봐요."],
  ["standby",5,"platformpair","아직 멈추면 안 돼요. 두 선이 다시 붙기 전에 한 번씩 손을 봐야 해요."],
  ["signalPromise",3,"intercom","제가 안내를 멈출 때를 정해도 될까요?"],
  ["promise2","송정원","intercom","그건 내가 알려 줄게요. 안내가 나오기 직전에 목구멍이 따뜻해져요. 그때 내가 손을 펼게요."],
  ["songWarning","송정원","intercom","도경 씨는 그때도 전화 끊으면 안 돼요. 처음부터 끝까지 거기 있어요. 알았죠?"],
  ["platform","platform","station",""],
  ["quiet","한여울의 채록","quietcall","잡음이 가셨다. 정원 씨가 수화기를 조심스레 뉘었다. 한참 힘을 주고 있었는지 손바닥에 구멍 자국이 났다."],
  ["slowly","송정원","quietcall","뜨거운 게 가라앉았어요. ……저기, 아까부터 뭐 들으세요?"],
  ["reverb",5,"quietcall","목소리가 어디까지 갔나 확인 중이에요. 한쪽 귀가 여섯 초씩 늦어서요. 지금 막…… 정원 씨가 고개 숙이던 소리가 났어요."],
  ["sorry2","송정원","quietcall","그 소리도 남아요?"],
  ["admit",5,"quietcall","잠깐요. 녹음기에 옮기지만 않으면 밀려나요. 안 옮길게요."],
  ["lastSound","송정원","quietcall","그럼 잠깐 우리 둘이 조용히 있어 봐요."],
  ["seconds","한여울의 채록","quietcall","조용해지자 전기 주전자 물 끓는 소리가 들렸다. 여섯 초 뒤엔 그 소리가 또 들렸다."],
  ["boiler",5,"quietcall","……물이 끓네요."],
  ["boiler2","송정원","quietcall","지금 내려요. 그거 두 번 끓이면 커피 맛없어요."],
  ["reportTime","관리국 · 운행 기록","quietcall","첫차 신호 미수신. 개별 통화 분리 성공. 제1차 관찰을 종료합니다."],
  ["cold",3,"station","……이상합니다. 승차 인원이 없으면 안 보여야 하는데. 스물여덟 자리가 그대로 차 있어요."],
  ["slowReveal","백도경의 기록","station","안개가 걷히자 맞은편 유리에 비친 사람들 발밑에 물이 고여 있었다. 눈을 감았다 떴다. 물 위로 빗방울이 떨어졌다."],
  ["dawnList","관리국 · 배차실","station","재호출을 생략합니다. 어제 세운 인원을 그대로 사용하십시오. 안내가 없을 때 대기열에서 이탈하는 시각을 측정합니다."],
  ["noLunch","송정원","quietcall","어제 끝에 있던 분. 팔에 노란 우산 건 분이요. 저분도 그대로 있어요?"],
  ["noLunch2",3,"quietcall","네."],
  ["noLunch3","송정원","quietcall","한 사람씩 실려 나가는 건 봤거든요. 저분은 못 봤어요. 맨 끝 분 들어가시는 것만 보고 나도 좀 자려고 했는데."]
 ],
 [
  ["punch","백도경의 기록 · 오전 5시 19분","intercom","정원 씨는 내가 내민 승차권에 손톱을 대 봤다. 표에 난 구멍과 반달 모양 손톱 끝이 딱 맞았다."],
  ["punch2","송정원","intercom","이건 내가 찍었네요. 내 집게가 이렇게 날이 한쪽만 닳았거든요. 내릴 때 찍어 준 거예요."],
  ["punch3",3,"intercom","그럼 여기서 탄 사람이 내릴 때 찍은 표가 왜 여기 있죠? 도착역 이름에 구멍까지 내서."],
  ["whereTo","송정원","intercom","어디 내렸는지 뒤에서 자꾸 묻는 사람이 있었어요. 어떤 손님이 그러더군요. 역 이름 한가운데다 찍어 달라고."],
  ["backwards",3,"intercom","그 손님, 어떤 분이었는지 기억나세요?"],
  ["punch4","송정원","intercom","그걸 지금 답해 드리면, 내가 그날 여기다 구멍 낸 건 뭐가 돼요."],
  ["coffee","한여울의 채록","quietcall","나는 기록기를 주머니에 넣고 커피를 두 잔 탔다. 한 잔에는 프림을 두 개, 다른 잔에는 세 개."],
  ["across","송정원","quietcall","다음 반이 와서 두 선을 다시 붙이면 저 사람들, 오늘도 잠 못 자겠죠?"],
  ["crossing",5,"quietcall","제가 아는 걸 다음 사람한테 전해도 돼요? 성함하고 근무처는 빼고요."],
  ["share","송정원","quietcall","적어 두면 저쪽도 읽을 거고. 보여 주면 한여울 씨가 더 남아 있어야 할 거고. ……표는 나한테 줘요. 어떤 방법이든요."],
  ["copySteps",5,"quietcall","통화 열두 초, 방송 열여덟 초. 여기까지만 수첩에 적었어요."],
  ["noSteps",5,"quietcall","표 여기요. 오전 반 오면 제가 직접 보여 주죠. 아침도 여기서 먹겠네."],
  ["lastCorner","송정원","quietcall","수첩 좀 봐요. ……마지막에 한 줄만 더. 「그 사람이 손을 펼 때까지 기다릴 것.」"],
  ["lastCornerB","송정원","quietcall","그럼 지금 한번 해 봐요. 내가 손을 안 펴면요? ……그래요. 기다리는 거예요."],
  ["bench","승강장 · 오전 5시 43분","firstlight","서하 씨가 왔을 땐 배차실 바깥까지 해가 들었다. 빈 벤치에 모자를 내려놨더니 그 옆에 꼭 맞게 앉았다."],
  ["whereWereYou",0,"firstlight","여울 씨한테 들었어요. 다음 역 찾으러 오셨다고. 이젠 저 벽 너머로 가 보시게요?"],
  ["stationStay",3,"firstlight","아뇨. 누가 지워 달란 역을 제가 온 승강장에다 대고 외칠 뻔했네요."],
  ["twoGloves",0,"firstlight","도경 씨. 선우 씨 일 있던 새벽에…… 진짜로 운전석에서 한 번도 안 내렸어요?"],
  ["ashes",3,"firstlight","아닙니다. 한 번. 장갑이 찢어져서 가지러 내려왔어요."],
  ["thankYou",0,"firstlight","나 봉투 가지러 내려갈 때…… 절 보셨어요?"],
  ["heardTap",3,"firstlight","네. 네 시 삼십오 분, 승강기 앞에서요. 그 뒤로 잠깐 공방 문 앞에 있었습니다."],
  ["chance",0,"firstlight","안에서 소리 안 났어요?"],
  ["wrongVoice",3,"firstlight","누가 다음 역을 물어보더군요. 제 목소리로."],
  ["answered",3,"firstlight","대답하면 또 길이 보일까 봐 입을 막았어요. 서른여덟 분에 차로 돌아갔습니다."],
  ["noted","윤서하의 기록","firstlight","표 뒷면에 손톱으로 짧은 금을 그었다. 도경 씨가 문밖에 있던 건 길어야 삼 분. 나머지 아홉 분을 물어볼 사람은 한 명뿐이었다."],
  ["writeDown",3,"firstlight","서하 씨. 그거 지금 뭐에 적는 겁니까?"],
  ["ticketStub",0,"firstlight","제 표요. 저도 저기서 방금 한 장 끊었어요. 행선지를 못 정하니까 정원 씨가 빈칸에 먼저 집게를 대더라고요."],
  ["same",0,"firstlight","어디까지 가세요, 그러길래…… 얼마쯤 있으면 저도 집으로 돌아갈 수 있을까요? 그랬더니 외상으로 해 주셨어요."],
  ["costB","백도경의 기록","firstlight","입회인이 서하 씨 표를 가져가 앞뒤로 한 번씩 찍었다. 손톱자국까지 복사된 영수증 두 장이 우리 발치에 떨어졌다."],
  ["costA","백도경의 기록","firstlight","서하 씨 손목에서 벨이 울렸다. 「문해온과의 대화 중단 41분. 재개 바랍니다.」 가방 안에서도 같은 벨이 울렸다."],
  ["pressMan","관리국 · 실험동","station","역무원 송정원. 통화와 방송 개별 재생 가능. 수정 완료로 분류. 금일 야간부터 대기자 호출에 다시 투입합니다."],
  ["fine","유실물 창구","station","유리벽 안에서 정원 씨가 빈 커피잔으로 전화기 하나를 덮었다. 그 밑에서 벨이 울리기 시작했다."],
  ["officeA","상위 관람석 · 서류 열람","station","동일 절차 반복 가능. 다음 회차에는 손을 들 수 없는 조건을 배정할 것."],
  ["officeB","상위 관람석 · 인계 지연","station","현장 인수로 근무 두 건 중복. 다음 회차에는 두 반의 교대 사이에 한 시간 공백을 둘 것."],
  ["airmail","윤서하의 기록","firstlight","역 계단을 다 올라오자 파란 종이비행기가 내 구두코에 부딪혔다. 맞은편 옥상에서 누가 두 손을 흔들고 있었다."]
 ],
 [
  ["aerogram","윤서하의 기록 · 그날 저녁","roofdance","종이비행기에 어제 내민 진술서의 귀퉁이가 붙어 있었다. 오늘 오후엔 옥상으로 오라는 호출이 왔다. 해온과 나, 둘이 같이."],
  ["blue",6,"0,6","거기서 잠깐! 그거 펴 봤어요? 안쪽까지?"],
  ["found",0,"0,6","「떠나신 분의 옷을 보관하고 있습니다.」 뒷장엔 제 이름이 있어요. 제가 입던 옷은 다 여기 있는데요."],
  ["pilot",6,"0,6","여기선 한 벌씩 가져다 입혀 보고 문제없으면 돌려보내요. 주인이 와도 냄새나 흠집 보고 골라야 돼요. 같은 사람이 하도 많아서."],
  ["pilot2",0,"0,6","그럼 아침에 그렇게 팔을 흔드신 건……."],
  ["runway",6,"0,6","매번 여기서 틀리는 분이 있어서요. 지난번에 길 잘못 들고 네 시간이나 헤맸잖아요. 옥상 구조대 유채린이에요."],
  ["notice","유실물 인도 안내 · 폐역 옥상","roofdance","착의 검사를 시작합니다. 자정까지 주인을 확인하지 못한 물품은 일괄 소각합니다. 추출한 행동 기록은 보관합니다."],
  ["size",0,"0,6","내 번호에 드레스가 세 벌이나 있어요. 전 이런 데에 옷을 맡긴 적이 없는데."],
  ["sizeA",0,"0,6","세 벌 다 안 타게 하려면…… 세 번 갈아입어야 한다고요?"],
  ["fitting",6,"0,6","네. 그래서 다들 여기서 저녁 먹어요. 벌써 두 번째로 갈아입은 사람도 있어요."],
  ["size2",6,"0,6","저도요. 근데 저 치맛단 좀 봐요. 내가 바느질하면 꼭 저래요. 끝에 가서 실 모자라는 거."],
  ["clipStart","관리국 의복과","roofdance","지난 인도 당시의 행동을 재생합니다. 앞을 보십시오."],
  ["stopMovie",1,"roofdance","선배, 저거 꺼 봐. ……저기 내가 있어."],
  ["revealParty","지난 인도회 · 제07반","snailparty","젖은 치맛단을 널어 둔 전구 줄 밑에 달팽이 경주장이 생겼다. 도경 씨가 회중시계를 치켜들었다. 이솔 씨는 벌써 항의할 종이까지 챙겨 왔다."],
  ["readyGo",1,"snailparty","삼 번 선수 문해온, 출발합니다!"],
  ["tooFast",3,"snailparty","부정 출발! 선수 본인이 뛰면 어떡합니까! 달팽이만 출발시켜요!"],
  ["wrong",1,"snailparty","아니, 심판님. 여기서 얘가 혼자 출발하면요, 오늘 안에 저쪽 문까지 가겠어요?"],
  ["silentCheer","차이솔의 필담","snailparty","해온 씨. 너무 시끄러워."],
  ["whatNow",1,"snailparty","어라? 귀 다시 켰어?"],
  ["really","차이솔의 필담","snailparty","아니. 바닥이 울려."],
  ["bellKick","행동 기록 · 재생 종료","snailparty","나는 웃다가 해온의 어깨에 이마를 기댔다. 해온은 그제야 조심스럽게 손을 뒤집었다. 달팽이가 앞으로 가기 시작했다."],
  ["silentField",0,"roofdance","제가 저렇게 웃었어요?"],
  ["silentField2",1,"roofdance","나, 저거 기억해. 이솔이가 시끄럽다고 쓴 종이. 내 주머니에 넣고 와서 쫄딱 젖었었어."],
  ["notHer",1,"roofdance","……근데 옆에 있던 건 네가 아니었어."],
  ["noAnswer","윤서하의 기록","roofdance","처음 깨어난 날, 신발 속에 돌돌 말려 있던 앞사람의 양말이 생각났다. 내 발은 그 신발에 너무 잘 맞았다."],
  ["table","지금 · 옥상 음반대","phonograph","건너편 창이 닫혔다. 탁자엔 음반 여섯 장에 주머니시계 하나. 재인이 판을 뒤집고 여울이 바늘을 올렸다."],
  ["fastTime",5,"phonograph","이상하다. 여기선 내 쪽이 더 빠르네. 언니, 시계 잠깐 들어 봐요."],
  ["ahead2",4,"phonograph","알아요, 내 시계 빠른 거. 맞춰 놓지 마요."],
  ["heard",5,"phonograph","그거 말고. ……바늘 올라가기 전에 종소리 들렸어요?"],
  ["rememberTape",4,"phonograph","인쇄소에서요. 승강기 문이 열리기도 전에 들렸어요. 그분 손목에서 나던 소리예요."],
  ["wordless",5,"phonograph","이거 춤추라고 틀어 주는 판은 아닌가 봐요. 홈마다 누가 숨을 쉬어요. 가만있어 봐요."],
  ["cupReturnA",4,"phonograph","수첩 보고 따라 한 다음 반한테서 방금 연락 왔어요. 수화기를 내려놔도 숨소리가 남는다고."],
  ["cupReturnB",5,"phonograph","다음 반하고 연습할 때도 이랬거든. 분명 수화기를 내려놨는데, 한 사람 숨이 더 붙어 있었어."],
  ["inventory","관리국 의복과 · 대조","phonograph","제07반 네 벌. 제09반 한 벌. 기록실 두 벌. 구조대 한 벌. 착의 일치. 스물여덟 곳에서 현재와 이전의 반응을 비교합니다."],
  ["lastTime","윤서하의 기록","roofdance","맞은편 건물에 불이 켜졌다. 창문 스물여덟 칸. 첫 번째 창문 안에서, 지금 나와 똑같은 옷을 입은 내가 돌고 있었다."],
  ["lastTime2",0,"0,6","저, 춤 못 추는데."],
  ["clip",6,"0,6","……저기 저는 왼손으로 접네요. 전 왼손으론 날개를 못 세워요."],
  ["leaveParty","윤서하의 기록","roofdance","채린 씨가 바닥에 흩어진 파란 비행기 가운데 딱 한 대를 뒤집었다. 날개가 접힌 방향이 창문 속과 같았다. 그걸 쥐고 계단으로 뛰어갔다."]
 ],
 [
  ["pendulum","계단참 · 오후 11시 46분","overlook","사람이 한 명 내려갈 때마다 등이 한 번씩 켜졌다. 맨 위에 남은 여자가 손목을 들자, 채린 씨가 계단 한가운데 멈췄다."],
  ["who",6,"overlook","거기 누구예요? 그 등, 한 번만 이쪽에 비춰 봐요."],
  ["recordDream",7,"pulsereverse","류미령. 수면 기록실에서 왔어요. 아래 두 칸은 건너뛰어요. 구두 다 젖어요."],
  ["escaped",6,"overlook","거기선 계단 밑이 안 보일 텐데요?"],
  ["rememberWet",7,"pulsereverse","어젯밤엔 거기서 구두를 벗어 들었잖아요."],
  ["ear",6,"overlook","우리, 어제도 만났어요?"],
  ["aDream",7,"pulsereverse","저는 꿈에서 만났어요. 저한테 배정된 꿈이요."],
  ["hook","유채린의 기록","overlook","그 사람이 든 등은 바람이 불어도 같은 박자로 흔들렸다. 어깨를 따라 그어진 가느다란 선. 불이 밝아질 때마다, 선도 한 번씩 뛰었다."],
  ["sleepLedger",7,"pulsereverse","계단 밑에서 고개를 드니까 옆 건물 옥상에 여자가 하나 있었어요. 두 팔을 들고. 머리 위로 구조대가 세 바퀴를 돌았는데……."],
  ["emptyRoof",6,"overlook","……옥상에 사람 없음. 다음 구역으로 이동합니다."],
  ["doYouKnow",7,"pulsereverse","어떻게 알았어요?"],
  ["earlierFlight",6,"overlook","그날 무전은 내가 했으니까. 근데 저는 그때 아무도 못 봤어요. 지금도 안 보여요."],
  ["mouth7",7,"pulsereverse","이 꿈을 처음 본 분이 그랬어요. 매일 아침 옥상에서 팔을 들어야 하는데, 이제 그만 들고 싶다고."],
  ["foldSleep",7,"pulsereverse","다시 그분을 깨울까 봐 이름표를 제 걸로 바꿨어요. 밤마다 여기까지는 왔는데, 어느 분이 처음 꾼 건지 도무지 떠오르질 않아요."],
  ["step","유채린의 기록","overlook","손에 쥔 종이를 펼쳤다. 내가 구조 신호를 가르칠 때 쓰던 파란 종이였다. 한쪽 날개에 빗물이 고여 있었다."],
  ["underInk",6,"overlook","여기 물에 번진 글자 좀 봐 줘요. 그쪽 등이 비칠 때만 한 줄씩 보여요."],
  ["pulseWords",7,"pulsereverse","잠깐. 이건 밤마다 관리국에서 묻는 말이에요. 이 등이 한 글자씩 읽어 줘요. 끝까지 가면 그분이 다시 옥상에 서요."],
  ["firstWord","유채린의 기록","overlook","빛이 지나간 자리에서 글자가 떠올랐다. 「다시 상공을 지납니다. 이번에는……」"],
  ["noRead",6,"overlook","그럼 어디 눌러야 멈춰요?"],
  ["consent",7,"pulsereverse","등잔 뒤에요. 제가 누르면 다시 켜져요. 기록관이 잠깐 졸아도 계속 읽어 줄 수 있게 해 놨어요."],
  ["climb","유채린의 기록","overlook","돌아서서 두 칸씩 계단을 거슬러 올라갔다. 미령 씨가 든 등 바로 옆에 손을 댔다."],
  ["consent2",7,"pulsereverse","지금 꺼도 돼요. ……한 박자쯤 남았으면 난간부터 좀 잡고요."],
  ["lampNow","유채린의 기록","pulsereverse","스위치에 손끝이 닿자마자 눌렀다. 구둣굽이 미끄러지는 소리가 났다. 내가 내민 손을 미령 씨가 덥석 잡았다."],
  ["lampBeat","유채린의 기록","pulsereverse","한 번 더, 불빛이 종이를 훑었다. 미령 씨가 난간을 잡는 걸 보고 눌렀다. 마지막 글자는 물에 풀어져 보이지 않았다."],
  ["thankHand",7,"pulsereverse","고마워요. 이제 놔줘도 돼요. ……아니, 조금만 더 잡고 있을까요."],
  ["thankSlow",7,"pulsereverse","딱 한 박자네요. 꼭 맞춰 주는 사람이 있을 줄은 몰랐어요."],
  ["extinguished","유채린의 기록","listenrain","젖은 계단에 나란히 앉았다. 꺼진 등잔을 사이에 두고도 미령 씨 어깨에 그어진 선이 바쁘게 뛰었다."],
  ["faster",6,"listenrain","저기…… 어깨에 저 선, 왜 갑자기 빨라졌어요? 혹시 제가 너무 가까이 앉았어요?"],
  ["myTime",7,"listenrain","아뇨. 이제야 제 맥박이에요."],
  ["sleeveOff","유채린의 기록","listenrain","미령 씨가 소매를 끌어올렸다. 어깨의 파형 끝에 바늘구멍처럼 작은 숫자가 있었다. 같은 침대 번호가 스물여덟 번 새겨져 있었다."],
  ["outOf",7,"listenrain","여기 이 작은 줄. 원래는 하나였어요. 눈을 뜨면 하나씩 늘어요."],
  ["waited",6,"listenrain","나는 누가 구조 신호를 보내면 멀리서도 알아보게 양팔을 크게 흔들라고 가르쳤어요."],
  ["difficult",6,"listenrain","근데 막상 내가 해 보니까, 삼십 초만 들어도 어깨가 끊어지겠더라. 아침에 서하 씨 올 때까지 여섯 번은 내렸어요."],
  ["rainListen",7,"listenrain","그래서 한 번 더 도는 거예요?"],
  ["land",6,"listenrain","아뇨. 다음엔 내려야죠. 한 번을 돌든 열 번을 돌든 안 보일 때는 안 보이니까."],
  ["reverseSheet","유채린의 기록","listenrain","비행기 날개를 양옆으로 젖혔다. 종이 뒷면에 연필로 꾹 눌러 쓴 자국이 남아 있었다. 손끝으로 한 글자씩 더듬었다."],
  ["lastQuestion","누군가의 필체","listenrain","손을 못 드는 사람은 어떻게 해요?"],
  ["newPlaneA",6,"listenrain","한 손으로 펴지는 걸 만들어 봐요. 방금 우리처럼, 한 손은 다른 사람 잡고 있을 수도 있으니까."],
  ["newPlaneB",6,"listenrain","난간에 걸어 둘 수 있게 접어 봐요. 손을 놔도 멀리서 보이게."],
  ["newPlane",7,"listenrain","그럼 여기 한쪽을 제가 좀 잡아 드릴게요."],
  ["audience","상위 관람석 · 관람 연장","roofdance","수면 재현 중단. 관람석 27면이 꺼졌습니다. 옥상 생중계에 잔류한 좌석 1."],
  ["another","유채린의 기록","roofdance","자정. 우리가 접은 비행기는 아직 미령 씨 무릎 위에 있었다. 건너편 불 꺼진 창에 파란 날개 하나가 걸렸다. 바람이 부는데도 떨어지지 않았다."],
  ["slower","상층 관람석 · 개별 지정","roofdance","내일은 구조대의 시야를 그대로 두십시오."],
  ["slower2","상층 관람석 · 개별 지정","roofdance","손을 못 드는 쪽에 유채린을 넣어 보겠습니다."]
 ]
);

;
'use strict';
const fresh=()=>({edition:4,chapter:0,pos:0,key:'ep0_0',care:null,report:null,echo:null,statement:null,signal:null,ticket:null,lamp:null,delivery:null,previous:null,done:false});
const chapters=['모집일','빈칸의 이름','수리 완료의 반대말','오른쪽 칸','두 번 불러 주세요','갈색 봉투','십이 분','첫차는 오지 않는다','수화기 너머','승차권 뒷면','여덟 벌의 밤','등을 끄는 사람'];
const partTitles=['선우의 사흘','폐역의 첫차','자정의 인도회'];
const partOf=n=>n<7?0:n<10?1:2;
const partEnds=[6,9,11];
const spots=['제4격리동','을지 인쇄소','회수반 공방','공방 · 둘째 날','공방 · 아침 교대','공방 · 셋째 밤','이송과 조사실','을지로4가 · 폐역','역무실','유실물 창구','옥상 · 인도회','계단참'];
const care=['곁에 앉아 기다리기','지금 필요한 것을 묻기'],report=['구별한 인원 87명을 적는다','인원 칸을 비워 둔다'],echo=['해온과 박동 맞추기','도경에게 안내 연장 부탁하기'];
const decisions={
 care:[1,'ep1_3',care,'선우와의 첫 만남'],
 echo:[1,'previous',echo,'이송 승강기'],
 report:[2,'decide',report,'경과 보고서'],
 statement:[6,'decideWitness',['해온의 말을 그대로 옮긴다','내가 직접 본 일만 적는다'],'사고 진술서'],
 signal:[7,'plan',['도경과 통화선 먼저 잇기','여울과 방송 먼저 분리하기'],'역무실 전화'],
 ticket:[9,'share',['연결 순서만 수첩에 옮긴다','다음 반에게 직접 보여 준다'],'교대 인수'],
 lamp:[11,'consent2',['지금 등을 끄고 손을 내민다','난간을 잡을 때까지 한 박자 기다린다'],'젖은 계단']
};
const flagsByKey=Object.fromEntries(Object.entries(decisions).map(([k,[,key]])=>[key,k]));
const branchRules={};
for(const [flag,keys] of Object.entries({
 care:[['askcare','ep1_4','ep1_5','ep3_4','ep3_5','askBack','answerBack','wink'],['needs','ep1_4b','ep1_5b','ep3_4b','ep3_5b','askBackB','answerBackB']],
 echo:[['ep1_10','onceA'],['ep1_10b','onceB']],
 report:[['ep2_10','paperA','witnessA'],['ep2_10b','paperB','witnessB']],
 statement:[['wroteWords','objectA','stampA','guardA','costA'],['wroteActions','objectB','objectB2','stampB','guardB','costB']],
 signal:[['keepA','timingA'],['keepB','timingB','breathB','nameB']],
 ticket:[['copySteps','lastCorner','officeA','cupReturnA'],['noSteps','lastCornerB','officeB','cupReturnB']],
 lamp:[['lampNow','thankHand','newPlaneA'],['lampBeat','thankSlow','newPlaneB']],
 delivery:[['cupNote','cupBack'],['cuffNote','cuffBack']]
}))keys.forEach((list,i)=>list.forEach(k=>branchRules[k]=[flag,i]));
branchRules.noNote=['delivery',-1];
const isEvent=who=>who==='field'||who==='platform';
function pages(state=story){
 return (chaptersText[state.chapter]||[]).filter(([key])=>{
  const cond=branchRules[key];
  return !cond||(state[cond[0]]??(cond[0]==='delivery'?-1:0))===cond[1];
 }).map(([key,speaker,scene,text])=>[speaker,text,decisions[flagsByKey[key]]?.[2],scene,key]);
}
// Only commit inputs, never derived effects, automatic play or a pending click.
// Reading a checkpoint replays the same short event rules used by live inputs.
function transferRules(v){
 return v.echo===0?{pattern:[2,1,3,2,2],shield:1,rest:1}:{pattern:[1,2,3,1,3],shield:2,rest:2};
}
function transferState(v,moves){
 const {pattern,shield,rest}=transferRules(v);
 let heat=1,wait=0,spent=false,locks=0,turn=0;
 for(const x of moves){
  const m=x%3,guard=x>=3;
  if(!Number.isInteger(x)||x<0||x>5||turn>=pattern.length||locks>=2||guard&&spent||m===2&&heat<2||m===1&&wait)return null;
  locks+=Math.max(0,pattern[turn]-m-1-(guard?shield:0));
  heat=m===2?0:Math.min(2,heat+1);
  wait=m===1?rest:Math.max(0,wait-1);
  spent||=guard;turn++;
 }
 return {turn,heat,wait,spent,locks};
}
function platformStep(end,step,action){
 const to=end.slice(),stop=action===1&&step===3;
 if(action>=0&&!stop)to[action]=step+(action===0?2:3)-1;
 let risk='';
 if(to[0]<step)risk='통화선이 닫혔습니다. 정원 씨가 보내는 말을 받을 수 없습니다.';
 else if(to[1]<step&&step!==1)risk='자동 안내가 통화선에 섞였습니다. 지금 끄면 전화도 끊깁니다.';
 else if(step===3&&!stop)risk='정지 요청이 왔는데 안내가 남았습니다. 맞은편의 기상 예약이 작동합니다.';
 return {to,stop,risk};
}
function platformState(v,moves){
 let end=v.signal===1?[-1,2]:[1,-1];
 const past=[];
 for(const who of moves){
  if(![0,1].includes(who)||past.length>=4)return null;
  const {to,risk}=platformStep(end,past.length,who);
  if(risk)return null;
  past.push({end,who});end=to;
 }
 return {end,past,step:Math.min(3,past.length)};
}
function validTask(v,p){
 if(!p||p.kind!==v.key||!isEvent(v.key)||!Array.isArray(p.moves)||p.moves.length>5)return false;
 const keys=Object.keys(p).sort().join(',');
 if(p.kind==='platform')return keys==='answered,kind,moves'&&typeof p.answered==='boolean'&&
  (!p.answered||p.moves.length===4)&&!!platformState(v,p.moves);
 if(keys!=='kind,moves,part,phase'||!Number.isInteger(p.part)||p.part<0||p.part>3)return false;
 const s=transferState(v,p.moves);
 if(!s)return false;
 if(s.locks>=2)return p.phase==='closed'&&p.part===0;
 if(s.turn===5)return p.phase==='record';
 return p.phase==='opening'?s.turn===0:p.phase==='play'&&p.part===0;
}
function rememberTask(p){
 story.progress=p;
 persistStory();
}
function oldRecord(o){
 if(!o||typeof o!=='object'||Array.isArray(o))return null;
 const {chapter,pos,done}=o;
 if(!Number.isInteger(chapter)||chapter<0||chapter>4||!Number.isInteger(pos)||pos<0||pos>999||typeof done!=='boolean')return null;
 const p={chapter,pos,done};
 for(const k of ['care','echo','report']){
  if(![null,0,1].includes(o[k]??null))return null;
  p[k]=o[k]??null;
 }
 return p;
}
function sanitizeSave(raw,{importing=false}={}){
 if(!raw||typeof raw!=='object'||Array.isArray(raw))return null;
 const old=raw.edition??1;
 if(!Number.isInteger(old)||old<1||old>4||importing&&old!==4)return null;
 // Earlier reports and actions had a different meaning. Archive the player's
 // record intact and never insert their answers into the revised incident.
 if(old<4){const previous=oldRecord(raw);return previous?{...fresh(),previous}:null}
 const c=raw.chapter,n=raw.pos;
 if(!Number.isInteger(c)||c<0||c>chapters.length||!Number.isInteger(n)||n<0||n>999||typeof raw.done!=='boolean')return null;
 const v={...fresh(),chapter:c,pos:n,done:raw.done};
 if(raw.previous!=null){
  v.previous=oldRecord(raw.previous);
  if(!v.previous)return null;
 }
 for(const name of Object.keys(decisions)){
  if(raw[name]===1||raw[name]===0)v[name]=raw[name];
  else if(raw[name]!=null)return null;
 }
 if([0,1,-1].includes(raw.delivery))v.delivery=raw.delivery;
 else if(raw.delivery!=null)return null;
 if(v.done){
  if(c!==chapters.length||n!==0||raw.key!==null)return null;
  v.key=null;
 }else{
  const ls=pages(v);
  if(!ls.length)return null;
  if(typeof raw.key==='string'){
   const found=ls.findIndex(l=>l[4]===raw.key);
   if(found<0||importing&&found!==n)return null;
   v.pos=found;
  }
  if(!ls[v.pos])return null;
  v.key=ls[v.pos][4];
  if(importing&&v.key!==raw.key)return null;
 }
 for(const [id,[chapter,at]] of Object.entries(decisions)){
  const past=chapter<v.chapter||chapter===v.chapter&&v.pos>pages(v).findIndex(l=>l[4]===at);
  if(past&&v[id]===null){if(importing)return null;v[id]=0}
  if(!past&&v[id]!==null){if(importing)return null;v[id]=null}
 }
 if(v.chapter<4&&v.delivery!==null)return null;
 if(Object.hasOwn(raw,'progress')){
  if(validTask(v,raw.progress))v.progress=raw.progress;
  else if(importing)return null;
 }
 return v;
}
let story=sanitizeSave(read('story',null))||fresh(),typing=false,reveal,autoRead=false;
function openThrough(v){
 const n=read('unlocked',0);
 return Math.max(Number.isInteger(n)?Math.min(n,chapters.length):0,v.chapter,v.previous?.done?4:v.previous?.chapter??0);
}
function laterNight(v=mainStory||story){return openThrough(v)>=4||read('cleared',false)===true}
let previousNotice=!!story.previous&&read('story',{})?.edition!==4;
function earlierRecord(v){
 const r=v.previous;if(!r)return '';
 const choices=[['care','첫 만남',care],['echo','승강기',['해온과 접수 원본 찾기','도경과 승강기 붙잡기']],['report','보고',['거부 사유를 남기기','미완료 칸만 남기기']]];
 return '<details class="earlySlip"><summary>이전 판의 기록　·　'+(r.done||r.chapter>=4?'4화 완독':pad(r.chapter+1)+'화　'+pad(r.pos+1)+'번째 장면')+'</summary>'+
  '<p>개정 전 선택을 원래 뜻으로 보관했습니다. 새 본편에는 적용되지 않습니다.</p>'+
  choices.map(([f,t,labels])=>r[f]===null?'':'<p><b>'+t+'</b>　'+labels[r[f]]+'</p>').join('')+'</details>';
}
function firstJob(){
 popup('첫 회수부터 다시','<div class="ledger"><small>제07 회수반　/　04–071</small><h3>선우의 사흘</h3>'+
  '<p>선우와 만나는 일부터 그 뒤 사흘까지 다시 썼습니다. 전과 달라진 질문에는 직접 답할 수 있도록 개정 본편을 1화에서 시작합니다.</p>'+
  '<p>열어 둔 회차와 삽화, 대원, 장비는 유지됩니다. 이전 답변은 회수 기록에 남습니다.</p>'+earlierRecord(story)+
  '<div class="row compact">'+button('episodes()','회차 선택','btn')+button('startRevision()','1화　·　모집일','btn primary')+'</div></div>');
}
function startRevision(){previousNotice=false;continueMain()}
function intermission(){
 view('ending','bridge dim',header('공방 · 두 번째 밤','EP. 04　/　심야 교대')+
  '<section class="sheet"><small>02:12　/　야간 당직</small><h1>심야 교대</h1><p>복도에 붉은 불이 들어온다. 선우 씨가 이불을 걷고 실내화를 찾는다.</p><p>해온과 함께 수신기를 맞추고 교대 메모를 남길 수 있습니다. 메모를 건넨 곳에 따라 5화 첫 장면의 대화가 달라집니다.</p>'+
  '<div class="row compact">'+button('continueMain()','5화로 바로 가기','btn')+button("afterhours('break')",'외전　·　교대하러 가기','btn primary')+'</div></section>');
}
function checkHandoff(){
 if(story.chapter===4&&(story.delivery===null||story.pos===0)){
  const x=read('afterhours2_'+[story.care,story.echo,story.report].join('_'),null);
  story.delivery=x?.stage===7&&[0,1].includes(x.delivery)?x.delivery:-1;
 }
}
function persistStory(){
 if(mainStory)return;
 story.key=story.done?null:pages()[story.pos][4];
 save('story',story);
 save('unlocked',openThrough(story));
 if(openThrough(story)>=4)save('cleared',true);
}
let mainStory=null,choiceArmedAt=0;
function restoreMain(){
 if(mainStory){story=mainStory;mainStory=null}
}
function episodes(){
 const current=mainStory||story,unlocked=openThrough(current);
 const sub=["결원 한 자리와 전임자의 신발","여섯 번의 이송","처음 배운 신호","문선공의 활자장","교대까지 2분","아래층 약국","사고 진술서","끊어진 안내 방송","여섯 초씩, 네 번의 지시","도착역에 난 구멍","유실물 인도회 초대장","옥상에서 온 구조 신호"];
 let list='';
 for(let i=0;i<chapters.length;i++){
  const part=partOf(i),open=unlocked>=i;
  if(i===0||part!==partOf(i-1))list+='<div class="volumeName"><small>제'+(part+1)+'부</small><b>'+partTitles[part]+'</b></div>';
  list+=button('readEpisode('+i+')','<small>'+pad(i+1)+'</small><span><b>'+chapters[i]+'</b><br>'+(open?sub[i]:'이전 회차를 마치면 열립니다.')+'</span>'+icon(open?'play':'next'),'episode'+(current.chapter===i?' placeHere':''),open?'':'disabled');
  if(i===3&&laterNight(current))list+=button("restoreMain();afterhours('index')",'<small>EX</small><span><b>심야 교대</b><br>제07 회수반의 야간 기록</span>'+icon('play'),'episode extra');
 }
 popup('회차 선택','<div class="libraryList">'+(!current.done?button('continueMain()',icon('play')+'이어서 읽기　·　'+chapters[current.chapter],'btn primary resumeBook'):'')+
  '<p>회차를 누르면 그 회차의 처음부터 읽습니다. 다시 읽는 동안 본편의 진행과 선택은 그대로 남습니다.</p>'+list+
  '<div class="row compact">'+button('memories()','회수 기록','btn')+((current.chapter||current.pos||current.done)?button('newStory()','처음부터 새로 시작','btn'):'')+'</div></div>');
 dialog.scrollTop=0;
}
function continueMain(){
 restoreMain();
 if(previousNotice)return firstJob();
 if(story.done)return ending();
 autoRead=false;storyView();
}
function readEpisode(c,carry=false){
 const current=mainStory||story;
 if(!Number.isInteger(c)||!chapters[c]||c>openThrough(current))return;
 if(!carry&&!current.done&&c===current.chapter&&current.pos===0)return continueMain();
 if(!mainStory)mainStory=story;
 story={...(carry?story:mainStory),chapter:c,pos:0,done:false};
 delete story.progress;
 if(c===4)story.delivery=null;
 autoRead=false;storyView();
}
function newStory(){
 popup('처음부터 읽기','본편의 현재 위치와 선택이 초기화됩니다. 이미 열린 회차와 삽화, 장비와 전투 기록은 유지됩니다.<br><br>'+button('resetStory()','처음부터 시작','btn primary')+' '+button('episodes()','회차 목록','btn'));
}
function resetStory(){const prev=(mainStory||story).previous;mainStory=null;story={...fresh(),previous:prev};previousNotice=false;autoRead=false;storyView()}
function memories(){
 const v=mainStory||story,unlocked=openThrough(v);
 const notes=Object.entries(decisions).map(([flag,[ch,,names,topic]])=>v[flag]==null?'':'<p><b>EP. '+pad(ch+1)+'　'+topic+'</b><br>'+names[v[flag]]+'</p>').join('');
 popup('회수 기록','<div class="ledger"><small>제07 회수반　 /　 보관 중</small><h3>'+(v.done?'제3부 완독':pad(v.chapter+1)+'　'+chapters[v.chapter])+'</h3>'+
  '<p>열린 회차　'+Math.min(unlocked+1,chapters.length)+' / '+chapters.length+'</p>'+
  button('CaseBoard.open()',icon('log')+'인물 관계도','btn resumeBook')+
  (notes?'<hr>'+notes:'<p>이야기에서 직접 고른 대답이 이곳에 남습니다.</p>')+
  earlierRecord(v)+
  (v.delivery===0||v.delivery===1?'<p><b>EX　야간 교대</b><br>'+(v.delivery?'손으로 전한 쪽지':'컵 밑에 둔 쪽지')+'</p>':'')+
  '<div class="row compact">'+button('episodes()','회차 선택','btn')+button('artbook()','삽화','btn')+button('continueMain()',v.done?'마지막 메모':'이어서 읽기','btn primary')+'</div></div>');
 dialog.scrollTop=0;
}
// Show only evidence already visible to the point-of-view character.
function docket(key){
 const d=({
  call:['회수 명령','수정 우선','실험동　/　6회','생존 인계'],
  ticket:['폐기 신청','신청인　백도경','허가　　________','미결'],
  media:['현장 수정 명령','담당자　윤서하','인계까지 72시간','05:10'],
  decide:['경과 보고','신체 반응　정상','구별되는 기억　　명','기입 전'],
  fileClock:['인계 예고','04시 10분','보존 용기 예열','60분'],
  decideWitness:['사고 진술서','04시 35분 ~ 47분','직접 확인한 사실','미작성'],
  fileClack:['근무 연장','제07 회수반','교체　불허','계속 근무']
 })[key];
 if(!d)return '';
 return '<aside class="docket dispatchForm"><div class="carbon"><small>관리국　/　04–071</small><strong>'+d[0]+'</strong><p>'+d[1]+'<br>'+d[2]+'</p><b>'+d[3]+'</b></div></aside>';
}
function storyView(){
 if(story.done)return ending();
 checkHandoff();
 const {chapter:c,pos:n}=story,lines=pages(),[who,line,opts,setting,key]=lines[n];
 story.key=key;
 if(!isEvent(who)||story.progress?.kind!==key)delete story.progress;
 persistStory();
 if(who==='field')return field();
 if(who==='platform')return trackCase();
 const name=people[who]?.name||who,cast=setting.includes(',')?setting.split(',').map(Number):null;
 const painted=!!Album.get(setting),night=c>=10;
 const bg=painted?'printBG':cast?(c===0||c>=2&&c<7?'ward':night?'roofdance':c>=7?'station':'bridge'):setting==='jaein'?'bridge':setting;
 const isChar=!!people[who]&&!painted;
 const actors=cast?cast.map((id,j)=>'<div class="closeup duo '+(j?'east':'west')+(id===who?' speaking':' listening')+'">'+storyUnit(id)+'</div>').join(''):setting==='jaein'?'<div class="closeup supervisor">'+(config.useClothes?storyUnit(4):'')+'</div>':isChar?'<div class="closeup">'+storyUnit(who)+'</div>':'';
 const isRewind=!!mainStory;
 const spot=c===1&&n>=lines.findIndex(l=>l[4]==='liftbell')?'이송 승강기 앞':setting==='firstlight'?'승강장':setting==='intercom'?'역무실':spots[c];
 const tag='EP. '+pad(c+1)+'　/　'+(isRewind?'다시 읽기':spot);
 const nextLabel=n===lines.length-1?(isRewind?'다시 읽기 마치기':c===3?'두 번째 밤':partEnds.includes(c)?'기록 마치기':'다음 회차'):({field:'이송 저지',platform:'첫차 신호 분리'}[lines[n+1]?.[0]]||'다음');
 const controls='<div class="tools">'+ib('quietStory()','eyeOff','대화창 숨기기 · H')+ib('episodes()','book','회차 선택')+ib('logBook()','log','대화 기록')+button('toggleAuto()',autoRead?'자동 ON':'자동','ib auto','aria-pressed="'+autoRead+'"')+ib('settings()','settings','환경 설정')+'</div>';
 view('story',bg,header(chapters[c],tag,'home()',controls)+
  '<div class="storyScene" onclick="nextLine()">'+actors+docket(key)+'</div>'+
  '<section class="speech"><div class="speaker"><strong>'+name+'</strong><small>'+(people[who]?.role||'')+'</small><small>'+pad(lines.slice(0,n+1).filter(l=>!isEvent(l[0])).length)+' / '+pad(lines.filter(l=>!isEvent(l[0])).length)+'</small></div>'+
  '<div class="read" onclick="nextLine()"><p id="spoken"></p></div>'+
  (opts?'<div class="choices">'+opts.map((s,i)=>button('decide('+i+')',s+icon('next'),'choice')).join('')+'</div>':button('nextLine()',nextLabel+icon('next'),'advance'))+'</section>');
 if(painted)framePrint(setting,who,key);
 const cue=({ep0_10:'printer',bell:'chime',knock:'knocks',typeReturn:'typeReturn',paperSeats:'paperSeats',foldBag:'foldBag',fileClack:'fileClack',tryTap:'knocks',wrongHand:'chime',callRing:'ringBell',glass:'receiver',quiet:'receiver',punch:'punch',airmail:'paperWing',bellKick:'windToy',table:'vinylDrop',leaveParty:'paperWing',newPlane:'paperWing'})[key];
 const foley=cue?playFX(cue,({typeReturn:.53,paperSeats:.44,foldBag:.42,fileClack:.61,knocks:.91,ringBell:.67,punch:.72,paperWing:.57,windToy:.56,vinylDrop:.49})[cue]??.63):null;
 let i=0,id,wait;
 function autoNext(){
  if(dialog.open||document.hidden||game.classList.contains('noChrome')){wait=setTimeout(autoNext,160);return}
  nextLine();
 }
 typing=true;
 choiceArmedAt=opts?performance.now()+320:0;
 reveal=()=>{clearInterval(id);typing=false;$('#spoken').textContent=line;clearTimeout(wait);if(autoRead&&!opts)wait=setTimeout(autoNext,Math.max(2150,880+line.length*65))};
 if(config.fast)reveal();else id=setInterval(()=>{if(i>=line.length)reveal();else $('#spoken').textContent=line.slice(0,++i)},24);
 const stopStage=typeof Workroom==='undefined'?null:Workroom.draw(c,key,setting);
 const stopLamp=typeof Lantern==='undefined'?null:Lantern.draw(c,key,setting);
 cleanup=()=>{foley?.stop(.12);clearInterval(id);clearTimeout(wait);stopLamp?.();stopStage?.()};
 // Decode just the next plate before the page changes. Extra scenes remain on demand.
 const next=lines[n+1];
 if(next&&next[3]!==setting&&Album.get(next[3]))nextPrint(next[3]);
}
function toggleAuto(){
 autoRead=!autoRead;
 const btn=$('.story .tools .auto');
 btn.textContent=autoRead?'자동 ON':'자동';btn.setAttribute('aria-pressed',String(autoRead));
 if(!typing)reveal();
}
function caseNotes(){
 const c=story.chapter,seen=k=>pages().slice(0,story.pos+1).some(l=>l[4]===k);
 if(c===0)return seen('reading')?'첫 호출. 을지 인쇄소. 같은 번호 밑에 도경 씨의 이름이 여섯 번 적혀 있다.':seen('quota')?'사람을 살리는 일을 여기서는 수정이라고 부른다.':'이름표를 읽었다. 윤서하. 나다.';
 if(c===1){
  if(seen('copy'))return '다섯 번째 박동이 돌아왔다. 내 이름이 책임자 칸에 찍혔다.';
  if(seen('rules'))return '선우 씨의 심장이 제 박자를 찾을 때까지 다섯 번만.';
  if(seen('plain'))return '도경 씨는 선우 씨를 죽일 생각이다. 허가 칸은 아직 비었다.';
  if(seen('ep1_6'))return '오늘은 선우라고 했다. 손목에서 학교 종소리가 났다.';
  return '전화 대신 받은 종이 한 장을 들고 인쇄소까지 왔다.';
 }
 if(c===2)return seen('thread')?'여든일곱 명. 지금 완료로 적으면 곧바로 실험동에서 데리러 온다.':seen('stack')?'한 사람의 손에 여든일곱 명이 서로 다른 일을 시킨다.':seen('answer')?'해온이 고쳐 준 손이다. 두 번 두드리면 멈추기로 했다고 한다.':'첫날 오전 다섯 시 십 분부터 사흘. 공방에서 우리가 치료한다.';
 if(c===3)return seen('note')?'아침에 이름을 두 번 불러 달라고 선우 씨가 적어 뒀다.':seen('endingType')?'손등에 윤서하 님. 오른쪽 칸에서 꺼낸 한 글자.':'첫날을 넘겼다. 탁자 위에서 내 이름을 거꾸로 읽었다.';
 if(c===4)return seen('byDay')?'어제는 열둘. 오늘은 한 사람의 목소리도 끝까지 따라갈 수 없다.':seen('arrange')?'선우 씨가 탁자에 한 사람씩 자리를 마련한다.':seen('freeHands')?'손을 비우게 하는 법을 배웠다. 컵을 건네면 된다.':'선우 씨는 눈을 떴다. 어젯밤 부탁을 잊지 말자.';
 if(c===5)return seen('confess')?'새벽 네 시 사십칠 분. 해온이 처음으로 나를 이름으로 불렀다.':seen('hush')?'두 손에 종이봉투를 쥐고 돌아왔다.':seen('fileClock')?'인계까지 한 시간도 채 남지 않았다.':'해온이 선우 씨에게 어깨 한쪽을 빌려줬다.';
 if(c===6)return seen('turnOver')?'그날 글자를 고른 건 선우 씨였다.':seen('fileClack')?'한 사람을 잃은 만큼 더 일하라는 답이 왔다.':'약국까지 왕복 십이 분. 나는 그 자리에 없었다.';
 if(c===7)return seen('uncover')?'송화구를 막아도 목소리가 건너간다. 정원 씨가 먼저 알아냈다.':'노선도에 없는 역이 있다. 도경 씨는 그 이름에서 자꾸 멈춘다.';
 if(c===8)return seen('dawnList')?'어제부터 서 있는 줄이었다.':seen('quiet')?'통화는 남았다. 안부를 묻는 목소리는 건너편에 들리지 않았다.':seen('promise2')?'정원 씨가 손을 펼 때 안내만 끈다.':'정원 씨 목에서 도경 씨의 안내 방송이 나온다. 전원을 내리면 이쪽 전화까지 끊긴다.';
 if(c===9)return seen('answered')?'도경 씨가 돌아간 뒤의 아홉 분은 여전히 비어 있다.':seen('ashes')?'장갑을 가지러 내려온 도경 씨는 무엇을 들었을까.':seen('punch4')?'정원 씨는 대답하는 대신 표에 난 구멍을 가리켰다.':'표에 난 구멍이 정원 씨의 손톱에 꼭 맞았다.';
 if(c===10)return seen('lastTime')?'기억에 없는 내가, 나와 같은 차림으로 춤을 춘다.':seen('revealParty')?'영상을 찍은 건 언제였을까. 해온 옆에 서 있는 사람은 누구였을까.':'어제 낸 진술서의 귀퉁이가 종이비행기에 붙어 있었다.';
 return seen('myTime')?'불이 꺼진 뒤에야 미령 씨의 맥박이 보인다.':seen('hook')?'어깨에 그어진 선이 등불에 맞춰 뛰고 있다.':'한 사람이 내려갈 때마다 등불이 한 번씩 켜진다.';
}
function logBook(){
 const past=pages().slice(0,story.pos+1);
 const row=([who,line])=>'<div class="em">'+(people[who]?.name||who)+'</div><p>'+line+'</p>';
 const fieldRows=[0,1,2,3,story.echo===0?4:5,6,story.care===0?7:8,9,story.echo===0?10:11,12,13,14,15];
 const render=l=>{
  if(l[0]==='field')return '<hr>'+fieldRows.map(i=>row(transferScript[i])).join('')+'<hr>';
  if(l[0]==='platform')return '<hr>'+trackLines.map(row).join('')+'<hr>';
  const flag=flagsByKey[l[4]],action=l[2]&&l!==past.at(-1)?l[2][story[flag]]:null;
  return row(l)+(action?'<p class="logChoice">◇　'+action+'</p>':'');
 };
 popup('대화 기록','<div class="logEntries">'+past.map(render).join('')+'<aside class="marginNote"><b>'+(story.chapter>=7?'회수반 메모':'서하의 수첩')+'</b>'+caseNotes()+'</aside>'+button("CaseBoard.open('log')",icon('log')+'여기까지의 인물 관계','btn resumeBook')+'</div>');
 const entries=$('.logEntries');entries.scrollTop=entries.scrollHeight;
}
function nextLine(){
 if(screenName!=='story'||dialog.open)return;
 if(game.classList.contains('noChrome'))return quietStory();
 if(typing)return reveal();
 if(pages()[story.pos][2])return;
 forward();
}
function decide(i){
 if(screenName!=='story'||dialog.open||![0,1].includes(i))return;
 const row=pages()[story.pos],flag=flagsByKey[row[4]];
 if(!flag||!row[2])return;
 if(typing)return reveal();
 if(performance.now()<choiceArmedAt)return;
 story[flag]=i;forward();
}
function forward(){
 const c=story.chapter;
 if(++story.pos===pages().length){
  autoRead=false;
  if(mainStory){
   stopVoice();story.pos--;
   const next=c<chapters.length-1&&openThrough(mainStory)>c;
   view('ending','bridge dim',header('회차 다시 보기','EP. '+pad(c+1))+ '<section class="sheet"><small>RECORD　/　'+pad(c+1)+'</small><h1>'+chapters[c]+'</h1><p>다시 읽기를 마쳤습니다. 본편의 선택과 진행은 그대로 남았습니다.</p><div class="row compact">'+button('episodes()','회차 목록','btn')+(next?button('readEpisode('+(c+1)+',true)','다음 회차','btn primary'):button('home()','타이틀로','btn primary'))+'</div></section>');return;
  }
  story.chapter++;story.pos=0;
  story.done=story.chapter===chapters.length;
  if(c===3){persistStory();return intermission()}
  if(partEnds.includes(c)){persistStory();return ending(partOf(c))}
 }
 storyView();
}
function partSummary(b,part){
 return [
  ['04–071','선우의 사흘',
   '사망 확인 시각, 오전 4시 47분. 선우 씨는 갈색 봉투에 이름을 적어 달라고 했다.',
   b.statement===0?'해온의 말을 그대로 옮겼다. 우리 둘이 나누는 말은 이제 별도로 수집된다.':'직접 본 것만 적었다. 그 뒤로는 어디를 가든 우리 곁에 입회인이 붙는다.',
   '내 근무표엔 내일도 해온과 같은 차를 타라고 적혀 있다.'],
  ['05–110','운행하지 않는 날',
   b.signal===0?'도경이 먼저 통화를 이었다. 모자를 쓴 사람을 부르는 목소리가 수화기 바로 옆에서 들렸다.':'건너편부터 조용해졌다. 유리에 쓴 글씨가 사라지기 전에 통화를 이었다.',
   b.ticket===0?'여울의 수첩이 다음 반에 넘어갔다. 관람석에서는 이제 손을 들지 못하게 하자고 했다.':'여울이 교대 뒤까지 남아 직접 보여 줬다. 내일 두 반 사이에는 한 시간이 빈다.',
   '승강장에 선 사람들은 아직 줄을 떠나지 못했다. 오늘 밤 정원 씨는 다시 그 사람들을 부른다.'],
  ['00–008','비행기의 다른 쪽',
   b.lamp===0?'채린이 진자등을 껐다. 어두워진 계단에서 미령이 채린의 손을 잡았다.':'미령이 난간을 잡을 때까지 한 박자. 남은 문장은 빗물에 지워졌다.',
   b.lamp===0?'한쪽 날개를 당기면 다른 날개가 펴진다. 손 하나로도 펼칠 수 있도록.':'날개를 펼치면 난간에 걸 수 있다. 팔을 내린 뒤에도 신호가 남도록.',
   '채린은 다음 착륙 지점을 표시했다. 같은 시각, 관리국은 채린의 구조사 자리에 결원을 한 명 올렸다.']
 ][part];
}
function ending(part=partOf(Math.max(0,story.chapter-1))){
 autoRead=false;
 if(!story.done&&story.chapter<=partEnds[part])return story.chapter===4&&story.pos===0?intermission():episodes();
 const album=['testimony','firstlight','listenrain'][part],pieces=partSummary(story,part);
 $('#back').dataset.print=album;$('#back').style.setProperty('--print',"url('"+artKey(album)+"')");
 const back='printBG dim';
 view('ending',back,header('제07 회수반','EPILOGUE')+'<div class="sheet">'+
  '<small>'+pieces[0]+'　 /　 비공식 회수 기록</small><h1>'+pieces[1]+'</h1>'+
  pieces.slice(2).map(t=>'<p>'+t+'</p>').join('')+
  '<div class="serial">관찰 진행 중　/　제'+(part+1)+'부 끝</div>'+
  (part<2?button('continueMain()',icon('play')+(part+2)+'부　·　'+partTitles[part+1]+' 시작','btn primary resumeBook'):button('archive(7)',icon('archive')+'기억보관소　·　류미령','btn primary resumeBook'))+
  '<div class="row compact">'+button('home()','타이틀로','btn')+button('episodes()','회차 목록','btn')+button('artbook()','삽화','btn')+'</div></div>');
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
 const regalia=[
  {pace:2.05,cycle:5.73,blink:4.43,
   waist:[346,250],belt:[0,289,249,286,298,273,356,256,387,248,438,247,512,248],
   neck:[307,128],chin:[0,158,213,156,259,154,289,128,310,128,347,121,354,106,408,89,512,101],
   hair:[268,158,.019,0,0,223,0,254,52,256,76,283,123,279,150,236,186,194,193,133,165,88,162,0,158],
   hem:[223,407,.013,0,418,118,394,184,379,227,374,259,381,270,418,237,498,217,566,186,631,143,735,96,752,0,752],
   hand:[370,127,.021,355,87,409,81,435,186,409,184,389,148,368,137,367,118],
   prop:[375,517,.046,351,516,406,508,453,571,468,757,416,756,359,562],
   eyes:[[312,92.8,10.6,4.6,-.36,'#ebc4c1'],[347.8,79.5,8.3,4.7,-.48,'#f3cec9']]
  },
  {pace:2.86,cycle:4.37,blink:3.34,
   waist:[295,367],belt:[0,355,146,359,270,376,315,377,377,364,512,348],
   neck:[295,144],chin:[0,128,191,127,241,118,277,137,312,144,332,141,355,159,392,139,512,140],
   hair:[219,56,.076,0,0,215,0,219,34,213,54,214,78,201,112,172,123,136,172,0,184],
   bag:[183,311,.031,0,282,108,295,172,305,217,312,221,381,207,459,190,477,57,479,0,406],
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
   prop:[419,459,.156,403,471,426,456,449,473,421,526,359,526,367,487],
   eyes:[[287,113.6,10.7,4.3,-.19,'#f9d8d1'],[317.9,106.2,6.9,4.2,-.51,'#f2ccc7']]
  },
  {pace:1.77,cycle:6.71,blink:5.41,
   waist:[324,252],belt:[0,283,209,277,255,264,296,252,347,245,389,249,512,250],
   neck:[299,122],chin:[0,136,228,128,264,124,291,116,316,119,316,104,343,88,380,84,512,87],
   hair:[270,56,.03,131,0,264,0,283,35,271,62,247,88,260,121,236,126,191,134,117,133],
   hem:[202,503,.013,0,353,113,370,173,389,163,451,148,476,206,501,155,549,73,648,0,655],
   hand:[231,276,.026,202,274,224,258,258,266,248,303,230,354,226,394,197,406,182,394,194,342],
   prop:[204,399,.025,185,391,217,393,246,443,241,494,156,485,162,439],
   eyes:[[281.1,81,10.4,4.3,-.31,'#ebc4bf'],[319.7,68,9.1,4.2,-.43,'#f5d1c9']]
  },
  {pace:2.12,cycle:4.96,blink:4.79,
   waist:[308,254],belt:[0,243,131,248,210,244,251,239,303,239,345,236,387,247,512,251],
   neck:[262,126],chin:[0,124,209,121,244,116,268,123,300,136,359,139,512,156],
   hair:[239,56,.038,120,0,250,0,253,34,226,64,240,104,240,118,177,119,128,104],
   hem:[132,520,.018,0,406,65,416,90,448,110,480,146,522,134,670,0,673],
   prop:[392,112,.182,368,110,390,109,398,108,403,124,408,150,399,173,356,182,354,146],
   hand:[386,223,.064,358,94,390,54,466,52,465,211,422,232,390,224,375,208,378,181,365,170],
   eyes:[[288.7,62,10.1,3.7,.41,'#e8bfb6']]
  },
  {pace:2.44,cycle:4.11,blink:3.19,
   waist:[322,282],belt:[0,295,144,300,227,268,294,274,347,281,396,295,512,284],
   neck:[292,134],chin:[0,91,180,97,217,126,243,133,282,130,303,136,323,145,354,136,381,83,512,79],
   hair:[221,60,.051,117,0,238,0,245,31,231,55,222,91,209,111,214,129,132,125],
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
   prop:[442,146,.175,427,148,440,142,447,147,467,184,486,240,473,276,441,274,428,224,423,197],
   hand:[398,215,.049,372,120,403,85,505,108,501,213,436,242,420,212,411,216,395,206,389,202],
   eyes:[[319,93.4,10.8,3.8,.43,'#edbfc0']]
  }
 ];

 // The dressed silhouettes stand on different feet. Do not derive a ground
 // point from the bounds: a parasol, ribbons or trailing hem may touch down.
 const registration=[285,267,294,324,258,287,336,332].map((x,id)=>({
  anchor:x/512,floor:[6,6,5,3,5,4,7,4][id]/768,direction:1,scale:1
 }));
 const offset=id=>registration[id];
 const evening=id=>typeof battleDress==='function'&&battleDress(id);
 const wearing=(id,im)=>typeof atlases!=='undefined'&&atlases['rest'+id]?im===atlases['rest'+id]:evening(id);
 const variant=[];
 function reclaim(parts){
  while(parts){
   for(const key of Object.keys(parts)){
    if(key==='im'||key==='next')continue;
    const part=parts[key],canvas=Array.isArray(part)?part[0]:part;
    if(canvas&&typeof canvas.getContext==='function')canvas.width=1;
   }
   parts=parts.next;
  }
 }
 function wardrobe(id,dressed){
  if(variant[id]===dressed)return;
  if(variant[id]!=null){
   reclaim(buffers[id]);buffers[id]=null;
   for(let f=id*6;f<id*6+6;f++){reclaim(limbs[f]);limbs[f]=null}
  }
  variant[id]=dressed;
 }
 // Additional wrist props and independent folds are cut before their
 // parent. The overlap at the joint belongs to the layer underneath.
 function dressPart(base,data,gap=5,wide=false){
  if(!data)return;
  const [px,py,,...points]=data,path=new Path2D();
  let x=512,y=768,x1=0,y1=0;
  for(let i=0;i<points.length;i+=2){
   const a=points[i],b=points[i+1];
   x=Math.min(x,a);x1=Math.max(x1,a);y=Math.min(y,b);y1=Math.max(y1,b);
   if(i)path.lineTo(a,b);else path.moveTo(a,b);
  }
  path.closePath();
  const w=x1-x,h=y1-y,s=base.getTransform().a;
  const layer=sheet(w,h,s),edge=sheet(w,h,s);
  layer.translate(-x,-y);layer.clip(path);layer.drawImage(base.canvas,0,0,512,768);
  edge.translate(-x,-y);edge.lineWidth=gap*2;edge.stroke(path);
  edge.globalCompositeOperation='source-in';edge.drawImage(layer.canvas,x,y,w,h);
  if(!wide){
   // Remove exposed outline remnants from the lip, especially at each
   // corner of the sleeves. Keep the joint itself fully covered.
   edge.globalCompositeOperation='destination-in';
   const inset=Math.min(4,gap);
   for(const [ox,oy] of [[0,inset],[0,-inset],[inset,0],[-inset,0]])
    edge.drawImage(base.canvas,ox,oy,512,768);
   edge.globalCompositeOperation='source-over';edge.beginPath();
   edge.arc(px,py,Math.min(18,gap*3),0,Math.PI*2);edge.clip();
   edge.drawImage(layer.canvas,x,y,w,h);
  }
  base.save();base.globalCompositeOperation='destination-out';base.fill(path);base.restore();
  base.drawImage(edge.canvas,x,y,w,h);edge.canvas.width=1;
  return [layer.canvas,x,y,w,h];
 }
 function dressCut(im,id,s){
  const r=regalia[id],root=sheet(512,768,s);
  root.drawImage(im,0,0,512,768);
  const out={im,base:root.canvas};
  for(const key of ['prop','hand','bag','hair','hem']){
   if(r[key])out[key]=dressPart(root,r[key],key==='prop'?(id===3?8:id===0?4:2):key==='hem'?9:6);
  }
  out.face=dressPart(root,[...r.neck,0,...r.chin,512,0,0,0],6,true);
  out.body=dressPart(root,[...r.waist,0,...r.belt,512,0,0,0],9,true);
  reclaim(buffers[id]);
  return buffers[id]=out;
 }
 function dressMip(src){
  if(!src.next){
   const m=src.next={base:half(src.base)};
   for(const k of ['prop','hand','bag','hair','hem','face','body'])if(src[k])m[k]=halfPart(src[k]);
  }
  return src.next;
 }
 // A phone may show a 130 px actor for the entire match. After filtering
 // the layers once, retain only the levels useful at that size. Rebuild
 // from the atlas on a later close-up and keep the promoted level.
 function keepMip(root,mip,im){
  root.next=null;
  reclaim(root);
  mip.im=im;
  return mip;
 }
 function eyelids(c,id,r,a){
  if(a<.04)return;
  const bright=id===1;
  for(const [x,y,w,h,angle,skin] of r.eyes){
   c.save();c.translate(x,y);c.rotate(angle);
   const fill=c.createLinearGradient(0,-h*1.38,0,h);
   fill.addColorStop(0,bright?'#dba695':'#d3989c');
   fill.addColorStop(.46,skin);fill.addColorStop(1,skin);
   c.fillStyle=fill;
   c.save();c.globalAlpha*=Math.min(a*1.3,1);
   c.beginPath();
   if(bright){
    c.moveTo(-7.7,4.1);c.bezierCurveTo(-9.3,-5.7,-4.6,-13.6,3.7,-13.3);
    c.quadraticCurveTo(9.4,-11.2,7.9,2);c.quadraticCurveTo(8,9,2.6,11);
    c.quadraticCurveTo(-5.2,12,-7.7,4.1);
   }else{
    c.moveTo(-w*1.12,-h*.18);
    c.bezierCurveTo(-w*.52,-h*1.69,w*.67,-h*1.53,w*1.088,-h*.17);
    c.bezierCurveTo(w*.78,h*1.38,-w*.56,h*1.53,-w*1.12,-h*.18);
   }
   c.fill();c.restore();
   c.globalAlpha*=a;c.fillStyle='#2d1c2b';
   if(bright)c.rotate(-.29);
   const lash=bright?5.35:2.88,edge=bright?2:0;
   const bow=h*(-.91+a*(bright||id===5?.6:1.33));
   c.beginPath();c.moveTo(-w*1.17,edge-.65);
   c.quadraticCurveTo(.06*w,bow*1.84-.45*lash,w*1.09,edge);
   c.quadraticCurveTo(.1*w,bow*1.72+.79*lash,-.9*w,edge+.82);c.fill();
   c.restore();
  }
 }
 const pulsePath='M234 219L237 216 240 227 244 194Q244 181 251 181L258 180 262 165 266 183 269 176 277 173 288 165';
 let pulseLine;
 function concert(scene,v,im,w,h,dx,pixels){
  const c=scene.c,id=v.id,r=regalia[id];
  let parts=buffers[id];
  const hd=pixels>732&&im.naturalWidth>=970;
  const first=parts?.im!==im;
  if(first||hd&&parts.base.height<1536||parts.base.height<768&&pixels>parts.base.height*1.1)
   parts=dressCut(im,id,hd?2:1);
  if(first&&pixels>0&&pixels<328)parts=buffers[id]=keepMip(parts,dressMip(parts),im);
  while(parts.base.height>pixels*2.1&&parts.base.height>=256)parts=dressMip(parts);
  const t=v.clock*.001+id*1.119+(v.dir<0?1.648:0),sin=Math.sin;
  const phase=r.pace*t+.19*sin(.81*t),glance=t%r.cycle;
  const nod=ramp(glance,.38,.868)*(1-ramp(glance,1.09,1.86)),breath=sin(phase);
  const air=q=>.74*sin(3.05*q)+.36*sin(q*4.833-.48)+.15*sin(q*7.21+.27);
  const gust=air(t),tail=air(t-.238),at=t%r.blink;
  const lid=q=>ramp(q,.04,.093)*(1-ramp(q,.137,.214));
  const {shock=0,follow=0,land=0,wave=0,flinch=0}=v.reaction||{};
  const blink=Math.max(flinch,lid(at),(id===1||id===6)?lid(at-.256):0);
  const pivot=(key,angle,fn)=>{
   if(!parts[key])return;
   c.save();const [x,y]=r[key];c.translate(x,y);c.rotate(angle);c.translate(-x,-y);
   paint(c,parts[key]);if(fn)fn();c.restore();
  };
  const light=(x,y,r,color,a)=>{
   c.save();c.globalAlpha*=clamp(a);c.globalCompositeOperation='lighter';scene.glow(x,y,r,color);c.restore();
  };
  // Keep the pelvis and planted foot fixed. The shoulder retreats first;
  // the head, trailing hair and weight suspended from the hand follow it.
  const lean=[.009,.014,.008,.006,.008,.013,.012,.007][id]*breath+
    .006*nod-.042*shock+.018*land;
  const head=.013*sin(phase-.59)+.005*gust+nod*[.021,-.039,.022,-.015,.029,-.024,-.03,.022][id]+
    .026*shock-.048*follow+.021*land;
  const hand=r.hand[2]*(.4*sin(phase-.72)-.84*nod+.31*gust+1.15*follow-.72*shock);
  const sway=.63*sin(3.78*t-.57)+.28*sin(6.1*glance-.62)*nod+1.35*wave;
  c.save();c.translate(dx,-h);c.scale(w/512,h/768);
  pivot('hem',r.hem[2]*(1.46*tail+2.16*wave+.59*land));
  c.drawImage(parts.base,0,0,512,768);
  turn(c,r.waist,lean);
  c.translate(0,1.76*breath+2.8*shock+2.7*land);
  pivot('bag',r.bag?.[2]*(.63*tail+.78*wave));
  pivot('hair',r.hair[2]*(1.17*gust+.35*nod+1.26*follow-1.65*shock+.87*wave));
  paint(c,parts.body);
  let pulse=0;
  if(id===7){
   const beat=t%1.51;
   pulse=Math.exp(-((beat-.312)**2)/.009)+.46*Math.exp(-((beat-.57)**2)/.014);
   pulseLine??=new Path2D(pulsePath);
   c.save();c.lineJoin=c.lineCap='round';c.strokeStyle='#e51d4c';
   c.lineWidth=2;c.globalAlpha*=.45+.49*pulse;c.stroke(pulseLine);
   c.setLineDash([24,164]);c.lineDashOffset=29-183*beat;c.strokeStyle='#ffefe1';
   c.lineWidth=1.5;c.stroke(pulseLine);c.restore();
   light(262,172,24,'#fd2642',.12+.35*pulse);
  }
  if(id===3)light(295,323,20,'#ffb743',.16+.31*nod);
  c.save();turn(c,r.neck,head);paint(c,parts.face);
  eyelids(c,id,r,blink);
  if(id===5){
   c.save();c.translate(264,84);c.rotate(-.259);
   c.fillStyle='#e7ff42';c.globalAlpha*=.76;
   for(let i=-2;i<=2;i++){
    const h=3+6*(1+sin(t*7.2+4.61*i));c.fillRect(i*4-1,-h*.5,2.4,h);
   }
   c.restore();
   light(264,84,21,'#cbff04',.13+.31*Math.abs(sin(8*t)));
  }
  c.restore();
  const hanging=()=>{
   if(!r.prop)return;
   const axis=id===3||id===4||id===7;
   // A free lamp and a pocket watch counter-rotate against the wrist.
   pivot('prop',r.prop[2]*sway-(axis?hand+.65*lean:0),()=>{
    if(id===0)light(378,516,16,'#ff8842',.11+.25*nod);
    if(id===2)light(420,454,15,'#64ebef',.09+.16*nod);
    if(id===3)light(200,464,17,'#ffd980',.09+.13*nod);
    if(id===4)light(390,142,18,'#ffac61',.17+.39*nod);
    if(id===7){
     light(451,212,36,'#ff1538',.23+.62*pulse);
     light(451,202,16,'#ff6173',.25+.51*pulse);
    }
   });
  };
  if(id===0||id===2)hanging();
  pivot('hand',hand,()=>{
   if(id===1)light(423,131,18,'#ffc737',.11+.44*nod);
   if(id===2)light(402,178,29,'#8befff',.16+.38*nod);
   if(id===6)light(469,30,21,'#7cefff',.15+.35*nod);
   if(id===3||id===4||id===7)hanging();
  });
  c.restore();
 }
 function idle(scene,v,img,w,h,dx){
  const id=v.id,c=scene.c,r=rigs[id],m=c.getTransform(),height=h*Math.hypot(m.c,m.d);
  const dress=wearing(id,img);
  wardrobe(id,dress);
  if(dress)return concert(scene,v,img,w,h,dx,height);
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
 // Source-pixel registrations are stable across the two costumes. Each
 // entry stores a padded crop, the intended centre, foot line and scale.
 // Include prop overhang in the crop without pulling the actor off the mark.
 const partyCels=[
  [[8,28,431,443,237,462,.753],[487,24,439,447,720,461,.744],[943,74,585,390,1188,454,.65],
   [30,492,405,505,250,986,.98],[467,532,450,471,725,993,.824],[1007,532,470,473,1271,993,.85]],
  [[33,10,415,461,225,459,.821],[524,0,435,458,753,449,.842],[1030,1,493,470,1248,460,.863],
   [96,470,332,548,271,1006,1.02],[518,531,405,484,724,999,.855],[1027,509,500,506,1271,1005,.914]],
  [[24,20,438,470,249,477,.85],[517,5,466,483,755,476,.913],[1022,1,508,494,1224,486,.941],
   [17,502,424,520,271,1011,1.01],[487,511,533,512,734,1014,.964],[1032,531,444,489,1312,1009,.903]],
  [[1,9,445,471,242,468,.886],[459,20,465,458,650,465,.841],[928,41,608,439,1190,466,.801],
   [40,452,334,568,229,1008,1.114],[458,517,525,504,708,1006,.942],[1042,528,441,484,1297,1000,.919]],
  [[19,60,399,416,246,464,.796],[462,51,482,421,709,462,.806],[921,82,603,383,1183,452,.741],
   [14,477,429,527,238,992,1.018],[1040,480,398,532,1215,1000,1],[460,606,464,395,711,990,.776]],
  [[14,68,432,395,241,449,.736],[503,17,453,457,742,465,.848],[993,30,531,438,1244,457,.792],
   [38,459,426,558,262,1008,1.029],[1004,469,410,545,1228,1004,1],[489,598,464,411,725,998,.789]],
  [[28,31,383,454,236,475,.815],[508,38,456,396,715,422,.699],[997,48,497,429,1244,468,.787],
   [40,506,414,494,253,987,.988],[492,540,493,453,737,978,.85],[1047,527,434,470,1307,981,.883]],
  [[9,31,449,450,232,469,.788],[492,14,465,465,732,468,.824],[988,48,540,433,1264,469,.855],
   [39,499,352,509,244,994,1.004],[511,502,491,505,793,995,.958],[1044,521,440,485,1328,994,.927]],
 ].map(row=>row.map(([x,y,w,h,cx,feet,scale])=>({crop:[x,y,w,h],anchor:(cx-x)/w,floor:(y+h-feet)/h,scale})));
 const partyPins=[
  [
   [264,167,.067,23,35,191,29,284,47,293,112,269,167,244,201,216,219,198,232,170,232,119,220,64,181,19,128],
   [706,158,.096,497,15,756,18,774,78,727,134,703,169,675,183,655,185,634,190,582,201,511,197],
   [1173,187,.079,963,77,1238,70,1249,115,1202,171,1178,211,1144,229,1117,251,1097,254,1083,253,1002,252,958,251],
   [196,519,.364,49,509,178,507,198,514,208,535,134,562,43,595],
   [717,754,.089,488,525,790,531,798,637,780,699,737,735,721,778,698,792,635,797,634,724,590,703,550,715,524,704],
   [1195,665,.091,1019,532,1202,527,1193,583,1199,649,1190,695,1173,724,1153,749,1118,786,1066,785,1011,769]
  ],[
   [283,74,.237,77,8,301,9,307,66,262,100,197,116,93,121],
   [795,54,.303,552,0,815,0,812,48,792,76,702,91,591,106],
   [1268,68,.194,1045,4,1280,1,1293,54,1252,92,1184,141,1089,165],
   [202,645,.267,98,572,163,606,206,637,221,676,187,708,132,727,102,710],
   [795,662,.211,630,528,822,535,821,631,792,665,720,674,673,676,639,609],
   [1140,577,.273,1020,510,1144,513,1168,541,1138,588,1113,628,1043,675,1024,658]
  ],[
   [287,82,.103,20,13,324,15,311,71,285,119,252,169,230,210,194,244,171,258,164,282,42,282,16,245],
   [827,43,.121,514,0,836,0,839,46,764,90,705,156,650,190,566,196,514,148],
   [1226,53,.089,1019,0,1249,0,1242,37,1191,119,1145,166,1157,202,1105,277,1024,307],
   [222,650,.095,25,589,95,619,181,634,213,614,224,651,199,689,154,720,128,778,43,833,12,799],
   [846,680,.111,836,540,1016,530,1015,803,820,781,827,713,879,694,856,649],
   [1244,576,.116,1029,535,1264,532,1258,582,1214,633,1209,710,1175,737,1083,791,1025,757]
  ],[
   [223,80,.086,120,15,236,11,250,50,223,80,208,116,172,129,132,104],
   [777,73,.123,695,17,811,16,813,51,781,79,737,115,708,117],
   [1252,101,.107,1098,43,1265,44,1283,78,1247,114,1218,138,1137,163],
   [184,540,.193,131,456,238,451,210,526,197,548,170,551,138,538],
   [867,633,.098,861,605,981,601,983,681,865,677],
   [1143,589,.139,1036,517,1153,518,1174,572,1134,614,1097,661,1032,669]
  ],[
   [253,162,.227,20,62,258,63,290,131,248,158,209,185,43,228],
   [729,126,.201,463,46,716,43,739,100,726,129,640,135,570,139,542,170,468,180],
   [1130,195,.121,961,116,1147,123,1156,187,1123,209,1083,224,1026,257,958,255],
   [259,503,.194,53,480,248,484,272,509,241,530,211,551,181,665,45,660],
   [1388,596,.231,1361,603,1377,588,1396,590,1409,630,1437,822,1329,820,1319,707],
   [722,727,.224,473,595,710,599,744,675,729,725,677,745,599,720,480,698]
  ],
  [
   [231,267,.116,3,227,159,216,208,232,201,261,152,319,116,345,69,400,1,415],
   [665,169,.121,499,128,632,136,686,181,662,205,617,234,527,290,495,287],
   [1159,196,.131,995,154,1107,143,1158,181,1182,216,1142,239,1119,245,1062,306,988,340],
   [252,716,.118,28,619,138,641,205,693,250,706,241,752,169,790,109,831,65,900,15,895],
   [1182,721,.091,998,666,1102,703,1178,679,1208,697,1176,725,1173,760,1095,922,984,910],
   [741,692,.064,643,617,706,592,763,594,783,645,770,648,754,627,748,654,762,681,709,709,705,731,691,729,687,694,680,670]
  ],
  [
   [281,144,.075,73,38,315,32,343,81,301,151,251,165,219,159,195,162,178,177,150,193,81,200],
   [846,141,.088,510,45,856,35,912,87,849,163,806,164,768,155,722,142,677,143,661,151,643,172,592,190,521,205],
   [1243,130,.096,999,30,1257,40,1303,88,1251,163,1227,172,1201,175,1172,168,1150,174,1136,183,1112,216,1045,227],
   [296,608,.087,65,533,246,533,287,591,299,644,248,665,210,661,193,660,171,668,151,687,93,697],
   [782,673,.114,504,527,779,529,836,631,797,684,753,684,716,672,687,656,667,653,649,658,636,665,613,680,517,703],
   [1223,616,.099,1031,519,1245,521,1264,569,1231,607,1207,655,1170,663,1143,683,1123,697,1097,719,1038,735]
  ],
  [
   [424,301,.173,411,303,430,301,454,350,453,454,384,450,398,343],
   [915,174,.49,908,176,915,171,922,175,953,233,951,311,885,311,891,222],
   [1494,190,.51,1488,190,1497,185,1528,241,1531,326,1456,325,1462,251],
   [349,527,.371,345,527,354,523,385,574,385,656,331,655,334,575],
   [541,687,.58,531,688,545,684,558,703,566,760,552,770,549,803,522,803,516,738],
   [1233,573,.087,1045,509,1243,515,1236,589,1242,641,1256,738,1240,752,1232,762,1227,766,1217,778,1185,789,1144,791,1045,795]
  ],
 ];
 const partyArms=[
  [1250,202,1308,204,.365,-.88,1252,188,1266,191,1304,194,1348,182,1529,182,1530,257,1292,225,1250,221,1239,211,1238,190],
  [1370,163,1420,157,.57,-1.24,1364,141,1408,111,1534,92,1533,207,1426,194,1374,201,1351,184],
  [1276,145,1341,145,.203,-.596,1285,135,1331,107,1378,109,1416,66,1432,91,1404,138,1377,149,1341,162,1325,196,1297,179,1280,169],
  [1260,162,1347,165,.55,-1.04,1264,145,1289,146,1370,145,1536,118,1535,205,1379,188,1298,176,1258,176,1246,163],
  [1244,194,1321,202,.464,-1.08,1243,173,1316,178,1360,143,1432,126,1529,159,1534,246,1371,242,1307,218,1253,219],
  [1310,157,1384,153,.415,-.972,1323,128,1367,104,1517,89,1523,161,1422,176,1399,211,1313,222,1301,179],
  [1311,192,1362,201,.37,-.981,1310,183,1440,137,1477,124,1484,208,1433,209,1375,225,1305,213],
  [1313,203,1429,190,.185,-.462,1291,201,1297,190,1315,186,1332,190,1343,187,1379,183,1410,176,1440,150,1507,146,1507,202,1474,213,1440,208,1407,278,1395,271,1360,215,1317,216,1292,230],
 ];
 const attackOffset=(id,fr)=>partyCels[id]?.[fr];
 function partyJoint(id,fr,crop){
  const [x,y]=crop;
  const polygon=points=>{
   const xy=[];
   for(let i=0;i<points.length;i+=2)xy.push((points[i]-x)+' '+(points[i+1]-y));
   return 'M'+xy.join(' L')+' Z';
  };
  const [px,py,amp,...edge]=partyPins[id][fr];
  const pin=[px-x,py-y,amp,polygon(edge)];
  if(fr!==2)return {pin,arm:null};
  const [sx,sy,ex,ey,rot,curl,...outline]=partyArms[id];
  return {pin,arm:{s:[sx-x,sy-y],e:[ex-x,ey-y],rot,curl,edge:polygon(outline)}};
 }
 const registrationFor=partyCels.map((row,id)=>row.map(({crop},fr)=>partyJoint(id,fr,crop)));
 const swayAngle=(id,fr)=>evening(id)?registrationFor[id][fr].pin[2]:pins[id][fr][2];
 const lanternTip=[[0,70],[9,62],[0,60],[11,59],[0,56]];
 function lantern(id,fr,pin,dressed){
  const [x,y]=dressed&&id===7?lanternTip[fr]:[0,71];
  return [pin[0]+x,pin[1]+y];
 }
 function poseJoints(id){
  return evening(id)&&registrationFor[id]?.[2].arm||joints[id];
 }
 function rigCel(id,fr,im,crop,party){
  const [, ,w,h]=crop,base=sheet(w,h);
  base.drawImage(im,...crop,0,0,w,h);
  if(party&&id===4){
   if(fr===1)base.clearRect(447,193,36,242);
   if(fr===2)base.clearRect(0,0,43,138);
  }
  if(party&&id===3){
   // The baton crosses the gutter between the first and fourth cells.
   if(fr===0)base.clearRect(142,438,130,56);
   if(fr===3){base.clearRect(0,0,164,24);base.clearRect(239,0,113,40)}
   base.save();base.globalCompositeOperation='destination-in';
   base.drawImage(base.canvas,0,0);base.drawImage(base.canvas,0,0);
   base.restore();base.drawImage(base.canvas,0,0);
  }
  // Cyan labels emit a broad halo. Feather the edges that end exactly at
  // the atlas boundary to keep matching rectangular crops out of the scene.
  if(id===2&&!party){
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
  if(id===6&&!party){
   base.save();base.globalCompositeOperation='destination-in';
   base.drawImage(base.canvas,0,0);base.drawImage(base.canvas,0,0);
   base.restore();base.drawImage(base.canvas,0,0);
  }
  const gutter=party&&(id===3&&fr!==5||id===4&&(fr===1||fr===2));
  const clean=id===6&&fr===3||gutter?sheet(w,h):null;
  if(clean)clean.drawImage(base.canvas,0,0);
  const [x,y,,shape]=party?.pin||pins[id][fr];
  const coords=shape.match(/-?\d+/g).map(Number);
  const xs=coords.filter((_,i)=>!(i%2)),ys=coords.filter((_,i)=>i%2);
  // H and V commands omit one coordinate. In that case use full bounds.
  let box=[0,0,w,h];
  if(!/[HV]/.test(shape)){
   const left=Math.min(...xs),top=Math.min(...ys);
   box=[left,top,Math.max(...xs)-left,Math.max(...ys)-top];
  }
  const cloth=split(base,shape,7,box,[x,y,id===7&&fr<5?13:party?58:fr===1?28:74]);
  let upper,fore;
  if(fr===2){
   const arm=party?.arm||joints[id];
   const radius=party&&id===7?35:party&&id===3?22:id>=6?21:50;
   const limb=split(base,arm.edge,9,[0,0,w,h],[...arm.s,radius]);
   const upperCtx=limb[0].getContext('2d');
   upperCtx.resetTransform();
   fore=split(upperCtx,'M'+(arm.e[0]-3)+' 0H'+w+'V'+h+'H'+(arm.e[0]-3)+'Z',7,[0,0,w,h],arm.e);
   upper=limb;
  }
  return limbs[id*6+fr]={im,base:base.canvas,cloth,upper,fore,clean:clean?.canvas};
 }
 function strike(c,v,im,crop,w,h,dx){
  const id=v.id,fr=v.frame,idx=id*6+fr;
  const dressed=typeof atlases!=='undefined'&&atlases['partyMove'+id]?im===atlases['partyMove'+id]:evening(id);
  wardrobe(id,dressed);
  const party=dressed&&registrationFor[id]?.[fr];
  const arm=party?.arm||joints[id],pin=party?.pin||pins[id][fr];
  let parts=limbs[idx];
  const first=parts?.im!==im;
  if(first){reclaim(parts);parts=rigCel(id,fr,im,crop,party)}
  // Match the projected height after camera zoom and the turn pose.
  if(parts.base.height>216||party){
   const m=c.getTransform(),pixels=h*Math.hypot(m.c,m.d);
   if(party&&parts.base.height<crop[3]&&pixels>parts.base.height*1.1){
    reclaim(parts);parts=rigCel(id,fr,im,crop,party);
   }
   while(parts.base.height>pixels*2.12&&parts.base.height>=224){
    if(!parts.next)parts.next={
     base:half(parts.base),cloth:halfPart(parts.cloth),upper:halfPart(parts.upper),
     fore:halfPart(parts.fore),clean:party&&parts.clean?half(parts.clean):parts.clean
    };
    if(party&&first&&pixels>0&&parts===limbs[idx]&&parts.base.height===crop[3])
     parts=limbs[idx]=keepMip(parts,parts.next,im);
    else parts=parts.next;
   }
  }
  c.save();c.translate(dx,-h);c.scale(w/crop[2],h/crop[3]);
  if(v.blur>.01&&!v.ghost){
   c.save();
   const strength=c.globalAlpha*v.blur;
   for(let i=2;i>=1;i--){
    c.globalAlpha=strength*.194/i;
    if(parts.clean)c.drawImage(parts.clean,-i*crop[3]*.105,v.traceY*i,crop[2],crop[3]);
    else c.drawImage(im,...crop,-i*crop[3]*.105,v.traceY*i,crop[2],crop[3]);
   }
   c.restore();
  }
  const lamp=id===7&&fr<5;
  function secondary(){
   c.save();turn(c,pin.slice(0,2),pin[2]*(v.swing||0));paint(c,parts.cloth);
   if(lamp){
    const [x,y]=lantern(id,fr,pin,party);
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
   const j=poseJoints(id);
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
    const joint=poseJoints(id);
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
    const amplitude=swayAngle(id,p.frame);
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
    p.swing=.381*Math.sin(retreat*8.4)-(p.angle+(p.frame===2?p.shoulder+p.elbow:0))/swayAngle(id,p.frame);
   }
   if(land>.51)p.frame=-1;
  }
 }
 // Distance given back to the rear foot, clearance, shoulder windup,
 // rotation, follow-through and step forward, in units of standing height.
 const steps=[
  [.113,.066,.93,.155,.084,.105], // blade, reverse edge, overhand
  [.074,.034,.77,.127,.046,.042], // rapid changes of grip
  [.031,.012,.68,.089,.018,.008], // planted, flick from the wrist
  [.043,.021,.57,.073,.041,.016],
  [.084,.029,.94,.118,.069,.037], // pull in the tape before casting it
  [.037,.019,.69,.087,.032,.017],
  [.091,.147,.87,.165,.074,.083], // climb and dive
  [.053,.016,.61,.062,.047,.009]
 ];
 // Evaluate the actual previous drawings for the trails. No accumulated
 // pose history, so a seek, a skipped tick and 2x all have the same arc.
 function strokePose(p,size,a,ms){
  const {beats}=a.event,id=a.id,n=beats.length-1;
  let j=0;
  while(j<n&&ms>=beats[j+1])j++;
  const age=ms-beats[j],last=j===n;
  const u=last?0:clamp((age-13)/(beats[j+1]-beats[j]-13));
  const [back,hop,bend,torque,punch,step]=steps[id];
  const scale=(a.ult?1.08:a.basic?.81:1),stride=scale*size;
  const prep=ramp(u,.045,.56),drive=ramp(u,.55,1);
  const load=prep*(1-drive),arcUp=arc(clamp((u-.08)/.91));
  const side=j%2?-1:1,stepNo=j+drive;
  const reach=stepNo/n,release=last?1-ramp(age,24,a.basic?144:229):1;
  const run=reach*step,land=last?0:arc(clamp(u*2.71));
  const hand=ramp(u,.17,.68)*(1-ramp(u,.70,.989));
  const dart=last?0:arc(clamp((u-.65)/.33));
  const tilt=(j?side*.041:0)*(1-drive)+(j===n-1?0:-side*.041)*drive;
  const lift=id===6?hop*(arcUp+.66*Math.sin(Math.PI*reach)):hop*arcUp*(side>0?.88:.53);
  p.x+=p.dir*stride*(run-back*load+punch*land)*release;
  p.lift+=stride*lift*release;
  p.angle+=(torque*(land*.67-load+dart*.46)+(last?0:tilt))*release;
  if(last)return;
  const phase=(j+u)/n;
  // Keep a single drawing long enough to read, especially during a six
  // pulse discharge. The third drawing has independent upper/lower arms.
  if(!a.basic&&phase>.145&&phase<.836&&id!==3&&!(n===1&&[0,1,4,6].includes(id)))p.frame=2;
  const overhead=[0,1,4,6].includes(id)&&!a.basic;
  if(overhead&&j===n-1&&u>=.31&&u<.875){
   p.frame=3;p.angle-=.14*load;p.lift+=stride*hop*load*.53;
  }else if(overhead&&phase>=.836)p.frame=4;
  if(p.frame===2){
   const joint=poseJoints(id);
   p.shoulder=joint.rot*bend*(load+.23*land-.14*side*dart)+tilt;
   p.elbow=joint.curl*bend*(hand+.195*side*land);
  }
  p.swing=side*(.88-1.76*drive)-.45*load+.32*dart;
  if(id===7)p.swing=.95*Math.cos((j+u)*Math.PI-.58)-(p.angle+(p.shoulder||0)+(p.elbow||0))/swayAngle(id,p.frame);
  if(dart>.06){p.blur=.66*dart;p.traceY=side*29*(1-2*drive)}
 }
 function follow(p,size,a,chain){
  const origin={...p};
  strokePose(p,size,a,a.t);
  if(chain.age>68&&chain.final||a.t-a.contact<32||config.steady)return;
  if(![0,1,4,6].includes(a.id))return;
  const trail=[];
  for(const delay of [54,29]){
   if(a.t-delay<a.contact)continue;
   const ghost={...origin,ghost:true};
   strokePose(ghost,size,a,a.t-delay);
   const distance=Math.abs(ghost.x-p.x)+Math.abs(ghost.lift-p.lift)+size*.49*Math.abs(ghost.angle-p.angle);
   ghost.opacity=(delay>40?.092:.18)*ramp(distance/size,.035,.138)*(chain.final?1-ramp(chain.age,11,64):1);
   if(ghost.opacity>.01)trail.push(ghost);
  }
  if(trail.length)p.trail=trail;
 }
 function recoil(v,d,a,fx,strength){
  const now=a.t,hits=fx.hits;
  const last=hits.at(-1),age=now-last.at,span=a.total-last.at;
  if(age>=0){
   const hold=(a.ult?101:a.basic?37:58)*(fx.crit?1.15:1);
   const elapsed=age-Math.min(hold,age)*(1-ramp(age,hold,span-112));
   knock(v,d,elapsed,span,strength,last.loss);
   if(!last.hp)v.alpha=1-ramp(age,145,span-70);
  }
  let shock=0,trail=0,slide=0,lift=0,angle=0;
  // Each blow adds a short, damped impulse. Leave the prior recoil in
  // place at the next contact instead of teleporting back to neutral.
  for(let j=0;j<hits.length;j++){
   const hit=hits[j],r=now-hit.at;
   if(r<0)break;
   v.shieldLeft=hit.shield;
   if(hit===last)break;
   const gain=(hit.loss?.82:hit.broken?.63:.29)*(.79+strength*.21);
   const kick=gain*ramp(r,0,46)*(1-ramp(r,55,208));
   shock+=kick;trail+=gain*ramp(r,27,84)*(1-ramp(r,84,226));
   slide+=gain*ramp(r,0,71)*(1-ramp(r,127,307));
   lift+=gain*arc(clamp(r/158))*(j%2?.032:.061);
   angle+=kick*(j%2?.078:.112);
  }
  v.x+=d*v.h*slide*.073;v.lift+=v.h*lift;
  v.angle=(v.angle||0)-angle+.025*trail;
  if((age<0||age<156&&hits.length>1)&&hits.some(h=>h.at<=now&&h.loss)){
   if(shock>.12||trail>.16){
    v.frame=5;v.elbow=0;
    v.swing=(v.swing||0)+.86*shock-.71*trail;
   }else if(age<0&&now-hits[0].at>46){v.frame=0;v.elbow=0;v.swing=.17}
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
  if(evening(v.id)){
   const power=Math.min(1.22,force),stop=1-ramp(r,duration*.66,duration*.97);
   const arrive=187+strength*57;
   const jolt=(delay,peak,end)=>ramp(r,delay,peak)*(1-ramp(r,peak,end));
   v.reaction={
    shock:power*jolt(0,42,arrive),
    follow:power*jolt(24,111,arrive+88),
    land:power*jolt(arrive-37,arrive+31,arrive+191),
    wave:power*Math.sin((r-26)*.016)*Math.exp(-.00284*r)*stop,
    flinch:Math.min(1,power*1.86)*jolt(0,41,222)
   };
   // Keep the first flinch on the portrait through the hit stop. Transfer to
   // the airborne cel, then brace on the lead leg and settle into breathing.
   const atlas=typeof atlases!=='undefined'&&typeof motionArt==='function'?atlases[motionArt(v.id)]:null;
   const airborne=arrive+34,settle=Math.min(duration*.79,arrive+181);
   if(amount&&atlas?.naturalWidth&&atlas!==atlases['move'+v.id]&&r>=56&&r<settle){
    v.frame=r<airborne?5:0;v.elbow=0;
    v.swing=Math.sin(1.12+flight*4.9)*.78*(1-landed)+Math.sin(r*.027)*.41;
   }else v.frame=-1;
  }else if(r<duration*.627){
   v.frame=5;v.elbow=0;
   v.swing=Math.sin(1.36+flight*4.61)*.93*(1-landed)+Math.sin(r*.031)*.38;
  }else if(r<duration*.806&&amount!==0){
   v.frame=0;v.elbow=0;v.swing=.43*Math.sin(r*.04);
  }
  v.x+=d*force*slide*v.h*.194;
  v.lift+=v.h*force*fall*.087;
  v.angle=-speed*(.076*slide+.128*fall)+.045*arc(bounce);
  // These two brace into the blow. Pitch the guard back with the impulse,
  // then let the tucked leg reach the floor before the torso straightens.
  if(v.reaction&&v.frame===5&&(v.id===4||v.id===5)){
   v.angle-=Math.min(1.15,force)*(v.id===4?.157:.12)*arc(flight);
  }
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
  if(evening(id)){
   const fr=a.basic?2:4,{crop,anchor,floor,scale}=attackOffset(id,fr);
   const [mx,my]=(id===4?(a.basic?[1503,189]:[1401,591]):(a.basic?[1496,119]:[1342,635]));
   const mark=[mx-crop[0],my-crop[1]],arm=registrationFor[id][fr].arm;
   const [x,y]=arm?turnPoint(turnPoint(mark,arm.e,p.elbow),arm.s,p.shoulder):mark;
   local=[(x-crop[2]*anchor)*scale/crop[3],(y/crop[3]+floor-1)*scale];
  }else if(a.basic){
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
 function anchor(p,point,pivot=false,chest=false){
  const {id,frame:fr}=p;
  const rot=([x,y],[a,b],angle)=>{
   const s=Math.sin(angle),c=Math.cos(angle);
   return [a+c*(x-a)-s*(y-b),b+s*(x-a)+c*(y-b)];
  };
  const dressed=evening(id)&&attackOffset(id,fr);
  if(dressed){
   const {crop,scale,floor,anchor}=dressed,{pin,arm}=registrationFor[id][fr];
   if(pivot)point=rot(lantern(id,fr,pin,true),pin,(p.swing||0)*pin[2]);
   else{
    const [sx,sy]=id===6?(fr===2?[1462,179]:[964,715]):chest?[799,652]:[978,613];
    point=[sx-crop[0],sy-crop[1]];
   }
   if(arm)point=rot(rot(point,arm.e,p.elbow),arm.s,p.shoulder);
   const [x,y]=rot([point[0]-crop[2]*anchor,point[1]-crop[3]*(1-floor)],[0,0],p.angle);
   return [p.x+p.dir*x*scale*p.h/crop[3],p.y-p.lift+y*scale*p.h/crop[3]];
  }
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
    const chest=anchor(p,[279,115],false,true);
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
 function approachFX(scene,p,a,poses,targets,chain){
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
  if(chain&&!chain.final){
   const j=chain.index+1,gap=a.event.beats[j]-a.event.beats[j-1];
   const wind=Math.min(gap*.81,139),until=gap-chain.age;
   const q=clamp(1-until/wind),active=targets.filter(f=>f.hits[j]);
   // Leading effects begin where the hand is now, including its changed
   // arm joint. A defeated target never receives another projectile.
   if(q>0){
    const cast={...a,basic:p.frame===2};
    const lead=.61+.389*q;
    if(id===2)active.forEach((f,i)=>shards(scene,p,poses[f.i],q,(j+i)%3));
    if(id===4||id===5)signalCast(scene,p,cast,poses,active,lead,-until);
    if(id===6)glide(scene,p,cast,poses[active[0]?.i],lead,-until);
    if(id===7)lull(scene,p,cast,poses,active,lead,-until);
    if(id===0||id===1||id===3){
     const col=tints[id],side=j%2?-1:1;
     c.save();c.globalCompositeOperation='lighter';
     c.globalAlpha=ramp(q,.03,.55)*(config.steady?.42:.82);
     const x=p.x+d*h*.27,y=p.y-p.lift-h*(p.frame===3?.95:.566);
     scene.glow(x,y,h*.13,col);
     for(const fx of active){
      const v=poses[fx.i],tx=v.x,ty=v.y-v.lift-v.h*.5;
      if(id===1)scene.bolt(x,y,(tx-x)*q,(ty-y)*q,col,t,13+j);
      else{
       const point=f=>[lerp(x,tx,f),lerp(y,ty,f)+h*(id===0?.18:.037)*side*Math.sin(f*Math.PI)];
       for(let k=0;k<14;k++){
        const s=q*k/14,e=q*(k+1)/14,width=1+Math.sin(Math.PI*k/14)*h*.024;
        line(c,...point(s),...point(e),width,col);
        line(c,...point(s),...point(e),2,'#ffebb2');
       }
      }
     }
     c.restore();
    }
   }
   return;
  }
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
 return {idle,strike,beat,follow,recoil,knock,approachFX,offset,attackOffset,release:id=>wardrobe(id,null)};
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
  const im=atlases[cinematicArt(index,'cut')];
  if(im?.naturalWidth)g.drawImage(im,3,slot*512+4,1018,504,x,y,w,h);
 }
 function flare(s,x,y,color,r,theta=0){
  if(r<=.01)return;
  const g=s.c;g.save();g.translate(x,y);g.rotate(theta);g.globalCompositeOperation='lighter';
  s.glow(0,0,r,color);g.scale(1,.035);s.glow(0,0,2*r,color);g.restore();
 }
 function flash(g,amount,color='#fff9eb'){
  if(amount<=0)return;
  g.save();g.globalAlpha=clamp(amount)*(config.steady?.12:1);g.fillStyle=color;g.fillRect(-400,-300,1300,850);g.restore();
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
  // Feather the outer corner under the foreground strand, leaving the
  // painted lashes at the temple visible instead of a straight mask edge.
  for(let i=0;i<6;i++){
   const x=342+9*i;
   g.globalAlpha=ramp(f,0,.2)/(i+1);
   path(g,curve+' Q'+(x+6)+' 129 '+x+' 95 Q269 66 155 59 Q118 74 94 94Z',shade);
  }
  g.globalAlpha=ramp(f,0,.2);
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
   // Follow the reflection drawn across both versions of the iris. Keep
   // its ends below the upper lashes and away from the whites of the eye.
   g.save();
   g.clip(new Path2D('M191 93 Q248 91 309 114 Q296 153 272 156 Q216 162 191 93Z'));
   g.globalAlpha*=.57;
   flare(s,213+q*78,132-29*q,'#719bff',sin(q*PI)*30,-.38);
   g.restore();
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
 const thumbs=new WeakMap();
 function memoryThumb(im,portrait){
  if(!im?.naturalWidth)return null;
  if(thumbs.has(im))return thumbs.get(im);
  const cv=document.createElement('canvas');
  cv.width=720;cv.height=374;
  const ctx=cv.getContext('2d',{alpha:false});
  ctx.imageSmoothingQuality='high';
  ctx.drawImage(im,0,0,im.naturalWidth,portrait?510:im.naturalHeight,0,0,cv.width,cv.height);
  thumbs.set(im,cv);
  return cv;
 }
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
   const im=atlases[j%3===0?'alley':j%3===1?'roof':cinematicArt(0,'cut')];
   const thumb=memoryThumb(im,j%3===2);if(thumb)g.drawImage(thumb,-size,-size*.52,size*2,size*1.04);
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
   if(!config.steady&&blip>0&&blip<1)for(let i=0;i<11;i++){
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
   plate(g,3,0);
   // In evening dress the only brass in this exposure is her drop earring.
   if(battleDress(3))flare(s,93+q*2,200+39*q,'#ffbd68',13*sin(PI*q),1.52);
   else flare(s,150+145*q,60+11*q,'#ffbe48',42*sin(PI*q),.05);
   g.save();g.globalAlpha*=.65;
   g.clip(new Path2D('M160 127 L193 134 Q188 149 177 145 Q166 144 160 127Z'));
   flare(s,177,138,'#aa66ff',13*ramp(t,265,455),.31);g.restore();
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
 // A short overlap on the rig's registered cloth pin. The planted feet
 // and all contact points remain fixed. Mirrors sample the same clock.
 function coast(t,start,duration,load){
  const f=phase(t,start,start+duration);
  return load*sin(f*PI*2)*sin(f*PI)**.5*(1-.53*f);
 }
 function dressedActor(g,id,fr,h,swing=0){
  const im=atlases[motionArt(id)],pose=Acting.attackOffset(id,fr);
  if(!im?.naturalWidth||!pose)return;
  const [,,width,height]=pose.crop,w=h*width/height;
  const hip=[.542,.544,.57,.553,.561,.538,.548,.532][id];
  g.save();g.translate(0,h*(1-hip));
  Acting.strike(g,{id,frame:fr,elbow:0,swing},im,pose.crop,w,h,-pose.anchor*w);
  g.restore();
 }
 function person(g,id,fr,x,y,h,a=0,mirror=false,swing=0){
  if(id!==6&&battleDress(id)){
   g.save();g.translate(x,y);g.rotate(a);if(mirror)g.scale(-1,1);
   dressedActor(g,id,fr,h,swing);g.restore();return;
  }
  const im=atlases[id===6?cinematicArt(0,'run'):motionArt(id)];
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
    path(g,[x0,y0,x1,y0,x1,y1,(battleDress(0)?562:575),y1,(battleDress(0)?562:575),row+353,x0,row+335]);g.clip();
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
 // The airborne exposure has both hands locked together. Register them as
 // one piece at the wrists. Only the dark cuffs overlap the static arms.
 // Coordinates are original sheet pixels, including the second-row offset.
 function grip(x,y,w,h,cx,cy,px,py,tip,edge,outline,cuff){
  const moving=new Path2D(outline);
  const fixed=new Path2D(cuff);fixed.rect(0,440,500,580);
  return {crop:[x,y,w,h],cx,cy,px,py,tip,edge,moving,fixed};
 }
 const overhead=[
  grip(42,471,405,507,281,764,314,508,[93,581],[244,503],
    'M55 464 H362 V499 L327 507 315 512 294 523 261 525 201 553 62 603Z',
    'M55 464 H362 V499 L327 500 315 503 294 514 281 522 261 525 201 553 62 603Z'),
  grip(30,492,405,505,250,766,290,527,[91,571],[209,516],
    'M50 482 H333 V519 L299 528 267 543 225 550 65 585Z',
    'M50 482 H333 V519 L299 520 267 534 252 544 225 550 65 585Z')
 ];
 function airborne(g,x,y,h,rotation,t,mirror){
  const im=atlases[motionArt(0)];if(!im?.naturalWidth)return;
  const {crop,cx,cy,px,py,tip,edge,moving,fixed}=overhead[+battleDress(0)];
  const wind=S(t,1370,1654),settle=S(t,1654,1744);
  const angle=-.063+.278*wind-.041*settle;
  const k=h/crop[3];
  g.save();g.translate(x,y);g.rotate(rotation);g.scale(k,k);g.translate(-cx,-cy);
  // Draw the far sleeve first. A small overlap inside the gloves hides
  // any seam without stretching the arm or duplicating the blade.
  g.save();g.clip(fixed,'evenodd');g.drawImage(im,...crop,...crop);g.restore();
  g.translate(px,py);g.rotate(angle);g.translate(-px,-py);
  g.save();g.clip(moving);g.drawImage(im,...crop,...crop);g.restore();
  if(!mirror){
   const q=S(t,1444,1720),light=gate(t,1430,1560,1680,1749);
   glint(g,mix(edge[0],tip[0],q),mix(edge[1],tip[1],q),32,'#ffbf86',Math.atan2(edge[1]-tip[1],edge[0]-tip[0]),.82*light);
  }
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
  const frame=t<1020?1:t<1224?0:t<1354?5:3;
  const spin=-.46+.85*S(t,930,1320)-.66*S(t,1380,1715);
  const act=mirror=>frame===3?airborne(g,x,y,h,spin,t,mirror):person(g,0,frame,x,y,h,spin);
  reflection(g,201,()=>act(true),.26);
  glow(g,x,y,h*.85,'#8bc9eb',.55);
  // Silk wake. Its width and slope carry the arc through the pose cuts.
  const lean=frame===3?-.225*h:0,drop=frame===3?-.179*h:-h*.15;
  const sx=x+lean*cos(spin)-drop*sin(spin),sy=y+lean*sin(spin)+drop*cos(spin);
  for(let j=0;j<3;j++){
   const p=[];
   for(let i=0;i<=28;i++){
    const f=i/28;
    p.push(sx-f*(124+j*24),sy+f*(62-j*8)+f*30*sin(5*f-t*.008+.38*j));
   }
   ln(g,p,j?'#ffa4779c':'#fc462d9c',j?1.1:3.2);
  }
  act(false);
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
  person(g,1,fr,x,y,h2,angle,false,coast(t,1410,374,-.68));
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
   const im=atlases[cinematicArt(2,'cut')];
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
  // The fan narrows to a few records, then to the single one she reads
  // in the very next cut. Save the palm-forward release for the strike.
  const frame=t<424?5:t<875?1:t<1215?3:t<1400?4:t<1542?2:0;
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
  const act=()=>person(g,2,frame,px,py,h,.03-.16*u+.16*push,false,coast(t,1542,246,.58));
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
  // From a run, plant both feet and bring the light to the shoulder.
  // The dispatch signal belongs to the following close-up.
  const fr=t<325?3:t<845?0:t<1370?1:t<1555?3:0;
  const angle=-.16+.19*pull-.081*charge;
  const act=()=>person(g,3,fr,x,y,h,angle,false,coast(t,1555,230,-.47));
  glow(g,x,y-h*.21,h*.65,'#8a68b3',.69);
  reflection(g,y+h*.49,act,.21);
  act();
  if(t>1555){
   const lit=gate(t,1555,1665,1740,1900);
   glint(g,x-.154*h,y-.489*h,26,'#fd401c',-.12,.74*lit);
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
  // Stretch the line across the shaft, then take its weight. The armed
  // standing pose is in a different slot on the original uniform sheet.
  const fr=t<315?5:t<582?0:t<1190?1:t<1402?3:t<1560?2:battleDress(4)?4:5;
  const rot=.22-.93*spread+.90*push-.15*S(t,1500,1690);
  glow(g,px,py-12,.68*h+23,'#ffa680',.74);
  glow(g,px+15,py-14,.41*h+17,'#b0c6ff',.42);
  person(g,4,fr,px,py,h*(fr===2?.78:1),rot,false,coast(t,1560,242,-.54));
  drape.forEach(c=>cloth(g,c,false));
  if(t>=1560){
   glint(g,px+h*.333,py-h*.329,27,'#f42215',-.14,S(t,1560,1700));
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
  // Point during the leap. Land with the cassette at the hip and one
  // hand on the headset so the return pulse has a receiver.
  const fr=t<375?5:t<610?0:t<993?1:t<1264?3:t<1444?2:battleDress(5)?4:5;
  const lift=fr===2?.81:fr===0?.76:1;
  const px=cx+17*push,py=base-size*.453*lift-hop-5*sin(PI*phase(t,0,1700));
  const tilt=-.15*S(t,586,896)+.195*S(t,992,1612);
  const act=()=>person(g,5,fr,px,py,size*lift,tilt,false,coast(t,1444,341,.72));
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
  if(t>=1444){
   const k=S(t,1444,1705);
   const x=px+.032*size,y=py-(battleDress(5)?.431:.388)*size;
   for(let j=0;j<3;j++){
    const r=15+10*j+22*(1-k);
    oval(g,x,y,r*.83,r,'#f6ff9bb0',.68+j*.38,1.95,4.29);
   }
   glint(g,x,y,16,'#b6e535',-.17,k);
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
 function guest(g,id,fr,h,swing=0){
  if(battleDress(id))return dressedActor(g,id,fr,h,swing);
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
  // Rotate out of the climb and fold the mechanical vanes at the
  // apex. Match the open arms before the light wings take over.
  const fr=t<277?0:t<741?1:t<1254?3:t<1490?1:5;
  const angle=-.38*sin(PI*lift)+.7*peak-.112*dive;
  const fold=S(t,1430,1737);
  const wing=(S(t,37,440)-.28*peak)*(1-fold);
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
   g.scale(1-.69*fold,1-.64*fold);
   rig(g,t,wing,dive);
   g.restore();
   guest(g,6,fr,h,coast(t,1490,311,-.60));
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
   // The mast enters from below the crop. Its motion already reveals the
   // light. A second opacity ramp here adds a cold blend pass on entry.
   g.save();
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
 // Preserve the etched brass in its local coordinates at up to 8x.
 // Only the crystal, tassel and chain move relative to the housing.
 const lampParts={};
 function housing(g,name,x,y,w,h,paint){
  let part=lampParts[name];
  if(!part){
   part=document.createElement('canvas');
   const k=8;
   part.width=w*k;part.height=h*k;
   const ink=part.getContext('2d',{willReadFrequently:true});
   ink.lineJoin='round';ink.lineCap='round';
   ink.scale(k,k);ink.translate(-x,-y);
   const brass=grad(ink,-34,0,33,0,'#351328','#db976a','#502637','#ffdfa6','#653642','#e29f7c','#432036');
   paint(ink,brass);
   lampParts[name]=part;
  }
  g.drawImage(part,x,y,w,h);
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
  const pulse=.76+.2*cos(t*.007)+.04*cos(t*.025);
  glow(g,0,2,103,'#ef245f',pulse*.58);
  housing(g,'glass',-32,-94,64,141,(g,brass)=>{
   oval(g,0,-77,13,13,'#341222',4);
   oval(g,0,-77,13,13,brass,2);
   box(g,-3,-72,6,12,brass);
   // Rear wall and the convex glass. The crystal floats inside the cage.
   oval(g,0,38,30,7,'#572446');
   box(g,-29,-42,58,84,grad(g,-29,0,29,0,'#f1a3bba6','#6d285796','#210e3380','#6b1d55aa','#ffe5f485'));
   for(const side of [-1,1]){
    line(g,13*side,-41,13*side,41,'#381123c9',2.6);
    line(g,13*side,-41,13*side,41,'#fc898676',.63);
   }
  });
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
  housing(g,'frame',-35,-71,70,142,(g,brass)=>{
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
  });
  g.save();g.translate(0,68);
  g.rotate(sin(t*.0046+.2)*.25+bob.angle*.53);
  housing(g,'tassel',-7,-1,14,56,(g,brass)=>{
   for(let j=0;j<4;j++)oval(g,0,j*4+2,j%2?2.4:1.74,2,'#c8815d',1.06);
   box(g,-4,16,8,5,brass);
   fill(g,[-3,21,3,21,5,50,-5,50],brass);
   for(let j=0;j<7;j++)line(g,j-3,21,(j-3)*1.48,51+j%3,'#a05559',.6);
  });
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
  const figure=()=>{g.save();g.translate(x,y);g.rotate(-turn*.62);guest(g,7,fr,h,coast(t,1304,552,.67));g.restore()};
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
 // Cut from the wide ward to the window behind the chain. Preserve the
 // reversal of the bob at the leftmost point, then follow its crystal.
 function pendulum(g,ms){
  const t=1755.1+ms,bob=lampPosition(t),u=ms/188;
  const x=65+(bob.x-37)*1.13,y=129+(bob.y-77)*.48;
  glow(g,x,y,142,'#bf2261',.55);
  sleepLantern(g,t,{x,y,angle:bob.angle},3.61-.68*u,1);
 }
 return {draw,pendulum};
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
  // Each delivery reaches its final drawing at 5052–5064 ms. Allow
  // at least twelve complete 120 Hz samples before the 5166 ms fade.
  [[0,92,168,275,395,468,547,707,867],[0,105,195,267,318,360,405,461,526]],
  [[0,132,197,284,414,520,656,754,831],[0,60,139,223,291,356,412,462,517]],
  [[0,108,178,242,362,494,577,649,824],[0,104,187,247,304,362,427,481,524]],
  [[0,108,207,311,412,495,605,690,815],[0,82,152,230,295,350,409,466,518]],
  [[0,100,183,228,279,375,576,698,856],[0,91,158,222,276,331,383,448,514]],
  [[0,97,194,281,365,484,550,659,807],[0,99,172,236,291,346,408,472,526]],
  [[0,111,194,270,409,547,662,762,856],[0,78,164,235,294,343,408,464,518]],
  [[0,163,245,322,406,489,573,693,835],[0,88,150,213,277,354,419,478,526]]
 ];
 function plate(g,id,slot,x=0,y=0,w=512,h=256){
  const im=atlases[cinematicArt(id,'cut')];if(!im?.naturalWidth)return;
  const cell=im.naturalHeight/3;
  g.drawImage(im,3,slot*cell+3,im.naturalWidth-6,cell-6,x,y,w,h);
 }
 // Individual exposures, never a cross dissolve between two faces. The
 // actor turns, shifts their weight and changes expression in the art itself.
 function cel(g,id,type,ms){
  const keys=marks[id][type];
  const n=Math.max(0,keys.findLastIndex?keys.findLastIndex(k=>ms>=k):keys.filter(k=>ms>=k).length-1);
  const key=cinematicArt(id,type?'strike':'turn','h'+Math.floor(n/3));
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
  if(atlases[cinematicArt(id,'turn','h2')]?.naturalWidth)catchlight(s,id,ms);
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
 // Cut on an action, not on another head turn. When a detail belongs to
 // strike 1, register against that exact drawing, including both costumes.
 // The wide reveal keeps the same drawing until the next arm pose.
 function pickup(s,id,ms){
  const g=s.c,u=ms/188,q=1-(1-u)**2,arc=sin(PI*u);
  const light=(x,y,r,color,angle,a)=>{
   g.save();g.globalAlpha*=a*(config.steady?.28:1);
   sweep.flare(s,x,y,color,r,angle);g.restore();
  };
  const frame=(x,y,z)=>{
   g.translate(256,128);g.scale(z,z);g.translate(-x,-y);
   cel(g,id,1,0);
  };
  g.save();
  if(id===0){
   // Follow the painted cutting edge, respecting the upper eyelid.
   lens(g,1.85-.61*q,252,115,.024*(1-q));
   plate(g,0,0);
   g.beginPath();g.ellipse(252,120,54,22,-.33,0,2*PI);g.clip();
   light(212+81*u,134-31*u,21,'#7dbbff',-.37,.69*arc);
  }else if(id===1){
   lens(g,1.31-.23*q,296,28,.015*(1-q));
   plate(g,1,1);
   // Two separate red lenses catch a moving copper reflection.
   g.beginPath();g.moveTo(246,-1);g.lineTo(259,24);g.lineTo(331,11);g.lineTo(326,-1);
   g.moveTo(372,-1);g.lineTo(381,15);g.lineTo(439,42);g.lineTo(429,-1);g.clip();
   light(235+239*u,9+13*u,52,'#ffb143',-.88,arc*.95);
  }else if(id===2){
   // Finger rests on the near edge. The returning trace runs up the
   // glass, then cuts wide as the archivist pulls the record free.
   frame(371-42*q,200-28*q,2.53-.82*q);
   g.beginPath();g.moveTo(360,199);g.lineTo(386,162);g.lineTo(442,173);
   g.lineTo(402,220);g.lineTo(376,252);g.lineTo(323,252);g.clip();
   const x=362+27*q,y=200-35*q;
   light(x,y,22,'#82eaff',-.92,.82*arc);
   g.globalAlpha=.58*arc;g.strokeStyle='#eeffff';g.lineWidth=.81;
   g.beginPath();g.ellipse(360,199,3+26*u,2+14*u,-.82,0,PI*2);g.stroke();
  }else if(id===3){
   // The whistle and red signal are aligned in both plates.
   lens(g,1.72-.58*q,326,140,-.013*(1-q));plate(g,3,1);
   light(299+23*u,145+23*u,16,'#ffce79',-.32,arc*.91);
   light(457,105,41,'#ff4a24',-.1,arc*.62);
  }else if(id===4){
   frame(128+49*q,193-28*q,2.45-.80*q);
   // Glint on the folded binding, starting immediately below her fist.
   const x=139+73*q,y=194+28*q+18*q*q;
   light(x,y,18,'#fc2544',.32+.37*q,.78*arc);
  }else if(id===5){
   frame(241+18*q,71+27*q,2.35-.68*q);
   // These five bars are actually painted on the earpiece. Extra
   // segments inherit its tilt and the pulse travels from back to front.
   g.translate(242,76);g.rotate(-.245);
   g.globalCompositeOperation='lighter';
   for(let n=-2;n<=2;n++){
    const a=arc*(.5+.5*cos(10*u-n*.97));
    const h=4.5+(2-Math.abs(n))*3;
    g.globalAlpha=.69*a;g.fillStyle='#bcf923';
    g.fillRect(5*n-1.58,-h-5*a,3.16,h+5*a);
   }
  }else if(id===6){
   lens(g,1.32+.63*q,256,108,-.027*(1-q));plate(g,6,0);
   // The reflection opens out from the wing roots, leaving the small
   // airborne silhouette in the iris intact.
   for(const side of [-1,1])
    light(263+side*40*u,104-6*u-11*u*u,10,'#8fdcff',-side*(.23+.31*u),arc*.91);
   light(257,128,19,'#ffaf5c',-.16,arc*.56);
  }else{
   // Same bell, same pendulum phase, now crossing the hospital window.
   lens(g,1.14-.09*q,319,95);cel(g,7,1,0);
   SpaceCut.pendulum(g,ms);
  }
  g.restore();
  if(id===0||id===1||id===4||id===6)motes(s,id,4350+ms,.64);
 }
 function terminal(s,id,t){
  const g=s.c,ms=t-4350;
  if(ms<188)return pickup(s,id,ms);
  const timing=marks[id][1],k=clamp((ms-188)/682);
  const acc=ramp(ms-188,timing[2]*.69,timing[8]+28);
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
   // Her last cell exits along the lower edge. Carry that direction into
   // the opposing lineup, avoiding a backwards sweep over the approach.
   const carry=!into&&a.id===0;
   g.translate(800,h*(carry?.566:.5));
   if(carry&&s.s?.units?.[a.event?.actor]?.side)g.scale(-1,1);
   g.rotate(-.18+a.id*.027);
   if(config.steady)g.globalAlpha*=.18;
   g.globalCompositeOperation='lighter';g.scale(1,.042+sin(k*PI)*(carry?.13:.31));
   s.glow((carry?.5-k:k-.5)*1510,0,(carry?518:650)*k,col);
  }
  g.restore();
  if(!config.steady&&!into&&t>=5482){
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
 // When a still is unavailable keep the HD drawings and live environment.
 // If the connection was lost before all three reached us, keep the stage
 // performer in frame. The voice, hit timing and turn never restart.
 function alternate(s,id,t){
  const g=s.c,late=t>=4350,phase=late?ramp(t,4350,5220):ramp(t,600,2450);
  const shots=late?['strike','turn']:['turn','strike'];
  for(const tag of shots){
   const pick=Math.min(8,Math.floor(phase*9)),cell=Math.floor(pick/3);
   for(const index of [cell,(cell+1)%3,(cell+2)%3]){
    const im=atlases[cinematicArt(id,tag,'h'+index)];
    if(!im?.naturalWidth)continue;
    const h=im.naturalHeight/3;
    lens(g,1.06+.07*phase,260,120);
    g.drawImage(im,8,pick%3*h+4,im.naturalWidth-16,h-8,0,0,512,256);
    motes(s,id,t);return;
   }
  }
  const im=atlases[s.place];
  g.fillStyle='#132842';g.fillRect(0,0,512,256);
  if(im?.naturalWidth)g.drawImage(im,0,-16,512,288);
  colors(g,'#090d23',.51);
  s.glow(252,132,185,tints[id]);
  if(atlases[fighterArt(id)]?.naturalWidth||atlases[motionArt(id)]?.naturalWidth){
   s.sprite({id,x:265+16*phase,y:464,lift:0,h:419,dir:1,frame:-1,clock:t,ghost:true});
  }else{
   portraitSignal(g,id,256,110,59+5*phase,t);
  }
  motes(s,id,t);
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
  if(a.missingPlate&&(t<2450||t>=4350))alternate(s,id,t);
  else if(t<1005)opening(s,id,t);
  else if(t<1983)face(s,id,t);
  else if(t<2450)insert(s,id,t);
  else if(t<4350){
   if(typeof SpaceCut!=='undefined')SpaceCut.draw(s,id,t-2450);
   else {plate(g,id,1);motes(s,id,t)}
  }
  else terminal(s,id,t);
  g.restore();
  if(t<706)colors(g,'#070716',1-ramp(t,600,706));
  const fade=a.missingPlate?5127:5166;
  if(t>fade)colors(g,'#070716',ramp(t,fade,5220));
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
 // Absolute samples also drive the offline renderer. Only the resolved
 // sequence can enter here. Earlier saves and non-attacks keep one cue.
 function sequence(a){
  const beats=a.event.beats;
  if(!beats||beats.length<2||a.t<beats[0])return null;
  let index=0;
  while(index+1<beats.length&&a.t>=beats[index+1])index++;
  const last=beats.at(-1);
  return {index,last,age:a.t-beats[index],tail:a.t-last,final:index===beats.length-1};
 }
 // A short trail in the attacker's direction. Every exposed arc starts
 // on the near side of the target. Its leading edge leaves by the far
 // shoulder. The next strike reverses or changes plane.
 function streak(s,a,v,p,hit,j,t,front,final){
  const id=a.id,g=s.c;
  const shield=hit.broken,side=j%2?-1:1;
  const tint=shield?'#6ee5ff':tints[id];
  const core=shield?'#e3ffff':id===1||id===4||id===6?'#fff3c0':'#fffaff';
  const scale=v.h/360;
  const age=clamp(t/(shield?337:final?287:192));
  const punch=ease(t/94),fade=1-ramp(age,.18,1);
  const angle=[-.59,.13,-.31,-.06,-.39,.09,-.41,.38][id]*side+(j%3-1)*.093;
  const power=(final?1.26:a.basic?.83:1)*(shield?1.13:1);
  g.save();
  g.translate(...point(v,side>0?.506:.386));g.scale(p.dir*scale,scale);
  g.rotate(angle);
  if(!front){
   g.globalAlpha=fade*(config.steady?.37:.73);
   const x=(87+punch*147)*power,draw=side*35;
   if(id===1){
    s.bolt(-159,-draw,x+188,draw*2,tint,t,93+j);
    s.bolt(7,0,x*.78,-draw*1.91,'#ff6412',t,8+j);
   }else if(id===2){
    for(let k=-1;k<=1;k++){
     const px=x*.67+32*k,py=43*k;
     sail(g,-255,py*1.9,21,py,px,py,10,tint);
     g.save();g.translate(px,py);g.rotate(-.26+j*.23);
     g.fillStyle='#153b65';g.fillRect(-32,-15,64,30);g.strokeStyle=tint;g.lineWidth=3;g.strokeRect(-32,-15,64,30);
     for(let m=-1;m<=1;m++)line(g,-22,8*m,17+5*m,8*m,1.65,core);
     g.restore();
    }
   }else if(id===3||id===4){
    for(const step of [-1,1]){
     ribbon(g,-259,draw*step,1.13*x,-draw*step,step*(id===4?66:7),j+t*.017,14,tint);
     ribbon(g,-259,draw*step,1.13*x,-draw*step,step*(id===4?66:7),j+t*.017,2,core);
    }
   }else if(id===5||id===7){
    for(let k=0;k<3;k++){
     const r=(55+k*25+punch*85)*power;
     g.save();g.scale(id===5?.59:.92,1);g.rotate(side*(.53+punch*1.8));
     if(id===7){moon(g,r,tint);arc(g,0,0,r+5,-1.3,.76,2,core)}
     else ring(g,0,0,r,.96,0,k===1?7:2,k===1?tint:core);
     g.restore();
    }
   }else{
    const bend=side*(id===6?63:98);
    sail(g,-269,-bend*.37,28,bend*.65,x,-bend,55*power*fade,tint);
    sail(g,-263,-bend*.37,28,bend*.69,x,-bend,10*power*fade,core);
    sail(g,-226,bend*.4,47,bend*.88,x*.86,-bend*.6,4.6,tint);
   }
  }else{
   // The white edge is local to the contact, never a screen-wide flash.
   const edge=1-ramp(t,12,final?112:75);
   if(edge>0){
    g.globalAlpha=edge*(config.steady?.39:.96);
    sail(g,-102,-17,7,6,123*power,16,18*power,tint);
    diamond(g,-21,0,91*power,6*power,core);
    diamond(g,-21,0,4*power,48*power,core);
   }
   g.globalAlpha=fade*.92;
   for(let i=0;i<(shield?15:final?12:6);i++){
    const seed=86*j+17*i+id,u=noise(seed+9),theta=shield?i*2.4:(u-.5)*1.9;
    const flight=(21+ease(age)*(85+110*noise(seed+27)))*power;
    const x=cos(theta)*flight,y=sin(theta)*flight+98*age*age;
    if(!shield){
     blade(g,x,y,(8+23*u)*fade,theta+PI+.87*age,1.5+u*3,i%3?tint:core);
    }else{
     g.save();g.translate(x,y);g.rotate(theta+age*5);
     diamond(g,0,0,3+u*8,14+u*10,'#479ebdcc');
     line(g,0,-14-u*10,3+u*8,0,2,'#d4faff');g.restore();
    }
   }
  }
  g.restore();
 }
 function volley(s,a,poses,hits,q,front){
  const p=poses[a.event.actor];
  for(const fx of hits){
   if(!fx.hits?.length)continue;
   const v=poses[fx.i];
   for(let j=min(q.index,fx.hits.length-1);j>=0;j--){
    const hit=fx.hits[j],age=a.t-hit.at,last=j===fx.hits.length-1;
    if(age>820)break;
    if(age<(hit.broken?337:last?287:192))streak(s,a,v,p,hit,j,age,front,last);
    if(!front)continue;
    if(last){
     flares(s,a,poses,fx,age);
     const life=min(a.total-hit.at-24,a.ult?784:a.basic?478:586);
     // hit.shield is the defender's remaining barrier. fx.shield, in
     // contrast, denotes a support move that granted a new barrier.
     const {loss,blocked,broken}=hit;
     readout(s,v,{...fx,loss,blocked,broken},age,life);
    }else{
     // Short values drift away opposite the incoming edge. The previous
     // value has left the next one's baseline by the next contact.
     const gap=fx.hits[j+1].at-hit.at,life=min(gap+65,239);
     if(age>=life)continue;
     const t=age/life,scale=(s.small?1.25:1)*(1+.27*sin(PI*clamp(t*2.4)));
     const g=s.c,m=g.getTransform();
     const x0=v.x-v.dir*min(126,v.h*.33)*ease(t);
     const x=min((s.el.width-m.e)/m.a-82*scale,max(82*scale-m.e/m.a,x0));
     const y=max(s.h*.228,v.y-v.lift-v.h*.93)-t*73;
     g.save();g.translate(x,y);g.scale(scale,scale);g.transform(1,0,-.13,1,0,0);
     g.globalAlpha=1-ramp(t,.58,1);
     const label=hit.loss?String(hit.loss):'흡수 '+hit.blocked;
     const ink=hit.loss?fx.crit?'#ffb46f':'#fff1cc':'#99ebff';
     g.textAlign='center';g.font=hit.loss?'48px Anton':'800 27px Pretendard';
     g.lineJoin='round';g.strokeStyle='#0f0c21';g.lineWidth=8;g.strokeText(label,0,0);
     g.fillStyle=ink;g.fillText(label,0,0);
     if(hit.broken)caption(s,0,29,'보호막 파괴','#a3f5ff',21);
     g.restore();
    }
   }
  }
  if(!front)return;
  for(const fx of a.event.effects){
   if(fx.burn)readout(s,poses[fx.i],fx,a.t-a.total+385,385,-65);
   else if(fx.shield!==undefined)readout(s,poses[fx.i],fx,q.tail,min(622,a.total-q.last-16));
  }
 }
 function counter(s,a,targets,q){
  const g=s.c,age=q.age;
  const damage=targets.reduce((sum,f)=>sum+(f.hits||[]).reduce((n,h)=>n+(a.t>=h.at?h.loss:0),0),0);
  const left=s.s.units[a.event.actor].side===0;
  const size=s.small?1.52:clamp(s.h/760);
  const group=s.kind==='battle'&&(s.small||a.event.effects.length>2);
  const x=group?800:left?145*size:1600-145*size;
  const y=s.h*(group?(s.small?.191:.208):s.small?.282:.245);
  const fade=1-ramp(a.t,a.total-236,a.total-66);
  const pop=config.steady?1:1+(q.final?.23:.13)*sin(PI*clamp(age/104));
  g.save();g.translate(x,y);g.scale(size,size);g.globalAlpha=fade;
  g.transform(1,0,-.14,1,0,0);
  const col=q.final?'#ffc36a':'#f8faff';
  g.save();g.translate(-33,0);g.scale(pop,pop);
  g.textAlign='center';g.font='88px Anton';g.lineJoin='round';
  g.strokeStyle='#040a1b';g.lineWidth=10;g.strokeText(String(q.index+1),0,0);
  g.fillStyle=col;g.fillText(String(q.index+1),0,0);g.restore();
  caption(s,32,-6,'연타',col,30);
  const color=tints[a.id];sail(g,-100,11,-5,8,107,4,5.3,color);
  sail(g,-90,9,4,7,96,5,1.5,'#fff8e6');
  caption(s,0,42,'누적 피해 '+damage,'#fff',24);
  g.restore();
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
   g.globalAlpha=(config.steady?.21:.81)*phase;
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
  const note=fx.burn?'화상':fx.applied?fx.ailment:fx.resisted?'저항':fx.broken?'보호막 파괴':fx.blocked?'흡수 '+fx.blocked:heal?'보호막':'';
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
 return {behind,burst,signature,clean,finish,condition,response,sequence,volley,counter};
})();



;
'use strict';
// Optional warm-up for the first showcase or a loading screen. Never await
// from commit(), the turn timer or Direction.play(). A new action cancels
// the next rehearsal frame. No DOM attachment, storage, audio or input.
const ReelPrep=(()=>{
 const ready=new Set(),pending=new Set();
 const frame=()=>new Promise(resolve=>requestAnimationFrame(resolve));
 const poses=[3740,2501,2283,3319,2011,1060,2646,5804,4651,4050,665,860,2215,3197,5564,5755,5840,5917,5965];
 async function warm(s,id=s.s.units[s.s.actor].id){
  const key=motionArt(id)+'/'+s.el.width+'/'+s.el.height;
  if(ready.has(key)||pending.has(key)||typeof createImageBitmap!=='function')return false;
  const busy=()=>s.finished||s.playing||!s.h||document.hidden||!s.el.isConnected;
  if(busy())return false;
  pending.add(key);
  let cv;
  try{
   const keys=new Set([...stageKeys(s.s,s.place),...reelKeys(id)]);
   // Reuse only images belonging to this scene. Requests are scheduled by warmScene.
   if([...keys].some(k=>!atlases[k]?.src))return false;
   await Promise.all([...keys].map(k=>atlases[k].decode()));
   if(busy())return false;
   cv=document.createElement('canvas');
   cv.width=s.el.width;cv.height=s.el.height;
   const c=cv.getContext('2d',{alpha:false});
   c.imageSmoothingQuality='medium';
   const actor=s.s.actor,target=s.s.units.findIndex(u=>u.hp&&u.side!==s.s.units[actor].side);
   if(target<0)return false;
   const event={mode:'ult',actor,target,effects:[{i:target,loss:1,blocked:0}]};
   const a={id,total:7100,contact:5550,event,ult:true,basic:false,after:s.s};
   const scene=Object.assign(Object.create(s),{el:cv,c,playing:null});
   // Chaerin recovers on a different articulated pose after touchdown.
   // Exercise it first in the gallery, while the user is still browsing.
   const frames=id===6&&s.kind==='demo'?[6050,3954,...poses]:poses;
   for(const t of frames){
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
 return {warm,reset:()=>ready.clear()};
})();

;
'use strict';
// The native HUD and the stage use a single registration point under each
// character's feet. The two ranks trade breadth for height in portrait.
const Formation=(()=>{
 function slot(i,s,small=innerHeight>innerWidth,short=innerHeight<=730,H=1600*innerHeight/innerWidth){
  // CSS orientation:portrait includes square windows during a fold.
  small=small||H===1600;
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
   // On wide portrait screens a fixed world height used to place the
   // outer seat over the rear seat's HP bar and the turn portraits.
   y=small?[.605,short?.366:.398,Math.max(.559,(short?.366:.398)+Math.min(511/H,.159)+.064)][j]:[.711,.591,.734][j];
   h=small?Math.min([530,445,511][j],H*(j===1?.142:.159)):Math.min(382,H*.36)*[1,.85,1.02][j];
  }
  return {x:u.side?1-x:x,y,h:h*(u.id===1?.87:u.id===4?1.045:1),j,d};
 }
 return {slot};
})();

;
'use strict';
// Gate paints, never actions. Deadlines stay on the requested cadence even if
// the display clock is fractional or faster than the target. rAF is the ceiling.
const CombatPacing=(()=>{
 const state=new WeakMap();
 const target=()=>config.combatHz===60?60:120;
 function controls(){
  return '<section class="cadence" aria-label="전투 화면">'+
   '<div class="rateLine"><b>전투 프레임 상한</b><div class="rateOptions" role="group" aria-label="전투 프레임 상한">'+
    [60,120].map(f=>button('CombatPacing.choose('+f+')',f+' FPS','rate','data-hz="'+f+'" aria-pressed="'+(target()===f)+'"')).join('')+
   '</div></div><p>화면 주사율과 기기 성능에 따라 실제 표시 속도는 달라집니다.</p>'+
   '<label>전투 중 FPS 표시<input type="checkbox" '+(config.frameMeter?'checked':'')+' onchange="CombatPacing.meter(this.checked)"></label></section>';
 }
 function choose(rate){
  if(rate!==60&&rate!==120)return;
  setOpt('combatHz',rate);
  for(const b of document.querySelectorAll('.rateOptions [data-hz]'))b.setAttribute('aria-pressed',String(+b.dataset.hz===rate));
 }
 function meter(show){
  setOpt('frameMeter',!!show);
  if(!show)document.querySelectorAll('.frameMeter').forEach(n=>n.remove());
 }
 function allow(scene,now,action){
  if(scene.offlineRender)return true;
  const rate=target();
  let s=state.get(scene);
  if(!s){
   s={deadline:now,rate,last:now,action,stamp:0,count:0,base:0,node:null};
   state.set(scene,s);
  }
  const step=1000/rate;
  const inactive=now-s.last>250||now<s.last;
  if(inactive||rate!==s.rate||action!==s.action){
   s.deadline=now;s.stamp=s.base=s.count=0;
   s.rate=rate;s.action=action;
  }
  s.last=now;
  // A compositor timestamp may land a few tenths of a millisecond early.
  // Avoid a 120 -> 60 cadence collapse from rounded or fractional timestamps.
  if(now+.45<s.deadline)return false;
  s.deadline+=step*Math.max(1,1+Math.floor((now+.45-s.deadline)/step));
  return true;
 }
 function painted(scene,now){
  if(scene.offlineRender||!config.frameMeter)return;
  const s=state.get(scene);
  if(!s||!scene.el?.isConnected)return;
  if(!s.node?.isConnected){
   const n=document.createElement('span');
   n.className='frameMeter';n.setAttribute('aria-hidden','true');n.textContent='— FPS';
   scene.el.after(n);s.node=n;
  }
  const current=performance.now();
  if(!s.stamp||current-s.stamp>500){s.base=current;s.count=0}
  else s.count++;
  s.stamp=current;
  const elapsed=current-s.base;
  if(elapsed<650)return;
  // Report actual canvas draws, not rAF requests, configured Hz or GPU presents.
  s.node.textContent=Math.round(1000*s.count/elapsed)+' FPS';
  s.count=0;s.base=current;
 }
 return {allow,painted,controls,choose,meter,target};
})();

;
'use strict';
// Character animation cells are registered at ground contact, not the image centre.
const files=["seo","haeon","isol","dk","jaein","yeoul","chaerin","miryeong","move0","move1","move2","move3","move4","move5","move6","move7","cut0","cut1","cut2","cut3","cut4","cut5","cut6","cut7","roof","alley","bridge","express","station","ward","clinic","effects","run0","roofdance","rest0","rest1","rest2","rest3","rest4","rest5","rest6","rest7","mood0","mood1","mood2","mood3","mood4","mood5","mood6","mood7","turn0h0","turn0h1","turn0h2","strike0h0","strike0h1","strike0h2","turn1h0","turn1h1","turn1h2","strike1h0","strike1h1","strike1h2","turn2h0","turn2h1","turn2h2","strike2h0","strike2h1","strike2h2","turn3h0","turn3h1","turn3h2","strike3h0","strike3h1","strike3h2","turn4h0","turn4h1","turn4h2","strike4h0","strike4h1","strike4h2","turn5h0","turn5h1","turn5h2","strike5h0","strike5h1","strike5h2","turn6h0","turn6h1","turn6h2","strike6h0","strike6h1","strike6h2","turn7h0","turn7h1","turn7h2","strike7h0","strike7h1","strike7h2","lab","record","meeting","thaw","firstcall","restrain","pencil","handover","platformpair","intercom","quietcall","firstlight","snailparty","phonograph","overlook","pulsereverse","listenrain","interpose","nightcare","nameshift","lastwatch","returnempty","unsaid","partyRun0","partyMove0","partyCut0","partyTurn0h0","partyTurn0h1","partyTurn0h2","partyStrike0h0","partyStrike0h1","partyStrike0h2","partyMove1","partyCut1","partyTurn1h0","partyTurn1h1","partyTurn1h2","partyStrike1h0","partyStrike1h1","partyStrike1h2","partyMove2","partyCut2","partyTurn2h0","partyTurn2h1","partyTurn2h2","partyStrike2h0","partyStrike2h1","partyStrike2h2","partyMove3","partyCut3","partyTurn3h0","partyTurn3h1","partyTurn3h2","partyStrike3h0","partyStrike3h1","partyStrike3h2","partyMove4","partyCut4","partyTurn4h0","partyTurn4h1","partyTurn4h2","partyStrike4h0","partyStrike4h1","partyStrike4h2","partyMove5","partyCut5","partyTurn5h0","partyTurn5h1","partyTurn5h2","partyStrike5h0","partyStrike5h1","partyStrike5h2","partyMove6","partyCut6","partyTurn6h0","partyTurn6h1","partyTurn6h2","partyStrike6h0","partyStrike6h1","partyStrike6h2","partyMove7","partyCut7","partyTurn7h0","partyTurn7h1","partyTurn7h2","partyStrike7h0","partyStrike7h1","partyStrike7h2","metalType","testimony","surplus"];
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
 if(files.indexOf(key)<8||/^rest\d$/.test(key))img.onload=()=>{
  if(!img.naturalWidth||!img.naturalHeight)return;
  const cv=document.createElement('canvas');cv.height=480;cv.width=Math.round(480*img.width/img.height);
  const g=cv.getContext('2d');g.imageSmoothingQuality='high';g.drawImage(img,0,0,cv.width,cv.height);reduced[key]=cv;
 };
 if(files.indexOf(key)<8||['alley','roof','station'].includes(key))document.documentElement.style.setProperty('--'+key,'url("'+artKey(key)+'")');
}
function ensureArt(key,priority='auto'){
 const im=atlases[key];
 if(!im)return;
 if(im.src&&(!im.complete||im.naturalWidth)){
  if(!im.complete&&priority==='high'&&im.fetchPriority!=='high')im.fetchPriority='high';
  return;
 }
 im.requestedAt=performance.now();im.fetchPriority=priority;im.src=artKey(key);
}
// Snapshot the eight preferences at entry. Canvas rendering never reads storage.
let clothes=read('clothes',{})||{};
function chooseDress(id,value){
 const next={...(read('clothes',clothes)||{}),[id]:!!value};
 clothes=next;return save('clothes',next);
}
function refreshDress(){clothes=read('clothes',clothes)||{}}
function battleDress(id){return clothes[id]!==false}
function fighterArt(id){return battleDress(id)?'rest'+id:files[id]}
function motionArt(id){return (battleDress(id)?'partyMove':'move')+id}
function cinematicArt(id,tag,suffix=''){
 return (battleDress(id)?'party'+tag[0].toUpperCase()+tag.slice(1):tag)+id+suffix;
}
// Own decoded combat images only while their performers can appear.
// A CSS portrait and a canvas image may share a URL. Keep the URL stable
// for the browser cache and release just our image and mip references.
const loadedCuts=[];
let stageArt=new Set();
function freeArt(key){
 atlases[key]?.removeAttribute('src');
 delete reduced[key];
}
// The story backgrounds themselves are CSS layers. Use one replaceable
// preload slot so a full reading pass cannot pin every full-page CG.
let ahead;
function nextPrint(key){
 if(!key){ahead?.removeAttribute('src');ahead=null;return}
 if(!ahead){ahead=new Image();ahead.decoding='async';ahead.fetchPriority='low'}
 ahead.src=artKey(key);
}
function keepStage(next){
 // The joint pieces own separate canvases, independent of the image URLs.
 for(const [id] of people.entries())if(!next.has(fighterArt(id)))Acting.release(id);
 for(const key of stageArt){
  if(next.has(key))continue;
  freeArt(key);
 }
 stageArt=next;
}
function readyArt(name){
 if(name!=='story'&&ahead)nextPrint(null);
 if(name.startsWith('arena')){refreshDress();return}
 if(stageArt.size){
  keepStage(new Set());loadedCuts.length=0;
  ReelPrep.reset();
 }
}
function reelKeys(id){
 const gear=cinematicArt(id,'cut');
 return [gear,...['turn','strike'].flatMap(k=>[0,1,2].map(j=>cinematicArt(id,k,'h'+j))),...[['roof','bridge',cinematicArt(0,'run')],['roof'],['station','alley','roof',cinematicArt(0,'cut')],['express','station'],['bridge'],['station'],['roof'],['ward','clinic']][id]];
}
function retainCut(id,kind){
 const keys=reelKeys(id),idx=loadedCuts.findIndex(set=>set[0]===keys[0]);
 if(idx>=0)loadedCuts.splice(idx,1);
 loadedCuts.push(keys);
 // The skill theater changes pairs at a cut. In battle the next two actors
 // may alternate. Evict an outfit with precisely the keys it came in with.
 const limit=kind==='demo'||navigator.deviceMemory<=4?1:2;
 while(loadedCuts.length>limit)loadedCuts.shift();
}
function stageKeys(s,place){
 return [place,...new Set(s.units.flatMap(v=>[fighterArt(v.id),motionArt(v.id)]))];
}
function holdCast(s,place){
 keepStage(new Set([...stageKeys(s,place),...loadedCuts.flat()]));
}
function locationArt(s,kind){
 return kind==='field'?'alley':s.patrol?(s.level>=7?'station':s.level>=4?'roof':'alley'):'roof';
}
function warmScene(s,kind){
 const ids=[...new Set(s.units.map(v=>v.id))];
 ensureArt(locationArt(s,kind),'high');
 for(const id of ids){ensureArt(fighterArt(id),'high');ensureArt(motionArt(id))}
 // Limit the heavier full-screen sheets to the visible cast. Warm up the
 // current ultimate on entering the turn, before input is committed.
 const actor=s.units[s.actor]?.id;
 if(actor!=null&&(kind!=='battle'||s.units[s.actor].energy>=1)){
  retainCut(actor,kind);
  for(const k of reelKeys(actor))ensureArt(k,'low');
 }
 holdCast(s,locationArt(s,kind));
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
// On a slow connection the small portrait often arrives before either
// full figure. Keep the target identifiable at its actual stage position.
const badges={};
function portraitSignal(g,id,x,y,r,time){
 const special=battleDress(id),n=special?id:id%4,cols=special?4:2;
 const key=special?'partyRoster':id<4?'rosterAm':'rosterBm';
 if(!badges[key]&&typeof artPaths!=='undefined'&&artPaths[key]){
  const im=badges[key]=new Image();im.decoding='async';im.src=artPaths[key];
 }
 const im=badges[key],t=config.steady?0:time*.0018;
 g.save();g.translate(x,y);g.scale(r,r);g.lineWidth=.022;
 g.fillStyle='#0b1931';g.beginPath();g.arc(0,0,1,0,Math.PI*2);g.fill();
 g.save();g.clip();
 if(im?.naturalWidth){
  const d=im.naturalWidth/cols;
  g.drawImage(im,n%cols*d,Math.floor(n/cols)*d,d,d,-1,-1,2,2);
 }
 g.restore();g.strokeStyle='#b1daeb99';g.stroke();
 g.beginPath();g.arc(0,0,1.075,t,t+3.81);g.strokeStyle=tints[id];g.lineWidth=.034;g.stroke();
 g.restore();
 const size=Math.max(12,r*.34);
 g.save();g.font='780 '+size+'px Pretendard';g.textAlign='center';g.lineWidth=Math.max(2,size*.15);g.lineJoin='round';
 g.strokeStyle='#071329';g.fillStyle='#fff';g.strokeText(people[id].name,x,y+r*1.57);g.fillText(people[id].name,x,y+r*1.57);g.restore();
}
const lines=["다신… 그 이름 못 지워!","어라? 아직도 전원이 들어와?","이 빗소리… 누가 기억하죠?","승객 여러분, 종착역입니다!","이송 중지! 여기서 멈춰요!","잘 들어. 이게 네 목소리야.","시야 확보! 내가 먼저 내려갈게!","쉿… 이제 불을 끌 시간이에요."];
const battleCalls=[["거기예요!","길을 열게요!","지금이에요!"],["찌릿!","따끔할걸?","어라, 꺼졌네?"],["찾았어요.","하나 더 겹쳐요.","기억나요?"],["비켜요!","제 뒤로 오세요!","안전선 안으로!"],["거기까지!","이송은 보류해요!","한 발 물러서요!"],["들리지?","숨 한 번 고르고.","다시, 같이."],["나 먼저!","고도 올릴게!","꽉 잡아!"],["조용히.","꿈을 꿨나요?","눈 감아요."]];
const clamp=x=>Math.min(1,Math.max(0,x)),smooth=x=>clamp(x)**2*(3-2*clamp(x)),lerp=(a,b,t)=>a+(b-a)*t;
const ramp=(t,a,b)=>smooth((t-a)/(b-a));
const fract=n=>n-Math.floor(n),noise=n=>fract(Math.sin(n*184.17)*92345.63);
let show=null;
function drawableCel(im){return im.complete!==false&&im.naturalWidth}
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
 end(){this.finished=true;cancelAnimationFrame(this.raf);delete game.dataset.frames;game.classList.remove('loadingAction')}
 play(event,after,done){
  if(this.playing)return;
  const id=this.s.units[event.actor].id,ult=event.mode==='ult',basic=event.mode==='hit',skip=event.mode==='skip';
  const guard=event.mode==='guard';
  if(ult){retainCut(id,this.kind);holdCast(this.s,this.place)}
  const keys=Array.from(new Set([...stageKeys(this.s,this.place),...(ult?reelKeys(id):[])]));
  keys.forEach(k=>ensureArt(k,'high'));
  this.playing={event,id,after,done,ult,basic,guard,skip,keys,t:0,contact:skip?82:guard?232:ult?5550:basic?480:720,total:skip?840:guard?1050:ult?7100:basic?1190:1720};
  game.classList.add('rolling');this.last=performance.now();this.paused=false;
 }
 // An action is already final. Only its presentation can wait. An image
 // with complete=true may be a failed request, so check its dimensions too.
 waiting(a,now){
  const elapsed=now-(a.loadSince??=now);
  let pending=0,missing=0;
  for(const key of a.keys){
   const image=atlases[key];
   if(image?.complete&&image.naturalWidth)continue;
   missing++;
   if(!image)continue;
   if(image.complete&&elapsed<5500){
    a.retry??=new Set();
    if(!a.retry.has(key)){
     a.retry.add(key);
     ensureArt(key,'high');
     pending++;continue;
    }
   }
   if(!image.complete)pending++;
  }
  if(pending&&elapsed<6000){
   if(elapsed>=230&&(a.missing!==missing||elapsed-a.drawn>100)){
    a.drawn=elapsed;
    a.missing=missing;game.classList.add('loadingAction');
    game.dataset.frames='연출 준비 중　'+(a.keys.length-missing)+' / '+a.keys.length;
    if(this.h)this.draw(now,null);
   }
   return true;
  }
  a.ready=true;game.classList.remove('loadingAction');delete game.dataset.frames;
  if(a.ult&&missing&&!atlases[cinematicArt(a.id,'cut')]?.naturalWidth)a.missingPlate=true;
  return false;
 }
 frame(now){
  if(this.finished)return;
  this.raf=requestAnimationFrame(this.frame);
  // The callback's timestamp can precede play() on the same refresh.
  // Never move the presentation clock back behind the input event.
  if(now<this.last)return;
  const a=this.playing;
  if(this.paused||document.hidden||dialog.open&&this.kind==='field'){this.last=now;return}
  if(typeof CombatPacing!=='undefined'){
   if(!CombatPacing.allow(this,now,a))return;
  }else if(!a&&now-this.last<32)return;
  if(a&&!a.ready&&this.waiting(a,now)){this.last=now;return}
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
   // A sequence of 1000/120 ms ticks can otherwise reach 5549.99999999
   // on frame 666. Only snap rounding noise, never quantize the frame step.
   const before=a.t,elapsed=before+dt*(this.s.patrol&&this.speed===2?2:1);
   const ms=Math.round(elapsed);
   a.t=Math.abs(elapsed-ms)<.00001?ms:elapsed;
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
   if(!a.skip){
    // A frame at 2x can cross more than one cue. An area strike still
    // counts only once, regardless of the number of surviving targets.
    const beats=a.event.beats?.length?a.event.beats:[a.contact];
    for(let j=0;j<beats.length;j++)if(cue(beats[j])){
     if(a.guard)playFX('guard');
     else combatSound(a,true,side,j,beats.length,a.event.effects.some(f=>f.hits?.[j]?.broken));
     if(j===beats.length-1&&a.event.effects.some(f=>f.crit))playFX('crit',.85);
    }
   }
   if(cue(a.total-385)&&a.event.effects.some(f=>f.burn))playFX('tick',.8);
   if(a.t>=a.total){
    this.playing=null;this.s=a.after;game.classList.remove('rolling');a.done?.();return;
   }
  }
  if(a?.ult&&a.t>=600&&a.t<5220)this.film(a);
  else if(a?.skip||a?.guard)this.pass(now,a);
  else this.draw(now,a);
  if(typeof CombatPacing!=='undefined')CombatPacing.painted(this,now,a);
 }
 // World positions and sizes in a constant-width coordinate system.
 position(i){
  const u=this.s.units[i],D=this.kind==='battle',dir=u.side?-1:1;
  // The two-person theater has no back row. On a narrow cover display,
  // give the pair more of the vertical stage, keeping both feet above the deck.
  const tall=this.kind==='demo'?ramp(this.h,1790,2920):0;
  const shape=D?Formation.slot(i,this.s,this.small,this.el.clientHeight<=730,this.h):{
   x:u.side?.74:.26,y:.685-.046*tall,h:Math.min(this.h*.405,585+285*tall)*(u.id===1?.87:u.id===4?1.045:1)
  };
  return {x:shape.x*1600,y:shape.y*this.h,h:shape.h,id:u.id,dir,frame:-1,lift:0,alpha:1};
 }
 draw(now,a){
  const c=this.c,H=this.h,field=this.kind==='field',s=this.s;
  const poses=s.units.map((v,i)=>this.position(i));
  const real=a,clock=a?a.t-a.contact:0;
  const chain=clock>=0&&a&&Impact.sequence(a);
  if(a&&clock>=0){
   // Hold the accent pose, but keep debris, light and audio on the realtime
   // clock. Recover that time before the next turn opens.
   const hold=(a.ult?118:a.basic?42:69)*(a.event.effects.some(v=>v.crit)?1.15:1);
   const span=a.total-a.contact;
   const elapsed=chain?Math.max(0,chain.tail)*span/(a.total-chain.last):clock;
   const debt=Math.min(elapsed,hold)*(1-ramp(elapsed,hold,span-130));
   a={...a,t:(chain?a.contact+elapsed:a.t)-debt};
  }
  let zoom=1,focus=800,k=0,t=0,r=0,p,targets=[],strength=0,col;
  if(a){
   const {event:e,id,contact,total,ult,basic}=a;
   p=poses[e.actor];col=tints[id];t=a.t;r=t-contact;
   const d=p.dir,support=(id===3||id===5)&&!basic&&!ult,area=support||(!basic&&[2,3,5].includes(id))||ult&&id===7;
   const block=chain?real.t:t;
   k=ramp(block,0,270)*(1-ramp(block,total-375,total-30));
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
   if(chain)Acting.follow(p,size,real,chain);
   if(r>=0)for(const f of targets){
    const v=poses[f.i];
    if(chain&&f.hits?.length){
     Acting.recoil(v,d,real,f,strength);
     continue;
    }
    Acting.knock(v,d,r,total-contact,strength,f.loss);
    if(f.hits?.length)v.shieldLeft=f.hits.at(-1).shield;
    if(!a.after.units[f.i].hp)v.alpha=1-ramp(r,160,total-contact-60);
   }
   poses.forEach((v,i)=>{
    if(!field&&i!==e.actor&&!e.effects.some(f=>f.i===i))v.alpha=1-k*(area?.65:.93);
   });
   const impulse=chain?chain.age:r;
   const kick=config.steady?0:strength*(chain&&!chain.final?.011:.035)*ramp(impulse,chain?0:-60,38)*(1-ramp(impulse,38,chain&&!chain.final?108:240));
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
  const shock=chain?chain.age:clock,light=chain&&!chain.final;
  const shake=!config.steady&&clock>=0&&a&&hurt?Math.exp(-shock/(light?41:125))*strength*(light?3.1:heavy?13:9):0;
  c.save();c.translate(800+Math.sin(shock*.119)*shake,H*.565+Math.cos(shock*.153)*shake*.54);c.scale(zoom,zoom);c.translate(-focus,-H*.565);
  this.backdrop(now,field,zoom,k);
  const struck=chain?targets.filter(f=>f.hits?.[chain.index]):targets;
  if(a&&hurt&&!light)Impact.behind(this,real,poses,struck,shock);
  if(chain)Impact.volley(this,real,poses,targets,chain,false);
  const order=poses.map((_,i)=>i).sort((i,j)=>poses[i].y-poses[j].y);
  if(a)order.push(...order.splice(order.indexOf(a.event.actor),1));
  poses.forEach(v=>v.clock=now);
  for(const i of order){
   const v=poses[i],u=s.units[i];
   if(!u.hp)continue;
   const active=(!a&&s.result===null&&i===s.actor),targeted=!a&&$('#f'+i)?.classList.contains('marked');
   
   c.save();c.globalAlpha=v.alpha;
   this.shadow(v,active,targeted,now);
   if(v.trail){
    for(const ghost of v.trail){
     c.globalAlpha=v.alpha*ghost.opacity;
     this.sprite(ghost);
    }
    c.globalAlpha=v.alpha;
   }
   if(a&&i===a.event.actor&&v.frame===1){
    const trail=v.dir*v.h*(r>0?-.135:.18);
    for(let j=3;j>0;j--){
     c.globalAlpha=(r>0?.122:.222)/j;
     this.sprite({...v,x:v.x-trail*j,lift:v.lift*(1-.17*j),ghost:true});
    }
    c.globalAlpha=v.alpha;
   }
   this.sprite(v);
   if(v.shieldLeft??u.shield)this.shield(v,now,.33);
   if(!a&&v.id===2)this.orbit(v,now,.29);
   if(!a)Impact.condition(this,v,u,now);
   c.restore();
  }
  if(field)this.tether?.(now,a,poses);
  if(a){
   Acting.approachFX(this,p,chain?real:a,poses,struck,chain);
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
      if(light)continue;
      if(a.id===5)Impact.clean(this,v,shock);
      this.shield(v,now,1-ramp(shock,310,670));
     }else{
      if(chain&&(light||!fx.hits?.[chain.index]))continue;
      const q=shock/(a.ult?1.32:1);
      if(q<790){
       c.save();
       c.globalAlpha=1-.81*ramp(q,28,90)*(1-ramp(q,130,208));
       this.burst(v,q,p.dir,a.id,strength*(fx.crit?1.16:1),a.ult);
       c.restore();
      }
     }
    }
   }
   if(chain)Impact.volley(this,real,poses,targets,chain,true);
   else Impact.finish(this,real,poses,targets,clock);
  }
  c.restore();
  if(a){
   if(a.ult)Reel.edge(this,real);
   this.bars(a,k);
   if(chain)Impact.counter(this,real,targets,chain);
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
  const c=this.c,id=v.id,special=battleDress(id);
  // A PNG header can expose naturalWidth before drawImage can paint.
  // Splitting that blank frame would cache an invisible rig for the turn.
  const moving=atlases[motionArt(id)],standing=atlases[fighterArt(id)];
  const fr=drawableCel(moving)?(v.frame<0&&!drawableCel(standing)?0:v.frame):-1;
  const idle=special?Acting.offset(id):null;
  const pose=special&&fr>=0?Acting.attackOffset(id,fr):null;
  const im=fr<0?standing:moving;
  if(!drawableCel(im)){
   if(!v.ghost&&(im.complete||performance.now()-(im.requestedAt||0)>160))
    portraitSignal(c,id,v.x,v.y-v.lift-v.h*.53,Math.min(93,v.h*.22),v.clock||0);
   return;
  }
  const low=fr<0&&v.h*this.el.width/1600<435&&reduced[fighterArt(id)];
  let crop=fr<0?[0,0,low?low.width:im.naturalWidth,low?low.height:im.naturalHeight]:pose?.crop||cels[id][fr];
  // Keep the red baton and rear boot on their own exposure in the sheet.
  if(!special&&id===3&&fr===0)crop=[0,5,462,454];
  const h=v.h*(fr<0?idle?.scale??1:pose?.scale??[[.74,.72,.62,1,.78,.82],[.8,.84,.83,1,.84,.88],[.86,.9,.95,1,.92,.91],[.89,.88,.8,1.13,1,.94],[.77,.80,.71,1.02,1,.75],[.70,.81,.78,1.02,1,.74],[.74,.75,.76,1,.81,.88],[.74,.81,.835,1.02,.95,.88]][id][fr]);
  const w=h*crop[2]/crop[3];
  c.save();c.translate(v.x,v.y-v.lift);c.scale(v.dir*(fr<0?idle?.direction??1:1),1);
  const dx=-w*(fr>=0?pose?.anchor??.5:idle?.anchor??[.564,.518,.562,.554,.406,.512,.585,.607][id]);
  const floor=fr<0?idle?.floor??[.005,.013,.006,.006,.004,.003,.005,.006][id]:pose?.floor??[[15,14,19,16,11,12],[5,8,10,7,12,8],[11,14,10,8,9,10],[0,5,7,10,8,20],[4,4,4,4,4,4],[4,4,4,4,4,4],[4,44,4,4,4,5],[4,4,4,4,4,4]][id][fr]/crop[3];
  const layer=mirror=>{
   c.save();c.rotate(v.angle||0);c.translate(0,h*floor);
   if(!special&&id===3&&fr===3){
    c.beginPath();c.moveTo(dx,-h*.966);c.lineTo(dx+w*.343,-h*.966);
    c.lineTo(dx+w*.343,-h);c.lineTo(dx+w,-h);c.lineTo(dx+w,0);c.lineTo(dx,0);
    c.closePath();c.clip();
   }
   if(!mirror&&fr<0&&v.clock!=null)Acting.idle(this,v,im,w,h,dx);
   else if((special||!mirror||id>=6)&&fr>=0&&v.elbow!=null)Acting.strike(c,v,im,crop,w,h,dx);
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
// The square crops use the same 512 × 768 registration as the combat rig.
// Both sets of small portraits use separate, prefiltered atlases. Only a
// full figure or visible combatant needs to request a full-size painting.
const Looks=(()=>{
 const badgeCrops=[
  [241,8,171], [220,9,176], [211,18,178], [203,2,169],
  [190,0,159], [211,3,168], [223,1,170], [216,13,169]
 ];
 const framing=badgeCrops.map(([x,y,side],id)=>[
  '--wear:var(--look-art'+id+')',
  '--wear-x:'+id%4*100/3+'%',
  '--wear-y:'+Math.floor(id/4)*100+'%',
  '--wear-center:'+(-(x+side/2)/512*100)+'%'
 ].join(';'));
 const ready=new Set();
 function install(id){
  if(ready.has(id))return;
  document.documentElement.style.setProperty('--look-art'+id,'url("'+artKey('rest'+id)+'")');
  ready.add(id);
 }
 function render(id,kind){
  const dress=battleDress(id);
  if(dress&&kind.startsWith('unit'))install(id);
  return '<i class="'+kind+(dress?' specialLook':'')+'" data-look="'+id+
   '" style="'+framing[id]+'" aria-hidden="true"></i>';
 }
 const face=(id,small=false)=>render(id,'face f'+id+(small?' pt-face':''));
 const unit=id=>render(id,'unit u'+id);
 function picker(id){
  const selected=battleDress(id);
  const buttons=['현장복','특별 의상'].map((label,k)=>
   button('Looks.wear('+id+','+!!k+')',label,'lookChoice',
    'type="button" data-special="'+!!k+'" aria-pressed="'+(selected===!!k)+'"')
  ).join('');
  return '<div class="lookPicker" data-wardrobe="'+id+'" role="group" aria-label="'+people[id].name+
    ' 전투 복장. 능력치 변화 없음" title="전투에 입을 의상입니다. 능력치는 바뀌지 않습니다.">'+buttons+
    '<span role="status" class="lookStatus"></span></div>';
 }
 function wear(id,dress){
  if(!Number.isInteger(id)||!framing[id]||typeof dress!=='boolean')return;
  const saved=chooseDress(id,dress);
  if(dress)install(id);
  // Patch both lineups behind the dialog without resetting the selected
  // seat, keyboard focus, skill page, equipment draft or scroll position.
  for(const cell of document.querySelectorAll('[data-look="'+id+'"]'))
   cell.classList.toggle('specialLook',dress);
  for(const group of document.querySelectorAll('[data-wardrobe="'+id+'"]')){
   for(const b of group.querySelectorAll('button[data-special]'))
    b.setAttribute('aria-pressed',String(b.dataset.special===String(dress)));
   group.querySelector('.lookStatus').textContent=saved?'':'이 기기에 의상을 저장하지 못했습니다.';
  }
 }
 return {face,unit,picker,wear};
})();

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
 function release(){
  if(cache)for(const p of Object.values(cache.parts))if(p?.cv)p.cv.width=1;
  cache=null;
 }
 function build(im,id){
  release();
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
 return {paint,release};
})();


;
'use strict';
// A keepsake is a preferred portrait for the title screen. Neither the archival
// outfit nor the order of visits changes the combat roster or the story.
const Keepsake=(()=>{
 const code=['SEOHA','HAEON','ISOL','DOGYEONG','JAEIN','YEOUL','CHAERIN','MIRYEONG'];
 const fabrics=['비가 갠 뒤','공구함 소풍','유리창의 붓꽃','자정의 호각','2분 빠른 시계','뒷면의 마지막 곡','푸른 시간','잠을 묶는 매듭'];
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
  ['제 시계가 2분 빠르다고요?','알아요. 제가 일찍 도착하려고요. 먼저 와서 기다리는 건 벌점이 없거든요.','고장 난 줄 알고 맞추셨어요? ……곤란하네.','네, 그냥 둬요. 늦은 사람한테 핑계가 하나쯤 있어도 괜찮겠죠.'],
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
  const targetHeight=()=>Math.min(1536,Math.ceil(el.clientHeight*devicePixelRatio/3)*3);
  function render(t,resized=false){
   if(stop||!el.isConnected)return;
   if(!ticked||!still)handle=requestAnimationFrame(render);
   if(im.complete&&!im.naturalWidth&&++count>2&&!failed){
    failed=true;el.closest('button')?.classList.add('inkError');return;
   }
   // WebP dimensions can be available after just the header. Do not cache a
   // transparent first pose or put a reduced-motion portrait to sleep then.
   if(!im.complete||!im.naturalWidth||document.hidden||!resized&&(t-then<32||ticked&&dialog.open))return;
   then=t;
   const h=targetHeight();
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
  // A still portrait sleeps after its first paint. Keep the same expression
  // on fold/unfold and redraw at the new pixel size without resuming motion.
  function fitStill(){
   if(ticked&&el.height!==targetHeight())render(performance.now(),true);
  }
  const observer=still&&typeof ResizeObserver!=='undefined'?new ResizeObserver(fitStill):null;
  if(still){
   observer?.observe(el);
   window.addEventListener('resize',fitStill);
   document.addEventListener('visibilitychange',fitStill);
  }
  const prev=cleanup;
  cleanup=()=>{
   stop=true;cancelAnimationFrame(handle);observer?.disconnect();
   if(still){window.removeEventListener('resize',fitStill);document.removeEventListener('visibilitychange',fitStill)}
   el.width=1;el.height=1;freeArt(key);if(off)LoungeMotion.release();else Acting.release(id);prev();
  };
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
  const ok=chooseDress(member,v);open(member,v);
  if(!ok)$('#libraryAck').textContent='이 기기에 의상을 저장할 공간이 부족합니다.';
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
    <div id="libraryAck" aria-live="polite">전투 의상　${casual?fabrics[id]:'현장복'} · 능력치 변화 없음</div>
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
 popup('전투와 이야기 의상',
  '<p>기억보관소에서 고른 옷을 전투와 궁극기 연출에 입습니다. 대화 장면에서는 어떤 옷을 입을까요?</p>'+
  '<div class="suitPref">'+['장면에 맞춰 입기','보관소에서 고른 차림'].map((s,i)=>button("setOpt(\'useClothes\',"+!!i+");wardrobeHelp("+id+")",(use===!!i?icon('check'):'')+s,'btn '+(use===!!i?'primary':''),'aria-pressed="'+(use===!!i)+'"')).join('')+'</div>'+
  '<div class="suitRoster">'+list+'</div><p>의상은 능력치에 영향을 주지 않습니다. 이야기 삽화의 복장은 장면마다 정해져 있습니다. 타이틀 지정은 따로 저장됩니다.</p>'+button('dialog.close()',people[id].name+'에게 돌아가기','btn'));
}
function storyUnit(id,chapter=story.chapter){
 const night=config.useClothes?read('clothes',{})?.[id]!==false:chapter>=10;
 if(!night)return unit(id);
 return `<i class="unit rest r${id}" style="background-image:url('${artKey('rest'+id)}')"></i>`;
}
const Album=(()=>{
 // key, episode, first occurrence, print caption, left and right actors' focus
 const cells=[
  ['thaw',0,'ep0_0','가장 먼저 녹은 것',60,60],
  ['firstcall',0,'carbon','여섯 개의 서명',33,67],
  ['meeting',1,'cups','인쇄소 처마 아래',23,79],
  ['interpose',1,'ep1_7','일곱 번째',19,84],
  ['restrain',1,'shut','문이 닫히기 전에',26,74],
  ['nightcare',2,'door','차가운 손',19,78],
  ['lab',2,'aside10','두 번의 신호',26,80],
  ['pencil',2,'dilemma','소리가 멎은 자리',30,71],
  ['metalType',3,'nighttime','윤서하 님',29,72],
  ['record',3,'holdOn','복사지 없는 종이',29,72],
  ['handover',4,'early','두 손으로요',26,74],
  ['nameshift',4,'arrange','한 사람의 자리',55,55],
  ['lastwatch',5,'floorTiles','빌려준 어깨',33,59],
  ['returnempty',5,'hush','두 장의 봉투',20,76],
  ['unsaid',5,'blank','정확히 해요',50,50],
  ['testimony',6,'replacement','기록에 없는 시간',25,73],
  ['surplus',6,'surplus','상층 관람석',44,44],
  ['platformpair',7,'cough','여섯 초의 시차',23,75],
  ['intercom',7,'glass','수화기 하나씩',24,73],
  ['quietcall',8,'quiet','커피가 끓는 소리',27,76],
  ['firstlight',9,'bench','외상으로 끊은 표',28,68],
  ['snailparty',10,'revealParty','삼 번 선수, 출발',27,68],
  ['phonograph',10,'table','홈마다 숨소리',23,77],
  ['overlook',11,'pendulum','계단 아래 두 칸',26,76],
  ['pulsereverse',11,'recordDream','진자등',47,60],
  ['listenrain',11,'extinguished','제 맥박이에요',28,73]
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
 const leftSide=['meeting','record','metalType','nightcare','testimony','returnempty'].includes(setting)?who===0:
  setting==='interpose'?who===3:setting==='lastwatch'?who===1:
  setting==='lab'||setting==='pencil'?who===1||who==='공방 문간':
  setting==='restrain'?who!==4&&who!=='강재인':
  setting==='handover'?who!==4:setting==='platformpair'?who===5:
  setting==='firstlight'||setting==='intercom'?who!==3:setting==='quietcall'?who!==5:
  setting==='phonograph'?who!==5:setting==='snailparty'?who===0||who===2:who!==6;
 let focus=setting==='pulsereverse'&&['consent','consent2','lampNow','lampBeat','thankHand','thankSlow'].includes(key)?65:setting==='firstcall'?({3:13,2:85,0:67,1:37}[who]??50):leftSide?left:right;
 if(back.dataset.print!==setting||!back.style.getPropertyValue('--print')){
  back.style.setProperty('--print',"url('"+artKey(setting)+"')");
  back.dataset.print=setting;
 }
 // A short rack out shows the two hands, ticket or lantern before returning
 // to the speaker. A tight crop would hide the story prop on tall phones.
 if(setting==='nightcare'&&who===1)focus=50;
 if(setting==='interpose'&&who===0)focus=50;
 let widen=['ep0_0','carbon','cups','ep1_7','hold','sign','door','asked','firstAid','firstBreath','nighttime','typeReturn','arrange','rollcall','rollcall2','rollcall3','floorTiles','hush','fold','replacement','scan','counter','early','freeHands','glass','plan','punch','bench','revealParty','table','hook','extinguished','reverseSheet','another'].includes(key);
 if(setting==='pulsereverse'&&['consent','consent2','lampNow','lampBeat','thankHand','thankSlow'].includes(key))widen=true;
 if(widen)focus=({nightcare:50,metalType:62,nameshift:33,returnempty:52,testimony:74,thaw:34,pulsereverse:71,snailparty:54,firstcall:53,pencil:60,overlook:32,listenrain:38})[setting]??50;
 if(setting==='snailparty'&&!widen)focus=({1:60,3:91,0:11,'차이솔의 필담':31})[who]??59;
 back.classList.toggle('widePlate',widen);
 back.classList.toggle('fullParty',widen&&['firstcall','snailparty'].includes(setting));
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
// A fact is visible only once its exact line has been read on this path.
// Names, roles, introduction key, assignment, short name, freeze period.
const dossierCast=[
 ["윤서하","응급기록사","ep0_2","제07 회수반","서하","전쟁 이전"],
 ["문해온","전력 기술자","ep0_5","제07 회수반","해온","전후 재건"],
 ["차이솔","기억 감정사","ep0_5","제07 회수반","이솔","의체 시대"],
 ["백도경","운행원","ep0_5","제07 회수반","도경","멸망 직전"],
 ["강재인","이송반장","shut","제09 회수반","재인",""],
 ["한여울","음향 복원사","headset","소리 기록실","여울",""],
 ["유채린","활강 구조사","runway","옥상 구조대","채린",""],
 ["류미령","수면 기록관","recordDream","수면 기록실","미령",""],
 ["선우","을지 인쇄소","ep1_6","04–071","선우",""],
 ["송정원","역무원","stationName","유실물 창구","정원",""],
 ["관리국","회수 명령","ep0_1","제4격리동","관리국",""],
 ["복원소","이송 목적지","ep0_7","관리국","복원소",""],
 ["관람석","관찰 기록","surplus","상층","관람석",""]
];
// Evidence key, subject, other person, kind, editorial reading of the evidence.
const dossierLinks=[
 ["ep0_2",10,0,"배치","종로 응급센터에서 일하던 서하가 결원 한 자리를 채운다."],
 ["shoes",1,0,"인계","해온은 전임자의 신발부터 챙긴다."],
 ["cable",1,0,"시차","서하가 정전으로 집에 못 간 종로에 해온이 전기를 다시 넣었다. 전쟁이 끝나고 아홉 해쯤 뒤다."],
 ["cable2",2,0,"시차","이솔이 기억하는 종로에는 의체 공장이 있었다."],
 ["ep0_7",10,11,"명령","현장 수정을 먼저 시도하고, 어려우면 살아 있는 채로 복원소에 보낸다."],
 ["quota",10,0,"명령","복원이 불가능할 때만 폐기가 허가된다. 임의로 폐기하면 반 전체가 책임진다."],
 ["ep0_9",3,0,"약속","첫 출동인 서하에게 도경은 자기 뒤에 서 있으라고 한다."],
 ["reading",3,10,"서명","같은 처리 번호에 도경의 서명이 여섯 번 있다."],
 ["ep1_6",8,0,"통성명","혼선이 오기 전에 스스로 선우라고 이름을 밝힌다."],
 ["school",8,2,"감정","아이를 데리러 가는 기억과 엄마를 기다리는 기억이 겹쳐 있다. 이솔은 손목의 중첩을 세고 있다."],
 ["ticket",3,8,"신청","도경이 폐기를 신청했다. 허가 칸은 비어 있다."],
 ["ep1_7",3,0,"대립","도경은 선우를 지금 죽이려 한다. 서하는 선우 앞을 막는다."],
 ["six",3,11,"증언","도경은 여섯 번 이송했고 여섯 번째에 자기 목소리로 살려 달라는 말을 들었다고 증언한다."],
 ["none",8,3,"호소","선우는 지금도 살려 달라고 말하는 중이라고 도경에게 답한다."],
 ["line",10,8,"명령","폐기 사유가 부족하다는 판정과 함께 복원소로 보내라는 지시가 떨어진다."],
 ["shut",4,8,"인계","재인이 이송 명령을 받아 승강기 앞에 선다."],
 ["proof",4,0,"대립","서하는 먼저 응급 처치를 하려 한다. 재인은 복원소까지 생존시켜야 한다."],
 ["rules",4,11,"조건","팔찌가 제 박동을 다섯 번 감지하면 이송이 멈춘다."],
 ["ep1_10",1,0,"박동","해온이 무전으로 박자를 세어 서하의 시간을 번다."],
 ["ep1_10b",3,0,"방송","도경이 안내를 길게 끌어 승강기 문을 붙든다."],
 ["copy",10,0,"책임","다섯 번의 박동이 이어졌다. 윤서하가 사흘 동안의 수정 책임자로 등록된다."],
 ["night",10,8,"실험","다음 기억 중첩 실험은 여전히 대기 중이다."],
 ["firstBreath3",8,0,"치료","선우가 알아차린 건 서하의 손이 자기 손보다 차갑다는 사실이다."],
 ["recognise",8,1,"약속","선우는 두 번 두드리라는 약속과 그 약속을 한 기술자를 기억한다."],
 ["answer",8,1,"질문","두 번 두드렸는데 지난번엔 왜 멈추지 않았는지 묻는다."],
 ["reportPress",10,1,"결과","관리국은 해온이 고친 손을 근거로 다음에 겹칠 사람 수를 늘렸다."],
 ["stack",2,8,"감정","이솔이 구별해 낸 기억은 여든일곱 명분이다."],
 ["ep2_7",3,0,"증언","도경이 서하에게 복원소에서 겪은 일을 처음 설명한다."],
 ["hardStop2",3,11,"증언","도경은 돌아가려 했을 때 자기 다리가 먼저 방향을 바꿨다고 한다."],
 ["thread",11,8,"기한","신체 반응은 돌아왔다. 수정 완료를 보내면 곧바로 다음 실험으로 넘긴다."],
 ["permission",0,8,"유예","서하는 완료 도장을 찍지 않고 남은 시간 동안 기억을 나누려고 한다."],
 ["tryTap",1,8,"약속","이번에는 두 번 두드리자 해온이 손을 뗀다."],
 ["mute",2,10,"단절","이솔은 지시를 받는 귀의 수신등을 끈다."],
 ["pencil",2,0,"기록","투입한 수와 지금 따로 불러낼 수 있는 수를 구분해 적으라는 양식이다."],
 ["paperA",10,0,"보고","서하가 적은 87은 다음 실험의 시작 인원으로 채택된다."],
 ["paperB",10,0,"보고","서하가 비워 둔 칸을 채우기 위해 관찰 인력이 더 배정된다."],
 ["typesetter",8,0,"직업","선우가 문선공 시절을 이야기한다. 활자를 골라 글을 짜는 일이다."],
 ["endingType",8,0,"활자","선우가 서하의 손등에 ‘님’ 자까지 찍어 준다."],
 ["ep3_4",8,0,"기억","선우는 서하가 옆에 앉아 벗던 젖은 신발을 기억한다."],
 ["ep3_4b",8,0,"기억","선우는 서하가 가려 준 불빛이 손가락 사이로 새던 것을 기억한다."],
 ["truth",8,1,"혼선","선우가 해온을 자기 딸로 여겼다. 실제 딸이 있었는지는 알 수 없다."],
 ["isolate",2,8,"분리","이솔이 입 모양과 파형을 맞춰 열두 목소리를 나눈다."],
 ["wake",2,1,"의문","이솔은 수신을 껐는데도 소리가 들린다고 해온에게 적어 보인다."],
 ["lastCall",0,8,"가족","서하는 어머니가 마지막에 남긴 말이 서로 반대되는 두 가지로 기억난다고 털어놓는다."],
 ["note",8,0,"쪽지","선우가 아침에 자기 이름을 두 번 불러 달라는 글을 남긴다."],
 ["cupBack",8,0,"교대","컵 밑에 남긴 야간 메모를 선우가 직접 읽는다."],
 ["cuffBack",4,0,"교대","재인이 메모를 읽고 복도 수신등을 가린다."],
 ["noNote",8,0,"교대","새벽에 선우가 찾던 구두 한 짝이 침대 밑에 누워 있다."],
 ["present",8,0,"호명","서하가 두 번째로 이름을 부르자 선우가 대답한다."],
 ["freeHands",8,4,"기지","선우가 더운 물을 권하자 재인은 두 손으로 컵을 받기 위해 이송 띠를 푼다."],
 ["witnessA",4,0,"보고","재인은 다음 실험에 이미 여든일곱 명분을 준비했다고 전한다."],
 ["witnessB",4,0,"보고","재인은 비어 있는 인원 칸 때문에 직접 세러 왔다고 한다."],
 ["arrange",8,0,"혼선","선우는 말을 거는 기억마다 종이컵으로 자리를 만든다."],
 ["byDay",2,8,"붕괴","어제까지 열둘이었던 목소리를 오늘은 하나도 끝까지 분리할 수 없다."],
 ["sixPhotos",1,8,"기록","이전 수리 기록에는 손 사진만 여섯 장 남았다. 이름을 말하는 목소리는 없다."],
 ["unclaimed",0,8,"빈자리","마지막 남은 컵에 서하가 선우라고 적는다."],
 ["separate3",8,1,"부탁","선우가 해온에게 한 번만이라도 혼자 생각하고 싶다고 말한다."],
 ["fileClock",10,4,"인계","아침 다섯 시 십 분 인계를 앞두고 제09반이 도착한다."],
 ["enough2",0,1,"기한","다시 사흘을 얻는다면 어쩔 거냐는 해온의 질문에 서하는 답하지 못한다."],
 ["paper3",8,1,"내일","선우는 내일 다시 일하러 갈 수 있는지 묻는다."],
 ["please",1,0,"부재","해온이 서하에게 아래층에서 갈색 종이봉투를 가져와 달라고 한다."],
 ["hush",0,8,"귀환","4시 47분. 아래층에서 돌아왔을 때 복도까지 들리던 목소리가 멎었다."],
 ["confess",1,8,"고백","해온이 자신이 선우를 죽였다고 서하에게 고백한다."],
 ["askDeath3",1,0,"고백","선우가 죽여 달라는 말을 한 적은 없었다고 해온이 답한다."],
 ["handOpen",0,1,"미확인","두 번 두드렸는지에 대해 해온은 대답하지 않았다."],
 ["noStamp",1,4,"책임","재인이 승인을 묻자 해온은 허가 없이 혼자 한 일이라고 밝힌다."],
 ["when2",1,0,"증언","해온은 봉투를 가져오라고 했을 때 이미 마음먹었다고 말한다."],
 ["whyKill3",1,0,"증언","해온은 아침에 다시 기사님이라 불리면 또 고쳐 줄 것 같았다고 한다."],
 ["room2",3,0,"증언","도경은 인계 차량의 문을 열어 두고 아무도 오지 않기를 기다렸다고 말한다."],
 ["wroteWords",0,1,"진술","서하가 해온의 말을 인용하고 자신은 자리에 없었다고 적었다."],
 ["wroteActions",0,1,"진술","서하가 직접 본 사실과 자리를 비운 시간만 적었다."],
 ["stampA",10,1,"관찰","해온과 서하의 대화가 우선 수집 대상으로 묶인다."],
 ["stampB",10,0,"관찰","책임자가 없었던 십이 분 때문에 제07반에 입회인이 붙는다."],
 ["fileClack",10,0,"결손","임의 폐기로 생긴 결손을 근무로 갚으라는 지시가 내려온다."],
 ["surplus",12,8,"관람","첫 폐기 저지부터 임의 폐기까지 관람 목록에 오른다."],
 ["counter",12,1,"관람","관람석은 다음 회차에도 같은 수리자와 기록사를 요구한다."],
 ["notName",0,8,"활자","마지막에 선우가 쥔 활자는 ‘내일’의 첫 글자였다."],
 ["nextOrder",10,3,"배치","관리국은 역 안내의 혼선을 수정하라며 도경을 다시 내보낸다."],
 ["guardA",10,3,"노출","도경이 운행실에서 서하와 해온의 대화를 듣는다."],
 ["guardB",10,3,"동행","입회인이 도경의 팔을 붙들고 이동할 때마다 종이에 표시한다."],
 ["mandate",10,3,"명령","관리국은 통화와 방송을 분리하고 각각 저장하라고 지시한다."],
 ["headset",5,3,"합류","음향 복원사 여울과 도경이 끊어진 안내를 추적한다."],
 ["oneEar",5,3,"시차","여울은 한쪽 귀로 여섯 초 전의 소리를 듣는다."],
 ["stationName",9,3,"신고","정원은 유실물 창구에 자기 자신을 찾아 달라고 전화한다."],
 ["uncover",9,3,"통화","송화구를 막아도 맞은편에 목소리가 도착한다."],
 ["winter",3,9,"기억","정원의 목에서 나오는 기침이 도경이 녹음할 때의 기침과 같다."],
 ["scheduled",10,9,"실험","정원의 목을 거친 첫차 방송으로 보존동 스물여덟 사람을 깨울 예정이다."],
 ["doNotCut2",9,3,"증언","정원은 전원을 껐을 때 눈만 뜬 채로 소리를 낼 수 없었다고 한다."],
 ["planRoute",5,9,"분리","여울이 방송선과 통화선이 붙은 곳을 찾는다."],
 ["keepA",3,9,"통화","도경이 정원과의 통화부터 잇는다."],
 ["keepB",5,9,"방송","여울이 맞은편에 목소리가 넘어가는 길부터 분리한다."],
 ["promise2",9,3,"신호","정원이 손을 펴면 방송만 멈추기로 한다."],
 ["quiet",5,9,"통화","정원의 통화는 남았다. 이번에는 맞은편에서 이름이 들리지 않았다."],
 ["admit",5,9,"약속","여울은 겹쳐 들리는 소리를 녹음기에 옮기지 않겠다고 한다."],
 ["dawnList",10,9,"관찰","첫차 안내가 울리지 않자 어제부터 줄을 선 사람을 그대로 사용한다."],
 ["punch4",9,3,"비밀","정원은 손님의 행선지를 감추려고 역 이름에 구멍을 냈다고 한다."],
 ["lastCorner",9,5,"수첩","정원은 여울의 수첩에 손을 펼 때까지 기다리라는 말을 덧붙인다."],
 ["lastCornerB",9,5,"인계","여울은 남아서 다음 반에 신호를 직접 보여 주기로 한다."],
 ["wrongVoice",3,0,"증언","도경은 공방 앞에서 자신의 목소리로 다음 역을 묻는 소리를 들었다고 한다."],
 ["costA",10,0,"관찰","서하에게 해온과의 대화를 재개하라는 지시가 내려온다."],
 ["answered",3,0,"시각","도경은 네 시 삼십팔 분에 차로 돌아갔다고 말한다. 서하가 공방을 비운 시간 중 길어야 삼 분을 문밖에 있었다."],
 ["costB",10,0,"관찰","입회인이 서하의 표에 난 손톱자국까지 복사한다."],
 ["pressMan",10,9,"인계","두 기록을 따로 재생할 수 있게 됐다. 관리국은 정원을 야간 호출에 재투입한다."],
 ["officeA",12,5,"관람","여울이 수첩을 넘기자 관람석에서 다음엔 손을 들지 못하게 하라고 한다."],
 ["officeB",12,5,"관람","직접 보여 준 인계를 보고 관람석은 두 반 사이를 한 시간 비우라고 한다."],
 ["runway",6,0,"인사","채린은 서하가 전에 네 시간이나 길을 헤맸다고 말한다."],
 ["notice",10,0,"소각","자정까지 옷의 주인을 확인한다. 물품을 태워도 행동 기록은 보관한다."],
 ["wrong",1,3,"영상","옛 영상에서 손바닥에 달팽이를 태운 해온이 심판 도경에게 항의한다."],
 ["really",2,1,"영상","영상 속 이솔은 해온이 떠드는 소리를 바닥의 진동으로 알았다."],
 ["notHer",1,0,"의문","해온은 영상 속 경주를 기억한다. 옆에 있던 사람은 서하가 아니었다고 말한다."],
 ["rememberTape",4,5,"종소리","재인이 음반에서 인쇄소에서 들었던 종을 알아듣는다."],
 ["cupReturnA",4,5,"수첩","수첩을 읽은 다음 반에서 숨소리가 남는다고 연락한다."],
 ["cupReturnB",5,4,"인계","여울은 다음 반과 연습할 때도 숨소리가 더 붙어 있었다고 말한다."],
 ["inventory",10,12,"관람","같은 옷을 입은 사람의 과거와 현재 반응을 스물여덟 곳에서 대조한다."],
 ["clip",6,0,"의문","창 안의 채린은 왼손으로 종이비행기를 접는다. 채린은 그 손으론 접을 수 없다고 말한다."],
 ["recordDream",7,6,"계단","미령은 채린이 물에 젖을 계단의 위치를 알고 있다."],
 ["earlierFlight",6,7,"무전","채린은 미령의 꿈에 나온 무전을 자기가 했다고 한다."],
 ["foldSleep",7,10,"은닉","미령은 어떤 사람의 꿈을 자기 이름으로 바꿔 놓았다. 그 사람의 이름은 떠올리지 못한다."],
 ["lampNow",6,7,"정지","채린이 바로 등을 끄고 미령이 손을 붙잡는다."],
 ["lampBeat",6,7,"정지","미령이 난간을 잡을 때까지 기다린 뒤 채린이 등을 끈다."],
 ["myTime",7,6,"맥박","등이 꺼지자 어깨의 파형이 미령의 맥박에 맞춰 뛴다."],
 ["newPlaneA",6,7,"신호","한 손만으로 펼 수 있는 종이비행기를 둘이 접는다."],
 ["newPlaneB",6,7,"신호","팔을 내려도 남아 있도록 난간에 걸 수 있는 비행기를 접는다."],
 ["audience",12,7,"관람","꿈의 재현은 멈췄지만 관람석 하나는 옥상에 남아 있다."],
 ["slower2",12,6,"지정","마지막 관람자가 다음 실험에서 채린을 손을 들지 못하는 자리에 놓으라고 한다."]
];

;
'use strict';
// A local graph of one person's evidence. A reader never receives a node,
// line or edge from later than their cursor, including in episode replay.
const CaseBoard=(()=>{
 const escape=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const pad=n=>String(n).padStart(2,'0');
 const names=dossierCast.map(a=>a[0]);
 const byKey=new Map(chaptersText.flatMap((rows,c)=>rows.map(([key,speaker,scene,line],i)=>[key,{key,c,i,speaker:people[speaker]?.name??speaker,scene,line}])));
 const links=dossierLinks.map(([key,a,b,tag,note])=>({...byKey.get(key),a,b,tag,note,cond:branchRules[key]}))
  .sort((a,b)=>a.c-b.c||a.i-b.i);
 const prior=(row,c,i)=>row.c<c||row.c===c&&row.i<=i;
 function at(v,c,writer=false,filter={}){
  const end=writer||v.done?chapters.length-1:v.chapter;
  c=Math.min(c,end);
  const here=!writer&&!v.done&&c===v.chapter;
  const last=here?byKey.get(pages(v)[v.pos]?.[4])?.i??-1:Infinity;
  const allowed=cond=>{
   if(!cond)return true;
   const [k,a]=cond;
   return writer?filter[k]==null||filter[k]===a:(v[k]??(k==='delivery'?-1:0))===a;
  };
  const present=dossierCast.map((r,i)=>i).filter(i=>prior(byKey.get(dossierCast[i][2]),c,last));
  const rows=links.filter(r=>prior(r,c,last)&&allowed(r.cond)&&present.includes(r.a)&&present.includes(r.b));
  return {c,rows,present,end,here,last};
 }
 const counterpart=(r,id)=>id===r.a?r.b:r.a;
 const connected=(r,id)=>id===r.a||id===r.b;
 function portrait(i,writer){
  if(i>=10)return '<span class="cbSeal" aria-hidden="true">'+['局','復','觀'][i-10]+'</span>';
  const extra=i<8||writer?'':' style="background-image:url(\''+artKey(i===8?'meeting':'intercom')+'\')"';
  return '<span aria-hidden="true" class="cbFace cbF'+i+'"'+extra+'></span>';
 }
 const title=c=>pad(c+1)+'화　'+chapters[c];
 const byParty=c=>c<1?0:c<6?8:c===6?1:c<10?9:6;
 const tagText=cond=>!cond?'':cond[0]==='delivery'?['외전 생략','컵 밑에 놓음','소매에 넣음'][cond[1]+1]:decisions[cond[0]][2][cond[1]];
 // Locations are polar fractions of the actual plot, with extra room for
 // up to ten labels. The cards below are the accessible equivalent of edges.
 function anchors(n){
  if(n===1)return [[.83,.5]];
  if(n===2)return [[.16,.5],[.84,.5]];
  const phase=n%2?-.5:-.5+1/n;
  return Array.from({length:n},(_,i)=>{
   const t=Math.PI*(phase+i*2/n);
   return [.5+(n>=7?.412:.369)*Math.cos(t),.49+(n>=7?.37:.347)*Math.sin(t)];
  });
 }
 function mount(root,{writer=false,v,origin='memories',docPrefix=''}={}){
  const stop=writer||v.done?chapters.length-1:v.chapter;
  let folded=false,c=writer?0:stop,who=byParty(c),pick=-1,focus='',filter={},direction=-1;
  const $=s=>root.querySelector(s);
  const button=(dataset,label,body,cls='',state='')=>'<button type="button" class="'+cls+'" '+dataset+' aria-label="'+escape(label)+'" '+state+'>'+body+'</button>';
  function draw(force=false,move=''){
   const {rows,present,end,last}=at(v,c,writer,filter);
   const active=present.filter(x=>rows.some(r=>connected(r,x)));
   if(force||!active.includes(who))who=active.includes(byParty(c))?byParty(c):active.includes(0)?0:active[0]??-1;
   const all=rows.filter(r=>connected(r,who)).reverse();
   const neighbors=[...new Set(all.map(r=>counterpart(r,who)))];
   if(force||!neighbors.includes(pick)){pick=neighbors[0]??-1;focus=''}
   const pair=all.filter(r=>connected(r,pick));
   const chosen=folded?null:pair.find(r=>r.key===focus)||(direction<0?pair[0]:pair.at(-1));
   const sel=(attr,label,opts)=>'<label><span>'+label+'</span><select aria-label="'+label+'" '+attr+'>'+opts+'</select></label>';
   const options=(ar,id,name)=>ar.map(n=>'<option value="'+n+'" '+(id===n?'selected':'')+'>'+escape(name(n))+'</option>').join('');
   const forward=button('data-time="1"','다음 회차까지','›','cbTime',c>=end?'disabled':'');
   const back=button('data-time="-1"','이전 회차까지','‹','cbTime',c<=0?'disabled':'');
   const when=sel('data-ep','기록 시점',options(Array.from({length:end+1},(_,i)=>i),c,n=>title(n)+(!writer&&n===end&&!v.done?' · 읽는 중':'')));
   const whom=active.length?sel('data-whom','중심 인물',options(active,who,n=>names[n])):'';
   const tools='<div class="cbTools">'+back+when+forward+whom+'</div>';
   if(who<0){
    root.innerHTML=tools+'<div class="cbWaiting"><b>기록 대기 중</b><p>이야기에서 사람을 만나면 이름과 대화가 여기에 남습니다.</p></div>';
    return;
   }
   const pos=anchors(neighbors.length);
   const percentages=n=>(n*100).toFixed(3)+'%';
   const place=([x,y])=>'style="left:'+percentages(x)+';top:'+percentages(y)+'"';
   const line=(n,i,click=false)=>'<line data-pair="'+n+'" class="'+(click?'cbTarget':n===pick?'cbActive':'')+'" x1="50%" y1="49%" x2="'+percentages(pos[i][0])+'" y2="'+percentages(pos[i][1])+'"/>';
   const rays='<svg width="100%" height="100%" class="cbRays" aria-hidden="true">'+neighbors.map((n,i)=>line(n,i)+line(n,i,true)).join('')+'</svg>';
   const nodes=neighbors.map((n,i)=>{
    const key=all.find(r=>connected(r,n)).tag;
    const badge='<b>'+names[n]+'</b>';
    return button('data-pair="'+n+'" '+place(pos[i]),names[who]+'와 '+names[n]+' 관계 보기, '+key,
     '<span class="cbCoin">'+portrait(n,writer)+'</span>'+badge,'cbNode','aria-pressed="'+(n===pick)+'"');
   }).join('');
   const hero='<div class="cbHero"><span class="cbCoin">'+portrait(who,writer)+'</span><b>'+names[who]+'</b><small>'+dossierCast[who][1]+'</small></div>';
   const atlas='<div class="cbPlot" role="group" aria-label="'+names[who]+'의 관계. 인물을 고르면 근거가 열립니다." data-count="'+neighbors.length+'">'+
    '<div class="cbCircle"></div>'+rays+hero+nodes+'</div>';
   const timeline=direction<0?pair:[...pair].reverse();
   function evidence(r){
    const selected=r===chosen,via=tagText(r.cond);
    return '<article data-active="'+selected+'" class="cbItem">'+button('data-evidence="'+r.key+'"',title(r.c)+' '+r.tag+' 근거 대사',
     '<small>'+pad(r.c+1)+'화</small><em>'+r.tag+'</em><span>'+escape(r.note)+'</span><i aria-hidden="true">'+(selected?'−':'+')+'</i>','cbFact','aria-expanded="'+selected+'"')+
     (selected?'<div class="cbQuote">'+(via?'<small>선택　'+escape(via)+'</small>':'')+'<strong>'+escape(r.speaker)+'</strong><p>'+escape(r.line)+'</p>'+
      (writer?'<a href="'+docPrefix+'회차/'+pad(r.c+1)+'.md#'+r.key+'" data-source="'+r.key+'">원고　'+r.key+' ↗</a>':'')+'</div>':'')+'</article>';
   }
   const side='<section class="cbProof"><div class="cbPanelBar">'+button('data-center="'+pick+'"',names[pick]+' 중심으로 전환',names[pick]+' 중심으로 ↗','cbPivot')+
    button('data-order','정렬 순서 바꾸기',direction<0?'최신순 ↓':'시간순 ↑','cbOrder')+'</div>'+
    '<h3 aria-live="polite">'+names[who]+' <i>×</i> '+names[pick]+'<small>'+pair.length+'건</small></h3>'+
    '<div class="cbEvidence">'+timeline.map(evidence).join('')+'</div></section>';
   const changeFilters=writer?'<details class="cbBranches" '+(Object.keys(filter).length?'open':'')+'><summary>조건별 대조　'+(Object.keys(filter).length||'모든 분기')+'</summary><div>'+
    Object.entries({...decisions,delivery:[4,'',['컵 밑에','소매에'],'교대 메모']}).filter(([,x])=>x[0]<=c).map(([k,[ch,,values,label]])=>
     sel('data-filter="'+k+'"',label,'<option value="">모두 표시</option>'+options(k==='delivery'?[-1,0,1]:[0,1],filter[k],n=>n<0?'외전 생략':values[n]))).join('')+'</div></details>':'';
   root.innerHTML=tools+changeFilters+'<div class="cbBody"><div class="cbPane">'+atlas+'<p class="cbTip">인물을 눌러 두 사람 사이의 기록을 읽습니다.</p></div>'+side+'</div>';
   if(move)$(move)?.focus({preventScroll:true});
   if(move==='[data-order]'||move.startsWith('[data-evidence')){
    const holder=$('.cbEvidence'),el=$('.cbItem[data-active="true"]');
    if(el&&holder)holder.scrollTop=el.offsetTop-holder.offsetTop-2;
   }
   if(!writer&&matchMedia('(max-width: 710px)').matches&&move.includes('[data-pair')){
    const d=root.closest('dialog'),q=$('.cbPanelBar');
    if(d&&q)d.scrollTop+=q.getBoundingClientRect().top-d.getBoundingClientRect().top-80;
   }
  }
  root.onchange=e=>{
   const s=e.target.dataset,val=e.target.value;folded=false;
   if('ep' in s){c=+val;draw(true,'[data-ep]')}
   else if('whom' in s){who=+val;pick=-1;focus='';draw(false,'[data-whom]')}
   else if('filter' in s){
    if(val==='')delete filter[s.filter];else filter[s.filter]=+val;
    const selector='[data-filter="'+s.filter+'"]';draw(false,selector);
    const d=$('.cbBranches');if(d)d.open=true;$(selector)?.focus({preventScroll:true});
   }
  };
  root.onclick=e=>{
   const button=e.target.closest('button,.cbTarget');if(!button||button.disabled)return;
   const s=button.dataset;
   folded=s.evidence!=null&&button.getAttribute('aria-expanded')==='true';
   if('time'in s){
    c=Math.max(0,Math.min(stop,c+Number(s.time)));
    draw(true,c===0||c===stop?'[data-ep]':'[data-time="'+s.time+'"]');
   }
   if('pair'in s){pick=+s.pair;focus='';draw(false,'button[data-pair="'+pick+'"]')}
   if('center'in s){
    [who,pick]=[+s.center,who];draw(false,'[data-whom]');
    const d=root.closest('dialog');if(d)d.scrollTop=0;
    if(writer&&matchMedia('(max-width: 710px)').matches)root.scrollIntoView({block:'start'});
   }
   if('evidence'in s){focus=s.evidence;draw(false,'[data-evidence="'+focus+'"]')}
   if('order'in s){direction=-direction;focus='';draw(false,'[data-order]')}
  };
  draw();
  return {
   show(key){
    if(!writer||!byKey.has(key))return false;
    const row=links.find(r=>r.key===key);
    c=byKey.get(key).c;filter={};folded=false;
    if(row){who=row.a;pick=row.b;focus=key;draw(false,'[data-evidence="'+key+'"]')}else draw(true);
    return !!row;
   }
  };
 }
 function open(origin='memories'){
  const fromLog=origin==='log';
  popup('인물 관계도','<div class="cbScope" id="caseBoard"></div><div class="cbReturn">'+button(fromLog?'logBook()':'memories()',icon('back')+(fromLog?'대화 기록':'회수 기록'),'btn')+'</div>');
  const v=fromLog?story:(mainStory||story);
  mount(document.getElementById('caseBoard'),{v,origin});
  dialog.scrollTop=0;
 }
 return {open,mount,at,links,byKey,tagText,anchors};
})();

;
'use strict';
// The glass and shoulder traces live in the CG's 1672 × 941 image coordinates.
// A camera cut preserves phase. The pulse can continue after the lamp goes dark.
const Lantern=(()=>{
 const views={
  overlook:[364,260,'M192 273 Q202 266 211 262 L214 259 216 251 220 262 221 259 224 270 227 251 Q229 247 239 246 L243 243 245 245 247 236 248 243 251 226 255 251 259 238 Q263 235 269 239 L274 242 283 244'],
  pulsereverse:[646,245,'M134 355 L145 343 149 345 154 327 159 355 164 332 Q168 318 177 318 L185 314 189 315 192 306 195 317 206 287 203 333 208 313 210 319 Q218 305 229 309 L239 315 Q247 319 258 318 L276 322'],
  listenrain:[418,346,'M145 203 L159 198 162 200 164 194 167 206 170 189 173 203 175 198 181 201 192 206']
 };
 let epoch=0,lastShot='',extinguished=0;
 const timed=[0,568,1226,1812,2530,3162,3760,4480];
 function draw(chapter,key,shot){
  const data=views[shot];
  if(chapter!==11||!data){lastShot='';return}
  const [x,y,line]=data,now=performance.now();
  const dark=shot==='listenrain'||['lampNow','lampBeat','thankHand','thankSlow'].includes(key);
  const wantsSwitch=key==='consent2';
  if(!lastShot||key==='pendulum'||wantsSwitch){epoch=now;extinguished=0}
  lastShot=shot;
  let lead=0;
  if(dark&&(!extinguished||key==='lampNow'||key==='lampBeat')){
   lead=key==='lampBeat'?618:30;
   extinguished=now+lead;
  }else if(!dark)extinguished=0;
  const svg=`<div class="pulseWindow">
   <svg class="lanternInk" viewBox="0 0 836 470.5" preserveAspectRatio="none" aria-hidden="true">
    <defs>
     <radialGradient id="lampLight"><stop stop-color="#ffb8b5"/><stop offset=".19" stop-color="#f54f77" stop-opacity=".69"/><stop offset=".52" stop-color="#ff2064" stop-opacity=".25"/><stop offset="1" stop-color="#ff1e5f" stop-opacity="0"/></radialGradient>
     <linearGradient id="nightGlass" x1="0" x2="1"><stop stop-color="#4f1833"/><stop offset=".4" stop-color="#170e26"/><stop offset=".6" stop-color="#2b1731"/><stop offset="1" stop-color="#57152f"/></linearGradient>
    </defs>
    ${shot!=='listenrain'?'<g class="lampAura"><circle fill="url(#lampLight)" cx="'+x+'" cy="'+y+'" r="'+(shot==='overlook'?54:93)+'"/><path transform="translate('+x+' '+y+')" fill="#fff7e0" d="M0 -14 Q1 -1 14 0 Q1 1 0 14 Q-1 1 -14 0 Q-1 -1 0 -14"/></g>':''}
    <g class="pulseTrace" fill="none" stroke-linejoin="round" stroke-linecap="round">
     <path d="${line}" stroke="#ff2e57" stroke-width="4.5" opacity=".29" class="pulseHalo"/>
     <path d="${line}" stroke="#ffb4b7" stroke-width=".95"/>
     <path d="${line}" stroke="#fffced" stroke-width="1.05" class="pulseDot" pathLength="100" stroke-dasharray="17 135"/>
    </g>
    ${shot==='pulsereverse'&&dark?'<g class="darkLamp"><path d="M621 200 L666 200 L688 268 Q647 260 602 269Z" fill="url(#nightGlass)" opacity=".96"/><path d="M626 202L611 265 M662 201 L677 265 M644 202 L645 222" stroke="#e6b8a7" opacity=".54" stroke-width="1.05"/><path d="M646 223L635 245 L646 264 L657 245Z M635 245 H657 L646 248 Z M646 223 V264" fill="#361437" opacity=".75" stroke="#955269" stroke-width="1.2"/></g>':''}
   </svg>${wantsSwitch?'<button type="button" class="switchGlass" aria-label="진자등을 지금 끄기" onclick="event.stopPropagation();if(typing)reveal();else decide(0)"></button>':''}</div>`;
  $('.storyScene').insertAdjacentHTML('beforeend',svg);
  const layer=$('.pulseWindow'),trace=$('.pulseTrace'),dot=$('.pulseDot'),aura=$('.lampAura'),mask=$('.darkLamp'),glass=$('.switchGlass');
  const still=matchMedia('(prefers-reduced-motion: reduce)').matches,back=$('#back');
  let w=0,h=0,hidden=false,handle=0,stamp=-200,dead=false,boundary=-10000,count=0,noise,click;
  function size(){
   w=back.clientWidth;h=back.clientHeight;
   const phone=matchMedia('(max-aspect-ratio:1/1)').matches;
   // Same origin as #back.printBG. No image sampling or texture warp.
   hidden=game.classList.contains('noChrome');
   const wide=back.classList.contains('widePlate')&&matchMedia('(max-aspect-ratio:3/4)').matches;
   const newH=Math.min(.56*h,.9*w);
   const unit=hidden?Math.min(w/836,h/470.5):wide?newH/470.5:phone?h*.76/470.5:Math.max(w/836,h/470.5);
   layer.style.width=unit*836+'px';layer.style.height=unit*470.5+'px';
   const focus=phone&&!hidden?(parseFloat(back.style.getPropertyValue('--focal'))||50)/100:.5;
   layer.style.left=(w-836*unit)*focus+'px';layer.style.top=(hidden?(h-470.5*unit)*.5:wide?h*.365-newH*.5:phone?0:(h-470.5*unit)*.45)+'px';
   if(glass){
    glass.style.left=x*unit+'px';glass.style.top=y*unit+'px';
    glass.style.width=Math.max(42,unit*71)+'px';glass.style.height=Math.max(50,unit*100)+'px';
   }
  }
  function drawPulse(t){
   if(dead)return;
   handle=requestAnimationFrame(drawPulse);
   if(document.hidden||!layer.isConnected||t-stamp<25)return;
   if(w!==back.clientWidth||h!==back.clientHeight||hidden!==game.classList.contains('noChrome'))size();
   stamp=t;
   const out=dark&&t>=extinguished;
   const cycle=out?(t-extinguished)%timed.at(-1):Math.max(0,t-epoch)%900;
   const step=out?Math.max(0,timed.findLastIndex(a=>a<=cycle)):0;
   const a=out?cycle-timed[step]:cycle;
   const distance=(centre,spread)=>Math.exp(-(((a-centre)/spread)**2));
   const level=still?.24:Math.min(1,distance(70,61)+.54*distance(234,55));
   const vis=dark?1-ramp(t,extinguished-20,extinguished+244):1;
   if(aura)aura.style.opacity=vis*(.04+level*.61);
   if(mask)mask.style.opacity=1-vis;
   trace.style.opacity=.067+level*(shot==='listenrain'?.83:.76);
   dot.style.strokeDashoffset=String(18-146*Math.min(1,Math.max(0,a/358)));
   const remaining=key==='extinguished'?3:key==='hook'?2:key==='consent2'?1:0;
   if(remaining&&a<74&&t-boundary>345&&count<remaining&&!dialog.open){
    boundary=t;count++;noise=playFX('heartBeat',out?[0,.37,.35,.30][count]:count===1?.32:.285,shot==='overlook'?-.23:-.13);
   }
   if(lead&&out){lead=0;click=playFX('lampOut',.54,.15)}
  }
  size();drawPulse(now);
  return ()=>{dead=true;cancelAnimationFrame(handle);noise?.stop(.08);click?.stop(.14)};
 }
 return {draw};
})();


;
'use strict';
// Small transparent details in the unscaled 1672 x 941 plates. Never read,
// resample, or move a painted face. All timings are local to a line except
// the monitor's sweep, which continues through a change of speaker.
const Workroom=(()=>{
 const W=1672,H=941,clamp=x=>Math.max(0,Math.min(1,x));
 function ease(x){x=clamp(x);return x*x*(3-2*x)}
 const bell=(x,w)=>Math.exp(-((x/w)**2));
 function line(c,path,col,width,alpha){
  if(alpha<=.001)return;
  c.globalAlpha=clamp(alpha);c.lineWidth=width;c.strokeStyle=col;c.stroke(path);c.globalAlpha=1;
 }
 function light(c,x,y,rx,ry,col,a){
  if(a<=.001)return;
  c.save();c.translate(x,y);c.scale(rx,ry);
  const g=c.createRadialGradient(0,0,0,0,0,1);
  g.addColorStop(0,col);g.addColorStop(.4,col+'80');g.addColorStop(1,col+'00');
  c.globalAlpha=clamp(a);c.fillStyle=g;c.fillRect(-1,-1,2,2);c.restore();
 }
 function glint(c,x,y,r,col,v){
  light(c,x,y,r,r,col,v*.34);light(c,x,y,r*.46,r*.28,col,v*.67);light(c,x,y,r*.13,r*.12,'#fffcee',v);
 }
 // Condensation refracts one thin glint down the edge of the thawing badge.
 function thaw(add){
  const edge=new Path2D('M545 574 Q553 616 573 642 T619 708 Q622 712 622 729');
  const tip=new Path2D('M617 736 Q622 747 626 736');
  add(522,544,124,316,2400,(c,t)=>{
   const f=ease((t-80)/1380),a=1-ease((t-1330)/600);
   glint(c,552,609,14,'#dae7ff',bell(t-325,210));
   c.save();c.setLineDash([18,260]);c.lineDashOffset=18-f*214;
   line(c,edge,'#e7faff',1.3,a*.64);c.restore();
   const v=bell(t-1365,245);
   line(c,tip,'#f4feff',1.3,v);glint(c,622,740,14,'#dae7ff',v);
   // One bead separates. The remaining moisture on the plate stays still.
   const u=clamp((t-1410)/830);
   if(u<=0||u>=1)return;
   const alpha=ease(u*8)*(1-ease((u-.55)/.45));
   c.save();c.translate(622+u*1.4,740+105*u*u);c.scale(.8,1+.88*u);
   c.globalAlpha=alpha*.33;c.fillStyle='#324265';c.beginPath();c.ellipse(0,0,4,5,0,0,Math.PI*2);c.fill();
   light(c,0,2,4.6,5,'#f6ffff',alpha*.8);light(c,-1,-2,1.3,1.9,'#ffffff',alpha);c.restore();
  });
 }
 function wrist(add){
  const led=new Path2D('M1324 655 L1328 661');
  add(1289,623,74,70,1510,(c,t)=>{
   const v=.94*bell(t-225,157)+.74*bell(t-875,212);
   light(c,1326,658,34,32,'#fa3c36',v*.52);line(c,led,'#ff4941',9,v*.57);line(c,led,'#fff2dc',3,v);
   glint(c,1326,657,12,'#ff9a77',v);
  });
 }
 function rainOnLedge(add){
  // The bright pavement is below the argument. Keep rain off their faces.
  for(const [x,y,r,start] of [[598,662,33,40],[626,710,42,478],[1279,864,49,920]]){
   add(x-r-3,y-12,2*r+6,24,780+start,(c,t)=>{
    const u=(t-start)/780;
    if(u<=0||u>=1)return;
    for(const lag of [0,.23]){
     if(u<=lag)continue;
     const size=Math.sqrt(u-lag)*r;
     const p=new Path2D();p.ellipse(x,y,size,size*.149,0,.2,Math.PI*1.9);
     line(c,p,'#ffd8b6',1.65,.58*(1-u)*(lag?.58:1));
    }
    glint(c,x,y,8,'#fee9be',bell(u-.08,.06));
   });
  }
 }
 function ribbon(add){
  // Running light dies on the two occluding door seals.
  const track=new Path2D('M1077 487 Q1272 430 1444 307 Q1536 241 1574 154 L1560 201 Q1536 256 1446 326 Q1270 460 1077 530Z M954 525 L954 575 Q649 686 327 764 L307 696 Q636 625 954 525Z');
  const edge=new Path2D('M1077 487 Q1272 430 1444 307 Q1536 241 1574 154 M954 525 Q636 625 307 696');
  for(const [x,y,w,h] of [[1074,148,506,390],[301,520,659,249]]){
   add(x,y,w,h,1610,(c,t)=>{
    const cx=1620-1380*ease(t/1610);
    if(cx+73<x||cx-73>x+w)return;
    c.save();c.clip(track);c.beginPath();c.rect(cx-73,140,146,630);c.clip();
    const grad=c.createLinearGradient(cx-73,0,cx+73,0);
    for(const [s,a] of [[0,'00'],[.4,'35'],[.5,'a0'],[.53,'60'],[1,'00']])grad.addColorStop(s,'#ffd2a5'+a);
    c.fillStyle=grad;c.fillRect(cx-73,y,146,h);line(c,edge,'#fff0d9',3,.53);c.restore();
   });
  }
 }
 let pulseStart=0,prior='',leftAt=-Infinity;
 function monitor(add,key,start){
  const weak=['door','asked','radio'].includes(key),recover=key==='firstAid';
  const signal=t=>weak?.23:recover?.23+.77*ease((t-235)/1590):1;
  // Existing trace: 49 px per beat. The stylus writes into two and a half
  // beats of phosphor, avoiding a discontinuity at a page transition.
  const span=126,period=1040,base=start-pulseStart;
  // One cycle contains two peaks. Keep the same interval across wraparound.
  const sweep=t=>{
   const phase=((base+t)/period+2)%2;
   return phase<.5?78*phase:phase<1.5?39+49*(phase-.5):88+76*(phase-1.5);
  };
  const knots=[[0,0],[24,-.7],[29,5],[32,-1],[34,-2],[39,-17],[45,11],[49,-1],[55,1],[59,.5],[63,-5],[66,0],[75,0],[78,5],[81,-1],[83,-2],[88,-17],[94,11],[98,-1],[103,1],[107,.4],[109,-2],[111,0],[126,0]];
  function strength(t){
   const x=sweep(t);
   return (bell(x-39,4.3)+bell(x-88,4.3))*(.31+.69*signal(t));
  }
  const wristLine=new Path2D('M844 739 L853 739 855 741 859 733 863 745 867 738 870 739 878 739');
  add(746,489,204,96,Infinity,(c,t)=>{
   const gain=signal(t),x=sweep(t),peak=strength(t);
   // The actual glass only. Leave readouts, bezel and the button bank intact.
   c.save();c.beginPath();c.rect(751,511,129,67);c.clip();
   const wash=c.createLinearGradient(0,511,0,578);
   for(const [s,col] of [[0,'#42343300'],[.23,'#3b302fff'],[.51,'#463432ff'],[.76,'#3c3131ff'],[1,'#39303200']])wash.addColorStop(s,col);
   c.fillStyle=wash;c.fillRect(751,511,129,67);
   const grid=new Path2D();
   for(let j=767;j<880;j+=23){grid.moveTo(j,513);grid.lineTo(j,576)}
   for(let j=526;j<576;j+=18){grid.moveTo(751,j);grid.lineTo(880,j)}
   line(c,grid,'#efb17a',.72,.07);
   const wave=new Path2D();
   let y=0;
   for(let i=0;i<knots.length;i++){
    const [u,v]=knots[i];
    const age=(x-u+span)%span;
    const h=v*signal(Math.max(0,t-age*period/63));
    if(i===0)wave.moveTo(752,545);
    else{
     wave.lineTo(752+u,545+h);
     const [prev,pv]=knots[i-1];
     if(prev<=x&&u>=x)y=545+gain*(pv+(v-pv)*(x-prev)/(u-prev));
    }
   }
   light(c,814,545,88,32,'#ff821f',.08+.1*gain);
   const core=.49+.4*gain;
   for(const [weight,a] of [[12,.075],[7,.14],[4,.36],[2.3,.8]])line(c,wave,'#ff922e',weight,a*core);
   line(c,wave,'#ffda7e',1.46,core);
   // The travelling head lights a short length of the original trace.
   const trail=c.createLinearGradient(719+x,0,755+x,0);
   trail.addColorStop(0,'#ffeabe00');trail.addColorStop(.92,'#fff8cf');trail.addColorStop(1,'#ffeabe00');
   line(c,wave,trail,2.4,.98);
   glint(c,752+x,y,10+peak*7,'#ffc145',.72+.23*peak);c.restore();
   for(let j=0;j<3;j++){
    const v=signal(t)*strength(t-j*62),y=504+j*15.3;
    c.globalAlpha=.47*(1-gain)+.07;c.fillStyle='#321c1b';c.fillRect(897.5,y-.6,34,8);
    c.globalAlpha=1;
    light(c,914,y+3,32,13,'#ff7523',v*.56);
    c.fillStyle='#ffffb2';c.globalAlpha=v*.88;c.fillRect(899,y,31,6.2);c.globalAlpha=1;
   }
  });
  add(816,708,87,63,Infinity,(c,t)=>{
   const level=weak?0:recover?ease((t-148)/345):1;
   const v=(.18+.8*strength(t-82))*level;
   line(c,wristLine,'#77443f',5,.38*(1-level));
   light(c,860,739,42,30,'#ff8b29',v*.63);line(c,wristLine,'#ffd078',4,v*.86);line(c,wristLine,'#fff9ce',1.6,v);
  });
 }

 function type(add){
  // A nick on the top edge catches sunrise before light slips off the side.
  const bevel=new Path2D('M986 325 L1006 323.7 1007.4 347.6 986.7 349Z');
  const edge=new Path2D('M986.2 324.8 L1006 323.4 1007.5 347.2');
  add(956,290,86,89,1680,(c,t)=>{
   const u=ease((t-216)/1140),x=976+42*u,v=bell(u-.61,.26);
   c.save();c.clip(bevel);
   const g=c.createLinearGradient(x-7,331,x+7,336);
   g.addColorStop(0,'#ffd97700');g.addColorStop(.48,'#fff5d298');g.addColorStop(.65,'#fff9da46');g.addColorStop(1,'#ffe29700');
   c.fillStyle=g;c.fillRect(984,321,26,31);c.restore();
   line(c,edge,'#ffdd9f',1.5,v*.84);
   glint(c,986+20*clamp((u-.12)*1.82),325-1.4*u,22,'#ffcd71',.97*v);
   glint(c,1006.8,324+22*ease((t-864)/482),16,'#ffe3ae',.8*bell(t-948,181));
  });
 }
 function glass(add,key){
  // Three memories in separate panels of the same window. Nothing is
  // displaced. Highlights follow the pane, not the figure in front of it.
  const call=['rollcall','rollcall2','rollcall3'].indexOf(key);
  if(call!==-1){
   const [x,y,r]=[[348,324,92],[489,249,107],[638,211,90]][call];
   const pane=new Path2D('M235 26 H707 V356 L614 408 331 420 248 275 Q310 257 314 223 Q314 178 235 145Z');
   add(x-r,60,2*r,360,2730,(c,t)=>{
    const f=ease((t-65)/2190),a=ease(t/571)*(1-ease((t-1140)/1540));
    const cx=x-r+2*r*f;
    c.save();c.clip(pane);
    light(c,x,y,r,166,'#a1c4fd',.148*a);
    light(c,cx,y,39,152,'#b4d5fb',.14*a);
    light(c,cx+13,y+13,3,117,'#dfedff',.13*a);
    c.restore();
   });
  }
  if(['arrange','paperSeats','front','rollcall','rollcall2','rollcall3','shiftEnd'].includes(key)){
   const [x,y]=call<0?[301,117]:[[417,137],[526,108],[689,82]][call];
   add(x-10,y-13,21,216,3020,(c,t)=>{
    // A bead moving in fits along an existing rain trail.
    const u=t/3020,pos=y+33*ease(u*3)+11*ease(6*u-2)+131*ease(2.7*u-1.21),v=ease(u*8)*(1-ease((u-.75)*4));
    const tail=c.createLinearGradient(0,y,0,pos+1);
    tail.addColorStop(0,'#bddffe00');tail.addColorStop(1,'#bddffe86');
    c.fillStyle=tail;c.globalAlpha=v;c.fillRect(x-.6,y,1.2,pos-y);c.globalAlpha=1;
    light(c,x,pos,5,10,'#90cfff',v*.35);
    const p=new Path2D();p.ellipse(x,pos,1.55,3.1,0,-.58,Math.PI+1);line(c,p,'#d5eaff',1.25,.8*v);
   });
  }
  if(key==='unclaimed'){
   const lip=new Path2D('M823 486.5 C822 496 944 496 941 483');
   add(813,468,141,45,3460,(c,t)=>{
    const v=bell(t-436,320)+.7*bell(t-2340,406);
    line(c,lip,'#d7e5ff',1.6,v*.92);
    light(c,886,493,65,13,'#c7d7ff',v*.24);
   });
  }
 }
 function stationary(add){
  // Exactly one power diode. No trace, no drifting light, no frame loop.
  add(960,238,44,44,0,c=>{
   light(c,982.4,260.8,19,20,'#e07b30',.29);
   light(c,982.4,260.8,6.4,8,'#ff8037',.87);
   c.fillStyle='#ffda99';c.fillRect(981.1,259.4,2.9,3.5);
  });
 }
 function scan(add){
  // The optical slit descends onto the plate. It steps up onto the cuff,
  // bows over the palm and breaks between fingers before hitting the rim.
  const plate=new Path2D('M942 606 L1126 606 1148 623 1119 636 1185 693 1188 700 963 700 941 675Z');
  const hand=new Path2D('M1142 623 Q1148 604 1165 606 Q1189 610 1203 637 L1201 660 Q1182 671 1162 673 L1144 688 Q1135 699 1106 697 L1068 696 1048 693 1012 686 Q986 684 990 676 Q974 676 976 666 Q979 659 995 661 Q1024 671 1058 655 L1076 647 L1070 647 Q1048 660 1025 652 Q1007 648 1015 639 L1045 637 1073 630 Q1094 618 1130 630Z');
  add(934,594,277,116,1960,(c,t)=>{
   const a=ease((t-122)/238)*(1-ease((t-1630)/261)),p=clamp((t-210)/1635);
   const x=1204-252*(.76*p+.24*ease(p)),f=y=>x+(y-660)*.31;
   if(!a)return;
   function cut(path,beam,opacity){
    c.save();c.clip(path);
    for(const [w,v,col] of [[34,.085,'#d20d43'],[18,.19,'#e8003e'],[8,.35,'#ff1545'],[4,.87,'#ff2243'],[1.75,1,'#fff4fa']])line(c,beam,col,w,opacity*v*a);
    c.restore();
   }
   const ray=new Path2D();ray.moveTo(f(607),607);ray.lineTo(f(703),703);
   c.save();c.clip(plate);
   const hole=new Path2D(hand);hole.rect(934,594,277,116);c.clip(hole,'evenodd');
   cut(plate,ray,.72);c.restore();
   const trace=new Path2D();trace.moveTo(f(601),601);
   for(let y=602;y<=699;y++){
    // Optical height across the round cuff, then the four articulated digits.
    const b=bell(y-639,26),q=ease((1123-x)/48);
    const knuckle=bell(y-644,9)+bell(y-666,4.5)+bell(y-676,4.3)+bell(y-686,4.8)+bell(y-692,4.4);
    trace.lineTo(f(y)-b*(13-8*q)-q*5*knuckle,y-4*b);
   }
   cut(hand,trace,1);
   c.save();c.clip(hand);
   for(const y of [639,650,665,676,686,691]){
    light(c,f(y)-9,y,11,5,'#ffb0a4',.76*a);light(c,f(y)-9,y,3,2,'#fff7e9',.92*a);
   }
   c.restore();
   const lamp=clamp((f(607)-950)/174);
   light(c,950+174*lamp,605,34,9,'#ff5069',.76*a);
   light(c,Math.max(962,Math.min(1188,f(701))),701,10,3,'#ff5473',.52*a);
  });
 }
 function seats(add){
  // Fourteen lit recesses in perspective, once, in the order of admission.
  const slots=[[291,212,69,33],[396,231,51,26],[475,244,40,20],[537,251,34,17],[590,257,28,15],[635,261,25,13],[675,265,23,11],[714,268,20,9],[751,269,20,8],[784,270,17,8],[814,270,16,7],[844,270,16,6],[873,270,15,6],[901,269,14,5]];
  add(266,189,680,112,2880,(c,t)=>{
   slots.forEach(([x,y,w,h],j)=>{
    const dt=t-j*117-120;
    if(dt<0||dt>1140)return;
    const v=ease(dt/116)*(1-ease((dt-180)/840));
    c.save();c.translate(x,y);c.transform(1,.15-j*.015,0,1,0,0);
    c.globalAlpha=v*.8;c.fillStyle='#fff2af';c.fillRect(0,0,w,h*.74);c.globalAlpha=1;
    light(c,w*.5,h*.4,w*.83,h*1.09,'#ffab4c',.63*v);c.restore();
   });
  });
 }

 function draw(chapter,key,shot){
  if(chapter<0||chapter>6)return;
  const scene=document.querySelector('.storyScene'),back=document.getElementById('back'),game=document.getElementById('game');
  if(!scene||!back)return;
  const born=performance.now(),patches=[];
  if(shot==='nightcare'&&(prior!==shot||born-leftAt>160||key==='door'))pulseStart=born;
  prior=shot;
  function add(x,y,w,h,end,paint){patches.push({x,y,w,h,end,paint})}
  if(shot==='thaw'&&key==='ep0_0')thaw(add);
  if(shot==='meeting'&&(key==='bell'||key==='ep1_4b'))wrist(add);
  if(shot==='interpose'&&(key==='ep1_7'||key==='liftbell'))rainOnLedge(add);
  if(shot==='restrain'&&key==='previous')ribbon(add);
  if(shot==='nightcare')monitor(add,key,born);
  if(shot==='metalType'&&(key==='nighttime'||key==='typeReturn'))type(add);
  if(shot==='nameshift')glass(add,key);
  if(shot==='returnempty')stationary(add);
  if(shot==='testimony'&&key==='scan')scan(add);
  if(shot==='surplus'&&key==='surplus')seats(add);
  // Keep the camera fixed between lines while the hand is on the scanner.
  const propY=({nightcare:754,testimony:708,thaw:766,meeting:763,metalType:762})[shot];
  const speech=scene.parentElement.querySelector('.speech');
  if(!patches.length&&!propY)return;
  const layer=document.createElement('div');
  layer.className='workroom';layer.setAttribute('aria-hidden','true');
  layer.style.cssText='position:absolute;inset:0;overflow:hidden;pointer-events:none';
  const reduced=matchMedia('(prefers-reduced-motion: reduce)');
  const dialog=document.getElementById('dialog');
  let dead=false,frame=0,stamp=-100,duration=0,paused=0,elapsed=0;
  const stopped=()=>reduced.matches||config.rain===false;
  function schedule(){
   if(!frame&&!dead&&duration&&elapsed<duration&&!paused)frame=requestAnimationFrame(step);
  }
  function step(now){
   frame=0;
   if(dead||!layer.isConnected)return;
   if(now-stamp>=31){
    if(stopped()){size();return}
    const t=elapsed+Math.max(0,now-stamp);
    paint(t);stamp=now;elapsed=t;
   }
   schedule();
  }
  function paint(t){
   for(const p of patches){
    if(!p.visible||p.ended)continue;
    const c=p.c;
    c.clearRect(p.x,p.y,p.w,p.h);
    if(!p.end||t<p.end)p.paint(c,t);
    if(t>=p.end)p.ended=true;
   }
  }
  function size(){
   if(dead)return;
   cancelAnimationFrame(frame);frame=duration=0;
   // Mirror framePrint's three layouts. The phone letterbox is a second
   // cropped plate over a defocused backdrop. Clip to the sharp layer.
   const w=back.clientWidth,h=back.clientHeight,still=back.classList.contains('stillPrint')||game.classList.contains('noChrome');
   const phone=!still&&matchMedia('(max-aspect-ratio:1/1)').matches;
   const wide=phone&&back.classList.contains('widePlate')&&matchMedia('(max-aspect-ratio:3/4)').matches;
   const group=wide&&back.classList.contains('fullParty');
   const box=wide?Math.min(h*.56,w*(group?.61:.9)):phone?h*.76:h;
   const top=wide?h*.365-box*.5:0;
   const scale=still?Math.min(w/W,h/H):phone&&!wide?box/H:Math.max(w/W,box/H);
   const f=parseFloat(back.style.getPropertyValue('--focal'));
   const ox=(w-W*scale)*(phone&&!group&&Number.isFinite(f)?f/100:.5);
   let oy=(box-H*scale)*(phone||still?.5:.45);
   if(propY&&!phone&&!still&&speech){
    // The edge of the desk or wrist would be covered by the speech panel.
    // Limit the correction so raised faces stay in frame on wide phones.
    const edge=speech.offsetTop-Math.max(7,box*.012);
    const limit=({thaw:175,meeting:172,nightcare:239,metalType:190,testimony:230})[shot];
    const target=Math.max(-scale*limit,edge-propY*scale);
    oy=Math.min(oy,target);
    back.style.setProperty('--plate-top',oy+'px');
    back.style.setProperty('--plate-fade',Math.min(box,oy+H*scale)-1+'px');
    back.classList.toggle('workroomFrame',true);
   }else back.classList.toggle('workroomFrame',false);
   layer.style.top=top+'px';layer.style.height=box+'px';
   const quiet=stopped();
   for(const p of patches){
    const {x,y,w:pw,h:ph}=p,l=ox+x*scale,u=oy+y*scale;
    p.visible=(!p.end||!quiet&&elapsed<p.end)&&l<w&&l+pw*scale>0&&u<box&&u+ph*scale>0;
    if(!p.visible){if(p.el)p.el.hidden=true;continue}
    if(!p.el){
     const canvas=p.el=document.createElement('canvas');
     // Bounded backing store. Small objects keep subpixel coverage on retina.
     const density=pw<300?1.5:1;
     canvas.width=Math.ceil(pw*density);canvas.height=Math.ceil(ph*density);
     const c=p.c=canvas.getContext('2d');
     const sx=canvas.width/pw,sy=canvas.height/ph;
     c.setTransform(sx,0,0,sy,-x*sx,-y*sy);c.lineJoin=c.lineCap='round';
     layer.append(canvas);
    }
    p.el.hidden=false;p.ended=false;
    p.el.style.cssText='position:absolute;left:'+l+'px;top:'+u+'px;width:'+pw*scale+'px;height:'+ph*scale+'px';
    duration=Math.max(duration,p.end);
   }
   paused=!!(document.hidden||dialog?.open);
   stamp=performance.now();paint(elapsed);schedule();
  }
  scene.prepend(layer);
  const resize=new ResizeObserver(size);resize.observe(back);
  const changes=new MutationObserver(size);
  changes.observe(back,{attributes:true,attributeFilter:['class']});
  if(dialog)changes.observe(dialog,{attributes:true,attributeFilter:['open']});
  document.addEventListener('visibilitychange',size);document.addEventListener('change',size);
  reduced.addEventListener('change',size);
  size();
  return ()=>{
   dead=true;leftAt=performance.now();cancelAnimationFrame(frame);changes.disconnect();resize.disconnect();
   document.removeEventListener('visibilitychange',size);document.removeEventListener('change',size);
   reduced.removeEventListener('change',size);layer.remove();
   back.classList.remove('workroomFrame');
   back.style.removeProperty('--plate-top');back.style.removeProperty('--plate-fade');
  };
 }
 return {draw};
})();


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
 if(historyData?.spectating)historyData=read('last',null);
 const n=teams[0].length;
 const sizing=[4,3].map(count=>button('chooseTeamSize('+count+')',count+' 대 '+count,'formatChoice','aria-pressed="'+(n===count)+'"')).join('');
 const squad=i=>`<div class="squad s${i}"><div class="row"><h2>${side(i)}팀 <small>${i?'후공　◆ '+Duel.initialShield(n):'선공'}</small></h2><select aria-label="${side(i)} 조작 방식" onchange="pilots[${i}]=+this.value">${labels.map((v,k)=>'<option value="'+k+'" '+(pilots[i]===k?'selected':'')+'>'+v+'</option>').join('')}</select></div>
 <div class="lineup">${teams[i].map((id,j)=>button('choose('+i+','+j+')',face(id)+'<b>'+people[id].name+'</b><small>0'+(j+1)+'　↔</small><em>'+people[id].role+'</em>','slot')).join('')}</div></div>`;
 view('setup','bridge dim',header('전술 대전','TACTICAL ARENA','home()',ib('rules()','info','대전 규칙'))+`
 <section class="setupPanel tacticsSetup"><div class="brief"><div class="serial">LOCAL　 /　 ${n} VS ${n}</div><div class="formatRow"><h1>상위 관람석</h1><div role="group" class="formatPicker" aria-label="대전 인원">${sizing}</div></div>
 <p>관람석에서 ‘데이터’를 편성하고 상대의 판단과 겨룹니다. 양측은 같은 대원과 장비를 사용합니다.</p>
 <p class="setupHelp">초상화를 눌러 대원과 복장, 첫 순서를 정하세요. 복귀가 빠른 기술로 다음 차례를 앞당길 수 있습니다. 상대의 보호막을 깨면 복귀 시간이 12 줄어듭니다.</p>
 <div class="row compact roomButtons">${typeof STATIC_SITE==='undefined'?button('onlineMenu()',icon('swords')+'친구 대전','btn'):''}${button('rules()',icon('info')+'대전 규칙','btn')}${button('review()',icon('repeat')+'지난 대전','btn',historyData?'':'disabled')}</div></div>
 <div class="roster">${squad(0)}${squad(1)}${button('begin()',icon('swords')+'대전 시작','btn primary go')}</div></section>`);
}
// The combat HUD reads targeting and all projected changes from the same
// engine used by the referee. Selecting a technique never submits a move.
const moveKeys=['hit','skill','ult','guard'],moveKinds=['기본 공격','기본 스킬','궁극기','공통 행동'];
const aimNames={enemy:'상대 한 명',ally:'아군 한 명',self:'자신',enemies:'상대 전원',allies:'아군 전원'};
const fighterLabel=(s,i)=>(s.patrol?(s.units[i].side?'잔상 ':'회수반 '):side(s.units[i].side)+' · ')+who(s,i).name;
const squadSymbol=(s,v)=>s.patrol?(v.side?'잔':'회'):side(v.side);
const currentRules=s=>s.rules===2||s.rules===3;
const paced=s=>s?.rules===3;
const moveInfo=(s,id,m)=>Duel.ability(id,m,!!s?.patrol,s?.rules??3);
const brokenAt=f=>(f?.hits?.findIndex(h=>h.broken)??-1)+1;
const isBreak=e=>e.effects.some(f=>brokenAt(f));
const waitFor=(s,i)=>Math.max(0,s.units[i].readyAt-s.units[s.actor].readyAt);
function combatTempo(skill,recovery=skill.recovery){
 if(!Number.isFinite(skill.recovery))return '';
 return [skill.hits?skill.hits+'타':'',skill.cooldown?'대기 '+skill.cooldown+'회':'','복귀 '+recovery].filter(Boolean).join(' · ');
}
function tempoLabel(skill){
 const line=combatTempo(skill);
 return line?'<span class="moveTempo">'+line+'</span>':'';
}
function tempoGuide(s){
 if(!paced(s))return '<b>고정 순서</b><p>이전 규칙으로 진행합니다. 양 팀이 편성 순서대로 번갈아 행동합니다. 스킬은 본인 차례 두 번이 지나면 다시 쓸 수 있습니다.</p>';
 return '<b>누가 먼저 돌아오나요?</b><p>처음에는 각자 한 번씩 편성 순서로 움직입니다. 그다음부터는 초상화의 +숫자가 작을수록 먼저 행동하고, 같으면 첫 순서를 따릅니다. 이 숫자는 다음 행동까지 남은 시간입니다. 고민하는 동안에는 줄지 않습니다.</p>'+
 '<p>복귀 80인 기술을 쓰면 80만큼 뒤에 다시 행동합니다. 방어하거나 차례를 넘기면 100입니다. 대기 1회인 기술은 내 다음 차례에 쉬고 그다음부터 쓸 수 있습니다.</p>'+
 '<b>보호막 파괴</b><p>설명의 피해량은 모든 타격의 합입니다. 피해로 상대 보호막을 깨면 복귀가 12 빨라집니다. 여러 명의 보호막을 한 번에 깨도 한 번만 적용됩니다. 예상 결과에서 몇 타째 깨지는지 확인하세요. 위쪽 초상화 사이의 금빛 표시는 행동 후 돌아올 자리입니다.</p>';
}
const unitStatus=u=>Duel.statuses(u);
function seal(id,n,cost=''){
 const offset=id%2*100;
 return '<span class="seal'+(n===3?' guardSeal':' act'+id)+'" style="--x:'+n*50+'%;--y:'+offset+'%">'+(n===3?icon('shield'):'')+(cost?'<em>'+cost+'</em>':'')+'</span>';
}
function abilityCards(id,s=null,i=0){
 const u=s?.units[i];
 return moveKeys.map((m,n)=>{
  const skill=moveInfo(s,id,m),limit=u?(!u.hp?'전투불능':Duel.reason({...s,actor:i,result:null},m)):'';
  const charge=u?.fear&&m!=='guard'?'공포 · 충전 불가':u?.energy===2?'충전 최대':'게이지 +1';
  const hint=[charge,charge+(s?.rules===2?' · 본인 2회 대기':''),'게이지 −2',charge+' · 연속 사용 불가'][n];
  const state=u?(s.result!==null?'':limit?'불가 · '+limit:'사용 가능'):'';
  const pending=u?.hp&&(m==='skill'?u.cd:m==='ult'?u.ultCd:0);
  const note=pending&&!limit.includes('대기')?' · 대기 '+pending:'';
  return '<section class="ability'+(limit?' unavailable':'')+'">'+seal(id,n)+'<div><small>'+moveKinds[n]+'</small><b>'+skill.name+'</b>'+(state?'<strong class="readyTag">'+state+note+'</strong>':'')+'<p>'+skill.desc+'</p>'+tempoLabel(skill)+'<em>'+aimNames[skill.target]+'　·　'+hint+'</em></div></section>';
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
 const foot=action==='현재'?'복귀가 짧을수록 다음 차례가 빨라집니다.':action==='순서 교환'?side(i)+'팀에서 두 대원의 첫 순서만 바뀝니다.':'양 팀 모두 '+old.name+' 대신 '+p.name+' 편성';
 popup(side(i)+'팀　·　'+(j+1)+'번 대원','<div class="selection"><div class="pickSide"><div class="pickPortrait" aria-hidden="true">'+Looks.unit(k)+'</div><div class="candidateGrid">'+candidates+'</div></div>'+
 '<section class="bioPanel"><div class="row"><h2>'+p.name+'</h2><small>'+p.role+'　/　'+p.equipment+'</small></div>'+
 '<div class="lookLine"><div class="vitals">체력 '+p.hp+'　·　기본 공격 '+p.power+'</div>'+Looks.picker(k)+'</div>'+abilityCards(k)+'</section>'+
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
 popup('대전 규칙','<div class="duelGuide"><p>양 팀이 같은 대원 '+n+'명과 전용 장비로 겨룹니다. 시작 순서는 '+order+'입니다. 전투불능 대원은 건너뜁니다. 후공인 B팀 대원은 각각 보호막 '+Duel.initialShield(n)+'을 받고 시작합니다. 상대 전원이 전투불능이면 승리합니다. 양측에 대원이 남아 있으면 '+Duel.turnLimit(s)+'턴 후 무승부입니다.</p>'+
 '<b>한 턴에 60초</b><p>기술을 고르고 화살표가 뜬 대원을 누르면 즉시 확정됩니다. 여러 명에게 쓰는 기술은 표시된 대원 한 명만 누르면 됩니다. 방어는 자신을 누르세요. 기본 공격은 처음부터 선택되어 있습니다.</p>'+
 '<p>상단 초상화에서 양측의 기술과 남은 대기 횟수를 볼 수 있습니다. 예상 결과는 현재 상태에서 계산하며 전투에 난수는 없습니다. 정보 창을 열어도 시간이 흐릅니다. 시간이 끝나면 차례를 넘기며 수락된 행동은 바꿀 수 없습니다.</p>'+
 tempoGuide(s)+'<b>충전과 방어</b><p>각 대원은 게이지 한 칸으로 시작합니다. 기본 공격, 기본 스킬, 방어로 한 칸씩 채웁니다. 궁극기는 대기가 끝나면 두 칸을 소모해 사용합니다. 방어는 연속으로 쓸 수 없습니다.</p>'+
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
function beginPatrol(state,title,lastEvent=null,repeat=false){
 const speed=repeat&&read('patrolSpeed',1)===2?2:1;
 match={patrol:true,title,lastEvent,repeat,speed,pilots:[0,1],frames:[state],events:[]};
 drawPatrolTurn();
}
function drawPatrolTurn(){
 const s=match.frames.at(-1),u=s.units[s.actor];
 locked=false;
 if(s.result!==null)return patrolFinish(s);
 const tools=ib('settings()','settings','환경 설정')+ib('battleLog()','log','행동 기록')+ib('statusBoard()','info','전투 정보');
 const toggle=button('switchPatrolAuto()','','patrolAuto');
 const previous=match.events.at(-1)||match.lastEvent;
 const report=previous?lastPatrolMove(s,previous):'오른쪽은 관리국이 재구성한 행동 잔상입니다.';
 const banner=button(previous?'battleLog()':'patrolGuide()',report+icon('next'),'lastMove');
 const speed=match.repeat?button('switchPatrolSpeed()','×'+match.speed,'runSpeed','aria-label="재출동 2배속" title="재출동 2배속" aria-pressed="'+(match.speed===2)+'"'):'';
 const [code,name]=match.title.split('　');
 const zone=code+'<span class="ptFull">　'+name+'</span>';
 const headerText=header(zone,'유실 구역','patrolHome()','<div class="tools">'+tools+'</div>').replace('</b><small>','</b>'+speed+'<small>');
 view('arena','bridge combat',headerText+toggle+stage(s)+turnBar(s)+banner+'<section id="deck"></section>');
 game.classList.add('expedition');
 if(match.repeat)game.classList.add('returnRun');
 setPatrolPilot();
 // Time spent reading a skill or in a hidden tab never counts towards
 // an automatic move. Turning automation off cancels any pending move.
 const timer=setInterval(()=>{
  if(document.hidden||dialog.open||locked||!(u.stun||match.pilots[u.side]))return;
  if((match.wait-=match.speed)<=0)commit(s.turn,command);
 },100);
 cleanup=()=>clearInterval(timer);
 attachScene(s).speed=match.speed;
}
function switchPatrolSpeed(){
 if(!match?.patrol||!match.repeat||locked||dialog.open||!show||show.playing)return;
 match.speed=match.speed===2?1:2;show.speed=match.speed;
 save('patrolSpeed',match.speed);
 const el=$('.runSpeed');el.textContent='×'+match.speed;
 el.setAttribute('aria-pressed',String(match.speed===2));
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
  outcome.push(whoHit+' −'+total+(isBreak(e)?' · 보호막 파괴':'')+(hits.some(f=>f.crit)?' 치명':'')+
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
 '<b>회수반과 행동 잔상</b><p>오른쪽은 관리국이 대원들의 과거 행동으로 만든 잔상입니다. 잔상이 모두 멈추면 전투가 끝납니다. '+Duel.turnLimit(s)+'턴 안에 승부가 나지 않으면 무승부입니다.</p>'+
 '<b>직접 조작과 자동 전투</b><p>기술을 고르고 화살표가 뜬 대원을 누르면 발동합니다. 방어는 자신을 누르세요. 대원 초상화를 누르면 양측의 자세한 기술과 효과를 볼 수 있습니다.</p>'+
 '<p>시간제한은 없습니다. 첫 회수 후 같은 구역에 다시 출동하면 왼쪽 위에서 2배속을 켤 수 있습니다. 자동 전투를 끄면 이미 시작한 동작이 끝난 뒤 다음 아군부터 직접 조작합니다. 왼쪽 위 화살표로 구역에 돌아가도 지금 차례부터 이어갈 수 있습니다.</p>'+
 tempoGuide(s)+'<b>속성 상성</b><p>광열은 음파, 음파는 전류, 전류는 광열에 강합니다. 유리하면 피해가 15% 늘고 불리하면 15% 줄어듭니다. 치명타는 피해가 45% 늘어납니다.</p>'+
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
 const tag=role+'<span>　/　'+u.element+'</span>';
 const note=isSkipped?'기절로 이번 차례에 행동할 수 없습니다.':pilot?(command.target!==null?fighterLabel(s,command.target):aimNames[selected.target])+' 대상':selected.desc;
 const desc=pilot||isSkipped?'<b>'+selected.name+'</b>　'+note:skillCaption(u,m,selected);
 const limits=moveKeys.map(k=>Duel.reason(s,k)||(pilot?' ':''));
 const actions=button('projectMove()',icon('info')+'예상 결과','estimate',isSkipped?'disabled':'')+button('patrolGuide()',icon('book')+'전투 안내','help');
 const extra=isSkipped?'차례를 넘깁니다':pilot?'잠시 후 발동합니다':'';
 return deck(u.id,tag,desc,extra,techButtons(u.id,'mode',isSkipped?'':m,limits,s),actions,selected);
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
function actorBounds(s,i,el=null,w=innerWidth,H=innerHeight){
 const world=1600*H/w;
 const {x,y,h}=Formation.slot(i,s,H>=w,H<=730,world);
 const style={left:(100*x)+'%',top:(100*y)+'%',height:(100*h/world)+'%'};
 if(el){Object.assign(el.style,style);return}
 return 'left:'+style.left+';top:'+style.top+';height:'+style.height;
}
function placeTargets(){
 if(!actorsState||!game.classList.contains('arena'))return;
 const canvas=$('#action'),w=canvas?.clientWidth,h=canvas?.clientHeight;
 if(!w||!h)return;
 document.querySelectorAll('.actors>.actor').forEach((btn,i)=>{
  actorBounds(actorsState,i,btn,w,h);
 });
}
// A fold, dynamic browser bars and split windows can change the painted
// area after window.resize. Never replace the turn or its chosen move.
window.addEventListener('resize',placeTargets);
if(typeof ResizeObserver!=='undefined')new ResizeObserver(placeTargets).observe(game);
function stage(s,replay=false){
 actorsState=s;
 const n=Duel.teamSize(s);
 return '<canvas id="action"></canvas><div class="actors'+(n===4?' quartet':'')+'">'+s.units.map((v,i)=>{
  const p=people[v.id],tags=unitStatus(v).filter(f=>f.key!=='shield');
  const visible=v.shield?1:2;
  const codes=tags.slice(0,visible).map(f=>'<em class="'+(f.bad?'bad':'gain')+'">'+f.label+'</em>').join('');
  const waits=[v.cd?'스킬'+v.cd:'',v.ultCd?'궁'+v.ultCd:''].filter(Boolean);
  const extra=Math.max(0,tags.length+waits.length-visible);
  const cooling=waits.slice(0,Math.max(0,visible-tags.length)).map(label=>'<i>'+label+'</i>').join('');
  const guard=v.shield?'<b>◆'+v.shield+'</b>':'';
  return '<button class="actor s'+v.side+' slot'+i%n+(v.hp?'':' eliminated')+(s.actor===i&&s.result===null?' acting':'')+'" style="'+actorBounds(s,i)+'" onclick="'+(replay?'inspectUnit('+i+')':'target('+i+')')+'" id="f'+i+'" aria-label="'+fighterLabel(s,i)+'">'+
   '<span class="hpHint" aria-hidden="true"></span><span class="nameplate"><span>'+p.name+'　<b>'+(v.hp||'전투불능')+'</b></span>'+bar(v.hp,v.maxHp||p.hp)+
   '<span class="charge"><i class="'+(v.energy>0?'lit':'')+'"></i><i class="'+(v.energy>1?'lit':'')+'"></i></span>'+
   '<small class="marks">'+guard+codes+cooling+(extra?'<i>+'+extra+'</i>':'')+'</small></span></button>';
 }).join('')+'</div>';
}
function techButtons(id,fn,sel='',limits=[],s=null){
 const list=fn==='mode'?moveKeys:moveKeys.slice(0,3);
 return '<div class="techs">'+list.map((key,j)=>{
  const skill=moveInfo(s,id,key),label=skill.name,cost=limits[j],title=[moveKinds[j],label,combatTempo(skill),cost?.trim()].filter(Boolean).join(' · ');
  const demo=fn==='demoPlay'?'onpointerenter="demoDetails('+j+')" onfocus="demoDetails('+j+')" ':'';
  return button(fn+"('"+key+"')",seal(id,j,cost?.trim())+'<b>'+label+'</b>','tech '+(sel===key?'chosen':''),demo+'aria-label="'+title+'" aria-pressed="'+(sel===key)+'" title="'+title+'　'+skill.desc+'" '+(cost?'disabled':''));
 }).join('')+'</div>';
}
function deck(id,tag,desc,extra,buttons,submit,skill=null){
 const p=people[id];
 const timing=skill?tempoLabel(skill):'';
 return `<div class="console" style="--accent:${tints[id]}"><div class="avatar">${face(id)}</div><div class="intro"><div class="moveTitle"><small>${tag}</small><h2>${p.name}</h2>${timing}</div><p>${desc}</p><div class="predict">${extra}</div></div>${buttons}<div class="submit">${submit}</div></div>`;
}
function liveOrder(s){
 const ord=Duel.turnOrder(s),offset=paced(s)?0:ord.indexOf(s.actor);
 return ord.slice(offset).concat(ord.slice(0,offset)).filter(i=>s.units[i].hp);
}
function turnBar(s){
 const round=pad(s.turn)+'/'+Duel.turnLimit(s);
 const scout=button('inspectOpponent()','<strong>'+round+'</strong><span>'+(s.patrol?'잔상 기술':'상대 기술')+'</span>','scout','aria-label="'+s.turn+'턴 · '+(s.patrol?'행동 잔상':'상대 대원')+' 기술 보기" aria-haspopup="dialog"');
 return '<div class="order'+(Duel.teamSize(s)===4?' quartet':'')+(paced(s)?' timed':'')+'" role="group" data-round="'+pad(s.turn)+'/'+Duel.turnLimit(s)+'" aria-label="'+s.turn+'턴 · 행동 순서 · 대원 기술 보기">'+(s.patrol?'<small class="roundCount">'+pad(s.turn)+'<i>/'+Duel.turnLimit(s)+'</i></small>':'')+liveOrder(s).map((i,k)=>{
  const v=s.units[i],label=availability(s,i)+' · '+fighterLabel(s,i)+' · 체력 '+v.hp+' · 기술 보기';
  const time=paced(s)?'<i class="turnWait">'+(k?'+'+waitFor(s,i):'지금')+'</i>':'';
  return button('inspectUnit('+i+')',face(v.id)+'<span>'+squadSymbol(s,v)+'</span>'+time,'coin s'+v.side+(v.stun?' stunned':''),'data-unit="'+i+'" title="'+label+'" aria-label="'+label+'"');
 }).join('')+scout+'</div>';
}
function inspectOpponent(){
 const replay=screenName==='arena replay';
 if(dialog.open||show?.playing)return;
 const s=replay?historyData.frames[replayIndex]:match.frames.at(-1);
 const mine=s.patrol?0:!replay&&match.online&&!match.watching?match.pilots.indexOf(0):s.units[s.actor].side;
 const next=liveOrder(s).find(i=>s.units[i].side!==mine);
 if(next!==undefined)inspectUnit(next);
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
 if(position===0)return '이번 차례';
 if(paced(s))return (position===1?'다음 차례':'현재 '+(position+1)+'순위')+' · 준비까지 +'+waitFor(s,i);
 return position===1?'다음 차례':(position+1)+'번째 행동';
}
function inspectUnit(i){
 const replay=screenName==='arena replay',s=replay?historyData.frames[replayIndex]:match.frames.at(-1),u=s.units[i],p=people[u.id];
 const list=s.units.map((v,j)=>button('inspectUnit('+j+')',face(v.id)+'<span>'+squadSymbol(s,v)+'</span><b>'+who(s,j).name+'</b>','coin s'+v.side+(j===i?' chosen':'')+(v.hp?'':' defeated'),'aria-label="'+fighterLabel(s,j)+'" aria-pressed="'+(i===j)+'"')).join('');
 const info=s.patrol?(u.side?'행동 잔상':'회수반')+'　·　'+s.turn+'턴':(replay?'복기　·　'+pad(replayIndex)+'턴':'대원 분석　·　'+analysisClock());
 popup(info,'<div class="inspect"><div class="rosterTabs'+(Duel.teamSize(s)===4?' quartet':'')+'">'+list+'</div><div class="row"><h2>'+fighterLabel(s,i)+'</h2><b>체력 ' +u.hp+' / '+(u.maxHp||p.hp)+'　◆ '+u.shield+'</b></div>'+bar(u.hp,u.maxHp||p.hp)+(s.patrol?patrolAttributes(u):'')+
 '<div class="vitals"><b>'+availability(s,i)+'</b>　·　게이지 '+(u.energy||0)+'/2　·　'+(s.patrol?(u.side?'잔상':'장비')+' 보정 체력 +'+(u.maxHp-p.hp):p.equipment)+'</div>'+
 (currentRules(s)?statusLine(u)+abilityCards(u.id,s,i):'<p>이전 규칙의 기록입니다. 당시 체력과 행동은 저장된 값으로 표시합니다.</p>')+
 '<small>'+(s.patrol?'정보를 보는 동안 전투를 멈춥니다.':replay?'기록을 살펴보는 중입니다.':'확인 중에도 판단 시간이 흐릅니다.')+'</small></div>');
 dialog.scrollTop=0;skillPager(dialog);
}
function commandFor(s,i,m){
 const v=s.units[i],actor=s.units[s.actor],skill=moveInfo(s,actor.id,m);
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
 const c=aiIntent?command:commandFor(s,i,command.mode),skill=moveInfo(s,u.id,command.mode);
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
 if(paced(s)&&!aiIntent){
  // Never shift a live tap target. Preview a return point only if the
  // selected command or every available target gives the same answer.
  const paths=data?[data]:choices;
  const recovery=[...new Set(paths.map(p=>p.event.recovery))].sort((a,b)=>a-b);
  const common=paths[0],faster=recovery[0]<skill.recovery;
  const tempo=$('.moveTitle .moveTempo');
  if(tempo){
   const value=faster?(recovery.length>1?recovery.join('–'):skill.recovery+'→'+recovery[0]):skill.recovery;
   tempo.classList.toggle('accelerated',faster);
   tempo.textContent=combatTempo(skill,value);
  }
  const slot=p=>{
   const after=p.state;
   if(after.result!==null||!after.units[s.actor].hp)return -1;
   const order=liveOrder(after);
   return order[order.indexOf(s.actor)-1]??s.actor;
  };
  const pos=common?slot(common):-1;
  const marker=paths.every(p=>slot(p)===pos)?pos:-1;
  document.querySelectorAll('.order .coin').forEach(el=>el.classList.toggle('beforeReturn',+el.dataset.unit===marker));
  if(!c||c.target===null){
   info.textContent=help+' · 누르면 즉시 확정'+(faster?' · 파괴 시 복귀 −12':'');
  }else if(isBreak(data.event)){
   const hit=brokenAt(data.event.effects.find(f=>f.i===i&&brokenAt(f)));
   info.textContent=who(s,i).name+'　체력 '+s.units[i].hp+' → '+data.state.units[i].hp+'　'+(hit?hit+'타에 ':'')+'보호막 파괴';
  }
 }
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
  const fracture=brokenAt(preview?.event.effects.find(f=>f.i===j&&brokenAt(f)));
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
  if(fracture)msg[1]=fracture+'타 파괴';
  b.classList.toggle('benefit',shield>=0&&!diff&&!!next&&v.side===u.side);
  b.classList.toggle('fatal',!!(v.hp&&next&&!next.hp));
  hint.textContent=msg[0]||'';
  if(msg[1]){const sub=document.createElement('span');if(fracture)sub.className='shatter';sub.textContent=' '+msg[1];hint.append(sub)}
  if(b.classList.contains('valid'))b.setAttribute('aria-label',fighterLabel(s,j)+' · 체력 '+v.hp+' · 보호막 '+v.shield+' · '+skill.name+' 즉시 사용 · 예상 '+msg.join(' '));
  const pct=x=>x*100/(v.maxHp||who(s,j).hp)+'%';
  b.style.setProperty('--cutFrom',pct(next?.hp??v.hp));
  b.style.setProperty('--cutTo',pct(v.hp));
 }
}
function refresh(){
 const s=match.frames.at(-1),a=s.actor,u=s.units[a],pilot=u.stun||match.pilots[u.side]%3,m=command.mode;
 const selected=moveInfo(s,u.id,m);
 const desc=skillCaption(u,m,selected);
 const limits=moveKeys.map(k=>Duel.reason(s,k)||(pilot?' ':''));
 const label=side(u.side)+'팀<span>　/　'+(match.watching?'실시간 관전':match.online&&pilot?'상대':labels[match.pilots[u.side]])+'</span>';
 const actions=pilot?'<small>판단 중</small>':button('projectMove()',icon('info')+'예상 결과','estimate')+button('exchange()',icon('bolt')+'외부 모델','transfer');
 $('#deck').innerHTML=s.patrol?patrolDeck(s,pilot,m,selected):deck(u.id,label,pilot?'행동 분석 중…':desc,pilot?(match.watching?'위 초상화를 눌러 기술 보기':match.online?'상대의 행동을 기다립니다':'공개된 전투 상태로 판단 중'):'',techButtons(u.id,'mode',pilot?'':m,limits,s),actions,pilot?null:selected);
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
 return e.effects.map(f=>fighterLabel(s,f.i)+(f.burn?' 화상':'')+(f.shield!==undefined?' ◆ +'+f.shield:' −'+f.loss+(f.blocked?' (흡수 '+f.blocked+')':'')+(brokenAt(f)?' · '+brokenAt(f)+'타 파괴':''))).join('　');
}
function actionNotes(e){
 return (e.notes||[]).length?'<div class="moveNotes">'+e.notes.join('　·　')+'</div>':'';
}
function moveResult(s,e){
 if(!paced(s)||!Number.isFinite(e.recovery))return '';
 const hits=e.beats?.length,broken=e.effects.filter(f=>brokenAt(f));
 const bonus=broken.length===1?brokenAt(broken[0])+'타째 파괴':broken.length?'보호막 '+broken.length+'개 파괴':'';
 return [bonus||(hits?hits+'타':''),'복귀 '+e.recovery].filter(Boolean).join(' · ');
}
function hitTrace(f){
 if(!f?.hits?.length||f.hits.length===1&&!brokenAt(f))return '';
 return '<div class="hitTrace">'+f.hits.map((h,j)=>{
  const text=[h.blocked?'◆−'+h.blocked:'',h.loss?'−'+h.loss:''].filter(Boolean).join(' ');
  const details=(j+1)+'타 · '+h.at+'ms · 흡수 '+h.blocked+' · 피해 '+h.loss+(h.broken?' · 보호막 파괴':'')+' · 잔여 체력 '+h.hp+' · 보호막 '+h.shield;
  return '<span role="img" aria-label="'+details+'" title="'+details+'" class="'+(h.broken?'shatter':'')+'"><i>'+(j+1)+'타'+(h.broken?' 파괴':'')+'</i> '+(text||'0')+'</span>';
 }).join('')+'</div>';
}
function returnLine(s,state,e){
 if(!paced(s))return '';
 const text=moveResult(s,e),i=e.actor;
 const next=state.result===null&&state.units[i].hp?liveOrder(state):[];
 const rank=next.indexOf(i);
 const resumed=rank<0?'':rank===0?'곧바로 다시 행동':'현재 '+(rank+1)+'순위로 복귀';
 return '<div class="returnLine"><b>'+text+'</b>'+(resumed?'<span>'+resumed+'</span>':'')+'</div>'+
  (next.length?'<div class="futureOrder" style="--slots:'+next.length+';--half:'+Math.ceil(next.length/2)+'" aria-label="행동 후 준비 순서">'+next.map((k,j)=>{
   const v=state.units[k];
   return '<span class="s'+v.side+(k===i?' returns':'')+'" title="'+fighterLabel(state,k)+'">'+squadSymbol(state,v)+' '+who(state,k).name.slice(-2)+' <i>'+(j?'+'+waitFor(state,k):'다음')+'</i></span>';
  }).join('')+'</div>':'');
}
function outcome(s,state,e){
 const changes=s.units.map((u,i)=>{
  const v=state.units[i],numbers=[];
  const diff=(key,label)=>{if(u[key]!==v[key])numbers.push(label+' '+u[key]+' → '+v[key])};
  diff('hp','체력');diff('shield','◆');diff('energy','충전');diff('cd','스킬 대기');diff('ultCd','궁극기 대기');
  const before=unitStatus(u),after=unitStatus(v);
  const delta=(a,b,sign)=>a.filter(x=>!b.some(y=>x.key===y.key)).forEach(x=>numbers.push(sign+x.label));
  delta(after,before,'+');delta(before,after,'−');
  const impact=e.effects.find(x=>x.i===i&&x.hits)||e.effects.find(x=>x.i===i);
  if(e.effects.some(x=>x.i===i&&x.burn))numbers.push('화상 피해 포함');
  if(impact?.blocked)numbers.push('흡수 '+impact.blocked);
  if(!numbers.length&&!impact)return '';
  return '<div class="change '+(s.patrol?'patrolChange ':'')+'s'+u.side+'"><b>'+fighterLabel(s,i)+'</b><div>'+(numbers.join('　')||'변화 없음')+(u.hp&&!v.hp?'　<strong>전투불능</strong>':'')+hitTrace(impact)+patrolOdds(impact)+'</div></div>';
 }).join('');
 const next=state.result===null?'다음 행동　'+fighterLabel(state,state.actor):state.result===2?'무승부':s.patrol?(state.result?'잔상 우세':'회수반 승리'):side(state.result)+'팀 승리';
 return changes+returnLine(s,state,e)+actionNotes(e)+'<small>'+next+'</small>';
}
function projected(s,c,chosen=false){
 const result=Duel.preview(s,c);
 if(!result)return '';
 const ability=moveInfo(s,s.units[s.actor].id,c.mode);
 const label=c.target===null?aimNames[ability.target]:fighterLabel(s,c.target);
 return '<section class="forecast'+(chosen?' actual':'')+'"><b>'+ability.name+'　›　'+label+(chosen?'　✓ 실제 선택':'')+'</b>'+outcome(s,result.state,result.event)+'</section>';
}
function projectMove(){
 if(locked)return;
 const s=match.frames.at(-1),id=s.units[s.actor].id,skill=moveInfo(s,id,command.mode);
 popup('예상 결과　·　'+(s.patrol?s.turn+'턴':analysisClock()),'<div class="tactDetail">'+(s.patrol?'<p>치명타와 확률 효과가 없을 때의 수치입니다. 피해는 상성을, 발동률은 저항과 연계 조건을 반영합니다.</p>':'')+'<p><b>'+who(s,s.actor).name+'　·　'+skill.name+'</b> '+tempoLabel(skill)+'<br>'+skill.desc+'</p>'+
 (paced(s)?'<small>◆는 보호막입니다. 깨면 복귀 시간이 12 줄어듭니다. 순위는 이후 행동에 따라 달라질 수 있습니다.</small>':'')+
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
 const note=paced(s)?'처음에는 각자 한 번씩, 이후에는 준비까지 남은 시간이 짧은 순서로 행동합니다. 동률이면 첫 순서를 따릅니다. 보호막을 깨면 복귀 −12. 금빛 표시는 예상 복귀 위치입니다.':'이전 규칙 · 고정 순서';
 const slots=paced(s)&&s.result===null?Duel.turnOrder(s):s.units.map((_,i)=>i);
 return '<div class="reportTable"><p>'+note+'<br>대원을 눌러 기술과 남은 효과를 확인하세요.</p>'+slots.map(i=>{
  const v=s.units[i];
  return button('inspectUnit('+i+')',face(v.id)+'<div><b>'+fighterLabel(s,i)+'</b>　'+(v.hp?'체력 '+v.hp+'/'+(v.maxHp||who(s,i).hp):'전투불능')+'　◆ '+v.shield+
  '<br>'+availability(s,i)+'　·　충전 '+(v.energy||0)+'/2'+(v.hp&&s.result===null&&currentRules(s)?'　·　스킬 '+(Duel.reason({...s,actor:i},'skill')||'준비')+'　·　궁극기 '+(Duel.reason({...s,actor:i},'ult')||'준비'):'')+(v.element?'　'+v.element:'')+(unitStatus(v).map(x=>'　<span class="'+(x.bad?'bad':'gain')+'">'+x.label+'</span>').join(''))+
  '</div>'+icon('next'),'reportUnit s'+v.side);
 }).join('')+'</div>';
}
function battleLog(){
 const isReplay=screenName==='arena replay',src=isReplay?historyData:match;
 const carried=src.patrol&&src.lastEvent;
 const items=carried?[carried,...src.events]:src.events;
 const rows=items.map((e,i)=>{
  const s=src.frames[carried?Math.max(0,i-1):i],v=s.units[e.actor];
  const name='<small>'+pad(e.turn)+'</small>　'+fighterLabel(s,e.actor)+'　'+actionName(s,e);
  const content='<b>'+name+'</b><span class="resultTempo">'+moveResult(s,e)+'</span><p>'+effects(s,e)+'</p>'+actionNotes(e);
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
 const title=result===2?'무승부':result==null?'진행 기록':side(result)+'팀 승리';
 view('arena replay','bridge combat',header(title,(historyData.spectating?'관전 기록　/　':'REPLAY　/　')+Duel.teamSize(s)+' VS '+Duel.teamSize(s)+'　/　'+events.length+' TURNS','setup()','<div class="tools">'+ib('battleLog()','log','행동 기록')+ib('replayStats()','info','전투 정보')+'</div>')+
 stage(s,true)+(paced(s)&&s.result===null?turnBar(s):'')+'<section class="dock"><div class="timeline"><p>'+txt+(n?'<span class="resultTempo">'+moveResult(s,e)+'</span>':'')+'</p>'+
 '<div class="row">'+button('review('+(n-1)+')','이전','btn',n?'':'disabled')+'<input aria-label="복기 턴" type="range" min="0" max="'+events.length+'" value="'+n+'" onchange="review(+this.value)"><b>'+pad(n)+'</b>'+button('review('+(n+1)+')','다음','btn',n===events.length?'disabled':'')+'</div></div>'+
 '<div class="actions">'+button('whatIf()',currentRules(s)?'다른 선택':'상세 기록','btn',n?'':'disabled')+button('replayAction()',icon('play')+'이 턴 재생','btn',replayable?'':'disabled')+button('setup()',historyData.spectating?'관전 마치기':'다시 편성','btn primary')+'</div></section>');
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
 const packet={rules:s.rules,turn:s.turn,limit:Duel.turnLimit(s),order:Duel.turnOrder(s),teamSize:Duel.teamSize(s),actor:s.actor,
  units:s.units.map((u,index)=>({index,...people[u.id],...u,maxHp:people[u.id].hp,statuses:unitStatus(u),
   abilities:Object.fromEntries(moveKeys.map(m=>[m,moveInfo(s,u.id,m)]))})),
  actions:options.map((c,choice)=>{
   const {state,event}=Duel.preview(s,c);
   return {choice,...c,effects:event.effects,notes:event.notes,recovery:event.recovery,nextOrder:paced(s)&&state.result===null?liveOrder(state):undefined,nextActor:state.result===null?state.actor:null,result:state.result,
    changes:state.units.map((u,index)=>({index,...u})).filter(({index,...u})=>Object.keys(u).some(k=>u[k]!==s.units[index][k]))};
  })};
 const ordering=paced(s)?'order는 현재 준비 순서입니다. 각 행동 후 readyAt이 가장 작은 대원부터, 동률은 편성대로 A1 B1 A2 B2 순입니다. recovery가 작을수록 빨리 복귀하며 보호막 파괴 시 12 단축됩니다(행동당 한 번). actions.recovery에 이미 반영됩니다. nextOrder는 행동 직후의 생존 대원 순서입니다. effects.hits는 실제 타격별 피해와 흡수 내역이며 loss와 blocked는 합계입니다. cd와 ultCd는 각각 skill과 ult 재사용까지 남은 본인 차례 수입니다.':'order를 순환합니다. cd는 skill 재사용까지 남은 본인 차례 수입니다.';
 const req=Duel.teamSize(s)+'대'+Duel.teamSize(s)+' 순차 대전입니다. actor의 팀이 상대 팀 전원을 전투불능으로 만들도록 actions 중 하나를 고르세요. '+ordering+' 체력이 0인 대원은 건너뜁니다. hit·skill·guard는 energy +1, ult는 2를 소모합니다. guard는 연속으로 사용할 수 없습니다. actions의 changes는 행동 후 바뀐 대원의 상태이며 result는 승리 팀, 2는 무승부, null은 진행 중입니다. 응답은 turn과 choice 숫자만 담은 JSON으로 주세요. 예시 {"turn":'+s.turn+',"choice":0}\n'+JSON.stringify(packet);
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
   $('#validity').textContent=[actionName(s,e),effects(s,e),moveResult(s,e)].filter(Boolean).join(' · ');$('#sendMove').disabled=false;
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
 deck(id,p.role,'','',techButtons(id,'demoPlay'),button('showcase(0,true)',icon('play')+'전체 재생','btn primary'))+
 button('showcase(demoId)','시연 중지','stopDemo btn'));
 attachScene(pair(id),'demo');
 demoDetails(0);
 if(run)demoPlay('hit');
}
function demoDetails(j){
 const skill=moveInfo(null,demoId,moveKeys[j]),info=$('.showcase .intro');
 if(!info)return;
 info.querySelector('p').innerHTML='<b>'+moveKinds[j]+' · '+skill.name+'</b>　'+tempoLabel(skill);
 info.querySelector('.predict').textContent='기술을 눌러 시연 · 복귀가 짧을수록 빠른 다음 차례';
 document.querySelectorAll('.showcase .tech').forEach((el,i)=>el.classList.toggle('demoFocus',i===j));
}
function demoPlay(mode){
 if(show.playing)return;
 const id=demoId,loop=loopDemo;
 const all=['hit','skill','ult'],j=all.indexOf(mode);
 demoDetails(j);
 // Resolve using the same abilities as combat and display only the two
 // figures visible on this stage. No story or match data is mutated.
 const team=[id,(id+1)%people.length,(id+2)%people.length];
 const scene=Duel.start([team,[team[1],id,team[2]]],0);
 scene.units.forEach(v=>{v.shield=0;v.energy=2});
 const move=Duel.commands(scene).find(c=>c.mode===mode);
 const {event}=Duel.preview(scene,move);
 const e={...event,target:event.target===3?1:event.target,effects:event.effects.filter(f=>f.i===0||f.i===3).map(f=>({...f,i:f.i===3?1:0}))};
 if(event.beats)e.beats=event.beats.slice(0,Math.max(0,...e.effects.map(f=>f.hits?.length||0)));
 if(loop)game.classList.add('loop');
 show.play(e,pair(id),()=>{
  if(loop){
   if(j<2)demoPlay(all[j+1]);
   else if(id+1<people.length){demoId=id+1;show.s=pair(demoId);warmScene(show.s,'demo');warmCombat('arena showcase');demoPlay('hit')}
   else showcase(0);
  }
 });
}

;
'use strict';
const transferScript=[
 ["강재인","칠 반, 물러나요! 지금 바로 이송합니다!"],
 ["윤서하","안 돼요! 지금 옮기면 죽어요!"],
 ["강재인","나도 못 멈춰요. 두 줄 걸리면 문이 잠겨요!"],
 ["윤서하","제가 막을게요! 해온 씨, 선우 씨 좀 봐 줘요!"],
 ["문해온","선배, 지금이야! 이 박자에 맞춰!"],
 ["백도경","문이 닫힙니다. ……아직은 안 돼."],
 ["강재인","지난번엔 늦게 데려갔다고, 내 짝이 교체됐어요."],
 ["선우","아까처럼…… 조금만 기다려 주실래요?"],
 ["선우","그 빨간 등, 한 번만 더 가려 주세요."],
 ["관리국 이송과","이송 지연. 책임자 서명을 요청합니다."],
 ["문해온","선배, 맥박이 돌아왔어! 아직 살아 있어!"],
 ["백도경","다섯 번째예요. 이게 마지막입니다!"],
 ["선우","……무서워요. 나, 죽기 싫어요."],
 ["강재인","칠 반. 누가 책임질 거예요?"],
 ["선우","하얀 옷…… 내 손 좀, 잡아 줘요."],
 ["윤서하","윤서하입니다. 제가 책임질게요."],
 ["윤서하","잠깐, 문이 잠겼어요! 선우 씨! 선우 씨!"]
];

function field(){
 autoRead=false;
 const rhythm=story.echo===0;
 const {pattern,shield:shieldPower,rest}=transferRules(story);
 const power={hit:1,skill:2,ult:3};
 const echoName=rhythm?'해온의 박자':'도경의 안내';
 const relay=rhythm?'박동 동기화':'이송문 지연';
 const quotes=[rhythm?4:5,6,story.care===0?7:8,9,rhythm?10:11];
 const state=()=>({actor:0,result:null,units:[
  // The renderer uses hp as a visibility flag. Neither person can be hit.
  {id:0,side:0,hp:1,shield:guard?1:0},{id:4,side:1,hp:1,shield:0}
 ]});
 const restored=story.progress,moves=restored?.moves.slice()||[];
 let {turn,heat,wait,locks,spent}=transferState(story,moves);
 let guard=false,mode='hit',timer,auto=false,live=true,phase=restored?.phase||'opening',part=restored?.part||0,stageTime=0,cut=0,blocked=0;
 const checkpoint=()=>rememberTask({kind:'field',phase,part,moves:moves.slice()});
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
  '<p>선우 씨의 박동이 다섯 번 이어질 때까지 이송을 막으세요. 서하는 두 사람 사이의 억제 띠만 끊습니다. 놓친 띠가 두 줄이 되면 이송문이 잠깁니다.</p>'+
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
  checkpoint();
  const ids=script(),n=ids[part],[speaker,text]=transferScript[n],last=part===ids.length-1;
  const openingNow=phase==='opening',failed=phase==='closed';
  const label=failed?'다시 시도':last?(openingNow?'띠 가로막기':'기록 계속하기'):'다음';
  const info=openingNow?'제09 회수반　·　강제 이송':failed?'이송문 잠김':'현장 수정　·　책임자 지정';
  const role=['제09 회수반　/　이송 담당','제07 회수반　/　응급기록사','을지 인쇄소　/　문선공'][speaker==='강재인'?0:speaker==='윤서하'?1:2];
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
  if(phase==='closed'){delete story.progress;return field()}
  if(++part<script().length)return talk();
  if(phase==='opening')return start();
  forward();
 }
 function start(){
  if(!live||phase!=='opening')return;
  phase='play';part=0;nextAttempt();
 }
 window.startTransfer=start;
 window.advanceTransfer=advance;
 window.repeatTransfer=()=>{if(live&&!scene.playing)voiceLine(transferScript[phase==='play'?quotes[turn]:script()[part]][1])};
 function nextAttempt(){
  checkpoint();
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
    const tail=best(n+1,m==='ult'?0:Math.min(2,energy+1),m==='skill'?rest:Math.max(0,cool-1),used||protect);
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
  moves.push(power[mode]-1+(guard?3:0));
  const next=transferState(story,moves);
  guard=false;
  scene.play({actor:0,mode,effects:[]},state(),()=>{
   if(!live)return;
   ({turn,heat,wait,locks,spent}=next);mode='hit';
   if(locks>=2)return finish(true);
   if(turn===pattern.length)return finish(false);
   nextAttempt();
  });
 }
 if(phase==='play')nextAttempt();else talk();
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
 const stages=['두 번째 밤','교대 전 확인','수신기 잡음 조사','선우 씨에게','교대 메모','문선공의 교정','오전 3시 08분','야간 교대'];
 const stock=['02:14　옛 방송이 흘러나올 때','05:10　첫차 시각','탁자를 두드리자 말이 섞임','도경 씨를 보고 말을 멈춤'];
 const lines=[
  ['02:12　복도에 붉은 등이 켜질 때','학교 종이 울리고 말이 섞임'],
  ['02:12　복도 수신등이 켜질 때','선생님 말이 활자 얘기에 섞임']
 ];
 const memo='오전 2시 12분. 복도 수신등이 붉어지자 선우 씨 말에 다른 말이 섞이기 시작했다.<br>“님 자는 오른쪽 칸에, 실내화는 왼쪽 줄에.”';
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
  #back.lab.ah-workshop{background-size:auto max(100dvh,108vw);background-position:left 45%;filter:blur(3px)}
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
  @media(max-aspect-ratio:1/1){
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
   .afterhours .ah-room{padding-top:.7rem;grid-template-columns:33% 67%;width:95%}
   .ah-card{font-size:.96rem;gap:.58rem;padding:1rem 1.2rem}
   .afterhours .ah-art{position:sticky;top:0;height:85dvh;align-self:start}
   .ah-art .unit,.ah-art .u1{height:107dvh}
   .ah-art .ah-strip{width:96%;left:2%;top:63%;font-size:.92rem;padding:.5rem}
   .ah-card .row{gap:.28rem}
   .ah-ch button{padding:.5rem .25rem;justify-content:center}
   .ah-card .ah-link{font-size:.85rem}
   .ah-card .primary{min-width:50%}
   .ah-time b{font-size:2.3rem}
   .ah-slip{padding:.7rem .88rem}
  }
  @media(prefers-reduced-motion:reduce){.ah-card,.ah-slip,.ah-art .unit,.ah-scope .ah-pass{animation:none}}
  `;
  document.head.append(style);
 }
 function transcript(){
  const ch=d.ch;
  if(ch===0)return slip('02:12:09　/　공방의 낡은 탁자','탁, 탁. 잠시 뒤에 낮고 무거운 소리가 한 번 더 난다.')+
   quote(1,story.echo===0?'내가 이송반 앞에서 두드린 건 이거보다 빨랐어. 봐, 선우 씨가 두 번 치셔서 내가 손 뗐지? 맨 끝에 저건……':'세 번 아냐, 선배. 우리 둘이 약속한 건 딱 두 번이거든. 그때 내가 손을 뗐고. 맨 끝에 저건……')+
   '<p>해온이 탁자에서 팔꿈치를 뗐다. 덜컥. 다 닫히지 않는 맨 아래 서랍이 울렸다.</p>'+
   quote('선우','그때 벌써 실내화 얘길 하고 있었어요. 자꾸 뒷말이 나오려고 해서, 두 번 쳤어요.');
  if(ch===1)return slip('02:14:00　/　폐선 전 안내 녹음','구내 방송에 섞여 들어온 옛 음성. 끝에 기침 소리가 두 번 남았다.')+
   quote('백도경 · 녹음','이 역의 첫차는 오전 다섯 시 십 분입니다. ……죄송합니다. 물 좀 마시고 처음부터 다시 할까요?')+
   '<p>'+(story.echo===1?'이송을 늦추려고 무전으로 안내를 내보낼 때도 도경 씨는 이 대목에서 숨을 쉬었다.':'문장 끝에서야 도경 씨 목소리인 걸 알았다. 지금보다 훨씬 말이 빨랐다.')+'</p>'+
   quote('선우','아까 그 소리가 났을 때요. 그분이 또 날 데리러 오신 줄 알았어요.')+
   quote(0,'저도 놀랐어요. 제가 문을 열어 봤는데 복도엔 아무도 없었어요.');
  return slip('02:12:03　/　복도 수신기','접점이 붙는 소리. 수신등이 꺼져 있다가 붉게 켜진다. 복도 마이크에는 이 짧은 소리만 남았다.')+
   quote('차이솔의 필담','유리문에 불빛이 비쳐서 뒤를 봤어요. 선우 씨가 구두를 벗고 계셨어요. 한 짝만요.')+
   quote('선우','구두 벗은 거 어떻게 아셨어요? 종 치면 갈아 신어야 하는데, 한쪽이 영 안 벗겨져서……');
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
  if(d.open[ch])return tabs+transcript()+'<div class="row"><small>복원　'+count+' / 3</small>'+(count===3?go('세 시각을 대조한다'):k('ch'+d.open.indexOf(false),'다음 채널'+icon('next'),'btn primary'))+'</div>';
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
  return '<p>다음 반이 혼선의 시작을 알 수 있게 시각과 증상을 하나씩 고르세요. 선우 씨와 함께 읽고 고칠 수 있습니다.</p>'+
   '<div class="ah-select">'+list.map((line,i)=>{const picked=d.selected.includes(i);return k('add'+i,'<span>'+(picked?'✓':'')+'</span>'+line,'btn','aria-pressed="'+picked+'"')}).join('')+'</div>'+
   slip('교대 메모 초안　/　윤서하',[0,1].map(i=>(i+1)+'.　'+(list[d.selected[i]]||'_________________')).join('<br>'))+
   '<div class="row">'+k('back','다시 물어보기','ah-link')+k('check','함께 읽기','btn primary',d.selected.length===2?'':'disabled')+'</div>';
 }
 function page(){
  const a=lines[d.ask],words=d.ask===1;
  switch(d.stage){
   case 0:return slip('관리국　/　04–071　현장 수정 기한 72시간','<div class="ah-time"><b>02:12</b><div><strong>제4격리동 공방</strong>기한 만료 시 복원소 이송</div></div>')+
    '<p>낮에 선우 씨가 찾아 준 ‘님’ 자가 탁자에서 툭 떨어졌다. 주워서 어디에 넣을지 묻자 선우 씨가 손가락으로 활자장을 짚었다.</p>'+
    quote('선우','님 자는 오른쪽 칸에, 실내화는 왼쪽 줄에. ……어머. 서하 씨, 나 방금 뭐라고 했어요?')+
    '<p>탁, 탁. 약속한 대로 해온이 곧장 선우 씨 손목에서 손을 뗐다.</p>'+
    quote(1,'선배. 방금 몇 분이었어? 저 빨간 거, 언제부터 켜져 있었지?')+go('복도 쪽을 본다');
   case 1:return '<p>'+(story.care===0?'인쇄소에서 그랬듯이 선우 씨 곁에 앉았다. 선우 씨가 내 소매를 잡고 복도 쪽을 가리켰다.':'인쇄소에서 그랬듯이 손으로 붉은 등을 가렸다. 손가락 사이로 빛이 새자 선우 씨가 그 위에 손을 포갰다.')+'</p>'+
    quote('선우','종 치는 소리 안 들려요? 아까부터 학교 종이 울려요.')+
    '<p>인쇄소에선 손목이 울렸다. 이번엔 내 귀가 닿을 만큼 가까이 가도 조용했다.</p>'+ 
    quote(1,'다음 반이 언제부터 이랬냐고 물을 텐데. 선배, 설마 시계 안 봤어? ……잘됐네. 나도 안 봤거든.')+
    '<p>'+(story.report===0?'관리국에 보낸 보고서에는 기억 87명분이라고 썼다.':'관리국에 보낸 보고서에서 겹친 기억이 몇 명분인지 쓰는 칸은 비워 뒀다.')+' 해온과 따로 교대 메모를 쓰려는데 구내 스피커에서 낯익은 목소리가 튀어나왔다.</p>'+
    quote('차이솔의 필담','제 귀로 들어오면 관리국도 들어요. 수신기에 남은 잡음만 글로 옮겨 볼게요. 세 군데 다 시계가 달려 있어요.')+go('수신기 켜기');
   case 2:return receiver();
   case 3:return '<p>세 시가 다 돼서야 세 군데 시계를 맞춰 봤다. '+['해온이 열린 서랍 틈에 장갑을 끼웠다. 팔을 떼도 이제 세 번째 소리는 나지 않았다.','해온이 안내 방송 채널을 닫았다. 선우 씨가 문에서 눈을 뗐다.','해온이 수신등 앞에 손을 댔다. 손바닥이 빨갛게 비쳤다.'][d.first]+'</p>'+
    quote(1,'두 시 십이 분에 불이 들어오고, 여섯 초 뒤에 두 번 두드리셨어. 도경 씨 방송은 그보다 나중이고.')+
    quote('선우','서하 씨. 나 잘 때 누가 와서 물어보면, 아까 그 얘긴 좀 대신 해 주실래요? 내가 또 딴소리를 할까 봐.')+
    '<p>나는 연필을 들고 머뭇거렸다. 그 여섯 초 동안 선우 씨한테 무슨 일이 있었는지, 곁에 있던 나도 몰랐다.</p>'+
    options('ask',['“종소리가 언제부터 들렸어요?”','“원래 무슨 말씀을 하려셨어요?”']);
   case 4:return quote('선우',words?'님 자는 오른쪽 칸에 넣으라고요. 그 불이 켜지는 순간에 실내화 얘기가 끼어들었어요. 아이들을 줄 세우는 말투로요.':'문에 빨간 빛이 비치자마자요. 땡, 땡. 늦은 애들 이름을 부르려고 했어요. 서하 씨한테 활자 얘기를 하던 참이었는데.')+compose();
   case 5:return slip('선우 씨가 연필로 짚은 곳',a[0]+'<br><del>'+a[1]+'</del>')+
    quote('선우',words?'여기 선생님이라고 쓰셨어요. 그건 나도 몰라요. 내가 한 말 그대로 읽어 봐요.':'여기, 종이 울렸다고 쓰면 다음 분이 종부터 찾으러 가실 텐데. 서하 씨는 못 들으셨잖아요.')+
    quote(0,'님 자는 오른쪽 칸에, 실내화는 왼쪽 줄에.')+
    quote('선우','네. 앞에 건 지금도 가르쳐 드릴 수 있어요. 내가 문선공이었잖아요. 저 칸은 눈 감고도 찾아요.')+
    quote(1,'이야, 선배. 교대 메모 한 장에 문선공 선생님이 직접 교정도 봐 주시네. 나도 하나 봐 달라고 해야지.')+go('선우 씨의 말을 그대로 적는다');
   case 6:return slip('야간 교대 메모　/　공방',memo)+
    '<p>세 시 팔 분. 야간 순찰을 도는 09반 강재인이 문 앞에 섰다. 관리국에 보낼 서류를 양손 가득 안고 있었다.</p>'+
    quote('강재인','교대 때 제가 또 올게요. 적어 둔 게 있으면 지금 받아 갈까요?')+
    '<p>컵 밑에 두면 아침에 선우 씨도 다시 읽을 수 있다. 재인 씨가 갖고 가면 다음 반이 들어오기 전에 읽을 수 있다. 종이는 이 한 장뿐이었다.</p>'+
    options('send',['선우 씨의 컵 밑에 놓는다','재인 씨의 소매에 끼워 준다']);
   case 7:return slip(d.delivery?'재인 씨 소매에 접어 넣은 메모':'선우 씨 컵 밑에 놓은 메모',memo)+
    '<p>'+(d.delivery?'재인 씨의 소매 끝을 두 번 접어 종이를 감싸 주었다. 복도 모퉁이를 돌 때까지 그 팔만 흔들리지 않았다.':'선우 씨가 컵을 살짝 들었다. 종이 귀퉁이가 젖지 않게 컵 밑의 물기를 손바닥으로 훔치고 다시 내려놨다.')+'</p>'+
    '<p>해온이 작업복의 이름표를 내밀었다. 선우 씨가 이름 오른쪽의 손톱만 한 빈자리를 짚었다.</p>'+
    quote('선우','여기 글자 하나 빠졌네. 문해온…… 님.')+
    quote(1,'……한 번만 더 해 봐요. 이번엔 선배 안 들리게.')+
    '<p class="ah-note">나는 돌아앉아 오른쪽 칸에 ‘님’ 자를 도로 넣었다. 뒤에서 해온이 작게 웃었다.</p>'+
    '<div class="row">'+k('replay',icon('repeat')+'다시 교대하기','btn')+k('done',story.chapter===4&&story.pos===0?'5화 이어서':'기억보관소','btn primary')+'</div>';
  }
 }
 function fx(name,level){if(typeof playFX==='function')playFX(name,level)}
 function render(){
  save(key,d);
  const who=[1,2,peopleOnDuty[d.ch],0,0,1,0,1][d.stage];
  const sub=d.stage===2?'CH. 0'+(d.ch+1)+'　 /　'+names[d.ch]+(d.ch===1?' · 녹음':''):'심야 교대　 /　'+pad(d.stage+1);
  const ticks=stages.map((_,i)=>'<i class="'+(i<=d.stage?'on':'')+'"></i>').join('');
  const title=['오른쪽 칸','누가 시계 봤어?','세 갈래의 소리','여섯 초 사이','연필로 두 줄','여긴 고쳐 주세요','한 장뿐인 메모','빠진 글자'][d.stage];
  const panel='<div class="row"><div class="ah-led"><em></em><small>'+stages[d.stage]+'</small></div><div class="ah-ticks">'+ticks+'</div></div><h1>'+title+'</h1>'+page();
  if(screenName!=='afterhours'){
   view('afterhours','lab ah-workshop',header('심야 교대','EX　/　04–071',exit)+
    '<div class="ah-room"><div class="ah-art" aria-hidden="true"></div><article class="ah-card"></article></div>');
   $('.ah-room').addEventListener('click',e=>{
    const b=e.target.closest('button[data-ah]');
    if(b&&!b.disabled)act(b.dataset.ah);
   });
  }
  $('#back').className=d.stage===2?['lab ah-workshop','station','ward'][d.ch]:'lab ah-workshop';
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
    const text={0:'도경 씨 방송은 두 시 십사 분이야. 그땐 내가 이미 선우 씨 손목에서 손을 뗐어.',2:'다섯 시 십 분은 방송에서 말한 첫차 시각이야. 선배, 지금 아직 새벽 세 시도 안 됐거든?',3:'거꾸로야. 말이 섞이니까 멈추라고 두 번 두드리신 거야.',5:'선배가 복도에 나가 봤잖아. 그건 옛날 방송이고, 도경 씨는 여기 안 왔어.'};
    popup('해온이 짚은 줄',slip('교대 메모 초안',notes()[other])+ '<p>“'+text[other]+'”</p>'+button('dialog.close()','다시 적기','btn primary'));
    d.selected=d.selected.filter(x=>x!==other);
    render();return;
   }
   d.stage=5;
  }
  else if(cmd.startsWith('send')){d.delivery=i;d.stage=7;fx('latch',.5)}
  else if(cmd==='done')return story.chapter===4&&story.pos===0?continueMain():archive(1);
  else if(cmd==='replay')d=init();
  render();game.scrollTop=0;
  if(game.scrollHeight>game.clientHeight+2&&$('.ah-card').getBoundingClientRect().bottom>innerHeight)
   game.scrollTop=Math.min(game.scrollHeight-game.clientHeight,Math.max(0,$('.ah-card').offsetTop));
 }
 return function afterhours(origin='home'){
  if(!laterNight())return popup('심야 교대','4화를 마친 뒤 열리는 두 번째 밤의 기록입니다.');
  install();
  exit=origin==='break'?'intermission()':origin==='index'?'home();episodes()':'home()';
  key='afterhours2_'+[story.care,story.echo,story.report].join('_');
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
  requireThat(s.rules===2||s.rules===D.rulesVersion);
  let state=D.startPatrol([d.team,enemy],0,{rules:s.rules,level:r.level,seed:s.seed,bonus:d.team.map(i=>summed(d,i))}),lastEvent=null;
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
 function chances(level,first){
  const special=first&&level>=6?100:[0,0,0,8,13,22,31,42,55][level-1];
  const standard=first?0:[65,54,42,36,26,20,14,8,0][level-1];
  return [standard,100-special-standard,special];
 }
 function drop(id,level,first,seed){
  // Separate stream from the battle. Reloading the same run or restoring
  // a mid-fight backup cannot reroll a locker, even if the last move changes.
  let state=(seed^Math.imul(level,0x85ebca6b)^0x74bce7a1)>>>0;
  function roll(n){
   if(seed===undefined)return Math.floor(Math.random()*n);
   let z=state=(state+0x9e3779b9)>>>0;
   z=Math.imul(z^(z>>>16),0x7feb352d);
   z=Math.imul(z^(z>>>15),0x846ca68b);
   return Math.floor(((z^(z>>>16))>>>0)*n/4294967296);
  }
  const preferred=(level-1)%3,choice=roll(100);
  const set=(preferred+(choice<70?0:choice<85?1:2))%3;
  const chance=roll(100),[standard,,special]=chances(level,first);
  const rank=chance<special?2:chance>=100-standard?0:1;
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
   const q=drop(++d.seq,n,result.first,r.state.seed);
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
 // A transfer can go from an off-duty member to the active team, never
 // between active members. Single-item suggestions stay storage-only.
 const standby=(d,q)=>q.owner!==-1&&!d.team.includes(q.owner);
 const priorities=[[10,12,10,8],[4,24,18,3],[17,5,5,18]];
 function gains(a,b){return b.map((n,j)=>n-a[j])}
 function value(delta,mode){return delta.reduce((s,n,j)=>s+priorities[mode][j]*n,0)}
 function consider(d,only){
  let preferred=null;
  const items=only?[only]:d.items.filter(q=>q.owner===-1&&!q.locked);
  for(const who of d.team){
   const worn=kit(d,who),old=total(worn);
   for(const q of items){
    const prev=worn[q.slot],next=worn.slice();
    if(prev?.locked||q.owner!==-1)continue;
    next[q.slot]=q;
    const delta=gains(old,total(next));
    const safe=delta.every(n=>n>=0)&&delta.some(n=>n>0);
    if(!safe&&!only)continue;
    const score=(prev?0:10000)+value(delta,0);
    if(!preferred||score>preferred.score)preferred={who,fit:q,replace:!!prev,delta,score};
   }
  }
  return preferred;
 }
 function plan(d,ids,mode,include=false){
  requireThat(int(mode,0,2)&&Array.isArray(ids)&&(same(ids,d.team)||ids.length===1&&character(ids[0])));
  requireThat(typeof include==='boolean'&&(!include||ids.every(id=>d.team.includes(id))));
  const pool=d.items.filter(q=>q.owner===-1&&!q.locked);
  if(include)pool.push(...d.items.filter(q=>standby(d,q)&&!q.locked));
  const chosen=new Set(),changes=[];
  const rows=ids.map(who=>{
   const initial=kit(d,who),next=initial.slice(),before=total(initial);
   return {who,initial,next,before,after:before};
  });
  // Fill open slots before offering upgrades. Search all three slots together
  // to avoid breaking a matching pair when comparing items one at a time.
  for(const fill of [true,false])for(const row of rows){
   const options=row.next.map((q,i)=>{
    if(q?.locked||!!q===fill||q&&chosen.has(q.id))return [q];
    const spare=pool.filter(a=>a.slot===i&&!chosen.has(a.id));
    return q?[q,...spare]:spare.length?spare:[null];
   });
   let best=0,moves=0,optimal=row.next;
   for(const a of options[0])for(const b of options[1])for(const c of options[2]){
    const next=[a,b,c],sum=total(next),delta=gains(row.after,sum);
    if(!mode&&delta.some(n=>n<0))continue;
    const score=value(delta,mode);
    if(score<best)continue;
    const take=include?next.filter(q=>q&&standby(d,q)).length:0;
    if(score>best||score===best&&take<moves){best=score;optimal=next;moves=take}
   }
   row.next=optimal;row.after=total(optimal);
   for(const q of optimal)if(q&&q.owner!==row.who)chosen.add(q.id);
  }
  for(const row of rows){
   row.delta=gains(row.before,row.after);
   row.changed=[];
   row.next.forEach((q,j)=>{
    if(!q||q.id===row.initial[j]?.id)return;
    row.changed.push(j);
    const change=[row.who,q.id,row.initial[j]?.id??null];
    if(q.owner!==-1)change.push(q.owner);
    changes.push(change);
   });
  }
  const transfers=changes.filter(c=>c.length===4);
  const donors=[...new Set(transfers.map(c=>c[3]))].map(who=>{
   const initial=kit(d,who),next=initial.map(q=>q&&chosen.has(q.id)?null:q);
   const before=total(initial),after=total(next);
   return {who,before,after,delta:gains(before,after)};
  });
  return {rows,changes,transfers,donors};
 }
 function fitAll(ids,mode,expected,revision,include=false,reviewed=null){
  return change(d=>{
   requireThat(!d.run,'출동을 마친 뒤 정비하세요.');
   // A restore in another tab can reuse a revision. Bind explicit consent
   // to the same owners, locks, item levels and set bonuses that were shown.
   if(include)requireThat(same(d,reviewed)&&d.revision===revision,'장비가 바뀌었습니다. 이전 내역을 다시 확인하세요.');
   const {changes}=plan(d,ids,mode,include);
   requireThat(changes.length&&same(changes,expected),'장비가 바뀌었습니다. 추천을 다시 확인하세요.');
   for(const [who,id,old,owner=-1] of changes){
    const q=d.items.find(x=>x.id===id),worn=kit(d,who)[q.slot];
    requireThat(!q.locked&&q.owner===owner&&(owner===-1||include&&standby(d,q))&&!worn?.locked&&(worn?.id??null)===old);
    if(worn)worn.owner=-1;
    q.owner=who;
   }
  },revision);
 }
 function advice(d){
  const active=d.items.filter(q=>d.team.includes(q.owner));
  const reserve=d.items.filter(q=>standby(d,q));
  const ready=reserve.filter(q=>!q.locked&&d.team.some(id=>!active.some(a=>a.slot===q.slot&&a.owner===id)));
  const summary={filled:active.length,who:d.team[0],parts:d.parts,fit:null,reserve:reserve.length,canFill:ready.length};
  const next=consider(d);
  const upgrade=active.filter(q=>q.level<3&&cost(q)<=d.parts).sort((a,b)=>b.rank-a.rank||a.level-b.level)[0]||null;
  return {...summary,who:upgrade?.owner??summary.who,upgrade,...next};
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
   '<p>편성에서 빠진 대원도 장비를 그대로 착용합니다. 추천 착용에서 ‘대기 대원 장비 포함’을 켜면 잠그지 않은 장비를 출동 대원에게 옮길 수 있습니다. 양쪽의 세트 효과와 능력치 변화를 확인한 뒤 확정하세요.</p>'+
   '<p>부품으로 +3까지 강화합니다. 잠그거나 착용한 물품은 분해할 수 없습니다. 분해하면 등급별 부품과 사용한 부품의 절반을 내림하여 돌려받습니다.</p>'+
   '<p>보관함에 똑같은 미착용 표준 장비가 쌓이면 중복 정리로 분해할 장비를 직접 고를 수 있습니다.</p>'+
   '<p>세트가 다른 장비도 함께 착용할 수 있습니다. 같은 세트 세 개를 착용하면 두 효과가 더해집니다.</p>'+
   sets.map((s,i)=>'<p><b>'+s+'</b>　2개 · '+summary(synergy[i][0])+'<br>　　　 3개 · '+summary(synergy[i][1])+'</p>').join('')+
   '<p>표준 · 정밀 · 특수 순으로 기본 성능이 높습니다. 출동에서 무인 보관함을 열면 장비를 얻습니다. '+capacity+'개를 다 모으면 새로 얻은 장비만 자동으로 부품으로 전환합니다.</p>'+
   btn('cancel','공방으로','btn primary'));
 }
 let returnAction='patrolHome()';
 function open(id=0,itemId=-1,seat=-1,intent=''){
  if(screenName!=='gear'){
   returnAction=screenName==='patrolMap'&&int(seat,0,seats-1)&&character(id)?'Patrol.reopen('+seat+','+id+')':screenName==='home'?'home()':screenName==='archive'?'archive('+(character(id)?id:0)+')':'patrolHome()';
  }
  let who=character(id)?id:0,slot=-1,set=-1,order=0,selected=itemId,doc;
  const tools='<div class="tools">'+btn('fitter','추천 착용','gr-backup gr-planner')+btn('backup','백업','gr-backup')+btn('guide',icon('info'),'ib','aria-label="장비 안내" title="장비 안내"')+'</div>';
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
    btn('upgrade',purchase,'btn'+(available&&mine&&!full&&doc.parts>=cost(q)&&doc.next>=6?' gr-ready':''),full||!available?'disabled':'')+
    btn(mine?'release':'equip',mine?'해제':other?'옮겨 착용':old?'교체':'착용','btn primary',disabled)+'</div>';
  }
  function render(scroll=false){
   const grid=body.querySelector('.gr-grid');
   const pos=grid?[grid.scrollTop,grid.scrollLeft]:[0,0];
   doc=read();
   const disabled=doc.run||doc.invalid;
   $('.gr-planner').disabled=!!disabled;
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
     '<section class="gr-hero">'+Looks.unit(who)+'<div class="gr-owner"><small>'+people[who].role+'</small><b>'+people[who].name+'</b></div><div class="gr-slots">'+slotsUI+'</div></section>'+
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
  function fitter(mode=0,all=doc.team.includes(who),include=false){
   if(doc.invalid||doc.run)return message('출동을 마치고 장비를 정비하세요.');
   const ids=all?doc.team.slice():[who],revision=doc.revision,reviewed=doc;
   const reserve=doc.items.filter(q=>standby(doc,q)),held=reserve.filter(q=>q.locked).length;
   const eligible=ids.every(id=>doc.team.includes(id))&&reserve.length>held;
   include=include&&eligible;
   const {rows,changes,transfers,donors}=plan(doc,ids,mode,include);
   const picker=(group,labels,index)=>'<div class="gr-strategy">'+labels.map((name,j)=>btn(group+j,name,'','aria-pressed="'+(j===index)+'"')).join('')+'</div>';
   const hints=['착용할 대원의 네 능력치를 유지하거나 높입니다.','공격력과 치명 확률을 우선합니다. 체력이나 저항이 줄 수 있습니다.','체력과 상태 저항을 우선합니다. 공격이나 치명 확률이 줄 수 있습니다.'];
   const count=reserve.length+'개'+(held?' · 잠금 '+held+'개':'');
   const toggle=!reserve.length?'':btn('include','<span>대기 대원 장비 포함</span><b>'+count+'</b>','gr-reserve',
    'aria-pressed="'+include+'" '+(eligible?'':'disabled'))+
    (!eligible?'<p class="gr-policy">'+(held===reserve.length?'대기 대원의 장비가 모두 잠겨 있습니다.':'대기 대원의 장비는 출동 편성으로만 옮길 수 있습니다.')+'</p>':'');
   const movement=(q,id)=>'<em class="gr-origin">'+people[q.owner].name+' → '+people[id].name+'</em>';
   const lines=rows.filter(r=>r.changed.length).map(row=>{
    const list=row.changed.map(j=>{
     const a=row.initial[j],q=row.next[j];
     return '<div class="gr-fitting">'+tile(q)+'<div><small>'+(a?ranks[a.rank]+' '+title(a)+' +'+a.level:'비어 있는 '+slots[j])+' →</small><b>'+ranks[q.rank]+' '+title(q)+' +'+q.level+'</b>'+(q.owner!==-1?movement(q,row.who):'')+'</div></div>';
    }).join('');
    const deltas=row.delta.map((n,i)=>!n?'':'<span class="'+(n>0?'gr-plus':'gr-minus')+'">'+['체력','공격','치명','저항'][i]+' '+(n>0?'+':'')+n+units[i]+'</span>').join('');
    return '<section class="gr-proposal"><div class="gr-subject">'+face(row.who)+'<strong>'+people[row.who].name+'</strong></div><div class="gr-swaps">'+list+'</div><div class="gr-deltas">'+deltas+'</div></section>';
   }).join('');
   const info=changes.length?(transfers.length?'대기 대원의 장비 '+transfers.length+'개를 옮깁니다. ':'')+'부품은 소모하지 않습니다. 교체한 장비는 보관함에 남습니다.':
    eligible&&!include?'미착용 장비 중 추천할 조합이 없습니다. 대기 대원 장비를 포함해 비교할 수 있습니다.':'이 조건으로 더 나은 조합을 찾지 못했습니다. 다른 기준을 선택하거나 새 장비를 회수하세요.';
   const suggestion=doc.next>=6&&all&&!changes.length?advice(doc).upgrade:null;
   const upgrade=suggestion?btn('tune',people[suggestion.owner].name+' · '+title(suggestion)+' +'+suggestion.level+' 강화 비교','btn gr-ready'):'';
   const renderBody=picker('target',[people[who].name+' 한 명','출동 편성 4명'],+all)+picker('build',['균형','공격 우선','생존 우선'],mode)+
    toggle+'<p class="gr-policy">'+hints[mode]+' 세트 효과를 합산하고 잠근 장비는 그대로 둡니다.'+(all?' 편성순으로 비어 있는 부위부터 채웁니다.':'')+'</p>'+lines+
    '<p class="gr-policy">'+info+'</p>'+(changes.length?confirmRow(transfers.length?'이전 내역 확인':changes.length+'개 착용'):'<div class="gr-pair">'+upgrade+btn('cancel','공방으로','btn')+'</div>');
   function applyPlan(){
    if(screenName!=='gear')return;
    dialog.close();
    if(!fitAll(ids,mode,changes,revision,include,reviewed)){const reason=error;render();message(reason);return}
    slot=set=-1;
    [who,selected]=changes.find(([id])=>id===who)||changes[0];
    render(true);tell(changes.length+'개 착용 완료');
    if(typeof playFX==='function')playFX('latch',.48);
   }
   function confirmTransfer(){
    const loss=donors.map(r=>compare(r.before,r.after,people[r.who].name+' · 대기',['현재','이전 후'])).join('');
    const moved=transfers.map(([id,item])=>{
     const q=reviewed.items.find(a=>a.id===item);
     return '<div class="gr-route">'+movement(q,id)+'<span>'+ranks[q.rank]+' '+title(q)+' +'+q.level+'</span></div>';
    }).join('');
    const gain=rows.filter(r=>r.changed.length).map(r=>compare(r.before,r.after,people[r.who].name+' · 출동')).join('');
    modal('장비 이전 확인','<div class="gr-transfer">'+moved+'<p class="gr-policy">장비를 넘기는 대원은 세트 효과를 잃을 수 있습니다. 아래 수치는 세트 효과를 합산한 출동 보너스입니다.</p><div class="gr-impact">'+loss+gain+'</div>'+
     '<p class="gr-policy">대기 대원에게서 '+transfers.length+'개를 옮겨 총 '+changes.length+'개를 착용합니다. 교체한 장비는 보관함에 남습니다.</p>'+
     '<div class="gr-pair">'+btn('back','다시 검토','btn')+btn('transfer','이전 및 착용 확정','btn primary')+'</div></div>',act=>{
      if(act==='transfer')return applyPlan();
      if(act==='back')fitter(mode,all,include);
     });
   }
   modal('추천 착용',renderBody,action=>{
    if(action.startsWith('build'))return fitter(+action.at(-1),all,include);
    if(action.startsWith('target'))return fitter(mode,action==='target1',include);
    if(action==='include')return fitter(mode,all,!include);
    if(action==='tune'&&suggestion){
     dialog.close();open(suggestion.owner,suggestion.id,-1,'upgrade');return;
    }
    if(action==='accept')return transfers.length?confirmTransfer():applyPlan();
   });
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
   if(act==='fitter')return fitter();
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
  if(!doc.invalid&&!doc.run){
   if(intent==='reserve')fitter(0,true);
   if(intent==='upgrade'&&selected===itemId&&item()?.owner===who&&item().level<3)
    body.querySelector('[data-gr="upgrade"]')?.click();
  }
 }
 const api={validateBackup:parse,read,foes,seats,advice,consider,saveTeam,start,checkpoint,finish,abandon,bonus:id=>summed(read(),id),open,backup,tile,describe,sets,slots,capacity,chances,get error(){return error}};
 if(typeof module!=='undefined'&&module.exports)api.testing={fitAll,plan,spares,reclaim,alter,stats,total,cost,recycle,key,exported,restore,inspect,validate,fresh,drop};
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
 const tiny=id=>Looks.face(id,true);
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
  modal('유실 구역',detail('관리국은 잠금장치에 대원들의 전투 동작을 심어 두었습니다. 화면 오른쪽은 그 동작을 반복하는 행동 잔상입니다. 잔상이 모두 멈추면 무인 보관함의 물품을 회수합니다.')+
   '<b>편성과 상성</b>'+detail('회수반 대원을 눌러 기술을 읽고 교체하세요. '+legacy+seats+'명의 회수반과 잔상이 1번부터 한 명씩 번갈아 행동합니다. 광열은 음파에, 음파는 전류에, 전류는 광열에 강합니다. 유리하면 피해 +15%, 불리하면 −15%입니다.')+
   '<b>전투와 이어하기</b>'+detail('기술을 고른 뒤 표시된 대상을 누르면 바로 행동합니다. 자동 전투는 직접 켜야 합니다. '+Duel.turnLimit(state)+'턴까지 승부가 나지 않으면 무승부입니다. 왼쪽 위 화살표로 구역에 돌아오면 마지막 행동 다음부터 이어갈 수 있습니다.')+
   '<b>장비 회수</b>'+detail('이미 연 보관함도 다시 도전할 수 있습니다. 처음 열면 정밀 이상, 2-3부터는 특수 장비를 보장합니다. 보관함 '+Gear.capacity+'칸이 가득 차면 새 장비만 부품으로 바꿉니다. 장비는 출동에만 적용됩니다. 물품 그림을 누르면 회수 확률을 볼 수 있습니다. 한 번 연 구역은 전투 화면의 ×1을 눌러 두 배로 빠르게 진행할 수 있습니다.')+
   detail('기록은 이 브라우저에 저장됩니다. 기기를 옮기거나 저장소를 지우기 전 백업을 이용하세요.')+btn('cancel','지도 보기','btn primary'));
 }
 function snapshot(team,n,seed=0){
  return Duel.startPatrol([team,site(n)[1]],0,{level:n,seed,bonus:team.map(i=>Gear.bonus(i))});
 }
 function preview(id,u,isEnemy,dressing=false){
  const i=attrs.indexOf(attr(id)),strong=attrs[(i+1)%3],weak=attrs[(i+2)%3];
  const pct=n=>(n>=0?'+':'')+n+'%';
  return '<div class="pt-bio">'+tiny(id)+'<div><b>'+(isEnemy?'잔상 · ':'')+member(id)+'</b> '+badge(id)+
   '<p>'+people[id].role+'　/　'+strength[i]+' 계열</p></div>'+(dressing?Looks.picker(id):'')+'</div>'+
   '<div class="pt-spec"><span>체력 '+u.hp+' / '+u.maxHp+'</span><span>공격 보정 '+pct(u.atk)+'</span><span>치명 '+u.crit+'%</span><span>저항 '+u.resist+'%</span></div>'+
   detail(strong+'에 피해 +15%　·　'+weak+'에 피해 −15%')+
   '<div class="pt-abilities">'+['hit','skill','ult'].map((mode,j)=>{
    const a=Duel.ability(id,mode,true);
    return '<div>'+seal(id,j)+'<div class="pt-kind"><small>'+['기본','기술','궁극'][j]+'</small><b>'+a.name+'</b></div><span><strong class="pt-tempo">'+combatTempo(a)+'</strong>'+a.desc+'</span></div>';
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
  modal('회수반 편성　·　'+(seat+1)+'번','<div class="pt-picker"><div class="pt-uniform" aria-hidden="true">'+Looks.unit(id)+'</div><div class="pt-roster">'+candidates+'</div></div>'+
   '<div class="pt-sheet">'+preview(id,units[seat],false,true)+'</div>'+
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
  modal(u.side?'관리국 행동 잔상':'출동 중인 대원',preview(u.id,u,!!u.side)+
   detail(u.side?'관리국이 대원의 동작을 복제해 만든 잠금장치입니다.':'출동이 끝나면 편성과 장비를 변경할 수 있습니다.')+btn('cancel','닫기','btn primary'));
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
   units.slice(0,seats).map((u,i)=>btn('ally-'+i,'<div class="pt-cut">'+Looks.unit(u.id)+'</div><div class="pt-identity"><b>'+member(u.id)+'</b>'+badge(u.id)+'<span>HP '+u.hp+'</span></div><small>0'+(i+1)+'</small>',
    'pt-ally','aria-label="'+(i+1)+'번 '+member(u.id)+' '+u.element+' '+(d.run?'상세 보기':'교체')+'"')).join('')+'</div></section>';
 }
 function enemyCards(units){
  const foes=units.filter(u=>u.side===1);
  const advice=foes.map(v=>attrs[(attrs.indexOf(attr(v.id))+2)%3]);
  const many=advice.find((a,j)=>advice.indexOf(a)!==j);
  const target=foes.find((v,i)=>advice[i]===(many||advice[0]));
  const text=(many||advice[0])+' → '+attr(target.id)+'　피해 +15%';
  return '<section class="pt-echo"><div class="pt-line"><b>행동 잔상</b><span>'+text+'</span></div><p class="pt-lore">관리국이 대원의 행동을 복제해 만든 잠금장치입니다.</p><div class="pt-enemies">'+
   foes.map((u,j)=>btn('enemy-'+j,tiny(u.id)+'<span><b>'+member(u.id)+'</b>'+badge(u.id)+'</span>','pt-enemy','aria-label="행동 잔상 '+member(u.id)+' '+u.element+' 기술 보기"')).join('')+
   '</div></section>';
 }
 function loot(d,n){
  const s=(n-1)%3,first=!d.clears[n-1],parts=3+Math.floor((n-1)/3)+(first?5:0);
  const grade=first?(n>=6?'특수 확정':'정밀 이상'):'등급 무작위';
  return '<section class="pt-cache"><div class="pt-line"><b>무인 보관함</b><span>'+(first?'첫 회수':'재회수')+' · '+grade+'</span></div>'+
   '<button type="button" class="pt-drop" data-pt="rates-'+n+'" aria-label="장비 등급과 회수 확률">'+Gear.slots.map((_,slot)=>Gear.tile({set:s,slot,rank:0,level:0})).join('')+
   '<div><b>'+Gear.sets[s]+' 세트 우대</b><span>장비 1개 · 부품 '+parts+'개　ⓘ</span></div></button>'+
   (d.items.length>=Gear.capacity?detail('보관함이 가득 차 새 장비만 부품으로 바뀝니다.','pt-warning'):'')+'</section>';
 }
 function tuneTip(d,expanded=false){
  if(d.invalid||d.run||level>d.next)return '';
  const streak=d.streak?.level===level?d.streak.count:0;
  if(!expanded&&level===1&&!d.clears[0]){
   const spare=d.items.filter(q=>q.owner===-1&&!q.locked).length;
   if(spare)return btn('advice','<b>미착용 장비 '+spare+'개</b><span>공방에서 착용하기</span>'+icon('next'),'pt-hint pt-starter');
  }
  const a=Gear.advice(d),space=d.team.length*Gear.slots.length;
  // Keep a single suggestion in the map. An empty active slot takes
  // priority over upgrades. Nothing is moved or paid for from this view.
  if(a.canFill&&(!a.fit||a.replace)){
   const hint=btn('reserve','<b>대기 대원 장비 '+a.reserve+'개</b><span>이전 추천 보기</span>'+icon('next'),'pt-hint pt-reserve');
   return expanded?'<div class="pt-guidance">'+hint+strategy(d,streak)+'</div>':hint;
  }
  if(a.upgrade&&(!a.fit||a.replace)&&(level>=7||streak>=2||expanded&&level>=5)){
   const q=a.upgrade;
   const text=member(q.owner)+' · '+Gear.slots[q.slot]+' +'+q.level+' → +'+(q.level+1);
   const hint=btn('upgrade','<b>'+text+'</b><span>강화 비교</span>'+icon('next'),'pt-hint pt-tune');
   if(!expanded)return hint;
   return '<div class="pt-guidance">'+hint+detail('보유 부품 '+a.parts+'개. 강화 비용과 변화를 확인한 후 결정하세요.')+strategy(d,streak)+'</div>';
  }
  if(!expanded&&level<7&&streak<2&&!a.fit)return '';
  const earlier=level>3?level-3:level-1;
  const equipment=a.fit?member(a.who)+' · '+Gear.slots[a.fit.slot]+(a.replace?' 교체 비교':' 빈칸 채우기'):a.upgrade?member(a.who)+' · '+Gear.slots[a.upgrade.slot]+' 강화 가능':a.filled<space&&level>1?short(earlier)+'에서 빈 부위 회수하기':'세트 효과와 착용 보너스 비교';
  const sub='장비 '+a.filled+'/'+space+'　부품 '+a.parts;
  const help=btn('advice','<b>'+sub+'</b><span>'+equipment+'</span>'+icon('next'),'pt-hint');
  return !expanded?help:'<div class="pt-guidance">'+help+strategy(d,streak)+'</div>';
 }
 function strategy(d,streak){
  const earlier=level-3;
  const order=level>=8&&streak>1?
   '이솔을 앞에 두고 중첩으로 표식을 남겨 보세요. 여울의 메아리로 다음 대원의 궁극기를 앞당길 수 있습니다.':
   d.team.includes(2)&&d.team.includes(0)&&d.team.indexOf(2)>d.team.indexOf(0)?
   '서하가 먼저 표식을 남기면 이솔의 기본 공격에 추가 피해가 붙습니다.':
   '1번 대원이 먼저 행동합니다. 편성에서 아군을 골라 순서를 바꿔 보세요.';
  const retry=level>3&&streak>1?btn('farm-'+earlier,short(earlier)+'　'+Gear.sets[(level-1)%3]+' 세트 우대 구역으로'+icon('next'),'pt-hint'):'';
  return detail(order)+retry;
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
  beginPatrol(s,label(s.level),last||null,Gear.read().clears[s.level-1]>0);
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
  if(act==='rates'&&validLevel(n)){
   const rates=(title,f)=>'<div class="pt-odds"><b>'+title+'</b>'+Gear.chances(n,f).map(v=>'<span>'+v+'%</span>').join('')+'</div>';
   return modal('장비 회수 확률',detail(label(n)+'　·　'+(d.clears[n-1]?'재회수':'첫 회수'))+
    '<div class="pt-odds"><b>종류</b><span>표준</span><span>정밀</span><span>특수</span></div>'+
    rates('첫 회수',true)+rates('재회수',false)+
    detail(Gear.sets[(n-1)%3]+' 세트가 70%, 나머지 두 세트는 각각 15%입니다. 장갑과 외투, 무전기가 나올 확률은 각각 3분의 1입니다.')+
    detail('보관함 보상은 출동할 때 정해집니다. 같은 출동을 이어 가면 같은 물품이 나옵니다. 보관함이 가득 차면 새 장비가 부품으로 바뀝니다.')+
    btn('cancel','닫기','btn primary'));
  }
  if(act==='farm'&&validLevel(n)&&n<=d.next)return homeMap(n);
  if(act==='reserve'&&!d.run)return Gear.open(d.team[0],-1,-1,'reserve');
  if(act==='upgrade'&&!d.run){
   const q=Gear.advice(d).upgrade;
   return q?Gear.open(q.owner,q.id,-1,'upgrade'):homeMap();
  }
  if(act==='compare'||act==='compareNext'){
   const q=d.items.find(a=>a.id===n);
   if(!q)return homeMap();
   if(act==='compareNext')level=d.next;
   return Gear.open(Gear.consider(d,q)?.who??d.team[0],q.id);
  }
  if(act==='advice'){
   const t=Gear.advice(d);
   if(!t.fit&&!t.upgrade&&t.filled<d.team.length*Gear.slots.length&&level>1)return homeMap(level>3?level-3:level-1);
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
  const figures=finished.map((id,j)=>'<div class="pt-figure pt-pos'+j+'">'+Looks.unit(id)+(finished.length===4?'<b>'+member(id)+'</b>':'')+'</div>').join('');
  const workshop=payout.item?btn((payout.first&&advance?'compareNext-':'compare-')+payout.item.id,'새 장비 비교','btn'):btn('gear','장비 공방','btn');
  const actions='<div class="pt-resultnav">'+workshop+(!win?btn('lineup','편성 변경','btn'):'')+btn('retry','재도전','btn '+(advance?'':'primary'))+(advance?btn('next','다음 구역'+icon('next'),'btn primary'):'')+'</div>';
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
 ['송정원','내가 멈추라고 할 때, 안내 방송만 멈춰 줘요. 이 전화는 끊지 마세요.'],
 ['백도경','다음 역은…… 죄송합니다. 저, 또 이 자리에서.'],
 ['한여울','맞은편 보존동까지 연결돼 있어요. 첫차 안내가 울리면 거기도 깨요.'],
 ['송정원','지금이에요. 안내만 멈춰 주세요.'],
 ['백도경','송정원 씨. 제 목소리 들리세요?'],
 ['송정원','네. 이번엔 건너편에서 제 이름이 안 들려요.']
];

function trackCase(){
 autoRead=false;
 const order=['05:09:42','05:09:48','05:09:54','05:10:00'];
 const staff=['백도경','한여울'];
 const place=['통화','방송'];
 const live=['통화 연결','방송 분리'];
 const span=[2,3];
 const start=story.signal===1?1:0;
 const notes=[
  ['혼선 수신','통화와 첫차 안내가 겹쳤습니다. 두 길을 모두 확보하세요.'],
  ['통화 수신','통화만 옵니다. 세 칸짜리 방송선을 지금 연장할 수 있습니다.'],
  ['혼선 수신','다음 칸은 정지에 씁니다. 두 길 모두 그때까지 유지하세요.'],
  ['정지 요청','유리 너머로 손바닥이 펴졌습니다. 통화는 남기고 안내만 끄세요.']
 ];
 // Each entry records the last covered column *inclusive*. A refresh
 // restarts the interval at the current beat. It never stacks with itself.
 const restored=story.progress;
 let {end,past,step}=platformState(story,restored?.moves||[]);
 let pick=-1,phase=past.length===4?(restored.answered?'end':'reply'):'plan',failure='',hot=false,delay;
 function restart(){delete story.progress;trackCase()}
 const tools='<div class="tools">'+ib('trackHelp()','info','운행표 읽는 법')+ib('settings()','settings','환경 설정')+'</div>';
 view('platformCase','station dim',header('을지로4가','폐역　/　첫차 신호','home()',tools)+
  '<section class="tc-stage">'+[3,5].map((i,j)=>'<div aria-hidden="true" class="tc-agent tc-a'+j+'">'+unit(i)+'</div>').join('')+
  '<div class="tc-board"></div><div class="tc-map" role="img"></div></section>'+
  '<section class="tc-desk"><div class="tc-report"></div><div class="tc-command"></div></section>');
 const root=game,board=$('.tc-board'),chart=$('.tc-map'),report=$('.tc-report'),controls=$('.tc-command');
 const effect=(id,amount)=>{if(typeof playFX==='function')playFX(id,amount)};
 const bind=(action,label,cls='',attrs='')=>button('',label,cls,'data-track="'+action+'" '+attrs);
 const clip=()=>phase==='reply'?4:phase==='end'?5:step;
 const remain=(n,i)=>Math.max(0,n[i]-step+1);
 const complete=()=>phase==='reply'||phase==='end';
 function prediction(action){return platformStep(end,step,action)}
 function guidance(){
  popup('첫차 신호　·　운행표 읽기',
   '<p>열차가 끊긴 역에서 옛 안내만 반복됩니다. 첫차 방송이 맞은편 보존동까지 가면 그곳의 사람들도 깨어납니다.</p>'+
   '<p><b class="em">네 칸의 운행표</b><br>매 칸 한 사람에게 지시합니다. 위쪽은 전화로 듣는 목소리, 아래쪽은 자동 안내만 따로 보내는 길입니다. 빈 원은 비어 있는 길, 사선은 이번 지시로 확보할 구간입니다.</p>'+
   '<p><b>도경</b>은 통화를 두 칸 잇습니다. <b>여울</b>은 안내 방송을 세 칸 분리합니다. 지금 칸부터 세고, 연장하면 남은 칸을 새로 셉니다. 초기에 '+staff[start]+'이 맡은 길이 확보돼 있습니다.</p>'+
   '<p>① 혼선　② 통화만　③ 혼선　④ 정지 요청<br>혼선에는 두 길이 다 필요합니다. 마지막 칸은 정원 씨의 신호에 맞춰 여울이 안내만 끊는 데 씁니다. 세 번째 칸에서 두 길이 끝까지 이어졌는지 확인하세요.</p>'+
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
  if(action==='guide')return guidance();
  if(action==='new')return restart();
  if(action==='continue')return forward();
  if(action==='answer'){
   phase='end';render();return;
  }
  if(action==='undo'){
   if(phase==='fail'){
    phase='plan';
    if(step===3&&(end[0]<3||end[1]<3))step=end[1]<3?1:2;
   }
   else step--;
   // Rebuild from the previous safe column, even after a failed final switch.
   if(step<0)return restart();
   if(step<past.length){end=past[step].end.slice();past.length=step}
   pick=-1;render();return;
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
  
  effect(stop?'punch':'latch',stop?.57:.48);
  delay=setTimeout(()=>{
   root.classList.remove('tc-running');hot=false;
   if(risk){
    phase='fail';failure=risk;
   }else{
    past.push({end:end.slice(),who:pick});end=to;
    if(step===3)phase='reply';else step++;
   }
   pick=-1;render();if(phase==='reply')effect('receiver',.73);
  },matchMedia('(prefers-reduced-motion: reduce)').matches?70:610);
 }
 root.addEventListener('click',handle);

 // A split subway diagram doubles as a four-column event timeline.
 // No CSS measurements are baked into hit tests. The HUD stays native DOM.
 function route(to,stop){
  const labels=['혼선','통화','혼선','정지'];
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
  chart.setAttribute('aria-label','시간 순으로 혼선, 통화, 혼선, 정지 요청. '+(step+1)+'번째 칸. 통화 '+Math.min(4-step,remain(to,0))+'칸, 방송 '+(stop?'정지':Math.min(4-step,remain(to,1))+'칸'));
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
  else if(stop)text='예상　안내 방송만 정지 · 통화는 그대로 연결';
  else if(pick!==-1)text='예상　'+place[0]+' '+projected(0)+'칸 · '+place[1]+' '+projected(1)+'칸 유지'+(step===1?'　/　정지 칸도 살피세요.':'');
  const desc=$('.tc-hint');
  desc.textContent=text;desc.classList.toggle('tc-warn',!!issue||stranded);
  root.dataset.staff=String(pick);
 }
 function render(){
  const done=complete(),lost=phase==='fail',i=clip();
  if(!lost)rememberTask({kind:'platform',moves:past.map(p=>p.who),answered:phase==='end'});
  root.dataset.phase=phase;
  root.dataset.staff=String(done?0:-1);
  board.innerHTML='<div class="tc-hang"><div class="tc-stamp">204</div><b>을지로4가</b><span>폐역　·　운행 없음</span></div>'+
   '<div class="tc-clock"><b>'+order[step]+'</b><span>'+(done?'안내 정지':lost?'계획 중단':(step+1)+' / 4')+'</span></div>'+
   '<div class="tc-alert">'+(done?'통화 연결　/　기상 신호 미전송':lost?'신호 경로 재검토':'05:10　첫차 안내 → 보존동 기상')+'</div>';
  route(end,done);
  report.innerHTML=lost?'<b>재확인 필요</b><p>'+failure+'</p>':
   '<div class="tc-talk"><b>'+trackLines[i][0]+'</b><p>'+trackLines[i][1]+'</p></div>';
  if(lost){
   controls.innerHTML='<div class="tc-result"><p>'+(step<2?'혼선에는 통화와 방송 두 길을 모두 준비하세요.':step===3&&end[0]>=3&&end[1]>=3?'정원 씨의 요청에 맞춰 여울에게 안내만 멈추라고 지시하세요.':'두 번째 칸에서 방송 분리를 연장하고, 세 번째 칸에서 통화를 이으면 끝까지 닿습니다.')+'</p><div>'+
     bind('new','처음부터','btn')+bind('undo','다시 계획하기','btn primary')+'</div></div>';
  }else if(done){
   controls.innerHTML='<div class="tc-result"><p>승강장 도착 열차 없음　·　통화선 유지</p><div>'+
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
 render();
}

;
'use strict';
// SWEEPERS local transfer. The file is a closed schema; storage keys, HTML,
// room credentials and device configuration are never taken from a file.
const SafeKeep=(()=>{
 const fmt='SWEEPERS-SAVE-1',max=512*1024,pre='sweep07_',undo=pre+'safekeep_previous';
 const fields=['story','unlocked','cleared','prints','patrol_v1','last','pinned','clothes','remember'];
 const nights=[];
 // The three choices are null while restarting a previously completed story.
 for(const care of ['',0,1])for(const echo of ['',0,1])for(const report of ['',0,1])
  nights.push('afterhours2_'+[care,echo,report].join('_'));
 const keys=[...fields,...nights];
 const labels=['본편','회차','완료 여부','삽화','장비와 출동','대전 복기','타이틀','의상','기억보관소'];
 const error='이 버전에서 읽을 수 없는 전체 저장 파일입니다.';
 class Problem extends Error{}
 function need(ok,msg=error){if(!ok)throw new Problem(msg)}
 const obj=v=>v!==null&&typeof v==='object'&&!Array.isArray(v);
 const exact=(row,list)=>obj(row)&&Object.keys(row).length===list.length&&list.every(k=>Object.hasOwn(row,k));
 const int=(x,l,h)=>Number.isSafeInteger(x)&&x>=l&&x<=h;
 const person=id=>int(id,0,Duel.people.length-1);
 const bool=x=>typeof x==='boolean';
 const list=(a,n)=>Array.isArray(a)&&a.length===n;
 function parse(text){
  need(typeof text==='string'&&text.length<=max&&new TextEncoder().encode(text).length<=max,'512KB 이하의 JSON 파일을 선택하세요.');
  let root;
  try{root=JSON.parse(text)}catch{throw new Problem(error)}
  // Inspect the tree before recursing, serializing or invoking any game code.
  const stack=[[root,0]];let count=0;
  while(stack.length){
   const [v,depth]=stack.pop();
   need(depth<=14&&++count<=30000);
   if(v===null||bool(v))continue;
   if(typeof v==='number'){need(Number.isSafeInteger(v));continue}
   if(typeof v==='string'){need(v.length<=256&&!/[<>\x00-\x1f]/.test(v));continue}
   const names=Object.keys(v);
   need(names.length<=128);
   for(const k of names){
    need(/^[A-Za-z0-9_]{1,64}$/.test(k)&&!['constructor','__proto__','prototype'].includes(k));
    stack.push([v[k],depth+1]);
   }
  }
  return root;
 }
 function same(a,b){
  if(a===b)return true;
  if(!a||!b||typeof a!=='object'||typeof b!=='object'||Array.isArray(a)!==Array.isArray(b))return false;
  const names=Object.keys(a);
  return names.length===Object.keys(b).length&&names.every(k=>Object.hasOwn(b,k)&&same(a[k],b[k]));
 }
 function replay(v){
  need(exact(v,['frames','events','pilots'])&&list(v.pilots,2)&&v.pilots.every(p=>int(p,0,3)));
  const {frames,events,pilots}=v;
  need(Array.isArray(events)&&events.length>0&&events.length<=56&&list(frames,events.length+1));
  const units=frames[0]?.units;
  need(Array.isArray(units)&&[6,8].includes(units.length));
  const ids=units.map(u=>u?.id),n=ids.length/2;
  need(ids.every(person)&&new Set(ids.slice(0,n)).size===n&&new Set(ids.slice(n)).size===n&&
   ids.slice(n).every(id=>ids.slice(0,n).includes(id)));
  const rules=frames[0].rules;
  need(rules===2||rules===Duel.rulesVersion);
  let s=Duel.start([ids.slice(0,n),ids.slice(n)],0,rules);
  const result={frames:[],events:[],pilots};
  for(let i=0;i<frames.length;i++){
   const deadline=frames[i]?.deadline;
   need(int(deadline,1,8640000000000000));
   // Client animations and server buffers can add time between turns.
   s.deadline=deadline;
   need(same(frames[i],s));
   result.frames.push(s);
   if(i===events.length)break;
   const e=events[i];
   need(obj(e)&&s.result===null);
   const accepted=e.mode==='skip'?Duel.accept(s,s.turn,null,deadline):
    Duel.accept(s,s.turn,{mode:e.mode,target:e.target},deadline-1);
   need(accepted&&same(e,accepted.event));
   result.events.push(accepted.event);
   s=accepted.state;
  }
  need(s.result!==null);
  return result;
 }
 function night(v){
  need(exact(v,['stage','ch','dials','open','first','ask','selected','delivery']));
  const {stage,ch,dials,open,first,ask,selected,delivery}=v;
  need(int(stage,0,7)&&int(ch,0,2)&&list(dials,3)&&dials.every(n=>int(n,0,20))&&list(open,3)&&open.every(bool));
  need(open.every((flag,i)=>!flag||dials[i]===[16,5,13][i]));
  need(open.some(Boolean)?int(first,0,2)&&open[first]:first===-1);
  need(int(ask,-1,1)&&Array.isArray(selected)&&selected.length<=2&&selected.every(n=>int(n,0,5))&&
   new Set(selected).size===selected.length);
  need(stage===7?int(delivery,0,1):delivery===-1);
  if(stage<2)need(ch===0&&!open.some(Boolean)&&same(dials,[6,14,4]));
  if(stage>=3)need(open.every(Boolean));
  if(stage<3)need(ask===-1);
  if(stage>=4)need(ask!==-1);
  if(ask===-1)need(!selected.length);
  if(stage>=5)need(selected.includes(1)&&selected.includes(4));
  return v;
 }
 function storyRecord(v,local){
  const flags=['care','report','echo','statement','signal','ticket','lamp'];
  const shape=['edition','chapter','pos','key',...flags,'delivery','previous','done'];
  if(obj(v)&&Object.hasOwn(v,'progress'))shape.push('progress');
  const legacy=local&&obj(v)&&(v.edition===undefined||int(v.edition,1,3));
  if(!legacy)need(exact(v,shape));
  const s=sanitizeSave(v,{importing:!legacy});
  need(exact(s,shape)&&s.edition===4&&int(s.chapter,0,chapters.length)&&int(s.pos,0,9999)&&bool(s.done)&&
   (s.done?s.chapter===chapters.length&&s.key===null:s.chapter<chapters.length&&typeof s.key==='string'&&/^[A-Za-z0-9_-]{1,96}$/.test(s.key))&&
   flags.every(k=>[null,0,1].includes(s[k]))&&[null,-1,0,1].includes(s.delivery));
  if(!legacy)need(same(v,s));
  return s;
 }
 function clean(k,v,local){
  if(v===null)return null;
  switch(k){
   case 'story':return storyRecord(v,local);
   case 'unlocked':need(int(v,0,chapters.length));break;
   case 'cleared':need(bool(v));break;
   case 'prints':need(Array.isArray(v)&&v.length<=96&&new Set(v).size===v.length&&
    v.every(key=>typeof key==='string'&&Album.get(key)?.[0]===key));break;
   case 'patrol_v1':return Gear.validateBackup(JSON.stringify(v));
   case 'last':return replay(v);
   case 'pinned':need(exact(v,['id','rest'])&&person(v.id)&&bool(v.rest));break;
   case 'clothes':need(obj(v)&&Object.keys(v).every(id=>person(+id)&&String(+id)===id&&bool(v[id])));break;
   case 'remember':need(person(v));break;
   default:need(nights.includes(k));return night(v);
  }
  return v;
 }
 function inspect(text){
  const f=parse(text);
  need(f?.format!=='SWEEPERS-PATROL-1','장비 전용 파일입니다. 장비 공방에서 백업을 열어 가져오세요.');
  need(exact(f,['format','data'])&&f.format===fmt&&exact(f.data,[...fields,'nights']));
  const d=f.data,out={};
  for(const k of fields){
   try{out[k]=clean(k,d[k],false)}
   catch{throw new Problem(labels[fields.indexOf(k)]+' 기록을 확인할 수 없습니다. 현재 기록은 그대로입니다.')}
  }
  need(obj(d.nights));
  out.nights={};
  for(const k of Object.keys(d.nights)){
   need(nights.includes(k));out.nights[k]=night(d.nights[k]);
  }
  return out;
 }

 const pack=data=>JSON.stringify({format:fmt,data});
 function snapshot(store){
  const old=store.getItem(undo);
  need(!old?.startsWith('pending:'),'이전 교체 작업이 중단되었습니다. 저장 공간과 권한을 확인한 뒤 새로 고침하세요.');
  const raw=keys.map(k=>store.getItem(pre+k)),issues=new Set();
  const data={nights:{}};
  for(const [i,k] of keys.entries()){
   let value=null;
   if(raw[i]!==null)try{value=clean(k,parse(raw[i]),true)}
   catch{issues.add(labels[i]||'심야 교대')}
   if(i<fields.length)data[k]=value;
   else if(value!==null)data.nights[k]=value;
  }
  const text=pack(data);
  inspect(text);
  return {raw,old,text,data,issues:[...issues]};
 }
 function values(data){
  return keys.map((k,i)=>{
   const value=i<fields.length?data[k]:data.nights[k];
   return value==null?null:JSON.stringify(value);
  });
 }
 const set=(store,k,value)=>{
  if(value===null)store.removeItem(k);
  else store.setItem(k,value);
  need(store.getItem(k)===value);
 };
 const changed='다른 창에서 기록을 바꿨습니다. 다시 비교해 주세요.';
 function update(store,before,after,applied){
  // Shrink first. Reversing this order also frees space before rollback.
  const diff=i=>(after[i]?.length||0)-(before[i]?.length||0);
  const order=keys.map((_,i)=>i).filter(i=>after[i]!==before[i]).sort((i,j)=>diff(i)-diff(j));
  for(const i of order){
   const k=pre+keys[i];
   need(store.getItem(k)===before[i],changed);
   applied.push(i);
   set(store,k,after[i]);
  }
  need(keys.every((k,i)=>store.getItem(pre+k)===after[i]),changed);
 }
 // Only validated progress goes into the persistent rollback record. The
 // unmodified pre-read values stay in memory for exact failure recovery.
 function commit(store,before,text){
  const after=values(inspect(text));
  need(store.getItem(undo)===before.old&&keys.every((k,i)=>store.getItem(pre+k)===before.raw[i]),changed);
  const applied=[],pending='pending:'+before.text;
  try{
   set(store,undo,pending);
   update(store,before.raw,after,applied);
   need(store.getItem(undo)===pending,changed);
   set(store,undo,'ready:'+before.text);
  }catch(e){
   let failed=false;
   for(const i of applied.reverse()){
    const k=pre+keys[i];
    try{if(store.getItem(k)===after[i])set(store,k,before.raw[i])}catch{failed=true}
   }
   try{if(!failed&&store.getItem(undo)===pending)set(store,undo,before.old)}catch{failed=true}
   need(!failed,'복원이 중단되었습니다. 저장 공간과 쓰기 권한을 확인하고 새로 고침하세요.');
   if(e.message===changed)throw e;
   throw new Problem('저장하지 못해 이전 기록으로 돌아갔습니다. 브라우저의 저장 권한과 용량을 확인하세요.');
  }
 }
 function recover(store){
  const journal=store.getItem(undo);
  if(!journal?.startsWith('pending:'))return false;
  const target=values(inspect(journal.slice(8)));
  const raw=keys.map(k=>store.getItem(pre+k));
  update(store,raw,target,[]);
  store.removeItem(undo);
  return raw.some((v,i)=>v!==target[i]);
 }

 function message(e){
  return e instanceof Problem?e.message:'기록에 접근할 수 없습니다. 파일과 브라우저의 저장 권한을 확인하세요.';
 }
 function download(text){
  const url=URL.createObjectURL(new Blob([text],{type:'application/json'}));
  const tag=Array.from(crypto.getRandomValues(new Uint8Array(4)),v=>v.toString(16).padStart(2,'0')).join('');
  const link=document.createElement('a');
  link.download='sweepers-save-'+new Date().toISOString().replace(/[:.]/g,'-')+'-'+tag+'.json';
  link.href=url;link.hidden=true;dialog.append(link);link.click();link.remove();
  setTimeout(()=>URL.revokeObjectURL(url),30000);
 }
 function summary(d){
  const s=d.story,g=d.patrol_v1,r=d.last;
  const nights=Object.values(d.nights);
  return [
   s?.done?'완독':s?'제'+(s.chapter+1)+'화 · '+(s.pos+1)+'번째':'시작 전',
   s?['care','echo','report','statement','signal','ticket','lamp','delivery'].filter(k=>s[k]===0||s[k]===1).length+'회':'선택 없음',
   nights.length?nights.length+'개 중 '+nights.filter(n=>n.stage===7).length+'개 완료':'기록 없음',
   g?g.next+'구역 · '+g.items.length+'개':'기본 장비',
   g?.run?g.run.level+'구역 '+g.run.state.turn+'턴':'진행 없음',
   r?r.frames[0].units.length/2+'인전 · '+r.events.length+'턴':'기록 없음',
   (d.prints?.length||0)+'장',
   Object.keys(d.clothes||{}).length+'명',
   d.pinned?Duel.people[d.pinned.id].name:'지정 안 함'
  ];
 }
 const labelsUI=['본편','선택','심야 교대','구역·장비','출동 중','복기','본 삽화','의상','타이틀'];
 const btn=(id,text,primary=false)=>'<button id="safe-'+id+'" class="btn'+(primary?' primary':'')+'" style="min-height:44px;width:100%;margin:.25rem 0">'+text+'</button>';
 function panel(title,body){
  popup(title,'<section id="safe-panel" style="line-height:1.5">'+body+'<p id="safe-info" role="status" aria-live="polite" style="color:#ffca96"></p></section>');
  dialog.scrollTop=0;
  const el=dialog.querySelector('#safe-panel');
  const head=dialog.querySelector('h2');
  head.tabIndex=-1;head.focus({preventScroll:true});
  const status=text=>{const p=el.querySelector('#safe-info');p.textContent=text;p.scrollIntoView({block:'nearest'})};
  const elBy=id=>el.querySelector('#safe-'+id);
  return {el,status,elBy};
 }
 function preview(before,text,previous){
  const incoming=inspect(text);
  const warning=before.issues.length?'현재 읽을 수 없는 '+before.issues.join(', ')+' 기록은 임시 보관할 수 없습니다. ':'';
  const {el,elBy,status}=panel('기록 비교',
   '<table style="table-layout:fixed;width:100%;font-size:.93rem;text-align:left;word-break:keep-all;border-spacing:.28rem .48rem">'+
   '<thead><tr><th scope="col" style="width:24%">항목</th><th scope="col">현재 기기</th><th scope="col" style="color:#ffab7a">'+(previous?'교체 직전':'선택한 파일')+'</th></tr></thead><tbody></tbody></table>'+
   '<p style="color:#ffca96">'+warning+'가져올 내용이 비어 있는 항목은 지워집니다. 현재 기록은 이 기기에 한 번만 보관됩니다. 별도로 남기려면 지금 내려받으세요.</p>'+
   btn('before','현재 기록 내보내기')+
   '<label for="safe-check" style="gap:.7rem"><span>현재 진행과 장비 전체를 교체하고 새로 고침합니다.</span><input type="checkbox" id="safe-check" style="flex:none"></label>'+
   btn('apply','전체 기록 교체',true)+btn('cancel','취소'));
  const table=el.querySelector('tbody'),a=summary(before.data),b=summary(incoming);
  labelsUI.forEach((title,i)=>{
   const row=table.insertRow(),header=document.createElement('th');header.scope='row';header.textContent=title;row.append(header);
   row.insertCell().textContent=a[i];const cell=row.insertCell();cell.textContent=b[i];
   if(a[i]!==b[i])cell.style.color='#ffbe92';
  });
  const apply=elBy('apply'),check=elBy('check');
  apply.disabled=true;
  check.onchange=()=>{apply.disabled=!check.checked};
  elBy('before').onclick=()=>{try{download(before.text);status('현재 기록을 내려받도록 요청했습니다.')}catch(e){status(message(e))}};
  elBy('cancel').onclick=open;
  apply.onclick=async()=>{
   if(!check.checked||apply.disabled)return;
   apply.disabled=check.disabled=true;
   try{
    await exclusive(()=>{
     if(!el.isConnected||!dialog.open||screenName!=='home')return;
     commit(localStorage,before,text);
     location.reload();
    });
   }catch(e){status(message(e))}
  };
 }
 function open(){
  const home=screenName==='home';
  let cached;
  try{cached=snapshot(localStorage)}
  catch(e){
   const fail=panel('저장 관리','<p role="alert">'+message(e)+'</p>'+btn('back','환경 설정'));
   fail.elBy('back').onclick=settings;return;
  }
  const prev=cached.old?.startsWith('ready:');
  const {el,status,elBy}=panel('전체 저장 관리',
   '<p>본편과 심야 교대, 기억보관소와 삽화, 장비와 출동, 최근 대전 복기를 JSON 파일 하나로 옮깁니다.</p>'+
   '<p>환경 설정과 대전실 참가 키는 제외됩니다. 서버로 전송하지 않습니다.</p>'+
   (cached.issues.length?'<p style="color:#ffca96" role="alert">확인할 수 없는 기록은 제외됩니다. '+cached.issues.join(', ')+'</p>':'')+
   btn('out','전체 저장 내보내기',true)+
   (home&&typeof NativeTransfer!=='undefined'?btn('native','PC · Android 앱으로 옮기기'):'')+
   (home?btn('in','전체 저장 불러오기')+'<input type="file" id="safe-file" aria-label="전체 저장 JSON 파일" accept=".json,application/json" hidden>'+
    (prev?btn('undo','교체 직전 기록 검토'):'')+
    '<p>다른 기기에서 옮겨 온 파일을 선택한 뒤 기록을 비교할 수 있습니다. 교체 전에는 다른 게임 탭을 닫아 주세요.</p>':
    '<p>전체 저장을 불러오려면 타이틀 화면에서 환경 설정을 여세요.</p>')+
   btn('back','환경 설정으로'));
  elBy('back').onclick=settings;
  elBy('out').onclick=()=>{
   try{const current=snapshot(localStorage);download(current.text);status('다운로드를 요청했습니다. 저장한 파일을 다른 기기로 옮기세요.')}
   catch(e){status(message(e))}
  };
  if(!home)return;
  const native=elBy('native');
  if(native)native.onclick=()=>NativeTransfer.open(()=>snapshot(localStorage),panel,btn,open);
  const file=elBy('file'),choose=elBy('in'),prior=elBy('undo');
  if(prior)prior.onclick=()=>{
   try{const before=snapshot(localStorage);need(before.old===cached.old,changed);preview(before,before.old.slice(6),true)}
   catch(e){status(message(e))}
  };
  choose.onclick=()=>{file.value='';file.click()};
  file.onchange=async()=>{
   const f=file.files[0];if(!f)return;
   choose.disabled=true;
   try{
    const before=snapshot(localStorage);
    need(f.size<=max,'512KB 이하의 전체 저장 파일을 선택하세요.');
    const text=await f.text();
    if(el.isConnected&&dialog.open&&screenName==='home')preview(before,text,false);
   }catch(e){if(el.isConnected&&dialog.open)status(message(e))}
   finally{choose.disabled=false}
  };
 }
 function exclusive(fn){
  return navigator.locks?navigator.locks.request(undo,fn):fn();
 }
 function boot(){
  // A page closed between two localStorage writes may leave a journal.
  // Reload once if recovery changed data already cached by other scripts.
  try{
   if(localStorage.getItem(undo)?.startsWith('pending:')){
    Promise.resolve(exclusive(()=>{if(recover(localStorage))location.reload()})).catch(()=>{});
   }
  }catch{}
 }
 if(typeof module!=='undefined'&&module.exports)return {inspect,snapshot,commit,recover,undo,keys,summary,pack};
 boot();
 return {open};
})();
if(typeof module!=='undefined'&&module.exports)module.exports=SafeKeep;


;
'use strict';
// One-way local copy. SafeKeep owns validation, backup and recovery. This
// adapter only consumes a validated snapshot and never imports or writes it.
const NativeTransfer=(()=>{
 const flags=['care','echo','report','statement','signal','ticket','lamp'];
 const team=()=>[0,1,2,3];
 class Issue extends Error{}
 const fail=text=>{throw new Issue(text)};
 const message=e=>e instanceof Issue?e.message:'기록을 읽지 못했습니다. 저장 관리에서 다시 시도해 주세요.';
 const hasChoice=x=>x===0||x===1;
 function eventTask(s){
  const t={kind:'',phase:'',moves:[],part:0,failed:0,answered:false,guard:false};
  const p=s.progress;
  if(s.key==='field'){
   t.kind='field';t.phase=p?.phase??'opening';t.part=p?.part??0;t.moves=p?.moves.slice()??[];
  }else if(s.key==='platform'){
   t.kind='platform';t.moves=p?.moves.slice()??[];t.answered=p?.answered??false;
   t.phase=t.moves.length===4?(t.answered?'end':'reply'):'plan';
  }
  return t;
 }
 // The web reader stores a separate after-hours page. In the native reader
 // its lines follow the final line of episode 4. The compact offsets below
 // are checked against the exported script in tools/bridge.test.cjs.
 function nightStop(out,s,n,notes){
  const base=pages({...s,chapter:3}).length;
  function at(offset,key){out.chapter=3;out.pos=base+offset;out.key=key}
  at(0,'nightChoice');
  if(!n)return;
  notes.push('심야 교대는 진행 중인 단계부터 다시 엽니다.');
  out.night=1;
  if(n.stage===0)return at(1,'night_0_0_0_0');
  if(n.stage===1)return at(6,'night_1_0_0_'+s.care);
  let offset=12,slot=0;
  for(const ch of receiverOrder(n,notes).filter(i=>n.open[i])){
   out.channels[slot++]=ch;
   offset+=[6,7,5][ch]; // selector + dial + dialogue for this channel
  }
  if(slot<3){
   if(n.open[n.ch])return at(offset,'receiver_'+slot);
   out.channels[slot]=n.ch;out.dial=n.dials[n.ch];
   if(n.dials.some((v,i)=>!n.open[i]&&i!==n.ch&&v!==[6,14,4][i]))
    notes.push('미완료 수신기 중 현재 선택한 다이얼만 유지합니다.');
   return at(offset+1,'night_2_'+n.ch+'_'+slot+'_dial');
  }
  if(n.stage<=3)return at(30,'night_3_0_0_'+n.first);
  out.ask=n.ask;
  if(n.stage===4){
   notes.push('제출 전 메모는 앱에서 다시 고릅니다.');
   return at(34,'night_4_0_0_'+n.ask);
  }
  if(n.stage===5)return at(37,'night_5_0_0_'+n.ask);
  at(42,'night_6_0_0_0');
 }
 function receiverOrder(n,notes){
  if(!n||n.first<0)return [0,1,2];
  const rest=[0,1,2].filter(i=>i!==n.first);
  if(n.open.every(Boolean))notes.push('심야 교대의 첫 수신기는 유지하고, 기록에 없는 나머지 순서는 번호순으로 맞춥니다.');
  return [n.first,...rest];
 }
 function makeStory(d,notes){
  const s=d.story??{chapter:0,pos:0,key:'ep0_0',done:false};
  const out={
   edition:4,chapter:s.chapter,pos:s.pos,key:s.key??'',done:s.done,replay:false,
   answers:flags.map(k=>s[k]??-1),channels:[-1,-1,-1],delivery:-1,ask:-1,night:-1,
   dial:-1,correction:-1,task:eventTask(s)
  };
  if(s.chapter<4)return out;
  const n=d.nights['afterhours2_'+[s.care,s.echo,s.report].join('_')];
  const start=s.chapter===4&&s.pos===0;
  // The web hand-off is resolved on entering the first line of episode 5.
  if(start&&s.delivery==null&&n?.stage!==7){
   nightStop(out,s,n,notes);
   return out;
  }
  const who=start&&n?.stage===7?n.delivery:s.delivery;
  if(hasChoice(who)){
   out.night=1;out.delivery=who;
   out.ask=hasChoice(n?.ask)?n.ask:0;
   out.channels=receiverOrder(n,notes);
   if(!n||n.stage!==7||who!==n.delivery)
    notes.push('본편의 메모 전달처를 유지합니다. 외전에 남아 있지 않은 질문·수신 순서는 기본값을 사용합니다.');
  }else out.night=0;
  return out;
 }
 function makePatrol(data){
  const p=data.patrol_v1;
  if(p?.run)fail('진행 중인 출동이 있습니다. 웹에서 출동을 마친 뒤 다시 시도해 주세요.');
  if(!p)return {
   version:301,next:1,seq:3,streakLevel:0,streakCount:0,revision:0,parts:6,
   team:team(),clears:Array(9).fill(0),
   items:[1,0,2].map((trait,i)=>({id:i+1,set:i,slot:i,rank:0,trait,level:0,owner:-1,locked:false})),
   runLevel:0,runSeed:0,commands:[]
  };
  if(p.version!==1||p.team.length!==4)fail('이전 출동 기록입니다. 웹에서 출동을 마치고 4인 편성을 저장한 뒤 다시 시도해 주세요.');
  return {
   version:301,next:p.next,seq:p.seq,streakLevel:p.streak?.level??0,streakCount:p.streak?.count??0,
   revision:p.revision,parts:p.parts,team:p.team.slice(),clears:p.clears.slice(),
   items:p.items.map(({id,set,slot,rank,trait,level,owner,locked})=>({id,set,slot,rank,trait,level,owner,locked})),
   runLevel:0,runSeed:0,commands:[]
  };
 }
 function convert(snapshot){
  const {data,issues}=snapshot;
  const invalid=issues.filter(x=>['본편','장비와 출동','의상','심야 교대'].includes(x));
  if(invalid.length)fail(invalid.join(' · ')+' 기록을 확인할 수 없어 코드를 만들지 않았습니다. 웹 기록은 그대로입니다.');
  const notes=[];
  if(!data.story||!data.patrol_v1||!data.clothes)
   notes.push('웹에 저장되지 않은 항목은 앱의 초기값으로 들어갑니다.');
  const patrol=makePatrol(data);
  const story=makeStory(data,notes);
  let outfits=255;
  for(let i=0;i<8;i++)if(data.clothes?.[i]===false)outfits&=~(1<<i);
  const units=data.last?.frames[0].units;
  const recent=units?.length===8;
  const party=recent?units.slice(0,4).map(u=>u.id):team();
  const packet={version:1,source:'web',story,patrol,outfits,party};
  return {packet,notes,recent};
 }
 // This checksum detects copy errors; it is not an authentication scheme.
 // Work directly on bytes so the same offline page also works without
 // SubtleCrypto on a LAN, and clipboard access stays in the tap handler.
 const K=[
  0x428a2f98,0x71374491,0xb5c0fbcf,0xe9b5dba5,0x3956c25b,0x59f111f1,0x923f82a4,0xab1c5ed5,
  0xd807aa98,0x12835b01,0x243185be,0x550c7dc3,0x72be5d74,0x80deb1fe,0x9bdc06a7,0xc19bf174,
  0xe49b69c1,0xefbe4786,0x0fc19dc6,0x240ca1cc,0x2de92c6f,0x4a7484aa,0x5cb0a9dc,0x76f988da,
  0x983e5152,0xa831c66d,0xb00327c8,0xbf597fc7,0xc6e00bf3,0xd5a79147,0x06ca6351,0x14292967,
  0x27b70a85,0x2e1b2138,0x4d2c6dfc,0x53380d13,0x650a7354,0x766a0abb,0x81c2c92e,0x92722c85,
  0xa2bfe8a1,0xa81a664b,0xc24b8b70,0xc76c51a3,0xd192e819,0xd6990624,0xf40e3585,0x106aa070,
  0x19a4c116,0x1e376c08,0x2748774c,0x34b0bcb5,0x391c0cb3,0x4ed8aa4a,0x5b9cca4f,0x682e6ff3,
  0x748f82ee,0x78a5636f,0x84c87814,0x8cc70208,0x90befffa,0xa4506ceb,0xbef9a3f7,0xc67178f2
 ];
 function digest(bytes){
  const r=(v,n)=>v>>>n|v<<(32-n);
  const padded=new Uint8Array(Math.ceil((bytes.length+9)/64)*64);
  padded.set(bytes);padded[bytes.length]=128;
  const view=new DataView(padded.buffer);
  view.setUint32(padded.length-4,bytes.length*8);
  const words=new Uint32Array(64);
  const hash=new Uint32Array([0x6a09e667,0xbb67ae85,0x3c6ef372,0xa54ff53a,0x510e527f,0x9b05688c,0x1f83d9ab,0x5be0cd19]);
  for(let start=0;start<padded.length;start+=64){
   for(let i=0;i<16;i++)words[i]=view.getUint32(start+i*4);
   for(let i=16;i<64;i++){
    const a=words[i-15],b=words[i-2];
    words[i]=words[i-16]+(r(a,7)^r(a,18)^a>>>3)+words[i-7]+(r(b,17)^r(b,19)^b>>>10);
   }
   let [a,b,c,d,e,f,g,h]=hash;
   for(let i=0;i<64;i++){
    const t=h+(r(e,6)^r(e,11)^r(e,25))+((e&f)^(~e&g))+K[i]+words[i];
    const s=(r(a,2)^r(a,13)^r(a,22))+((a&b)^(a&c)^(b&c));
    h=g;g=f;f=e;e=(d+t)|0;d=c;c=b;b=a;a=(t+s)|0;
   }
   [a,b,c,d,e,f,g,h].forEach((v,i)=>hash[i]+=v);
  }
  return Array.from(hash,x=>x.toString(16).padStart(8,'0')).join('');
 }
 function encode(packet){
  const bytes=new TextEncoder().encode(JSON.stringify(packet));
  if(72+4*Math.ceil(bytes.length/3)>65536)fail('기록이 복사 코드 최대 크기인 64KB를 넘습니다.');
  return 'SW07.1.'+btoa(String.fromCharCode(...bytes))+'.'+digest(bytes);
 }
 function open(snapshot,panel,btn,back){
  let current,code;
  try{current=convert(snapshot());code=encode(current.packet)}
  catch(e){
   const error=panel('앱으로 옮기기','<p role="alert"></p>'+btn('back','전체 저장 관리로'));
   error.el.querySelector('[role=alert]').textContent=message(e);
   error.elBy('back').onclick=back;
   return;
  }
  const {packet,notes,recent}=current,{story,patrol}=packet;
  const stage=story.done?'완독':(story.chapter+1)+'화 · '+(story.pos+1)+'번째';
  const {el,elBy,status}=panel('앱으로 옮기기',
   '<p><b>본편 '+stage+'　/　장비 '+patrol.items.length+'개</b></p>'+
   '<p>본편 선택과 진도, 장비·부품·출동 편성, 의상을 복사합니다. 대전 편성은 '+(recent?'최근 4인전 A팀':'기본 4인')+'을 사용합니다.</p>'+
   (notes.length?'<p style="color:#ffca96">'+notes.join(' ')+'</p>':'')+
   '<p>대전·복기, 이전 판 기록, 별도 외전 기록, 삽화 목록, 타이틀 지정과 설정은 웹에만 남습니다. 웹 저장은 바뀌지 않습니다.</p>'+
   '<p>PC·Android 앱의 타이틀에서 <b>설정 → 기록 옮기기 → 복사한 코드 불러오기</b>를 누르세요. 암호화되지 않은 코드이므로 개인적으로 보관하세요.</p>'+
   '<textarea id="safe-code" aria-label="앱으로 옮길 코드" readonly spellcheck="false" autocapitalize="off" autocomplete="off" dir="ltr" style="display:block;box-sizing:border-box;width:100%;height:5rem;resize:vertical;user-select:text;-webkit-user-select:text;white-space:pre-wrap;overflow-wrap:anywhere;color:#d9edff;background:#051225;border:1px solid #52647d;padding:.55rem;font:16px monospace"></textarea>'+
   btn('copy','앱 코드 복사',true)+btn('select','코드 전체 선택')+btn('back','전체 저장 관리로'));
  const box=elBy('code'),copy=elBy('copy');
  box.value=code;
  elBy('back').onclick=back;
  const active=()=>el.isConnected&&dialog.open&&screenName==='home';
  const select=()=>{
   box.focus();box.select();box.setSelectionRange(0,box.value.length);
   status('코드를 선택했습니다. 복사 메뉴나 Ctrl+C를 사용하세요.');
  };
  elBy('select').onclick=select;
  copy.onclick=async()=>{
   if(!active()||copy.disabled)return;
   try{
    if(encode(convert(snapshot()).packet)!==code){
     status('진행이 바뀌었습니다. 전체 저장 관리에서 코드를 다시 열어 주세요.');return;
    }
   }catch(e){status(message(e));return}
   copy.disabled=true;
   try{
    await navigator.clipboard.writeText(code);
    if(active())status('복사했습니다. 앱의 기록 옮기기에서 불러와 내용을 확인하세요.');
   }catch{
    if(active())select();
   }finally{copy.disabled=false}
  };
 }
 if(typeof module!=='undefined'&&module.exports)return {convert,encode,digest,open};
 return {open};
})();
if(typeof module!=='undefined'&&module.exports)module.exports=NativeTransfer;
