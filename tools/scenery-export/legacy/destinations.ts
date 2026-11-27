// First visits always offer the moment written for that destination.
function world(name:string, clue:string, action:string, memory:string, dusk:string, horizon:string, light:string){
  return {name,clue,action,memory,dusk,horizon,light}
}
export const atlas={
 sunset:world('느린 노을 행성','이곳에선 해가 아주 천천히 져요.','같이 노을 보기','“이쪽에 앉아 봐. 네 자리도 따뜻해.”','#414066','#e29e9e','#ffdaaa'),
 ring:world('푸른 고리 행성','고리 안쪽에 작은 불빛이 있어요.','등불 켜기','관측소 창이 밝아졌어요. 고리 저편에서 또 하나의 등이 대답했어요.','#293358','#93bbb4','#b9eed8'),
 mirror:world('거울호수 별','하늘에 뜬 달을 물속에서도 만날 수 있어요.','물에 손끝 대기','겹쳐 있던 두 달 중 하나만 손끝에서 일렁였어요. 여우는 가만히 마른 쪽 달을 올려다봤어요.','#273652','#92b8bf','#ffe8b9'),
 windmill:world('살구빛 풍차 별','밀밭 끝에 날개를 접은 풍차가 서 있어요.','바람개비 들어 보기','어린왕자의 바람개비가 먼저 돌아갔어요. 저 멀리 풍차도 같은 바람을 받았어요.','#736782','#eaba91','#ffe4aa'),
 jelly:world('해파리 바다 별','밤바다에서 작은 갓들이 떠올라요.','선실 불 낮추기','선실 불을 낮추자 물속에서 헤엄치던 해파리들이 보였어요. 장미 꽃잎도 잠시 푸른빛을 띠었어요.','#152d50','#448f9c','#a4f3e0'),
 library:world('달빛 서가 별','지붕 없는 서가에서 책 한 권이 펼쳐져 있어요.','책갈피 펼치기','책갈피 안에 말린 잎이 있었어요. 여우가 코를 대 보더니 오래된 여름 냄새가 난다고 했어요.','#44395c','#b29baa','#ffdda1'),
 rain:world('은비 정원 별','잎사귀마다 은빛 빗방울이 매달렸어요.','잎 아래 컵 놓기','마지막 한 방울이 컵에 떨어졌어요. 어린왕자는 그 물을 장미 화분에 조금 부어 주었어요.','#35475c','#92b7ac','#d4f4ea'),
 crystal:world('수정 골짜기 별','골짜기 한쪽에 투명한 수정들이 자라요.','빛을 수정에 비추기','수정을 빠져나온 빛이 일곱 갈래로 갈라졌어요. 여우의 흰 꼬리 끝이 잠깐 보랏빛이 됐어요.','#403c69','#a39abf','#ede2ff'),
 lantern:world('소원등 나루 별','나룻가에 종이등 하나가 기다려요.','종이등 띄우기','등불이 강 가운데로 흘러갔어요. 세 친구는 불빛이 강모퉁이를 돌 때까지 나란히 서 있었어요.','#30324f','#a37d88','#ffd596'),
 snow:world('첫눈 우체국 별','빨간 우편함 위로 눈이 소복이 쌓여요.','눈 위에 답장 쓰기','어린왕자가 눈 위에 별 하나를 그렸어요. 여우는 그 옆에 앞발 도장을 꾹 찍었어요.','#536585','#c1d4de','#fff4d5'),
 whale:world('구름고래 별','구름 하나가 숨을 쉬듯 솟아올라요.','고래에게 손 흔들기','구름고래가 꼬리를 들어 인사했어요. 그 뒤로 떨어진 구름 조각이 한참이나 하늘에 떠 있었어요.','#5b6991','#c6b4c9','#fff0de'),
 tea:world('차꽃 언덕 별','층층이 난 밭 사이로 찻김이 올라요.','찻잔 데우기','어린왕자가 따뜻한 잔을 두 손으로 감쌌어요. 장미는 차꽃 향이 제법 괜찮다고 인정했어요.','#466374','#b6c29b','#ffe3bd'),
 shells:world('소라 해변 별','물이 빠진 자리에 분홍빛 소라가 보여요.','소라에 귀 기울이기','여우가 귀를 바짝 세웠어요. 파도가 멀어진 뒤에도 소라 속에서는 물결이 한 번 더 왔다 갔어요.','#50798c','#e7b99e','#ffedc8'),
 bridge:world('돌다리 안개 별','개울 건너로 징검돌이 어렴풋이 보여요.','안개 걷히길 기다리기','안개 사이로 마지막 돌이 드러났어요. 여우가 먼저 건너가 맞은편에서 꼬리를 흔들었어요.','#52637a','#b3c5b9','#f6efcb'),
 bloom:world('밤꽃 온실 별','유리 온실 안에 오므린 꽃봉오리가 있어요.','꽃 곁에 앉기','셋이 조용해진 사이 꽃 한 송이가 열렸어요. 장미가 제일 먼저 알아보고 어린왕자의 소매를 건드렸어요.','#3f4964','#94aaa0','#fbd2c9'),
 dunes:world('달모래 언덕 별','두 달 사이로 고운 모래 능선이 이어져요.','모래에 손자국 남기기','어린왕자의 손자국 옆에 여우 발자국이 생겼어요. 작은 바람이 둘 사이를 살살 메웠어요.','#68546c','#ddb292','#ffe2ad'),
 music:world('바람종 숲 별','가지 끝에 길이가 다른 유리종들이 걸려요.','가지를 살짝 흔들기','짧은 종이 먼저 떨리고 긴 종이 뒤늦게 울렸어요. 여우의 두 귀도 차례로 그쪽을 향했어요.','#355566','#9db1aa','#ffe2a2'),
 meadow:world('꽃바람 초원 별','바람이 지나는 자리마다 꽃들이 물결쳐요.','꽃바람 맞기','바람이 초원을 가로지르자 꽃들이 차례로 몸을 숙였어요. 꽃잎 하나가 장미 곁에 내려앉았어요.','#596986','#e6ab9f','#ffdfb7'),
 glassjelly:world('유리 해파리 하늘 별','투명한 해파리들이 구름 사이를 헤엄쳐요.','해파리에게 손 흔들기','어린왕자가 손을 흔들자 해파리들이 차례로 몸을 밝혔어요. 여우는 마지막 불빛까지 눈으로 따라갔어요.','#23375b','#9487b2','#d0f5eb'),
 paperboat:world('종이배 운하 별','작은 종이배들이 다리 아래로 흘러가요.','종이배 띄우기','어린왕자가 접은 배가 물 위에 내려앉았어요. 세 친구는 배가 다리 밑을 지나갈 때까지 바라봤어요.','#3b536a','#b8a6a0','#ffe2ba'),
 firefly:world('반딧불 숲 별','어두운 나무 사이에서 작은 불빛이 깨어나요.','불빛 기다리기','가만히 기다리자 불빛이 하나둘 모여들었어요. 장미는 꽃잎을 살짝 열어 작은 손님들을 맞았어요.','#192f3d','#5b887a','#d8e9ac'),
 cheese:world('치즈 달 행성','구멍 숭숭 난 노란 달이 하늘에 떠 있어요.','달치즈 나눠 먹기','치즈 달 아래 작은 접시가 놓였어요. 어린왕자는 세 조각을 나누고 여우와 장미에게 먼저 건넸어요.','#554c75','#daa978','#ffe5a0'),
 lollipop:world('롤리팝 행성','커다란 사탕들이 바람에 빙글빙글 돌아요.','사탕바람 불어 보기','어린왕자가 후 하고 불자 사탕들이 차례로 돌기 시작했어요. 알록달록한 종잇조각이 세 친구 곁을 맴돌았어요.','#765278','#e39ca9','#ffe0ba'),
 wondertea:world('이상한 티파티 행성','기울어진 시계 아래에 작은 찻상이 차려져 있어요.','티파티 초대장 열기','“세 분을 티파티에 초대합니다.” 초대장을 펼치자 찻주전자에서 차가 따라지고 빈 찻잔 세 개가 따뜻해졌어요.','#454c70','#bc9ba9','#ffe0c3'),
 chocolate:world('초콜릿 폭포 행성','달콤한 강 위로 초콜릿 폭포가 흐르고 있어요.','초콜릿 분수 켜기','어린왕자가 손잡이를 돌리자 초콜릿이 분수처럼 솟았어요. 여우는 달콤한 향에 코를 실룩였어요.','#4e3849','#ae786b','#ffd4a1'),
 glasssea:world('유리 바다 행성','파도 위에 투명한 유리 조각들이 보석처럼 겹쳐 있어요.','빛이 부서지는 물결 보기','바다 위를 걷는 빛이 수백 개의 무지개로 갈라졌어요. 여우는 제일 작은 색 하나를 오래 바라봤어요.','#30496f','#91bdbc','#fff2d9'),
 starrain:world('별비 행성','밤하늘에서 떨어진 별들이 조용한 연못에 동그라미를 그려요.','별비 한 방울 기다리기','황금빛 별비가 연못에 닿자 동그란 파문이 퍼졌어요. 여우는 손바닥을 펼쳐 빛 한 알을 받아 보려 했어요.','#373b68','#f4b7a8','#fff1d2'),
 auroralake:world('오로라 호수 행성','물 위에도 하늘 위에도 초록빛과 보랏빛 리본이 흐르고 있어요.','호수의 빛 따라가기','어린왕자가 호수에 비친 오로라를 가리켰어요. 여우는 하늘의 빛과 물속의 빛이 같은 방향으로 춤춘다고 했어요.','#182e53','#a5a0ad','#eaf7e6'),
 moongarden:world('달조각 정원 행성','깨진 초승달 조각들이 정원 위에 둥실 떠 있어요.','달조각 사이 산책하기','하늘의 작은 달조각들이 꽃 사이에 하얀 빛을 뿌렸어요. 장미는 자기 꽃잎 위에 내려앉은 달빛을 살며시 간직했어요.','#3d3f70','#e1bec5','#f8e9e0'),
 dreamcoral:world('꿈결 산호 행성','바다가 없는 하늘에 산호초 섬들이 떠 있어요.','하늘 산호 들여다보기','떠다니는 산호 가지에서 투명한 물방울 하나가 올라갔어요. 여우는 물방울이 바다를 찾아가는 중일 거라고 말했어요.','#25385e','#b99eae','#f7e0d9'),
 glassdesert:world('유리 사막 행성','투명한 모래언덕 사이로 유리 첨탑이 빛나요.','사막의 소리 듣기','바람이 유리 모래를 스치자 사막 전체가 작은 종처럼 울렸어요. 여우는 반짝이는 발자국을 남겼어요.','#3c4c79','#e1bdba','#f9ece5'),
 pearlwave:world('진주 파도 행성','우윳빛 바다 위에 작은 진주섬들이 떠 있어요.','진주 거품 바라보기','부드러운 파도가 밀려오자 동그란 진주 거품이 떠올랐어요. 여우는 가장 작은 거품을 장미에게 보여 주었어요.','#6c819f','#f2d4cb','#fff1de'),
 inverseforest:world('거꾸로 숲 행성','하늘의 섬 아래로 나무와 덩굴이 자라고 있어요.','떠오르는 물방울 따라가기','나무가 땅을 향해 잎을 늘어뜨리고 빛방울은 하늘로 올라갔어요. 여우는 나무 위에 둥지가 있을지 궁금해했어요.','#203e55','#628f9b','#daf4dc'),
 singinglake:world('노래하는 호수 행성','고요한 수면 위로 빛의 파문이 노래처럼 퍼져요.','호수의 노래 듣기','아무도 노래하지 않았는데 물 위의 동심원이 서로를 따라 울렸어요. 세 친구는 파문이 멎을 때까지 조용히 귀 기울였어요.','#1b3154','#798ba9','#c5ecf2'),
 papermoon:world('종이달 행성','접힌 초승달들이 종이배처럼 하늘을 떠다녀요.','종이달 접는 법 상상하기','바람이 불자 접힌 달의 모서리가 살짝 펼쳐졌어요. 장미는 꽃잎도 저렇게 접을 수 있을지 생각했어요.','#364666','#dfc7bf','#fff0d5')
}
export type Planet=keyof typeof atlas
export const routes=Object.keys(atlas) as Planet[]
export const newWorlds:Planet[]=['meadow','glassjelly','paperboat','firefly','glasssea','starrain','auroralake','moongarden','dreamcoral','glassdesert','pearlwave','inverseforest','singinglake','papermoon']
export const rareWorlds=['cheese','lollipop','wondertea','chocolate'] as const
export type RarePlanet=(typeof rareWorlds)[number]
export function isRareWorld(p:Planet):p is RarePlanet{return (rareWorlds as readonly Planet[]).includes(p)}
export const nonLegacyWorlds:Planet[]=[...newWorlds,...rareWorlds]
export function suggestions(visited:Planet[],current:Planet|undefined,count:number){
 const available=routes.filter(p=>!isRareWorld(p)||visited.includes(p)),offset=(count*5)%available.length
 const ordered=[...available.slice(offset),...available.slice(0,offset)].filter(p=>p!==current)
 const unseen=ordered.filter(p=>!visited.includes(p))
 const recent=unseen.filter(p=>newWorlds.includes(p)),other=unseen.filter(p=>!newWorlds.includes(p))
 if(recent.length&&other.length)return [other[0],recent[0]]
 return [...unseen,...ordered.filter(p=>visited.includes(p))].slice(0,2)
}
