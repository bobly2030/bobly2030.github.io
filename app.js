/* =========================================================
   Artful Scarlet — Youhwa
   Works 필터 · 작품 모달 · 전시 타임라인 · 내비게이션 · 복사/토스트
   ========================================================= */
(function () {
  'use strict';

  /* ───────────── 1. 작품 데이터 (정본: ArtfulScarlet_작품가격표_2026-12-14.md) ───────────── */
  var WORKS = [
    {
      id: 'serenade-of-stillness',
      no: 1,
      en: 'Serenade of Stillness',
      ko: '고요의 세레나데',
      hole: '30호',
      size: '30호 (72.7 x 90.9cm)',
      price: '250만 원',
      expo: 'Artexpo New York 2025',
      img: 'images/serenade_of_stillness.jpg',
      cats: ['featured', 'lotus'],
      quoteEn: 'Amidst floating lotus leaves, she savors the quiet melody of nature—where time slows, and serenity lingers in every sip.',
      quoteKo: '흘러가는 시간 속, 연잎 위에 머물며 자연의 조용한 선율을 음미한다. 한 모금마다 평온이 깃드는 순간.',
      desc: [
        '스칼렛이 연꽃이 가득한 평온한 연못 위에서 커피를 즐기며, 자연의 조용한 속삭임에 귀 기울입니다. 바람에 흩날리는 붉은 머리카락과 대비되는 검은 드레스, 그리고 그녀를 지켜보는 고양이의 시선은 어디로 향하는 걸까요.',
        '초록빛의 연잎은 부드럽고도 생기 넘치는 감촉을 머금고, 잔잔한 물결 사이로 피어난 연꽃들은 은은한 생명의 아름다움을 속삭입니다. 스칼렛의 긴 실루엣과 흐르는 듯한 붉은 머리카락은 연못의 유연한 선과 어우러져, 일상에서 벗어나 고요한 쉼을 누리는 공간을 완성합니다. 이 그림은 현대의 분주함 속에서 잠시 멈추어 자신을 돌아보고, 자연 속에서 안식을 찾으라는 메시지를 전합니다.'
      ]
    },
    {
      id: 'whispers-of-the-lotus',
      no: 2,
      en: 'Whispers of the Lotus',
      ko: '연꽃의 속삭임',
      hole: '30호',
      size: '30호 (72.7 x 90.9cm)',
      price: '250만 원',
      expo: 'Artexpo New York 2025',
      img: 'images/whispers_of_the_lotus.jpg',
      cats: ['featured', 'lotus'],
      quoteEn: 'Among the lotus blooms, she listens—not just to the words on the pages, but to the gentle murmurs of nature, the unspoken poetry of stillness.',
      quoteKo: '연꽃이 피어난 연못 위에서 그녀는 책의 활자뿐 아니라, 자연이 건네는 속삭임과 고요 속의 시를 듣는다.',
      desc: [
        '연못 위에 떠 있는 커다란 연잎 위, 스칼렛은 책을 펼쳐 놓고 잠시 멈추어 고요한 순간을 만끽하고 있습니다. 바람에 살짝 흩날리는 긴 빨간 머리카락은 자연과 어우러져 그녀만의 이야기를 들려주는 듯합니다. 옆에 앉아 있는 고양이는 그녀를 올려다보며 함께 이 시간을 즐기고 있지요.',
        '이 작품은 단순한 독서나 연못의 풍경을 넘어, 진정한 휴식의 본질을 이야기합니다. 바쁜 일상 속에서도 자연 속에서 잠시 멈추어 자신만의 시간을 가지는 것. 연잎의 초록빛과 연꽃의 부드러운 분홍빛은 보는 이로 하여금 평온함과 따뜻함을 느끼게 합니다. 그림 속 그녀의 책장에 펼쳐진 페이지처럼, 우리의 마음도 열려 있는 쉼의 순간을 상상해 보세요.'
      ]
    },
    {
      id: 'where-the-lotus-calls',
      no: 3,
      en: 'Where the Lotus Calls',
      ko: '연꽃이 부르는 곳에서',
      hole: '20호',
      size: '20호 (60.6 x 72.7cm)',
      price: '140만 원',
      img: 'images/where_the_lotus_calls.jpg',
      cats: ['lotus'],
      quoteEn: 'A serene moment where Scarlet, drawn by the whispers of a blooming lotus, gently leans closer as her curious cat reaches for a golden orb. Nature, imagination, and affection intertwine beneath the soft pink sunset.',
      quoteKo: '',
      desc: [
        '스칼렛은 붉게 물든 석양 아래, 연꽃의 속삭임에 이끌려 몸을 숙입니다. 가만히 들여다보면 꽃잎 사이로 바람의 결이 느껴지고, 은은한 향기가 마음을 맑히지요.',
        '그녀의 다른 한손에는 황금빛 공이 들려 있습니다. 따뜻한 빛을 품은 이 공은 사랑스럽고 호기심 많은 고양이를 위한 작은 선물입니다. 고양이는 그 반짝임에 사로잡혀 장난기 가득한 눈빛으로 두 앞발을 쭉 뻗어요. 마치 둘 사이에 흐르는 시간이 멈춘 듯, 자연과 인간, 그리고 동물이 교감하는 평온한 순간입니다. 연분홍빛으로 물든 하늘은 더욱 부드럽고 몽환적으로 감싸 안으며, 보는 이의 마음까지도 고요히 적셔 줄 겁니다.'
      ]
    },
    {
      id: 'lotus-path',
      no: 4,
      en: 'Lotus Path',
      ko: '연꽃의 길',
      hole: '20호',
      size: '20호 (60.6 x 72.7cm)',
      price: '140만 원',
      img: 'images/lotus_path.jpg',
      cats: ['lotus'],
      quoteEn: 'With each step upon the floating leaves, she moves between reality and reverie—where nature cradles her soul, and serenity guides her way.',
      quoteKo: '연잎 위를 디딜 때마다 현실과 꿈의 경계가 흐려진다. 자연이 그녀의 영혼을 감싸고, 평온이 그녀의 길을 인도한다.',
      desc: [
        '이 작품은 마치 꿈속을 거니는 듯한 신비로운 분위기를 자아냅니다. 스칼렛이 맨발로 연잎 위를 걷고, 그녀의 품에 안긴 고양이가 조용히 안정을 찾고 있는 모습이죠. 머리카락은 바람에 흩날리며 자유로운 에너지를 담고 있고, 연꽃이 만개한 푸른 연못이 그녀를 감싸며 고요한 순간을 만들어줍니다.'
      ]
    },
    {
      id: 'touch',
      no: 5,
      en: 'Touch',
      ko: '터치',
      hole: '10호',
      size: '10호 (40 x 50cm)',
      price: '70만 원',
      img: 'images/touch.jpg',
      cats: ['lotus'],
      desc: [
        '촉감은 기억을 불러오고, 감정은 손끝에서 피어납니다. 이 작품 ‘Touch’는 연잎 위에서 고요히 연꽃을 어루만지는 스칼렛의 순간을 담았습니다.',
        '캔버스 위에 얹은 석고의 독특한 질감은 단순한 평면을 넘어서 입체적인 깊이와 감정을 더해줍니다. 싱그러운 초록의 연잎과 부드러운 분홍빛 연꽃은 자연의 조화로움을, 스칼렛의 바람에 휘날리는 긴 붉은 머리카락은 마치 바람이 춤을 추듯 화면 위에 율동감을 만들어냅니다. 그녀의 손끝에서 전해지는 섬세한 교감, 그것이 바로 이 그림의 진짜 ‘터치’입니다.'
      ]
    },
    {
      id: 'like-venus',
      no: 6,
      en: 'Like Venus',
      ko: '비너스처럼',
      hole: '10호',
      size: '10호 (40 x 50cm)',
      price: '70만 원',
      img: 'images/like_venus.jpg',
      cats: ['lotus'],
      desc: [
        '연꽃 사이에서, 스칼렛은 조용히 눈을 감고 서 있습니다. 마치 사랑과 평화를 지닌 여신처럼요. 바람은 그녀의 머릿결을 감싸고, 손끝에 닿은 연꽃은 그녀의 마음을 위로하는 듯 피어납니다.',
        '이 순간은 찰나의 고요함이자, 내면의 아름다움을 꺼내 보이는 순간입니다. 작가는 이 그림을 통해 세상의 모든 여성들이 자기 자신 안의 ‘비너스’를 발견하길 바랐습니다.'
      ]
    },
    {
      id: 'tree-of-stillness',
      no: 7,
      en: 'Tree of Stillness',
      ko: '고요의 나무',
      hole: '20호',
      size: '20호 (50 x 72.7cm)',
      price: '140만 원',
      sold: true,
      img: 'images/tree_of_stillness.jpg',
      cats: ['yoga'],
      desc: [
        '스칼렛은 고요한 아침, 매트 위에서 ‘나무’가 되기로 합니다. 흔들림 없는 중심을 찾기 위해 한 발로 서고, 하늘을 향해 팔을 뻗습니다. 그녀의 곁에서 고양이는 조용히 그녀를 바라보고 있고, 햇살은 부드럽게 나뭇잎 사이로 내려앉지요.',
        '이 그림은 ‘정적인 움직임’ 속에서 내면의 평화를 찾아가는 여정을 그린 것이며, 복잡한 세상 속에서 자기 자신을 다시 중심에 놓기 위한 작은 노력입니다.'
      ]
    },
    {
      id: 'harmony-in-nature',
      no: 8,
      en: 'Harmony in Nature',
      ko: '자연 속 조화',
      hole: '15호',
      size: '15호 (53 x 56cm)',
      price: '140만 원',
      img: 'images/harmony_in_nature.jpg',
      cats: ['yoga'],
      desc: [
        '이 작품은 자연 속에서의 평온함을 찾는 상상에서 시작되었습니다. 좌우로 자리잡은 두 나무는 서로 다른 색과 형태를 지녔지만, 대조 속에서 아름다운 균형을 이루고 있습니다. 그 아래에서 스칼렛과 사랑스러운 고양이는 자연과 하나가 되어 요가를 하고 있죠.',
        '스칼렛은 자연의 리듬에 맞춰 부드럽게 숨을 쉬며, 내면의 평화를 찾고 있습니다. 그 곁에서 고양이는 나른한 몸짓으로 함께 조화를 이루며 스트레칭을 합니다. 바쁜 일상 속에서도 이렇게 자연과 함께하는 순간이 우리에게 얼마나 큰 평온을 주는지, 이 그림을 통해 잠시나마 자연 속에서 쉼을 찾을 수 있기를 바랍니다.'
      ]
    },
    {
      id: 'yellow-umbrella',
      no: 9,
      en: 'Yellow Umbrella',
      ko: '노란 우산',
      hole: '10호',
      size: '10호 (45.5 x 53cm)',
      price: '70만 원',
      img: 'images/yellow_umbrella.jpg',
      cats: ['daily'],
      desc: [
        '눈이 흩날리는 겨울날, 스칼렛은 고양이를 품에 안고 노란 우산 속으로 들어갔습니다. 차가운 공기 속에서도 따스함이 느껴지는 순간. 눈송이 하나하나가 마치 이들만을 위한 배경이 되어주는 듯했습니다.',
        '스칼렛의 품에 안긴 고양이는 이 특별한 순간의 동반자이자 위안이 되어줍니다. 노란 우산의 강렬한 색감은 겨울날의 회색빛과 대비를 이루며, 소소한 행복이 얼마나 강렬한지 상징적으로 보여줍니다. 이 작품은 추운 계절 속에서도 따스함을 찾는 여정을 담아 내었으며, 스칼렛과 고양이를 통해 단순한 순간이 주는 위로와 따뜻함을 느껴보세요.'
      ]
    },
    {
      id: 'playful-moments',
      no: 10,
      en: 'Playful Moments',
      ko: '장난스런 순간',
      hole: '10호',
      size: '10호 (45.5 x 53cm)',
      price: '70만 원',
      img: 'images/playful_moments.jpg',
      cats: ['daily'],
      desc: [
        '이 작품은 스칼렛과 고양이가 함께 보내는 소중한 놀이 시간을 담았습니다. 스칼렛은 고양이와의 교감을 통해 일상의 따뜻함과 즐거움을 느끼고, 고양이 역시 그녀와의 시간이 행복한 듯 장난스러운 몸짓으로 화답합니다.',
        '단순하지만 깊이 있는 이 순간은 서로의 존재만으로 충분히 완전함을 느끼게 합니다. 부드러운 파스텔 톤의 배경은 이러한 정서를 한층 따뜻하게 감싸며, 두 존재의 특별한 유대를 강조하고 있습니다.'
      ]
    },
    {
      id: 'coffee-time',
      no: 11,
      en: 'Coffee Time',
      ko: '커피 타임',
      hole: '10호',
      size: '10호 (45.5 x 53cm)',
      price: '70만 원',
      img: 'images/coffee_time.jpg',
      cats: ['daily'],
      desc: [
        '스칼렛은 커피를 사랑합니다. 커피 한 잔을 들고 고요히 앉아 있는 이 순간은 그녀가 일상에서 자신만의 여유를 찾는 특별한 시간입니다.',
        '그녀의 손끝에 담긴 부드러움, 여유로운 자세, 그리고 파스텔톤 배경은 그녀가 느끼는 평온함을 그대로 담아내고 있습니다. 커피는 단순한 음료가 아닌 그녀에게 쉼과 위로를 가져다주는 매개체입니다. 이 작품을 보는 분들 또한 이 순간의 따뜻함을 느끼고, 자신의 삶 속에서도 작은 여유를 발견하시길 바랍니다.'
      ]
    },
    {
      id: 'peaceful-stretch',
      no: 12,
      en: 'Peaceful Stretch',
      ko: '고요한 스트레칭',
      hole: '15호',
      size: '15호 (53 x 56cm)',
      price: '140만 원',
      img: 'images/peaceful_stretch.jpg',
      cats: ['yoga'],
      desc: [
        '스칼렛이 자연 속에서 요가를 하고 있으며, 옆에서 고양이가 스트레칭을 하며 평화로운 분위기를 자아내고 있습니다. 부드러운 색감과 자연의 요소들이 함께 어우러져 조용하고 따뜻한 느낌을 줍니다.',
        '자연 속에서 스칼렛과 그녀의 사랑스러운 동반자, 고양이가 함께하는 평화로운 순간. 스칼렛은 요가를 통해 내면의 평화를 찾고, 고양이는 옆에서 스트레칭을 하며 그 여유를 함께 나누고 있어요. 자연이 주는 평화로운 고요함 속에서 숨을 들이 마시고 내 쉬며, 스트레칭을 해 보세요. 잠시 멈추고 자연과 연결되는 순간은 당신의 깊은 내면에 숨은 소리를 듣게 만듭니다.'
      ]
    },
    {
      id: 'hope',
      no: 13,
      en: 'Hope',
      ko: '희망',
      hole: '10호',
      size: '10호 (45.5 x 53cm)',
      price: '50만 원',
      origPrice: '70만 원',
      img: 'images/hope.jpg',
      cats: ['daily'],
      desc: [
        '넓고 끝없는 바다를 배경으로 스칼렛이 난간에 걸터앉아 있는 순간을 담아냈습니다. 그녀의 긴 빨간 머리카락이 바닷바람에 흩날리고, 고양이는 작고 사랑스러운 꽃 한 송이를 물고 그녀를 바라봅니다.',
        '어딘가 위태로워 보이는 자리지만, 스칼렛의 얼굴에는 걱정이나 두려움이 아닌 고요한 평온과 희망이 가득합니다. 그녀의 시선은 멀리, 바다와 하늘이 맞닿는 곳을 향해 있으며, 그곳에는 새로운 시작과 가능성의 빛이 숨쉬고 있는 듯합니다. 바람과 바다가 속삭이는 소리는 그녀의 마음속 불안을 잠재우고, 고양이가 전하는 작은 꽃은 일상의 소중함과 따뜻한 위로를 상징합니다. 삶이 주는 불확실함 속에서도, 이 순간은 우리에게 희망을 품고 앞으로 나아가라고 속삭이는 것만 같습니다.'
      ]
    },
    {
      id: 'prayer',
      no: 14,
      en: 'Prayer',
      ko: '기도',
      hole: '10호',
      size: '10호 (45.5 x 53cm)',
      price: '50만 원',
      origPrice: '70만 원',
      img: 'images/prayer.jpg',
      cats: ['daily'],
      desc: [
        '이 작품은 스칼렛이 깊은 밤, 달빛의 노란 빛으로 물든 들판에서 기도하는 장면을 담았습니다. 그녀의 긴 빨간 머리는 밤바람에 살짝 흩날리고, 그녀의 곁에는 고양이가 평화롭게 잠들어 있습니다. 스칼렛의 기도는 단순한 바람이나 소망을 넘어 그녀가 자연과 우주와 연결되는 순간을 상징합니다.',
        '노란빛의 달과 몽환적인 배경은 그녀의 마음속 희망과 평온함을 표현하며, 고양이는 그녀의 삶 속에서 편안한 동반자와도 같은 존재를 나타냅니다. 배경의 따뜻하고 부드러운 색조는 달빛이 그녀와 주변을 감싸는 신비로운 분위기를 강조하며, 작품 전체에 안정감과 평화를 부여합니다.'
      ]
    },
    {
      id: 'connection',
      no: 15,
      en: 'Connection',
      ko: '연결',
      hole: '15호',
      size: '15호 (53 x 56cm)',
      price: '70만 원',
      origPrice: '100만 원',
      img: 'images/connection.jpg',
      cats: ['daily'],
      desc: [
        '이 그림은 매우 서정적이고 몽환적인 느낌을 줍니다. 스칼렛과 어린 왕자가 서로를 향해 손을 뻗고 있는 장면은 두 인물이 교감하는 순간을 담고 있으며, 배경의 부드러운 곡선과 파스텔 톤의 색상은 따뜻하고 평화로운 분위기를 자아냅니다.',
        '꿈과 현실의 경계에서 서로를 향해 손을 내밀고 있는 듯한 모습은 환상적이고도 아름답습니다. 자연 속에 있는 듯한 배경의 잎사귀와 식물들이 그림에 생명력을 더해주고 있으며, 인물들과 배경이 조화를 이루며 그림 전체가 하나의 이야기처럼 느껴집니다. 이 작품은 단순한 시각적 아름다움을 넘어, 깊은 감정과 이해가 연결되는 순간을 표현하고 있습니다.'
      ]
    },
    {
      id: 'melody-by-the-sea',
      no: 16,
      en: 'Melody by the Sea',
      ko: '바다의 멜로디',
      hole: '15호',
      size: '15호 (53 x 56cm)',
      price: '70만 원',
      origPrice: '100만 원',
      img: 'images/melody_by_the_sea.jpg',
      cats: ['daily'],
      desc: [
        '바닷가에 조가비 위에 서 있는 스칼렛의 모습을 담고 있습니다. 그녀의 빨간 머리카락이 바람에 흩날리며, 헤드셋을 쓴 모습이 현대적이면서도 몽환적인 분위기를 자아냅니다. 조가비 안에 고양이도 함께 헤드셋을 쓰고 있는 모습은 유머와 따뜻한 동반자의 느낌을 더해줍니다.',
        '바다의 너른 품 안에서, 그녀는 세상과 단절된 듯 자신만의 음악에 심취해 있습니다. 바람과 파도 소리, 그리고 두 존재가 함께 만들어내는 멜로디가 어우러져, 이 작품이 마치 마음을 진정시키는 작은 음악과도 같은 역할을 하기를 바라는 마음으로 완성했습니다.'
      ]
    },
    {
      id: 'picnic',
      no: 17,
      en: 'Picnic',
      ko: '피크닉',
      hole: '10호',
      size: '10호 (45.5 x 53cm)',
      price: '50만 원',
      origPrice: '70만 원',
      img: 'images/picnic.jpg',
      cats: ['daily'],
      desc: [
        '햇살 가득한 오후, 스칼렛은 돗자리를 펼치고 고양이와 함께 소박한 피크닉을 즐깁니다. 따뜻한 바람, 나무 사이로 드리워진 부드러운 빛, 그리고 고양이와의 조용한 교감은 단순한 순간을 특별하게 만듭니다.',
        '이 작품은 우리에게 소소한 일상이 얼마나 큰 행복을 줄 수 있는지 이야기합니다. 스칼렛의 붉은 머리카락과 고양이의 고요한 모습, 그리고 자연이 어우러져 만들어진 이 장면은 당신에게도 잠시 쉬어갈 평화로운 시간을 선물하기를 바랍니다.'
      ]
    },
    {
      id: 'a-dream-embroidered-with-stars',
      no: 18,
      en: 'A Dream Embroidered with Stars',
      ko: '별빛을 수놓은 꿈',
      hole: '20호',
      size: '20호 (50 x 70cm)',
      price: '100만 원',
      img: 'images/a_dream_embroidered_with_stars.jpg',
      cats: ['exhibition2023'],
      desc: [
        '별빛 가득 펼쳐진 밤하늘에 오로라의 화려한 빛이 마법 같은 분위기를 만들어내고 있어요. 오로라 아래에서 빨간머리 소녀(스칼렛)가 만개한 꽃들과 함께 순수한 감탄과 경이를 표하고 있어요.',
        '자연 현상의 신비함은 정말 눈부십니다. 이 작품에서 뿜어져 나오는 생동감과 환상적인 분위기가 보는 이로 하여금 꿈꾸는 듯한 기분을 느끼게 할 것입니다.'
      ]
    },
    {
      id: 'the-bakers-touch',
      no: 19,
      en: "The Baker's Touch",
      ko: '베이커리의 손길',
      hole: '15호',
      size: '15호 (53 x 56cm)',
      price: '70만 원',
      origPrice: '100만 원',
      img: 'images/the_bakers_touch.jpg',
      cats: ['daily'],
      desc: [
        '이 작품은 스칼렛이 ‘빵나무’에서 빵을 따고 있는 몽환적이고 상징적인 장면을 담고 있습니다. 빵나무라는 환상적인 요소가 더해져, 스칼렛이 빵을 만드는 즐거움과 창의성을 표현하고 있으며, 고양이가 옆에서 그 과정을 지켜보며 자연스럽게 어우러지고 있는 모습이 인상적입니다.',
        '스칼렛의 손길이 닿는 곳마다 빵나무에서 따스한 빵이 열리는 순간을 담은 이 작품은, 그녀의 창의력과 성취감을 상징합니다. 빵을 통해 자신을 표현하고, 그 과정에서 행복을 찾는 스칼렛. 그녀는 자신의 손재주로 누군가에게 따뜻한 기쁨을 선물하고 있습니다. 고양이 또한 이 여정을 함께하며, 스칼렛이 만들어내는 마법 같은 순간을 지켜보고 있죠.'
      ]
    },
    {
      id: 'baking-joy',
      no: 20,
      en: 'Baking Joy',
      ko: '빵굽는 기쁨',
      hole: '15호',
      size: '15호 (53 x 56cm)',
      price: '70만 원',
      origPrice: '100만 원',
      img: 'images/baking_joy.jpg',
      cats: ['daily'],
      desc: [
        '이 작품은 스칼렛이 방금 구운 빵을 들어 올리고, 고양이가 그 빵을 향해 호기심 가득한 표정으로 손을 뻗고 있는 사랑스러운 일상을 담고 있습니다. 따뜻하고 일상적인 장면 속에서 스칼렛과 고양이의 교감이 담백하게 느껴지며, 부드러운 색감이 작품의 평온함을 더해줍니다.',
        '스칼렛은 빵을 만들며 자신의 손재주를 발견하고, 그 과정에서 기쁨과 보람을 느끼는 순간을 담고 있습니다. 그녀는 빵을 통해 누군가에게 행복을 주고, 그 안에서 자신이 진정으로 좋아하는 일을 찾아가고 있죠. 옆에서 함께하는 고양이는 단순한 동물이 아닌, 스칼렛의 여정에 함께하는 친구이자 동반자입니다.'
      ]
    },
    {
      id: 'the-bread-garden',
      no: 21,
      en: 'The Bread Garden',
      ko: '빵의 정원',
      hole: '15호',
      size: '15호 (53 x 56cm)',
      price: '70만 원',
      origPrice: '100만 원',
      img: 'images/the_bread_garden.jpg',
      cats: ['daily'],
      desc: [
        '이 그림은 스칼렛과 어린 왕자, 그리고 고양이가 함께 빵을 만드는 과정의 한 장면을 따뜻하게 그려낸 작품입니다. 배경 속 나무들이 빵을 닮아 있어, 스칼렛의 창의적인 상상력을 상징하며, 어린 왕자와의 협력이 이 장면을 더욱 사랑스럽게 만듭니다. 고양이는 스칼렛과 어린 왕자 곁에서 그 과정을 지켜보며 동반자로서의 역할을 하고 있습니다.',
        '스칼렛과 어린 왕자가 함께 빵나무가 자라는 정원에서 빵을 수확하는 이 순간은, 그들의 창의성과 협력의 결실을 담고 있습니다. 이 빵 정원에서, 스칼렛은 자신의 손재주를 발견하고, 어린 왕자와 함께하는 협력 속에서 새로운 기쁨을 느낍니다. 옆에서 지켜보는 사랑스러운 고양이는 그들의 동반자로, 이 행복한 순간을 함께하고 있죠.'
      ]
    },
    {
      id: 'the-way-to-you',
      no: 22,
      en: 'The Way to You',
      ko: '너에게로 가는 길',
      hole: '20호',
      size: '20호 (50 x 70cm)',
      price: '70만 원',
      origPrice: '100만 원',
      img: 'images/the_way_to_you.jpg',
      cats: ['exhibition2023'],
      desc: [
        '자유로움과 생동감을 표현한 것으로, 그림의 빨간머리 여인 스칼렛이 작은 꽃바구니를 들고 어디론가 가고 있어요.',
        '누군가를 향해 씩씩하게 걸어가는 모습과 그녀의 결연한 표정, 그리고 바람에 흩날리는 머리카락에서 오는 동적인 느낌을 감상하시기 바랍니다.'
      ]
    },
    {
      id: 'dreams-carried-by-the-wind',
      no: 23,
      en: 'Dreams Carried by the Wind',
      ko: '바람에 실린 꿈',
      hole: '20호',
      size: '20호 (50 x 70cm)',
      price: '70만 원',
      origPrice: '100만 원',
      img: 'images/dreams_carried_by_the_wind.jpg',
      cats: ['exhibition2023'],
      desc: [
        '이 그림은 상쾌함과 고요함을 동시에 느낄 수 있는 작품입니다. 스칼렛의 빨간 머리카락이 바람에 휘날리는 모습은 생동감과 에너지를 불어 넣습니다. 스칼렛은 블랙의 우아한 드레스를 입고 고개를 들어 하늘을 바라보고 있어요. 여러분은 가끔, 하늘을 바라보며 일상의 번잡함에서 벗어나 자연과 하나 되는 순간이 있나요?',
        '구름 속에 피어난 크고 작은 꽃들의 환상적인 분위기에 취해 보세요. 자전거를 타고 바람을 느끼는 여행을 상상해 보기 바랍니다.'
      ]
    },
    {
      id: 'mystical-voyage-with-butterfly',
      no: 24,
      en: 'Mystical Voyage with Butterfly',
      ko: '나비와 함께하는 신비한 여행',
      hole: '20호',
      size: '20호 (50 x 70cm)',
      price: '70만 원',
      origPrice: '100만 원',
      img: 'images/mystical_voyage_with_butterfly.jpg',
      cats: ['exhibition2023'],
      desc: [
        '이 그림은 파스텔톤의 하늘색 배경, 부드러운 색상의 구름, 그리고 화려한 나비가 마치 평온한 꿈결 같은 세계를 안내하는 듯 연출했습니다. 빨간 머리의 스칼렛이 자전거를 타고 가는 모습은 움직임과 정적인 자연의 대비를 이루며, 여유로우면서도 목적지를 향해 나아가는 여정을 보여줍니다.',
        '이 그림을 통하여 잠시 현실에서 벗어나 편안한 상상의 세계로 떠나보세요.'
      ]
    },
    {
      id: 'fanfare-1-festival-of-my-life',
      no: 25,
      en: 'The Festival of My Life',
      ko: '팡파레 1 · The Festival of My Life',
      hole: '20호',
      size: '20호 (50 x 70cm)',
      price: '70만 원',
      origPrice: '100만 원',
      award: '2023 세계평화미술대전 특선',
      img: 'images/fanfare_1_festival_of_my_life.jpg',
      cats: ['exhibition2023'],
      desc: [
        '빨간 머리카락을 가진 여인, 스칼렛은 자신만의 세계가 있어요. 그 세계는 마법처럼 펼쳐지죠. 그녀의 마법은 사람들의 마음을 울리는 소리와 색채로 세상을 더 밝고 따스하게 만드는 것이었습니다. 스칼렛은 매일 아침 자연이 주는 색으로 옷을 갈아입고, 자신의 머리카락을 드넓은 하늘처럼 펼쳐 보입니다.',
        '스칼렛은 하늘과 땅이 만나는 곳에 서서, 그녀의 황금색 트럼펫을 불었습니다. 그 소리의 울림은 봄바람처럼 따뜻하고, 새로운 시작과 희망의 메시지를 전달하는 것이랍니다.',
        '“내 인생의 봄은 마냥 기다리는 게 아니라 내가 만든다.” 그녀의 내면에는 강한 의지가 있으며 트럼펫을 힘차게 불 때마다, 강해짐을 느낍니다. 이 활기찬 나팔소리는 누구나 자신의 인생을 스스로 만들어 갈 수 있다는 용기와 영감을 줍니다.'
      ]
    },
    {
      id: 'fanfare-2-bloom-like-wild-flowers',
      no: 26,
      en: 'Bloom Like Wild Flowers',
      ko: '팡파레 2 · Bloom Like Wild Flowers',
      hole: '20호',
      size: '20호 (50 x 70cm)',
      price: '70만 원',
      origPrice: '100만 원',
      award: '2023 세계평화미술대전 특선',
      img: 'images/fanfare_2_bloom_like_wild_flowers.jpg',
      cats: ['exhibition2023'],
      desc: [
        '스칼렛은 매일 아침, 그녀의 황금빛 트럼펫을 들고 들판을 걸었습니다. 그리고 그녀가 트럼펫을 불 때마다, 들꽃들이 그녀와 함께 노래하는 듯 산들거렸습니다.',
        '“인생은 들꽃과 같아요. 아무리 거친 환경이라도 끈질기게 살아 피어나는 이 들꽃을 사랑해요.” 우리의 인생도 들꽃처럼 피어나길 바랍니다.'
      ]
    },
    {
      id: 'lovely-kitty',
      no: 27,
      en: 'Lovely Kitty',
      ko: '사랑스런 냥이',
      hole: '25 x 25cm',
      size: '25 x 25cm (원목 액자 포함)',
      price: '20만 원',
      img: 'images/lovely_kitty.jpg',
      cats: ['small'],
      desc: [
        '흐드러진 붉은 머리카락을 늘어뜨린 스칼렛이 복슬복슬한 아기 고양이를 조심스럽게 안고 있습니다. 고양이는 파란 눈으로 앞을 바라보며 고개를 살짝 기울이고 있지요.',
        '장미 무늬가 은은하게 새겨진 아이보리빛 배경 위로 두 존재의 온기가 번집니다. 말 없이 마주 있는 것만으로도 충분한 교감 — 이 작품은 작은 생명을 품에 안고 있을 때의 포근한 마음을 담았습니다.'
      ]
    },
    {
      id: 'cozy-greeting',
      no: 28,
      en: 'A Cozy Greeting',
      ko: '포근한 인사',
      hole: '30 x 30cm',
      size: '30 x 30cm (원목 액자 포함)',
      price: '30만 원',
      img: 'images/cozy_greeting.jpg',
      cats: ['small'],
      desc: [
        '스칼렛이 눈을 감은 채 검정 고양이에게 얼굴을 포개고 있습니다. 고양이도 편안히 눈을 감고, 두 볼이 맞닿은 자리에서 낮은 그르렁거림이 전해지는 듯합니다.',
        '금빛 초승달과 별, 은은한 반짝임이 감싸는 배경은 밤하늘 같은 꿈결을 만들어 냅니다. 이 그림은 하루의 끝에 고양이가 건네는, 가장 다정한 인사를 그렸습니다.'
      ]
    },
    {
      id: 'road-to-dream',
      no: 29,
      en: 'The Road to a Dream',
      ko: '꿈으로 가는 길',
      hole: '25 x 25cm',
      size: '25 x 25cm (원목 액자 포함)',
      price: '20만 원',
      img: 'images/road_to_dream.jpg',
      cats: ['small'],
      desc: [
        '긴 붉은 머리카락과 노란 스카프가 바람에 흩날리며, 스칼렛이 꽃바구니를 들고 분홍빛 하늘 아래를 달립니다. 발끝은 가볍고, 눈빛은 어딘가 먼 곳을 향해 있지요.',
        '초록 언덕과 하늘빛 나무들이 뒤따르는 길은 마치 꿈속의 풍경 같습니다. 이 작품은 설레는 마음으로 한 걸음 내딛는 순간을 담았습니다.'
      ]
    },
    {
      id: 'walk-with-scarlet-and-cat',
      no: 30,
      en: 'A Walk with Scarlet and Her Cat',
      ko: '고양이와 스칼렛의 산책',
      hole: '30 x 30cm',
      size: '30 x 30cm (원목 액자 포함)',
      price: '30만 원',
      img: 'images/walk_with_scarlet_and_cat.jpg',
      cats: ['small'],
      desc: [
        '흰 모자에 검정 원피스를 입은 스칼렛이 꽃바구니를 들고, 검은 고양이와 줄을 잡고 산책을 나섭니다. 앞서 걷는 고양이는 꼬리를 높이 세우고 당당하게 발걸음을 옮기지요.',
        '청록빛 배경 위로 분홍빛 나무들이 나란히 서 있습니다. 고양이와 함께 걷는 평범한 산책길이 얼마나 특별한 시간인지 보여 주는 작품입니다.'
      ]
    },
    {
      id: 'with-you',
      no: 31,
      en: 'With You',
      ko: '너와 함께',
      hole: '25 x 25cm',
      size: '25 x 25cm (원목 액자 포함)',
      price: '20만 원',
      img: 'images/with_you.jpg',
      cats: ['small'],
      desc: [
        '빨간 머리를 높이 묶어 올린 스칼렛이 노란 꽃의 향을 맡으며 완만하게 걸음을 옮깁니다. 리드줄에 이어진 갈색 강아지가 보폭을 맞추듯 나란히 따라오고 있지요.',
        '잔잔하게 빛나는 회백색 배경만큼 조용한 풍경이지만, 함께 걷는 두 존재 사이에는 말 없는 다정함이 흐릅니다. 사소한 길도 빛나게 만드는 동반자의 존재를 그렸습니다.'
      ]
    }
  ];

  var FILTERS = [
    { id: 'all', label: '전체' },
    { id: 'featured', label: '대표작 30호' },
    { id: 'lotus', label: '연꽃 시리즈' },
    { id: 'daily', label: '일상·휴식' },
    { id: 'yoga', label: '요가·자연' },
    { id: 'exhibition2023', label: '2023 전시작' },
    { id: 'small', label: '작은 액자' }
  ];

  var TAG_LABEL = {
    featured: '대표작 30호',
    lotus: '연꽃 시리즈',
    daily: '일상·휴식',
    yoga: '요가·자연',
    exhibition2023: '2023 전시작',
    small: '작은 액자'
  };

  /* ───────────── 2. 전시 이력 (정본: Notion 'Youhwa 전시 참여 이력') ───────────── */
  var EXHIBITION_YEARS = [
    {
      year: '2025',
      caption: '개인전 · 뉴욕 아트페어',
      items: [
        { date: '2025.07.18 — 07.20', title: '핑크호텔페어 메리어트', venue: '서울 메리어트 호텔', type: 'fair', featured: true },
        { date: '2025.05.01 — 05.07', prefix: '2025 Youhwa 개인전', em: '‘Scarlet’s Quiet Moments’', venue: '블루큐브 갤러리', type: 'solo', featured: true },
        { date: '2025.04.03 — 04.06', title: 'Artexpo NEW YORK', venue: 'Pier 36, New York', type: 'overseas', featured: true }
      ]
    },
    {
      year: '2024',
      caption: '개인전 · 단체전',
      items: [
        { date: '2024.12.03 — 12.15', title: '‘PRISM: 다채로운 색’', venue: '서초 양재 8883아트 스튜디오', type: 'group', featured: true },
        { date: '2024.12.01 — 12.30', prefix: '2024 Youhwa 개인전', em: '‘Scarlet dreams Collection’', venue: '이디야커피 서여의도점', type: 'solo', featured: true },
        { date: '2024.10.26 — 11.08', title: '포아트 성수: 작가 공모 단체전', venue: '성수 더블하이트 갤러리 카페 2층', type: 'group', featured: true },
        { date: '2024.10.22 — 10.27', title: '‘내면적 실체: 리바이브’', venue: '청담 아르테위드 기획전시', type: 'group', featured: true },
        { date: '2024.05.09 — 05.12', title: '‘서울일러스트코리아’ 부스 참가', venue: '코엑스, 서울', type: 'fair', featured: true }
      ]
    },
    {
      year: '2023',
      caption: '수상 · 해외전 · 단체전',
      items: [
        { date: '2023.12.27 — 12.31', title: '‘창조의 진화, 아티스트를 말하다.’', venue: '양천구 양천문화회관', type: 'group' },
        { date: '2023.12.14 — 12.17', title: '‘Save the Bees, Save the Earth’', venue: '용산 위플 갤러리', type: 'group' },
        { date: '2023.11.27 — 12.31', title: 'K-HeritageNFT ‘The CAROL’', venue: '스페이셜 메타버스 갤러리 · 프랑스 Fonderie 갤러리 (11.29 — 12.24)', type: 'overseas', featured: true },
        { date: '2023.11.23 — 11.30', title: '‘한국코리아칼라’ 2023 국제초대전', venue: '청담 아트불 갤러리', type: 'group' },
        { date: '2023.11.20', title: '코튼 시드 × 민드아트 1회 공모전 ‘인기상’ 수상', venue: '', type: 'award', featured: true },
        { date: '2023.11.16 — 11.30', title: '‘DAILY Heritage’', venue: '성수 언더스탠드 에비뉴 A04', type: 'group' },
        { date: '2023.10.28 — 11.03', title: '‘Voyage with AI’ AI KOREA’S 1st 그룹전시', venue: '강남 언커먼갤러리', type: 'group' },
        { date: '2023.10.27 — 11.02', title: '글로벌다오아트 전시', venue: '서울 YMCA', type: 'group' },
        { date: '2023.10.06 — 10.08', title: '글로벌다오아트 전시', venue: '싱가포르 아트 뮤지엄 탄종 파가르 파크', type: 'overseas', featured: true },
        { date: '2023.10.06 — 10.07', title: '대구콘텐츠페어 미피랩스관', venue: '대구 EXCO 서관 전시장', type: 'fair' },
        { date: '2023.08.23 — 08.28', title: '‘세계평화미술대전’ 특선 수상', venue: '인사동 마루아트센타', type: 'award', featured: true },
        { date: '2023.03.03 — 04.30', title: 'ARTERIOR ‘우리가 봄을 맞이하는 무드’', venue: 'FAVE카페 흑석점', type: 'group' },
        { date: '2023.03.08 — 03.17', title: 'NFT Artistway exhibition ‘The Spring Of My Life’', venue: '송파여성문화회관', type: 'group' },
        { date: '2023.03.02 — 03.17', title: "23' K-Heritage NFT 전시 _ Floral Harmony", venue: '아스티아, 용인', type: 'group', featured: true },
        { date: '2023.02.07 — 02.11', title: 'THE FOOTSHOP 캐릭터 전시회', venue: '위플 갤러리, 용산', type: 'group' },
        { date: '2023.01.23 — 01.25', title: '2023년 계묘년 전시', venue: '위플 갤러리, 용산', type: 'group' }
      ]
    },
    {
      year: '2022',
      caption: '해외전 · 단체전 · NFT',
      items: [
        { date: '2022.12.21 — 12.25', title: 'Weple Christmas limited Group Exhibition · Team:ArtiMong', venue: '용산 위플 갤러리', type: 'group' },
        { date: '2022.12.05 — 2023.01.31', title: 'Gift: Present, Association THE ARTS', venue: 'Toulouse, France', type: 'overseas', featured: true },
        { date: '2022.12.01 — 12.31', title: 'Rhythmical NFT Club : Christmas Seals', venue: 'Coconut Box, Seoul', type: 'group' },
        { date: '2022.11.27', title: 'KOREA-THAI-JAPAN NFT FESTIVAL exhibition', venue: 'UNCOMMON Gallery, Seoul', type: 'group' },
        { date: '2022.11.19', title: 'DADAZ 2차 창작전', venue: 'UNCOMMON Gallery, Seoul', type: 'group' },
        { date: '2022.10.28 — 11.10 · 10.22 — 11.22', title: 'Team Doci’s Dokkebi Collection 전자 디스플레이', venue: 'DeCentralLand', type: 'group' },
        { date: '2022.10.27 — 10.29', title: 'Debulls ‘Bulls Heart Exhibition’', venue: '청년예술청 SAPY', type: 'group' },
        { date: '2022.10.13 — 10.31', title: 'Rhythmical NFT Club : Adorable Ghosts exhibition', venue: 'Coconut Box, Seoul', type: 'group', featured: true },
        { date: '2022.09.24 — 09.25', title: 'Woori Festival', venue: 'Toulouse, France', type: 'overseas', featured: true },
        { date: '2022.08.29 — 09.04', title: 'NFT Artistway Egypt & Greece Theme exhibition', venue: 'Spatial', type: 'group', featured: true },
        { date: '2022', title: '도서 ‘나는 나를 응원합니다.’ NFT Collection 참여', venue: '', type: 'etc' }
      ]
    },
    {
      year: '–2020',
      caption: 'BEFORE · 단체전 다수',
      items: [
        { date: '2020년 이전', title: '단체 전시 다수 및 공모전 입선 등', venue: '', type: 'etc', featured: true }
      ]
    }
  ];

  var BADGES = { solo: '개인전', overseas: '해외전', award: '수상', group: '단체전', fair: '아트페어', etc: '기타' };

  /* ───────────── 3. Helpers ───────────── */
  function $(sel, root) { return (root || document).querySelector(sel); }
  function $$(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }
  function pad2(n) { return (n < 10 ? '0' : '') + n; }
  function dimOf(w) {
    var m = w.size.match(/\((.+)\)/);
    return m ? m[1] : w.size;
  }
  function setHash(hash) {
    try {
      history.replaceState(null, '', hash || (location.pathname + location.search));
    } catch (err) { /* file:// 등에서 히스토리 조작이 막힐 때 */ }
  }

  var state = {
    filter: 'all',
    visible: WORKS.map(function (w) { return w.id; }),
    openId: null,
    modalList: [],
    menuOpen: false,
    expanded: false
  };

  // 모바일에서는 '전체' 보기일 때 처음 8점만 보여 주고 '더 보기'로 펼침
  var MOBILE_PREVIEW = 8;
  function isMobile() {
    return window.matchMedia && window.matchMedia('(max-width: 640px)').matches;
  }

  /* ───────────── 4. Works: 필터 & 카드 ───────────── */
  function renderFilters() {
    var wrap = $('#work-filters');
    wrap.innerHTML = FILTERS.map(function (f) {
      var count = f.id === 'all' ? WORKS.length : WORKS.filter(function (w) { return w.cats.indexOf(f.id) !== -1; }).length;
      var on = f.id === state.filter;
      return '<button class="filter-pill' + (on ? ' is-active' : '') + '" type="button" data-filter="' + f.id + '" aria-pressed="' + on + '">' +
        f.label + '<span class="filter-pill__count">' + count + '</span></button>';
    }).join('');

    wrap.addEventListener('click', function (e) {
      var btn = e.target.closest('.filter-pill');
      if (!btn) return;
      setFilter(btn.getAttribute('data-filter'));
    });
  }

  function setFilter(id) {
    if (state.filter === id) return;
    state.filter = id;
    $$('.filter-pill').forEach(function (b) {
      var on = b.getAttribute('data-filter') === id;
      b.classList.toggle('is-active', on);
      b.setAttribute('aria-pressed', String(on));
    });
    renderWorks(true);
  }

  // '2023 세계평화미술대전 특선' → 1줄: 🏆 2023 · 특선 / 2줄: 세계평화미술대전
  function awardBadge(award) {
    var p = award.split(' ');
    if (p.length < 3) return '<p class="work-card__award"><span class="work-card__award-top">🏆 ' + award + '</span></p>';
    return '<p class="work-card__award" aria-label="' + award + '">' +
      '<span class="work-card__award-top" aria-hidden="true">🏆 ' + p[0] + ' · ' + p[p.length - 1] + '</span>' +
      '<span class="work-card__award-name" aria-hidden="true">' + p.slice(1, -1).join(' ') + '</span></p>';
  }

  function expoBadge(expo) {
    var p = expo.split(' '), year = p.pop();
    return '<p class="work-card__award work-card__award--expo" aria-label="' + expo + ' 전시작">' +
      '<span class="work-card__award-top" aria-hidden="true">🗽 ' + year + ' · 해외 전시작</span>' +
      '<span class="work-card__award-name" aria-hidden="true">' + p.join(' ') + '</span></p>';
  }

  function renderWorks(animate) {
    var grid = $('#works-grid');
    var list = WORKS.filter(function (w) { return state.filter === 'all' || w.cats.indexOf(state.filter) !== -1; });
    state.visible = list.map(function (w) { return w.id; });

    grid.innerHTML = list.map(function (w, i) {
      var featured = w.cats.indexOf('featured') !== -1;
      var delay = animate ? ' style="animation-delay:' + (Math.min(i, 9) * 45) + 'ms"' : '';
      return '<article class="work-card' + (animate ? ' is-entering' : '') + '"' + delay + '>' +
        '<a class="work-card__btn" href="works/' + w.id + '/" data-work-id="' + w.id + '" aria-label="' + w.en + ' (' + w.ko + ') 작품 상세 보기">' +
          '<figure class="work-card__media">' +
            '<img src="' + w.img + '" alt="' + w.en + ' (' + w.ko + ') — Acrylic on canvas, ' + w.size + '" width="1200" height="1500" loading="lazy" decoding="async">' +
            '<span class="work-card__no">' + pad2(w.no) + '</span>' +
            (w.sold ? '<span class="work-card__badge work-card__badge--sold">SOLD OUT</span>' : (w.origPrice ? '<span class="work-card__badge work-card__badge--sale">SPECIAL PRICE</span>' : (featured ? '<span class="work-card__badge">대표작 30호</span>' : ''))) +
            '<span class="work-card__view">View the story</span>' +
          '</figure>' +
          '<div class="work-card__info">' +
            '<h3 class="work-card__en">' + w.en + '</h3>' +
            '<p class="work-card__ko">' + w.ko + '</p>' +
            (w.award ? awardBadge(w.award) : '') +
            (w.expo ? expoBadge(w.expo) : '') +
            '<p class="work-card__foot"><span class="work-card__size">' + w.hole + ' · ' + dimOf(w) + '</span><span class="work-card__price' + (w.sold ? ' work-card__price--sold' : '') + '">' + (w.sold ? 'Sold Out' : (w.origPrice ? '<del class="work-card__price-orig">' + w.origPrice + '</del> ' + w.price : w.price)) + '</span></p>' +
          '</div>' +
        '</a>' +
      '</article>';
    }).join('');

    updateWorksMore(list.length);

    var countEl = $('#work-count');
    if (countEl) {
      if (state.filter === 'all') {
        countEl.innerHTML = '전체 <strong>' + list.length + '</strong>점';
      } else {
        var f = FILTERS.filter(function (x) { return x.id === state.filter; })[0];
        countEl.innerHTML = '‘' + f.label + '’ <strong>' + list.length + '</strong>점';
      }
    }
  }

  function updateWorksMore(total) {
    var wrap = $('#works-more');
    var grid = $('#works-grid');
    if (!wrap || !grid) return;
    var collapse = isMobile() && state.filter === 'all' && !state.expanded && total > MOBILE_PREVIEW;
    grid.classList.toggle('is-collapsed', collapse);
    wrap.hidden = !collapse;
    if (collapse) $('#works-more-btn').textContent = '작품 ' + (total - MOBILE_PREVIEW) + '점 더 보기';
  }

  function initWorksMore() {
    var btn = $('#works-more-btn');
    if (!btn) return;
    btn.addEventListener('click', function () {
      state.expanded = true;
      updateWorksMore(0);
    });
    if (window.matchMedia) {
      var mq = window.matchMedia('(max-width: 640px)');
      var onChange = function () { updateWorksMore(state.visible.length); };
      if (mq.addEventListener) mq.addEventListener('change', onChange); else if (mq.addListener) mq.addListener(onChange);
    }
  }

  /* ───────────── 5. Exhibitions 타임라인 ───────────── */
  var exhibitionTotals = { all: 0, featured: 0 };

  function renderExhibitions() {
    var wrap = $('#exhibition-timeline');
    if (!wrap) return;
    var all = 0, feat = 0;

    wrap.innerHTML = EXHIBITION_YEARS.map(function (group) {
      var items = group.items.map(function (item) {
        all += 1;
        if (item.featured) feat += 1;
        var cls = 'tl-item' + (item.featured ? ' tl-item--featured' : ' tl-item--extra');
        var type = BADGES[item.type] ? item.type : 'etc';
        var title = item.prefix ? (item.prefix + ' <em>' + item.em + '</em>') : item.title;
        var venue = item.venue ? '<p class="tl-venue">' + item.venue + '</p>' : '';
        return '<li class="' + cls + '">' +
          '<div class="tl-meta"><span class="tl-date">' + item.date + '</span><span class="badge badge--' + type + '">' + BADGES[type] + '</span></div>' +
          '<h4 class="tl-title">' + title + '</h4>' + venue +
        '</li>';
      }).join('');

      return '<div class="tl-year">' +
        '<div class="tl-year__label">' +
          '<span class="tl-year__num">' + group.year + '</span>' +
          '<span class="tl-year__count">' + group.items.length + '건 · ' + group.caption + '</span>' +
        '</div>' +
        '<ol class="tl-list">' + items + '</ol>' +
      '</div>';
    }).join('');

    exhibitionTotals.all = all;
    exhibitionTotals.featured = feat;

    var toggle = $('#timeline-toggle');
    var label = $('.timeline-toggle__label', toggle);
    var count = $('#timeline-toggle-count');
    count.textContent = all + '건';

    toggle.addEventListener('click', function () {
      var collapsed = wrap.classList.toggle('is-collapsed');
      toggle.setAttribute('aria-expanded', String(!collapsed));
      label.textContent = collapsed ? '전체 전시 이력 보기' : '주요 전시만 보기';
      count.textContent = collapsed ? (all + '건') : ('주요 ' + feat + '건');
    });
  }

  /* ───────────── 6. 작품 모달 ───────────── */
  var modal = $('#work-modal');
  var modalContent = $('#modal-content');
  var lastFocused = null;
  var closeTimer = null;

  function buildMailto(w) {
    var subject = '[Artful Scarlet] ' + w.en + ' (' + w.ko + ') 소장 문의';
    var body = [
      '안녕하세요, Youhwa 작가님.',
      '',
      '작품 소장 관련하여 문의드립니다.',
      '',
      '· 작품: ' + w.en + ' (' + w.ko + ')',
      '· 사이즈: ' + w.size,
      '· 재료: Acrylic on canvas',
      '· 가격: ' + (w.origPrice ? w.price + ' (정가 ' + w.origPrice + ')' : w.price),
      '',
      '성함:',
      '연락처:',
      '문의 내용:',
      '',
      '감사합니다.'
    ].join('\n');
    return 'mailto:bobly2030@gmail.com?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
  }

  function fillModal(w, ids, idx) {
    var prevId = ids[(idx - 1 + ids.length) % ids.length];
    var nextId = ids[(idx + 1) % ids.length];
    var prevW = WORKS.filter(function (x) { return x.id === prevId; })[0];
    var nextW = WORKS.filter(function (x) { return x.id === nextId; })[0];

    var img = $('#modal-img');
    img.src = w.img;
    img.alt = w.en + ' (' + w.ko + ') — Acrylic on canvas, ' + w.size;

    $('#modal-index').textContent = pad2(w.no);
    $('#modal-total').textContent = WORKS.length;
    $('#modal-tags').innerHTML = w.cats.map(function (c) {
      return '<span class="modal__tag">' + TAG_LABEL[c] + '</span>';
    }).join('') + (w.award ? '<span class="modal__tag modal__tag--award">🏆 ' + w.award + '</span>' : '') + (w.expo ? '<span class="modal__tag modal__tag--expo">🗽 ' + w.expo + ' 전시작</span>' : '');
    $('#modal-title').textContent = w.en;
    $('#modal-ko').textContent = w.ko;
    $('#modal-size').textContent = w.size;
    $('#modal-price').innerHTML = w.sold ? 'Sold Out (소장 완료)' : (w.origPrice ? '<del class="modal__price-orig">' + w.origPrice + '</del> ' + w.price + ' <span class="modal__sale-tag">SPECIAL PRICE</span>' : w.price);

    var quoteEl = $('#modal-quote');
    if (w.quoteEn) {
      quoteEl.innerHTML = '<p class="modal__quote-en">“' + w.quoteEn + '”</p>' +
        (w.quoteKo ? '<p class="modal__quote-ko">' + w.quoteKo + '</p>' : '');
    } else {
      quoteEl.innerHTML = '';
    }

    $('#modal-desc').innerHTML = (w.expo ? '<p class="modal__award modal__award--expo">🗽 <strong>해외 전시</strong> · ' + w.expo + ' 전시작<span class="modal__award-sub">뉴욕 Pier 36 · 2025.04.03 — 04.06</span></p>' : '') + (w.award ? '<p class="modal__award">🏆 <strong>수상 이력</strong> · ' + w.award + ' (2023.08.28)</p>' : '') + w.desc.map(function (p) { return '<p>' + p + '</p>'; }).join('');
    $('#modal-inquire').href = buildMailto(w);
    $('#modal-page').href = 'works/' + w.id + '/';
    var noteEl = $('#modal-note');
    if (noteEl) {
      var noteSpan = noteEl.querySelector('span');
      if (noteSpan) {
        noteSpan.textContent = w.cats.indexOf('small') !== -1
          ? '이 작품은 작은 소품용 그림으로 원목 액자 및 배송비가 포함되어 있습니다.'
          : '가격은 액자 없이 캔버스 그대로(모서리까지 마감), 배송비 포함입니다.';
      }
    }

    var prevBtn = $('#modal-prev-title');
    var nextBtn = $('#modal-next-title');
    prevBtn.textContent = prevW ? prevW.en : '';
    nextBtn.textContent = nextW ? nextW.en : '';
    prevBtn.parentNode.disabled = ids.length < 2;
    nextBtn.parentNode.disabled = ids.length < 2;
  }

  function showModal() {
    lastFocused = document.activeElement;
    var sbw = window.innerWidth - document.documentElement.clientWidth;
    document.body.style.paddingRight = sbw > 0 ? sbw + 'px' : '';
    $('#site-header').style.paddingRight = sbw > 0 ? sbw + 'px' : '';
    clearTimeout(closeTimer);
    modal.hidden = false;
    document.body.classList.add('is-locked');
    modalContent.scrollTop = 0;
    requestAnimationFrame(function () {
      requestAnimationFrame(function () { modal.classList.add('is-open'); });
    });
    var closeBtn = $('.modal__close', modal);
    if (closeBtn) closeBtn.focus({ preventScroll: true });
  }

  function openModal(id, opts) {
    opts = opts || {};
    var w = WORKS.filter(function (x) { return x.id === id; })[0];
    if (!w) return;

    var ids = state.visible.indexOf(id) !== -1 ? state.visible.slice() : WORKS.map(function (x) { return x.id; });
    var idx = ids.indexOf(id);
    if (idx === -1) { ids = WORKS.map(function (x) { return x.id; }); idx = ids.indexOf(id); }

    var wasOpen = !!state.openId;
    state.openId = id;
    state.modalList = ids;
    fillModal(w, ids, idx);

    if (opts.hash !== false) setHash('#work-' + id);

    if (!wasOpen) {
      showModal();
    } else {
      modalContent.scrollTop = 0;
    }
  }

  function closeModal(opts) {
    opts = opts || {};
    if (!state.openId) return;
    state.openId = null;
    modal.classList.remove('is-open');
    document.body.classList.remove('is-locked');
    document.body.style.paddingRight = '';
    $('#site-header').style.paddingRight = '';
    clearTimeout(closeTimer);
    closeTimer = setTimeout(function () { modal.hidden = true; }, 380);
    if (opts.hash !== false) setHash(null);
    if (lastFocused && typeof lastFocused.focus === 'function') {
      lastFocused.focus({ preventScroll: true });
    }
  }

  function stepModal(dir) {
    if (!state.openId || state.modalList.length < 2) return;
    var i = state.modalList.indexOf(state.openId);
    var nextId = state.modalList[(i + dir + state.modalList.length) % state.modalList.length];
    openModal(nextId);
  }

  function trapFocus(e) {
    var focusables = $$('a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])', modal).filter(function (el) {
      return el.offsetParent !== null || el === document.activeElement;
    });
    if (!focusables.length) return;
    var first = focusables[0];
    var last = focusables[focusables.length - 1];
    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault();
      first.focus();
    }
  }

  function initModalEvents() {
    modal.addEventListener('click', function (e) {
      if (e.target.closest('[data-modal-close]')) {
        closeModal();
        return;
      }
      var stepBtn = e.target.closest('[data-modal-step]');
      if (stepBtn) stepModal(Number(stepBtn.getAttribute('data-modal-step')));
    });

    document.addEventListener('keydown', function (e) {
      if (state.openId) {
        if (e.key === 'Escape') { e.preventDefault(); closeModal(); }
        else if (e.key === 'ArrowLeft') stepModal(-1);
        else if (e.key === 'ArrowRight') stepModal(1);
        else if (e.key === 'Tab') trapFocus(e);
      } else if (e.key === 'Escape' && state.menuOpen) {
        toggleMenu(false);
      }
    });

    $('#works-grid').addEventListener('click', function (e) {
      var trigger = e.target.closest('[data-work-id]');
      if (!trigger) return;
      if (e.metaKey || e.ctrlKey || e.shiftKey) return; // 새 탭으로 열 때는 작품 페이지로
      e.preventDefault();
      openModal(trigger.getAttribute('data-work-id'));
    });

    function openFromHash() {
      var m = /^#work-(.+)$/.exec(location.hash);
      if (!m) return;
      var id = decodeURIComponent(m[1]);
      if (WORKS.some(function (w) { return w.id === id; })) openModal(id, { hash: false });
    }
    window.addEventListener('hashchange', function () {
      if (state.openId) return;
      openFromHash();
    });
    openFromHash();
  }

  /* ───────────── 7. Header · 메뉴 · 활성 내비게이션 ───────────── */
  function initHeader() {
    var header = $('#site-header');
    var sections = ['works', 'artist', 'exhibitions', 'press', 'commission', 'contact']
      .map(function (id) { return document.getElementById(id); })
      .filter(Boolean);
    var links = $$('.nav__link');

    function setActive(id) {
      links.forEach(function (a) { a.classList.toggle('is-active', a.getAttribute('data-nav') === id); });
    }
    function onScroll() {
      header.classList.toggle('is-scrolled', window.scrollY > 24);
      if (window.scrollY < 240) setActive('');
    }
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });

    if ('IntersectionObserver' in window) {
      var obs = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) {
          if (en.isIntersecting) setActive(en.target.id);
        });
      }, { rootMargin: '-42% 0px -52% 0px', threshold: 0 });
      sections.forEach(function (s) { obs.observe(s); });
    }
  }

  var menuToggle, mobileMenu;

  function toggleMenu(open) {
    state.menuOpen = typeof open === 'boolean' ? open : !state.menuOpen;
    if (!menuToggle || !mobileMenu) return;
    menuToggle.classList.toggle('is-active', state.menuOpen);
    menuToggle.setAttribute('aria-expanded', String(state.menuOpen));
    menuToggle.setAttribute('aria-label', state.menuOpen ? '메뉴 닫기' : '메뉴 열기');
    mobileMenu.classList.toggle('is-open', state.menuOpen);
    mobileMenu.setAttribute('aria-hidden', String(!state.menuOpen));
    document.body.classList.toggle('menu-open', state.menuOpen);
    document.body.classList.toggle('is-locked', state.menuOpen);
  }

  function initMenu() {
    menuToggle = $('#menu-toggle');
    mobileMenu = $('#mobile-menu');
    if (!menuToggle || !mobileMenu) return;
    menuToggle.addEventListener('click', function () { toggleMenu(); });
    $$('a', mobileMenu).forEach(function (a) {
      a.addEventListener('click', function () { toggleMenu(false); });
    });
    window.addEventListener('resize', function () {
      if (window.innerWidth > 1024 && state.menuOpen) toggleMenu(false);
    });
  }

  /* ───────────── 8. 복사 · 토스트 ───────────── */
  var toastTimer = null;
  function toast(msg) {
    var el = $('#toast');
    if (!el) return;
    el.textContent = msg;
    el.classList.add('is-visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { el.classList.remove('is-visible'); }, 2400);
  }

  function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) {
      return navigator.clipboard.writeText(text).catch(function () { return legacyCopy(text); });
    }
    return legacyCopy(text);
  }
  function legacyCopy(text) {
    return new Promise(function (resolve, reject) {
      var ta = document.createElement('textarea');
      ta.value = text;
      ta.setAttribute('readonly', '');
      ta.style.position = 'fixed';
      ta.style.top = '-1000px';
      document.body.appendChild(ta);
      ta.select();
      var ok = false;
      try { ok = document.execCommand('copy'); } catch (err) { ok = false; }
      document.body.removeChild(ta);
      if (ok) resolve(); else reject(new Error('copy failed'));
    });
  }

  function initCopy() {
    document.addEventListener('click', function (e) {
      var btn = e.target.closest('[data-copy]');
      if (!btn) return;
      var text = btn.getAttribute('data-copy');
      copyText(text).then(function () {
        toast('이메일 주소를 복사했어요 · ' + text);
      }).catch(function () {
        toast('복사하지 못했어요. 주소를 직접 선택해 주세요.');
      });
    });
  }

  /* ───────────── 9. 스크롤 등장 애니메이션 ───────────── */
  function initReveal() {
    // 카드 단위로 순차 등장
    $$('.press-card').forEach(function (el, i) {
      el.setAttribute('data-reveal', '');
      el.style.setProperty('--reveal-delay', (i % 2) * 110 + 'ms');
    });
    $$('.service-card').forEach(function (el, i) {
      el.setAttribute('data-reveal', '');
      el.style.setProperty('--reveal-delay', i * 130 + 'ms');
    });
    $$('.philosophy__item').forEach(function (el, i) {
      el.style.setProperty('--reveal-delay', i * 110 + 'ms');
    });

    var els = $$('[data-reveal]');
    var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (reduce || !('IntersectionObserver' in window)) {
      els.forEach(function (el) { el.classList.add('is-visible'); });
    } else {
      var ro = new IntersectionObserver(function (entries, observer) {
        entries.forEach(function (en) {
          if (en.isIntersecting) {
            en.target.classList.add('is-visible');
            observer.unobserve(en.target);
          }
        });
      }, { rootMargin: '0px 0px -8% 0px', threshold: 0.06 });
      els.forEach(function (el) { ro.observe(el); });
    }

    document.documentElement.classList.remove('no-js');
    document.documentElement.classList.add('js');
  }

  /* ───────────── 10. Init ───────────── */
  function init() {
    renderFilters();
    renderWorks(false);
    initWorksMore();
    renderExhibitions();
    initModalEvents();
    initHeader();
    initMenu();
    initCopy();
    initReveal();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();

/* Moving Paintings: load the YouTube player only when a card is tapped */
(function () {
  document.querySelectorAll('.film__play[data-yt]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var id = btn.getAttribute('data-yt');
      var f = document.createElement('iframe');
      f.className = 'film__frame';
      f.src = 'https://www.youtube-nocookie.com/embed/' + id + '?autoplay=1&playsinline=1&rel=0';
      f.title = btn.getAttribute('aria-label') || 'YouTube video';
      f.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';
      f.allowFullscreen = true;
      btn.replaceWith(f);
      if (window.asTrack) { try { window.asTrack('video_play', { video_id: id }); } catch (e) {} }
    });
  });
})();
