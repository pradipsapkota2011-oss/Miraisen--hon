// questions.js
const questions = [

{
  id: 1,
  section: "Vocabulary",
  instruction: "Look at the illustration and choose the correct word.",
  image: "Q11.png",
  options: ["ノート", "ほん", "しゃしんしゅう"],
  answer: 1,
  marks: 4
},
{
  id: 2,
  section: "Vocabulary",
  instruction: "Look at the illustration and choose the correct word.",
  image: "Q2.png",
  options: ["われます", "おれます", "おります"],
  answer: 0,
  marks: 3
},
{
  id: 3,
  section: "Vocabulary",
  instruction: "Look at the illustration and choose the correct word.",
  image: "Q3.png",
  options: ["ガイドする", "つうやくする", "ドライブする"],
  answer: 0,
  marks: 3
},
{
  id: 4,
  section: "Vocabulary",
   instruction: "Look at the illustration and choose the correct word.",
  image: "Q4.png",
  options: ["いきます", "たべます", "かえります"],
  answer: 2,
  marks: 3
},
{
  id: 5,
  section: "Vocabulary",
   instruction: "Look at the illustration and choose the correct word.",
  image: "Q5.png",
  options: ["とおい", "はやい", "すこし"],
  answer: 1,
  marks: 3
},
{
  id: 6,
  section: "Vocabulary",
   instruction: "Look at the illustration and choose the correct word.",
  image: "Q6.png",
  options: ["あし", "こし", "おなか"],
  answer: 2,
  marks: 3
},
{
  id: 7,
  section: "Vocabulary",
   instruction: "Look at the illustration and choose the correct word.",
  image: "Q7.png",
  options: ["くしつた", "くつした", "ぐつした"],
  answer: 1,
  marks: 3
},
{
  id: 8,
  section: "Vocabulary",
   instruction: "Look at the illustration and choose the correct word.",
  image: "Q8.png",
  options: ["コイン", "かんつめ", "げんきん"],
  answer:2,
  marks: 3
},
{
  id: 9,
  section: "Grammar",
  instruction: "Read the sentence and choose the word that fits in ( ) the most.",
  question: "新しいふくが（　　　　）です。",
  options: ["さむい", "あつい", "ほしい"],
  answer: 2,
  marks: 4
},
{
  id:10,
  section: "Grammar",
  instruction: "Read the sentence and choose the word that fits in ( ) the most.",
  question: "田中さん、へやをでる前に電気を（　　　）ください。",
  options: ["かして", "しめて", "けして"],
  answer: 2,
  marks: 4
},
{
  id: 11,
  section: "Grammar",
  instruction: "Read the sentence and choose the word that fits in ( ) the most.",
  subtitle: "Choose the correct one.",
  question: "（　　　　）がかわいたので、 ジュースが飲みたいんです。",
  options: ["くち", "のど", "あし"],
  answer: 1,
  marks: 4
},
{
  id: 12,
  section: "Grammar",
  instruction: "How do you write the underlined kanji word in hiragana?",
  subtitle: "Choose the correct one.",
  question: "へやの_______に入ってください",
  options: ["外", "中", "上"],
  answer: 1,
  marks: 4
},
{
  id: 13,
  instruction: "How do you write the underlined kanji word in hiragana?",
  subtitle: "Choose the correct one.",
  question: "<span style='text-decoration:underline;'>今週</span>はいそがしくてとてもつかれています。",
  options: ["こんしゅ", "こんすう", "こんしゅう"],
  answer: 2,
  marks: 4
},
{
  id: 14,
  section: "Grammar",
  instruction: "Read the sentence and choose the word that fits in ( ) the most.",
  question: "東京の会社で<span style='text-decoration:underline;'>働いて</span>います。",
  options: ["はだらいて", "はたらいて", "はたらきて"],
  answer: 1,
  marks: 4
},
{
  id: 15,
  section: "Grammar",
  instruction: "Read the sentence and choose the word that fits in ( ) the most.",
  question: "テストの前に、<span style='text-decoration:underline;'> 大切な</span> ことば を おぼえます。",
    options: ["たいせつ", "たいせつな", "たいくつな"],
  answer: 1,
  marks:4
},
{
  id: 16,
  section: "Grammar",
  instruction: "Read the sentence and choose the word that fits in ( ) the most.",
  question: "しょうらいについて、せんぱいがいったとおりに<span style='text-decoration:underline;'>考えます。</span> ",
  options: ["かんがえます", "がんかえます", "かんかえます"],
  answer: 0,
  marks:4
},
{
  id: 17,
  section: "Expression",
  instruction: "Read the dialog and choose the phrase that fits the most.",
  subtitle: "",
  type: "dialog",

  dialog: `A :どうぞ。これ、わたしがつくりました。<br>
　さかなの（　　　　　）。<br>
B :ありがとうございます。いただきます。`,

  options: [
    "りょうりですか",
    "りょうりです",
    "りょうりでしたか",
    "りょうりですた"
  ],
  answer: 1,
  marks: 5
},
{
  id: 18,
  section: "Expression",
  instruction: "Read the dialog and choose the phrase that fits the most.",
  subtitle: "",
  type: "dialog",

  dialog: `たなか:はじめまして、たなかです。<br>
さとう :さとうです。こちらはわたしのちちです。<br>
さとうのちち：......<br>
たなか：お父さんはにほんごではなしませんか。<br>
さとう：はい、ぜんぜん（　　　　　　）。<br>
たなか：そうですか。<br>`,

  options: [
    "はなします",
    "はなしますか", 
    "わかりますか",
    "わかりません"
  ],

  answer: 3,
  marks: 5
},
{
  id: 19,
  section: "Expression",
  instruction: "Read the dialog and choose the phrase that fits the most.",
  subtitle: "",
  type: "dialog",
  dialog: `A :毎日さむいですね。<br>
B :そうですね。さむいですね。<br>
A :いつから（　　　　　　）なりますか？<br>
B：だいたい4月ごろです。`,
  options: [
    "あたたかくて",
    "あたたかく",
    "あたたかいて",
    "あたたかい"
  ],
  answer: 1,
  marks: 5
},
{
  id: 20,
  section: "Expression",
  instruction: "Read the dialog and choose the phrase that fits the most.",
  subtitle: "",
  type: "dialog",
  dialog: `
A :コピーが終わりましたか？<br>
B :あと１５分ぐらいで（　　　　　　）<br>
A :わかりました、つぎもってきてください`,
  options: [
    "おわるそうです",
    "おわりそうです",
    "おわるようです",
    "おわりますか"
  ],
  answer: 1,
  marks: 5
},
{
  id: 21,
  section: "Expression",
  instruction: "Read the dialog and choose the phrase that fits the most.",
  subtitle: "",
  type: "dialog",
  dialog: `
A :しゅうまつ　どこか　いったんですか？<br>
B :きょうとへ行ってきました。<br>
A :どうでしたか。<br>
B：よかったです。自分でわがしが（　　　　）、たのしかったですね。<br>
A：そうですか。それはよかったですね。`,
  options: [
    "つくって",
    "つくれる",
    "つくられる",
    "つくれて"
  ],
  answer: 3,
  marks: 5
},
{
  id: 22,
  section: "Expression",
  instruction: "Read the dialog and choose the phrase that fits the most.",
  subtitle: "",
  type: "dialog",
  dialog: `
A: 305 のへやのサントスです。<br>
（　　　　　　　　）。 
B: よろしくお願いします。`,
  options: [
    "それはこまりましたね",
    "これから おせわになります",
    "ありがとうございます。"
  ],
  answer: 1,
  marks: 5
},
{
  id: 23,
  section: "Expression",
  instruction: "Read the dialog and choose the phrase that fits the most.",
  subtitle: "",
  type: "dialog",
  dialog: `
A :すみません、みどり駅まで（　　　　）？<br>
B :１８０円です。`,

  options: [
    "どうですか",
    "いくらですか",
    "どれぐらいですか"
  ],
  answer: 1,
  marks: 5
},
{
  id: 24,
  section: "Expression",
  instruction: "Read the dialog and choose the phrase that fits the most.",
  subtitle: "",
  type: "dialog",
  dialog: `
A: すみません、　おまたせしました。<br>
　道にまよって…
B：（　　　　　　　）
`,
  options: [
    "いいですね",
    "たいへんでしたね",
    "ありがとうございます"
  ],
  answer: 1,
  marks: 5
},
{
  id: 25,
  section: "Expression",
  instruction: "Read the dialog and choose the phrase that fits the most.",
  subtitle: "",
  type: "dialog",
  dialog: `
A：今日の夜、仕事の後でネパール料理を食べにいきませんか？<br>
B：いいですね。<br>
A：8時に行きましょう。。<br>
B：はい、わかりました。（　　　　　　　）`,
  options: [
    "おさきに",
    "たのしみです",
    "いただきます"
  ],
  answer: 1,
  marks: 5
},
{
  id: 26,
  section: "Expression",
  instruction: "Read the dialog and choose the phrase that fits the most.",
  subtitle: "",
  type: "dialog",
  dialog: `
A :かぜはどうですか？<br>
B :きのうより　よくなりました。　のどがいたいんですけど…<br>
たぶん　あしたから会社へ行けるとおもいます。
A：そうですか。（　　　　　　　）いいですね。<br>
B：ありがとうございます
`,
  options: [
    "はやく よくなると",
    "はやく よくなるように",
    "はやく よくなって"
  ],
  answer: 0,
  marks: 5
},
{
  id: 24,
  section: "Expression",
  instruction: "Read the dialog and choose the phrase that fits the most.",
  subtitle: "",
  type: "dialog",
  dialog: `
A:　こんにちは。おじゃまします。<br>
B：（　　　　　　　）。どうぞお入りください。

`,
  options: [
    "しつれいします",
    "いらっしゃい",
    "おねがいします"
  ],
  answer: 1,
  marks: 5
},
{
  id: 24,
  section: "Expression",
  instruction: "Read the dialog and choose the phrase that fits the most.",
  subtitle: "",
  type: "dialog",
  dialog: `
A：明日、しけんがある________どうして勉強していないの?<br>
B：これからします。
`,
  options: [
    "ので",
    "のに",
    "けど"
  ],
  answer: 1,
  marks: 5
},
{
  id: 25,
  section: "Listening",
  question: `Listen to the conversation and choose the correct answer.<br>
 The employees of the company are going to the canteen for lunch and discussing what they are going to eat today.`,
  audio: "Q1.mp3",
  options: [
    { image: "L11.png" },
    { image: "L12.png" },
    { image: "L13.png" }
  ],
  answer: 1,
  marks: 5
},
{
  id: 26,
  section: "Listening",
  question: "  Two friends are discussing the picnic that will take place next week and what the boy will bring with him?  ",
  audio: "Q2.mp3",
  options: [
    { image: "L21.png" },
    { image: "L22.png" },
    { image: "L23.png" }
  ],
  answer: 2,
  marks: 5
},
{
  id: 27,
  section: "Listening",
  question: "Listen to the conversation and choose the correct answer. You can hear two friends talking. Why is the girl learning Korean？",
  audio: "Q3.mp3",
  options: [
    { image: "L31.png" },
    { image: "L32.png" },
    { image: "L33.png" }
  ],
  answer: 2,
  marks: 5
},
{
  id: 28,
  section: "Listening",
  question: "Listen to the conversation between a customer  and hotel front desk staff. What is the Wi-Fi password?",
  audio: "Q4.mp3",
  options: [
    "abc510",
    "abc5101",
    "abc5108"
  ],
  answer: 1,
  marks: 5
},
{
  id: 29,
  section: "Listening",
  question: "Listen to the conversation between a customer who has gone to a store to buy a vacuum cleaner and the shopkeeper. Which vacuum cleaner does the customer buy？",
  audio: "Q5.mp3",
  options: [
    { image: "L51.png" },
    { image: "L52.png" },
    { image: "L53.png" }
  ],
  answer: 0,
  marks: 5
},
{
  id: 30,
  section: "Listening",
  question: "At a clothing store, a customer is talking with a shop assistant. Which coat does the customer buy?",
  audio: "Q6.mp3",
  options: [
    { image: "L61.png" },
    { image: "L62.png" },
    { image: "L63.png" }
  ],
  answer: 0,
  marks: 5
},
{
  type: "double",
  id: "31",
  section: "Listening",
  question: `“At the park, people who are cleaning are listening to an announcement.”<br>
               (a) Where should they put the garbage?<br>
              (b) Until what time will they clean park?`,
  audio: "Q7.mp3",
  parts: [
    {
      title: "(a)",
      options: [
     { image: "L71.png" },
    { image: "L72.png" },
    { image: "L73.png" }
      ],
      answer: 0,
      marks: 6
    },

    {
      title: "(b)",
      options:[
     "１０：００",
    "１１：００",
    "１５：００"

      ],
      answer: 1,
      marks:5
    }

  ]
},
{
  type: "double",
  id: "32-33",
  section: "Listening",
 question: `At the company, two people are talking.<br>
               (a) Which ballpoint pen will the man buy?<br>
               (b) How many sheets of paper will he bring?`,
  audio: "Q8.mp3",
  parts: [
    {
      title: "(a)",
      options: [
       { image: "L81.png" },
       { image: "L82.png" },
       { image: "L83.png" }
      ],
      answer: 2,
      marks: 6
    },
    {
      title: "(b)",
      options: [
      "15",
      "20",
      "25"

      ],
      answer: 2,
      marks: 6
    }
  ]
},
{
  type: "double",
  id: "34-35",
  section: "Listening",
  question: `At the company, employees are listening to an announcement from their leader.<br>
                  (a) What will they do first when it becomes 10 o’clock?<br>
                  (b) Where will they have lunch?`,
  audio: "Q9.mp3",
  parts: [
    {
      title: "(a)",
      options: [
        { image: "L91.png" },
        { image: "L92.png" },
        { image: "L93.png" }
             ],
      answer: 0,
      marks: 6
    },
    {
      title: "(b)",
      options: [
        { image: "L911.png" },
        { image: "L921.png" },
        { image: "L931.png" }
      ],
      answer: 2,
      marks: 6
    }
  ]
},
{
  type: "double",
  id: "36-37",
  section: "Reading",
  question: "Read the Passage and Answer the Following Questions",
  image: "RQ1.png",
  parts: [
    {
      title: "(a）ともだちは　せんしゅう　なにを　しましたか？",
      options: [
        { image: "R11.png" },
        { image: "R12.png" },
        { image: "R13.png" }
      ],
      answer: 0,
      marks: 6
    },
    {
      title: "(b)ともだちは　どこで　しましたか？",
      options: [
        { image: "R21.png" },
        { image: "R22.png" },
        { image: "R23.png" }
      ],
      answer: 2,
      marks: 6
    }
  ]
},
{
  type: "double",
  id: "38-39",
  section: "Reading",
  question: "Read the Passage and Answer the Following Questions",
  image: "RQ2.png",
  parts: [
    {
      title: "(a）日本にどのくらい住んでいますか？",
      options: [
     　 "１年間",
        "２年間",
        "３年間"
      ],
      answer: 2,
      marks: 7
    },
    {
      title: "(b）モーさんの趣味はなんですか？",
      options: [
　　　　 "アニメ",
        "旅行",
        "映画"　
       ],
      answer: 0,
      marks: 6
    }
  ]
},
{
  type: "double",
  id: "40-41",
  section: "Reading",
  question: "Read the Passage and Answer the Following Questions",
  image: "RQ3.png",
  parts: [
    {
      title: "(a)この人はどうしてりょかんにとまりますか?",
      options: [
        "ビルが古いですから",
        "べんりですから",
        "ゆかたを借りることができますから"
      ],
      answer: 2,
      marks: 7
    },
    {
      title: "(b)この人はよくないと思ったことは何ですか。",
      options: [
        "寝るときむしが来ること",
        "りょかんがうるさいこと",
        "ごはんが食べられないこと"
      ],
      answer: 1,
      marks: 7
    }
  ]
},
{
  type: "double",
  id: "42-43",
  section: "Reading",
  question: "Read the Passage and Answer the Following Questions",
  image: "RQ4.png",
  parts: [
    {
      title: "(a）どこへ行きますか？",
      options: [
        "おおやま",
        "さくらセンター",
        "みなとこうえん"
      ],
      answer: 2,
      marks: 7
    },
    {
      title: "(b) 11時のバスはいつしゅっぱつしますか？",
      options: [
        "７分",
        "１７分",
        "２２分"
      ],
      answer: 1,
      marks: 6
    }
  ]
},
{
  type: "double",
  id: "44-45",
  section: "Reading",
  question: "Read the Passage and Answer the Following Questions",
  image: "RQ5.png",
  parts: [
    {
      title: "(a) このクーポンを使うとどうなりますか？",
      options: [
        "ものがやすくなる",
        "ものがたかくなる",
        "ものがもらえる"
      ],
      answer: 0,
      marks: 6
    },
    {
      title: "(b) このクーポンはいつ使えますか？",
      options: [
        "3000円以上買い物をするとき",
        "タバコをかうとき",
        "クレジットカードでお金をはらうとき"
      ],
      answer: 0,
      marks: 6
    }
  ]
},
{
  type: "double",
  id: "46-47",
  section: "Reading",
  question: "Read the Passage and Answer the Following Questions",
  image: "RQ6.png",
  parts: [
    {
      title: "(a)  カフェでできることはなんですか?",
      options: [
        "日本語で話す",
        "コーヒーを飲む",
        "スマホを使う"
      ],
      answer: 0,
      marks: 6
    },
    {
      title: "(ｂ) 初めての人は何時に行きますか？",
      options: [
        "9:45",
        "10:00",
        "12:00"
      ],
      answer: 0,
      marks: 6
    }
  ]
}
]
