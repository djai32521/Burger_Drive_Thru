/* data.js — 손님 도감과 준비된 예시. 모두 지어낸 캐릭터다 */
export const FOLK = {
  otter: { nm: ["달수", "Dalsu"], hi: ["첫 손님 맞죠? 떨리네요!", "Am I your first? Exciting!"], thx: ["배 위에 올려놓고 먹을래요!", "I'm eating this on my belly!"], bio: ["강가에서 돌멩이를 모은다. 버거도 배 위에 올려놓고 먹는다.", "Collects river stones and eats burgers off his belly."], p: 1.1, shirt: "#5bb8d6" },
  raccoon: { nm: ["너울", "Neoul"], hi: ["손은 씻고 왔어요.", "I washed my hands already."], thx: ["한 입씩 씻어 먹을 필요도 없겠어요!", "Too good to rinse!"], bio: ["물건을 보면 일단 씻는다. 버거는 참기로 했다.", "Rinses everything. Has agreed not to rinse burgers."], p: 1.0, shirt: "#ffb347" },
  bear: { nm: ["뭉치", "Mungchi"], hi: ["겨울잠 자기 전에 들렀어요.", "One stop before my long nap."], thx: ["이 맛을 꿈에서 또 보겠네요.", "I'll dream about this one."], bio: ["해마다 겨울잠에 들기 전 마지막으로 들르는 단골.", "A regular who stops by right before hibernating."], p: 0.72, shirt: "#e2574c" },
  rabbit: { nm: ["깡이", "Kkangi"], hi: ["빨리 말해도 되죠?", "Mind if I talk fast?"], thx: ["귀가 쫑긋해지는 맛이에요!", "My ears stood right up!"], bio: ["말이 빠르고 차는 더 빠르다. 제한 속도는 꼭 지킨다.", "Talks fast, drives at exactly the limit."], p: 1.5, shirt: "#ff8fa8" },
  fox: { nm: ["노을", "Noeul"], hi: ["해 지는 거 보면서 먹으려고요.", "Eating this at sunset."], thx: ["노을보다 예쁜 버거네요.", "Prettier than the sunset."], bio: ["저녁마다 언덕 위에 차를 세우고 하늘을 본다.", "Parks on the hill every evening to watch the sky."], p: 1.15, shirt: "#3c7a6b" },
  owl: { nm: ["밤톨", "Bamtol"], hi: ["저한테는 지금이 아침이에요.", "This is breakfast for me."], thx: ["지혜로운 버거로군요.", "A wise burger indeed."], bio: ["야간 도서관 사서. 조용히 주문하고 조용히 감동한다.", "Night librarian. Orders quietly, is moved quietly."], p: 0.9, shirt: "#c9a24b" },
  turtle: { nm: ["느루", "Neuru"], hi: ["천천히… 말해도 될까요?", "May I… take my time?"], thx: ["천천히 오래 먹을게요.", "I'll savor it slowly."], bio: ["집을 지고 다니는데도 캠핑카가 있다.", "Owns a camper despite carrying a house."], p: 0.8, shirt: "#c98a4a" },
  frog: { nm: ["퐁이", "Pongi"], hi: ["비 오는 날엔 버거죠!", "Rain means burgers!"], thx: ["폴짝 뛰고 싶은 맛이에요!", "I could leap for joy!"], bio: ["비가 오면 창문을 다 열고 달린다.", "Drives with every window open when it rains."], p: 1.25, shirt: "#ffd23f" },
  penguin: { nm: ["꽁이", "Kkongi"], hi: ["에어컨 좀 더 세게 될까요?", "Could you turn the AC up?"], thx: ["얼음 없이도 완벽해요.", "Perfect, even without ice."], bio: ["차 안 온도는 늘 영하. 버거가 식기 전에 먹는 게 특기.", "Keeps the car below zero and eats before it cools."], p: 1.2, shirt: "#ff6b57" },
  bat: { nm: ["꼬꾸", "Kkoku"], hi: ["요세하녕안!", "!olleH"], thx: ["거꾸로 봐도 완벽해요!", "Perfect from any angle!"], bio: ["거꾸로 매달려 운전석에 앉는다. 세상을 위에서부터 본다.", "Sits upside down and reads the world from the top."], p: 1.4, shirt: "#6b539f" },
  hedgehog: { nm: ["따끔", "Ttakkeum"], hi: ["좌석이 자꾸 터져서 새로 샀어요.", "New seats. The old ones popped."], thx: ["마음까지 말랑해졌어요.", "I've gone all soft inside."], bio: ["가시 때문에 풍선 가게 앞은 돌아서 간다.", "Takes the long way around the balloon shop."], p: 1.3, shirt: "#8ecf7a" },
  octopus: { nm: ["여덟", "Yeodeol"], hi: ["손이 많아서 많이 시켜요.", "Many arms, many burgers."], thx: ["여덟 팔로 박수 칠게요!", "Applause from all eight arms!"], bio: ["운전대는 두 팔로만 잡는다. 나머지는 버거 차지.", "Two arms on the wheel, six for burgers."], p: 0.95, shirt: "#4d8fd6" },
  robot: { nm: ["삐빅", "Beepbop"], hi: ["삐빅. 주문 모드 시작.", "Beep. Order mode on."], thx: ["오류 0건. 감동 1건.", "Errors: 0. Feelings: 1."], bio: ["버거를 먹지는 못하지만 쌓인 모양을 아주 좋아한다.", "Can't eat burgers but loves how they stack."], p: 0.85, shirt: "#ff9f43" },
  cat: { nm: ["나비", "Nabi"], hi: ["딱히 배고픈 건 아닌데요.", "It's not like I'm hungry."], thx: ["뭐, 나쁘지 않네요. …또 올게요.", "Not bad. …I'll be back."], bio: ["관심 없는 척하면서 매일 온다.", "Pretends not to care. Comes every day."], p: 1.35, shirt: "#7a5cc0" },
  duck: { nm: ["노랑", "Norang"], hi: ["뒤에 동생들도 있어요!", "My siblings are in the back!"], thx: ["꽥! 최고예요!", "Quack! The best!"], bio: ["동생이 많아서 주문이 늘 도중에 늘어난다.", "Many siblings, so the order always grows."], p: 1.45, shirt: "#49b6a6" },
  koala: { nm: ["잠보", "Jambo"], hi: ["하암… 주문할게요.", "Yawn… I'd like to order."], thx: ["잠이 확 깼어요!", "Now I'm wide awake!"], bio: ["하루에 깨어 있는 시간을 전부 여기서 쓴다.", "Spends all of its waking hours here."], p: 0.78, shirt: "#e08bb5" },
};
/* 단계마다 오는 손님과 차. [손님, 차, 색, 뒷자리 …] */
export const CAST = [
  [["otter", "mini", "#e5392d"], ["cat", "sedan", "#5b8def"], ["koala", "pickup", "#6cb56a"]],
  [["rabbit", "mini", "#ffc233"], ["bear", "van", "#4b9fd1"], ["hedgehog", "pickup", "#e8703a"]],
  [["robot", "van", "#9aa7bd"], ["duck", "mini", "#ff8fa8"], ["raccoon", "sedan", "#3fa68a"]],
  [["fox", "pickup", "#d8452f"], ["turtle", "camper", "#8fc46b"], ["penguin", "sedan", "#7cc7e8"]],
  [["bear", "pickup", "#7a5cc0"], ["rabbit", "sedan", "#ff9f43"], ["raccoon", "van", "#e5392d"], ["cat", "mini", "#49b6a6"], ["koala", "camper", "#f08bb0"]],
  [["octopus", "sedan", "#ffc233", "frog"], ["otter", "van", "#e0637c", "duck"], ["bear", "sedan", "#4d8fd6", "hedgehog"]],
  [["cat", "mini", "#f0a13a"], ["owl", "sedan", "#6a5aa8"], ["fox", "van", "#3fa66b"]],
  [["robot", "pickup", "#ff8a5c"], ["turtle", "camper", "#5bb8d6"], ["bear", "van", "#e5574c"]],
  [["duck", "sedan", "#49a7c9", "rabbit"], ["otter", "van", "#ffb52e", "cat"], ["raccoon", "camper", "#d86aa0", "hedgehog"]],
  [["owl", "sedan", "#c9553d"], ["fox", "mini", "#58a55c"], ["penguin", "van", "#5b76c9"]],
  [["koala", "sedan", "#8a6fd0", "raccoon"], ["hedgehog", "van", "#e8953a", "otter"], ["turtle", "camper", "#d95f6b", "penguin"]],
  [["bat", "sedan", "#7a5cc0"], ["bat", "van", "#3d8f86"], ["bat", "mini", "#e0637c"]],
  [["frog", "mini", "#ff8a3c"], ["frog", "pickup", "#4d8fd6"], ["octopus", "sedan", "#e6b325"]],
  [["duck", "bus", "#ffb52e", "rabbit", "cat"], ["bear", "bus", "#e8573f", "fox", "owl", "koala"]],
];
export const COLORS = ["#e5392d", "#ffc233", "#4b9fd1", "#3fa66b", "#f08bb0", "#8a6fd0", "#ff8a3c", "#49b6a6"];
/* 미리 준비한 예시 (?demo 또는 키가 없을 때) */
export const GUESTS = [
  { q: ["소풍 가는 유치원 선생님", "a kindergarten teacher on a picnic"], kind: "duck", car: "van", color: "#ffc233", name: ["소풍 선생님", "Picnic teacher"], hi: ["아이들이 벌써 노래를 시작했어요!", "The kids have already started singing!"], thx: ["돗자리 한가운데에 놓을게요!", "This goes in the middle of the blanket!"], type: "change", items: ["patty", "cheese", "tomato", "lettuce"], x: "tomato", y: "pine" },
  { q: ["밤샘 공연을 마친 드러머", "a drummer after an all-night show"], kind: "raccoon", car: "pickup", color: "#8a6fd0", name: ["새벽 드러머", "Dawn drummer"], hi: ["아직도 손이 박자를 세고 있어요.", "My hands are still keeping time."], thx: ["쿵, 짝! 앙코르 부탁해요!", "Boom, clap! Encore!"], type: "reverse", items: ["egg", "bacon", "patty", "onion"] },
];
export const NAMES = [
  { q: ["pine", "shrimp"], name: ["바다 위 파인애플섬", "Pineapple Island"], line: ["새콤한 파도와 달콤한 모래가 한입에 밀려옵니다.", "Sweet sand and salty waves in a single bite."] },
  { q: ["egg", "bacon"], name: ["늦잠 잔 아침", "The Late Breakfast"], line: ["아침을 놓친 날에도 해는 빵 사이로 떠오릅니다.", "Missed breakfast? The sun rises between two buns."] },
  { q: ["lettuce", "tomato", "avo", "pickle"], name: ["초록 신호 직진", "Green Light Go"], line: ["망설이지 말고 한입, 초록불이 켜졌습니다.", "No need to wait. The light just turned green."] },
  { q: [], name: ["이름 없는 탑", "The Unnamed Tower"], line: ["높이 쌓은 만큼 한입이 진지해집니다.", "The taller it gets, the more serious the bite."] },
];
