/* 「あなたの判決」出題データ
   headline: 最初に見せる唯一の文。同情や非難につながる事情をここに書かない
   facts: 1つずつ見せる事情。direction は遊んでいる間、画面に出さない
     heavier=裁判所が刑を重くした / lighter=軽くした、または無罪の理由にした / notCounted=刑に反映しなかった（理由は courtNote）
     unknown=どちらに数えたか、出典の抜粋では分からない
   why: 判決画面に出す「この刑になった理由」。reasonHeavier と reasonLighter は照合用の控えで、画面には出さない
   ground: 無罪の理由の種類（正当防衛／心神喪失／証拠が足りない／罪に当たらない）
   requestSource: 求刑が判決文になく、ほかの資料で確かめた時の出典。実名が載っている記事が多いため、画面にリンクを出さない
   order: cases の並び順が、画面に出る順番になる
   final: 確定した時期と経過 / source.wiki: Wikipediaの記事名 / source.show: 見出しの上に呼び名を出す / care: 読む前の注意 / help: 相談先の種類
   title: 記録などで使う短い呼び名
   ruler: その罪名で選べる刑の範囲。prisonMin・prisonMaxは月数
   checks.facts: "ai"=AIが出典の要約か抜粋と照合済み / "none"=未照合。human と finality は、人が確認したら日付を入れる
   source.hideLink: true=実名が載っているため、画面にリンクを出さない */
window.CASE_DATA = {
 "version": "2026-12-24-01",
 "cases": [
  {
   "id": "81",
   "title": "銀行の貸金庫",
   "headline": "銀行の支店長代理が、客の貸金庫から、約3億9000万円分の金塊や現金を盗んだ。",
   "charge": "窃盗",
   "chargeNote": "人の物を盗む罪",
   "lawRange": "窃盗は10年以下の懲役か、50万円以下の罰金。複数の罪をまとめて裁くと、懲役の上限は15年になる",
   "facts": [
    {
     "text": "支店長代理は、銀行が保管する予備の鍵を使い、約1年7か月の間、盗みを繰り返した。",
     "direction": "heavier"
    },
    {
     "text": "お金は、FXや競馬の損を埋めるために使った。",
     "direction": "heavier"
    },
    {
     "text": "銀行は、被害を受けた客に順番に補償した。支店長代理は、罪に問われていない盗みも説明した。",
     "direction": "lighter"
    }
   ],
   "answer": {
    "kind": "prison",
    "months": 108,
    "probationYears": null,
    "display": "懲役9年"
   },
   "prosecutorRequest": "懲役12年",
   "court": "東京地方裁判所",
   "year": 2025,
   "instance": "一審",
   "source": {
    "type": "court",
    "url": "https://www.courts.go.jp/assets/hanrei/hanrei-pdf-94903.pdf",
    "known": "三菱UFJ銀行の貸金庫窃盗事件",
    "show": true
   },
   "checks": {
    "facts": "ai",
    "human": null,
    "finality": null
   },
   "record": {
    "court": "東京地方裁判所",
    "date": "2025-10-06",
    "number": "令和7年（刑わ）第192号"
   },
   "why": "銀行に信頼された立場と予備の鍵を悪用した、まれに見るほど悪い事件だとしました。見つからないように別の客の物を移して、被害を広げたことも重く見ました。一方で、ほかの盗みも説明して被害の回復につながったことなどを考えに入れ、求刑より軽い刑にしました。",
   "final": "二審も認め、2026年4月に確定"
  },
  {
   "id": "06",
   "title": "老人ホームの殺人",
   "headline": "老人ホームに入所する77歳の被告人が、同じ施設の入所者を刃物で刺して殺害した。",
   "charge": "殺人",
   "chargeNote": "殺意をもって人を死亡させる罪",
   "lawRange": "死刑、無期懲役、5年以上20年以下の懲役",
   "facts": [
    {
     "text": "前から計画した犯行ではなかった。前科もなかった。",
     "direction": "lighter"
    },
    {
     "text": "被告人は深く反省し、被害者に謝罪の気持ちを述べた。",
     "direction": "lighter"
    },
    {
     "text": "被告人は前から相手を憎んでいた。その日のささいなやりとりをきっかけに刺した。",
     "direction": "heavier"
    }
   ],
   "answer": {
    "kind": "prison",
    "months": 120,
    "probationYears": null,
    "display": "懲役10年"
   },
   "prosecutorRequest": "懲役15年",
   "court": "甲府地裁",
   "year": 2005,
   "instance": "一審",
   "source": {
    "type": "court",
    "url": "https://www.courts.go.jp/assets/hanrei/hanrei-pdf-6423.pdf"
   },
   "checks": {
    "facts": "ai",
    "human": null,
    "finality": null
   },
   "record": {
    "court": "甲府地方裁判所",
    "date": "2005-09-22",
    "number": "平成17年（わ）第197号"
   },
   "why": "動機は短絡的で身勝手で、施設の人たちに与えた衝撃も大きいとしました。一方で、前から計画した犯行ではないこと、反省して謝罪していること、77歳で前科がないことも考えに入れ、求刑より軽い刑にしました。"
  },
  {
   "id": "130",
   "title": "小学1年生の誘拐",
   "headline": "コンビニの経営者が、学校帰りの7歳の男の子を誘拐し、家族に500万円を要求した。",
   "charge": "身の代金拐取、拐取者身の代金要求",
   "chargeNote": "お金を要求する目的で人を連れ去る罪",
   "lawRange": "無期懲役、または3年以上の懲役",
   "facts": [
    {
     "text": "経営者は、店の赤字と借金に困っていた。フランチャイズの契約に反して使ったお金を、穴埋めする必要があった。",
     "direction": "unknown"
    },
    {
     "text": "経営者は数日間、小学校の周りで子どもを探していた。目隠しやガムテープも用意していた。",
     "direction": "heavier"
    },
    {
     "text": "男の子は、約21時間、家族から引き離された。電話では「警察に言えば命はない」と脅していた。",
     "direction": "heavier"
    }
   ],
   "answer": {
    "kind": "prison",
    "months": 96,
    "probationYears": null,
    "display": "懲役8年"
   },
   "prosecutorRequest": "不明",
   "court": "神戸地方裁判所",
   "year": 2002,
   "instance": "一審",
   "source": {
    "type": "court",
    "url": "https://www.courts.go.jp/assets/hanrei/hanrei-pdf-7180.pdf"
   },
   "checks": {
    "facts": "ai",
    "human": null,
    "finality": null
   },
   "record": {
    "court": "神戸地方裁判所",
    "date": "2002-06-24",
    "number": "平成13年（わ）第1420号"
   },
   "why": "自分の店のお金のために、幼い子どもと家族を苦しめた身勝手な動機だとしました。電話をかける場所を次々に変え、外国人のグループのふりをするなど、ずるいやり方だったとしました。子どもの安全を祈りながらお金を用意した家族の苦しみも、重く見ました。求刑は判決文に書かれていません。"
  },
  {
   "id": "88",
   "title": "25歳の長男の殺害",
   "headline": "父が、寝ていた25歳の長男の首をロープで絞めて殺害した。",
   "charge": "殺人",
   "chargeNote": "殺意をもって人を死亡させる罪",
   "lawRange": "死刑、無期懲役、5年以上の懲役。事情によって減らせる",
   "facts": [
    {
     "text": "長男には重い障害があった。父は、うつ病に苦しみながら、長い間世話を続けていた。",
     "direction": "lighter"
    },
    {
     "text": "長男が人に手を出すことに、父は悩んでいた。役所などの助けは、十分に受けられなかった。",
     "direction": "lighter"
    },
    {
     "text": "父は、長男の頭を踏みつけながら、ロープで3回絞め続けた。長男に落ち度はなかった。",
     "direction": "heavier"
    }
   ],
   "answer": {
    "kind": "prison",
    "months": 42,
    "probationYears": null,
    "display": "懲役3年6か月"
   },
   "prosecutorRequest": "懲役8年",
   "court": "名古屋地方裁判所",
   "year": 2019,
   "instance": "一審",
   "source": {
    "type": "court",
    "url": "https://www.courts.go.jp/assets/hanrei/hanrei-pdf-89174.pdf"
   },
   "checks": {
    "facts": "ai",
    "human": null,
    "finality": null
   },
   "record": {
    "court": "名古屋地方裁判所",
    "date": "2019-09-13",
    "number": "平成30年（わ）第142号"
   },
   "why": "守ってくれるはずの父に、寝ているところを殺害されたとして、重い結果だとしました。強い殺意があり、執行猶予を付けられるほど軽い事件ではないとしました。一方で、うつ病に苦しみながら長年世話を続け、十分な助けもなく追い詰められたことには、同情できる点が少なくないとしました。自首したことや、遺族が許していることも考えに入れました。"
  },
  {
   "id": "65",
   "title": "高速道路で車を止めた事故",
   "headline": "男が、高速道路で別の車の前に割り込み、車を止まらせた。止まった車にトラックが追突し、夫婦2人が死亡し、娘2人がけがをした。",
   "charge": "危険運転致死傷など",
   "chargeNote": "酒の影響などで正常な運転が難しい状態や、ほかの車を妨害する運転などで、人を死なせたり、けがをさせたりする罪",
   "lawRange": "危険運転致死は、1年以上20年以下の懲役。複数の罪をまとめて裁くと、上限は30年になる",
   "facts": [
    {
     "text": "きっかけは、駐車のしかたを注意されたことだった。男は、割り込んで速度を落とすことを4回繰り返した。",
     "direction": "heavier"
    },
    {
     "text": "夫婦の車にぶつかったのは、男の車ではなく、トラックだった。",
     "direction": "notCounted",
     "courtNote": "それでも、男の運転と事故にはつながりがあるとした"
    },
    {
     "text": "男は、事故につながるような運転はしていないと主張した。",
     "direction": "notCounted",
     "courtNote": "妨害する運転だったと認めた"
    }
   ],
   "answer": {
    "kind": "prison",
    "months": 216,
    "probationYears": null,
    "display": "懲役18年（一度、裁判がやり直しになった。やり直しの前も、あとも懲役18年）"
   },
   "prosecutorRequest": "懲役18年",
   "court": "東京高等裁判所",
   "year": 2024,
   "instance": "二審",
   "source": {
    "type": "court",
    "url": "https://www.courts.go.jp/assets/hanrei/hanrei-pdf-92838.pdf",
    "known": "東名高速夫婦死亡事故",
    "wiki": "東名高速夫婦死亡事故",
    "show": true
   },
   "checks": {
    "facts": "ai",
    "human": null,
    "finality": null
   },
   "record": {
    "court": "東京高等裁判所",
    "date": "2024-02-26",
    "number": "令和4年（う）第1046号"
   },
   "why": "男の車がぶつかったわけではなくても、妨害する運転を4回繰り返して車を止まらせたことが、事故につながったとしました。追突したトラックの不注意も、特別におかしなことではないとしました。そのため、危険運転の罪を認めました。",
   "final": "2026年1月に、最高裁が認めて確定"
  },
  {
   "id": "83",
   "title": "168億円の不正送金",
   "headline": "会社員が、勤め先の子会社のお金約168億円を、自分が管理する口座に送金させ、だまし取った。",
   "charge": "詐欺、組織的犯罪処罰法違反",
   "chargeNote": "人をだましてお金を受け取る罪と、犯罪で得たお金を隠す罪",
   "lawRange": "詐欺は10年以下の懲役。複数の罪をまとめて裁くと、上限は15年になる",
   "facts": [
    {
     "text": "会社員は、お金をビットコインに換えて投資した。利益が出たら全額を会社に返すつもりだった、と話した。",
     "direction": "notCounted",
     "courtNote": "返すつもりがあったとしても、大きくは考えられないとした"
    },
    {
     "text": "会社員は、半年以上前から準備していた。ビットコインは、ネットから切り離した機器に入れて隠した。",
     "direction": "heavier"
    },
    {
     "text": "発覚したあと、会社員は別人のふりをして会社にメールを送った。刑事告訴しなければお金を返す、と持ちかけた。",
     "direction": "heavier"
    }
   ],
   "answer": {
    "kind": "prison",
    "months": 108,
    "probationYears": null,
    "display": "懲役9年"
   },
   "prosecutorRequest": "懲役10年",
   "court": "東京地方裁判所",
   "year": 2022,
   "instance": "一審",
   "source": {
    "type": "court",
    "url": "https://www.courts.go.jp/assets/hanrei/hanrei-pdf-91975.pdf"
   },
   "checks": {
    "facts": "ai",
    "human": null,
    "finality": null
   },
   "record": {
    "court": "東京地方裁判所",
    "date": "2022-11-18",
    "number": "令和3年（刑わ）第3188号"
   },
   "why": "約168億円という巨額の被害で、計画的だったことを重く見ました。会社員は返すつもりだったと話しましたが、別人のふりをして、刑事事件にしないことを条件にお金を返すと持ちかけていました。罪を問われないことを優先していたとして、返すつもりがあったことは、大きくは考えに入れませんでした。"
  },
  {
   "id": "64",
   "title": "58歳の母の殺害",
   "headline": "31歳の娘が、58歳の母を殺害し、遺体を切断して捨てた。",
   "charge": "殺人、死体損壊、死体遺棄",
   "chargeNote": "殺意をもって人を死亡させる罪と、遺体を傷つけて捨てる罪",
   "lawRange": "殺人は、死刑、無期懲役、5年以上の懲役。遺体を傷つけて捨てた罪と合わせて、年数の上限は23年",
   "facts": [
    {
     "text": "娘は一審で、母を殺害していないと主張した。",
     "direction": "heavier"
    },
    {
     "text": "母は長年、娘の進路や生活に強く口を出し、束縛していた。",
     "direction": "lighter"
    },
    {
     "text": "娘は二審で、殺害を認めた。父は、社会に戻る娘を支えると約束した。",
     "direction": "lighter"
    }
   ],
   "answer": {
    "kind": "prison",
    "months": 120,
    "probationYears": null,
    "display": "懲役10年（一審は懲役15年）"
   },
   "prosecutorRequest": "懲役20年",
   "court": "大阪高等裁判所",
   "year": 2021,
   "instance": "二審",
   "source": {
    "type": "court",
    "url": "https://www.courts.go.jp/assets/hanrei/hanrei-pdf-90018.pdf",
    "known": "滋賀医科大学生母親殺害事件",
    "wiki": "滋賀医科大学生母親殺害事件",
    "show": true
   },
   "checks": {
    "facts": "ai",
    "human": null,
    "finality": null
   },
   "record": {
    "court": "大阪高等裁判所",
    "date": "2021-01-26",
    "number": "令和2年（う）第447号"
   },
   "why": "一審は、遺体を切断して捨てたことの残忍さから、事件全体を重く見ました。二審は、殺害そのものは特に残忍とはいえず、長年の束縛で追い詰められた経緯には同情できる点があるとしました。殺害を認めて反省を深めたことと、父が支えると話したことも考えに入れ、一審の刑は重すぎるとしました。",
   "final": "上告がなく、確定",
   "requestSource": "Wikipedia"
  },
  {
   "id": "120",
   "title": "首相の演説会場での爆発",
   "headline": "24歳の男が、選挙の演説会場で、総理大臣の近くに手作りの爆発物を投げ、爆発させた。2人が軽いけがをした。",
   "charge": "殺人未遂、爆発物取締罰則違反、公職選挙法違反など",
   "chargeNote": "殺意をもって人を死亡させようとした罪、爆発物を使う罪、選挙を妨害する罪など",
   "lawRange": "爆発物を使う罪は、死刑、無期懲役、7年以上の懲役",
   "facts": [
    {
     "text": "男は、選挙に立候補できる年齢などの決まりが不当だとして、国を訴えていた。SNSで発信したが、反響がなかった。",
     "direction": "unknown"
    },
    {
     "text": "爆発物は火をつけると約1分で爆発し、破片が飛び散るものだった。男は、人が集まっている所をねらって投げた。",
     "direction": "heavier"
    },
    {
     "text": "男は「注目を集めたかっただけで、殺すつもりはなかった」と主張した。",
     "direction": "notCounted",
     "courtNote": "死ぬ人が出るかもしれないと分かっていたとした"
    }
   ],
   "answer": {
    "kind": "prison",
    "months": 120,
    "probationYears": null,
    "display": "懲役10年"
   },
   "prosecutorRequest": "懲役15年",
   "court": "和歌山地方裁判所",
   "year": 2025,
   "instance": "一審",
   "source": {
    "type": "court",
    "url": "https://www.courts.go.jp/assets/hanrei/hanrei-pdf-93858.pdf",
    "known": "2023年の首相襲撃事件",
    "wiki": "岸田文雄襲撃事件",
    "show": true
   },
   "checks": {
    "facts": "ai",
    "human": null,
    "finality": null
   },
   "record": {
    "court": "和歌山地方裁判所",
    "date": "2025-02-19",
    "number": "令和5年（わ）第285号"
   },
   "why": "世の中の注目を集めるために総理大臣をねらったことは短絡的で、まねをする人を防ぐためにも厳しい刑が必要だとしました。民主主義の土台である選挙の場で行ったことも重く見ました。一方で、けがが軽かったことや、人を傷つけることを積極的にねらったのではないことも考えに入れました。",
   "final": "最高裁も認め、2026年3月に決定"
  },
  {
   "id": "23",
   "title": "寺の放火",
   "headline": "寺の修行僧が、寺に火をつけ、寺の建物を燃やした。",
   "charge": "現住建造物等放火",
   "chargeNote": "人が住んでいる建物や、人がいる建物に火をつける罪",
   "lawRange": "死刑、無期懲役、5年以上の懲役。事情によって減らせる",
   "facts": [
    {
     "text": "被告人は、重い役目と忙しさに悩んでいた。ほかの修行僧とうまくいかず、住職との間で板挟みになっていた。",
     "direction": "unknown"
    },
    {
     "text": "事件のあと、被告人は警察などに「自分は関係ない」とうそを話した。",
     "direction": "heavier"
    },
    {
     "text": "被告人の家族や知り合いの寺が、賠償金の一部として1607万円を払った。",
     "direction": "lighter"
    }
   ],
   "answer": {
    "kind": "prison",
    "months": 66,
    "probationYears": null,
    "display": "懲役5年6か月"
   },
   "prosecutorRequest": "懲役8年",
   "court": "福岡地裁",
   "year": 2005,
   "instance": "一審",
   "source": {
    "type": "court",
    "url": "https://www.courts.go.jp/assets/hanrei/hanrei-pdf-8109.pdf"
   },
   "checks": {
    "facts": "ai",
    "human": null,
    "finality": null
   },
   "record": {
    "court": "福岡地方裁判所",
    "date": "2005-11-02",
    "number": "平成17年（わ）第822号"
   },
   "why": "計画的で、直前にも3回火をつけ、事件への関わりを隠すうそを話したとしました。寺の建物は全焼し、文化的な価値も失われました。一方で、1607万円が支払われ、前科がなく、おおむね罪を認めて反省していることから、求刑より軽い刑にしました。"
  },
  {
   "id": "16",
   "title": "内縁の夫の殺害",
   "headline": "被告人が、同居していた59歳の内縁の夫を、包丁で刺して殺害した。",
   "charge": "殺人",
   "chargeNote": "殺意をもって人を死亡させる罪",
   "lawRange": "死刑、無期懲役、5年以上の懲役。事情によって減らせる",
   "facts": [
    {
     "text": "夫は働かずに、被告人の収入で遊んでいた。約2年間、毎日のように暴言や暴力があった。",
     "direction": "lighter"
    },
    {
     "text": "被告人は、抵抗していない夫の胸を続けて4回刺した。傷は心臓に達していた。",
     "direction": "heavier"
    },
    {
     "text": "被告人は「夫は殺されることを承知していた」と主張した。",
     "direction": "notCounted",
     "courtNote": "夫が承知していたとは認めなかった"
    }
   ],
   "answer": {
    "kind": "prison",
    "months": 66,
    "probationYears": null,
    "display": "懲役5年6か月"
   },
   "prosecutorRequest": "懲役10年",
   "court": "岐阜地裁",
   "year": 2014,
   "instance": "一審",
   "source": {
    "type": "court",
    "url": "https://www.courts.go.jp/assets/hanrei/hanrei-pdf-85505.pdf"
   },
   "checks": {
    "facts": "ai",
    "human": null,
    "finality": null
   },
   "record": {
    "court": "岐阜地方裁判所",
    "date": "2014-12-17",
    "number": "平成25年（わ）第297号"
   },
   "why": "抵抗していない夫を突然刺し、同じ所を続けて4回刺した殺意の強さを重く見ました。一方で、約2年間、暴言や暴力を受けていて、動機に同情できる点があり、認知症の影響で行動を抑える力が弱まっていた可能性もあるとしました。この事情を考えに入れて、求刑より軽い刑にしました。"
  },
  {
   "id": "131",
   "title": "姉妹を人質にした立てこもり",
   "headline": "男が、元の職場の人の家に入り、6歳と3歳の姉妹に包丁を突きつけて、約6時間立てこもった。",
   "charge": "人質による強要、逮捕監禁致傷など",
   "chargeNote": "人質を取って要求を通そうとする罪と、人を閉じ込めてけがをさせる罪",
   "lawRange": "逮捕監禁致傷は、3か月以上15年以下の懲役。人質による強要は、6か月以上10年以下の懲役",
   "facts": [
    {
     "text": "男は、姉妹の父に不満を持っていた。この日、父の顔を殴ってから、家に入った。",
     "direction": "unknown"
    },
    {
     "text": "男は「殺す」と言って、父を連れて来るよう警察に要求した。6歳の女の子は、手と首にけがをした。",
     "direction": "heavier"
    },
    {
     "text": "男は前にも、暴力の罪で何度も刑務所に入っていた。",
     "direction": "heavier"
    }
   ],
   "answer": {
    "kind": "prison",
    "months": 84,
    "probationYears": null,
    "display": "懲役7年"
   },
   "prosecutorRequest": "懲役8年",
   "court": "福岡地方裁判所",
   "year": 2020,
   "instance": "一審",
   "source": {
    "type": "court",
    "url": "https://www.courts.go.jp/assets/hanrei/hanrei-pdf-89935.pdf"
   },
   "checks": {
    "facts": "ai",
    "human": null,
    "finality": null
   },
   "record": {
    "court": "福岡地方裁判所",
    "date": "2020-11-20",
    "number": "令和2年（わ）第477号"
   },
   "why": "幼い姉妹を人質にして要求を通そうとした、ずるい行為だとしました。一番安心できるはずの家で、両親から引き離されて長い間包丁を向けられた怖さは、とても大きいとしました。「けがをさせるつもりはなかった」という主張は、刑を軽くする理由にはならないとしました。"
  },
  {
   "id": "60",
   "title": "橋の上の追突事故",
   "headline": "22歳の男が運転する車が、橋の上で別の車に追突した。追突された車は海に落ち、乗っていた1歳、3歳、4歳の子ども3人が死亡した。",
   "charge": "危険運転致死傷など",
   "chargeNote": "酒の影響などで正常な運転が難しい状態や、ほかの車を妨害する運転などで、人を死なせたり、けがをさせたりする罪",
   "lawRange": "当時の危険運転致死は、1年以上20年以下の懲役。ひき逃げの罪と合わせて、上限は25年",
   "facts": [
    {
     "text": "男は、酒を何杯も飲んだあとだった。制限速度50キロの橋を、時速約100キロで走っていた。",
     "direction": "heavier"
    },
    {
     "text": "事故のあと、男は友人に身代わりを頼み、水を大量に飲んで、酒を飲んだことを隠そうとした。",
     "direction": "heavier"
    },
    {
     "text": "男は勤め先を懲戒免職になった。前科はなく、謝罪の気持ちを述べた。",
     "direction": "lighter"
    }
   ],
   "answer": {
    "kind": "prison",
    "months": 240,
    "probationYears": null,
    "display": "懲役20年（一審は懲役7年6か月。最高裁でも、裁判官の1人は危険運転ではないと反対した）"
   },
   "prosecutorRequest": "懲役25年",
   "court": "最高裁判所",
   "year": 2011,
   "instance": "最高裁",
   "source": {
    "type": "court",
    "url": "https://www.courts.go.jp/assets/hanrei/hanrei-pdf-81743.pdf",
    "known": "福岡海の中道大橋飲酒運転事故",
    "wiki": "福岡海の中道大橋飲酒運転事故"
   },
   "checks": {
    "facts": "ai",
    "human": null,
    "finality": null
   },
   "record": {
    "court": "最高裁判所",
    "date": "2011-10-31",
    "number": "平成21年（あ）第1060号"
   },
   "why": "一審は、危険運転の罪を認めず、より軽い罪にしました。二審と最高裁は、前の車に約8秒間気づかなかったのは酒の影響だとして、危険運転の罪を認めました。二審は、幼い子ども3人が亡くなったことと、酒を隠そうとしたことを重く見て、懲役20年にしました。",
   "final": "最高裁の判断で確定",
   "requestSource": "Wikipedia"
  },
  {
   "id": "102",
   "title": "弁護士の使い込み",
   "headline": "弁護士が、3人の依頼者から預かったお金、合わせて約1195万円を使い込んだ。",
   "charge": "業務上横領",
   "chargeNote": "仕事で預かっている物を自分の物にする罪",
   "lawRange": "業務上横領は10年以下の懲役。複数の罪をまとめて裁くと、上限は15年になる",
   "facts": [
    {
     "text": "弁護士は、ボートレースなどのギャンブルに使っていた。その治療を受けている。",
     "direction": "heavier"
    },
    {
     "text": "依頼者の1人は、逮捕されて勾留されていた。弁護士は保釈のためのお金を使い込み、発覚しないように手続きをしなかった。依頼者は約3か月、外に出られなかった。",
     "direction": "heavier"
    },
    {
     "text": "弁護士は、お金をほぼ返すか、受け取ってもらえるように用意した。弁護士会からは、除名された。",
     "direction": "lighter"
    }
   ],
   "answer": {
    "kind": "prison",
    "months": 30,
    "probationYears": null,
    "display": "懲役2年6か月"
   },
   "prosecutorRequest": "懲役4年",
   "court": "福岡地方裁判所",
   "year": 2025,
   "instance": "一審",
   "source": {
    "type": "court",
    "url": "https://www.courts.go.jp/assets/hanrei/hanrei-pdf-94134.pdf"
   },
   "checks": {
    "facts": "ai",
    "human": null,
    "finality": null
   },
   "record": {
    "court": "福岡地方裁判所",
    "date": "2025-04-21",
    "number": "令和6年（わ）第108号"
   },
   "why": "弁護士への信用を悪用したずるい犯行だとしました。特に、保釈のお金を使い込んで、依頼者が約3か月も不当に閉じ込められたことは、お金では取り返せない重大な被害だとしました。お金の被害がほぼ回復していることは重視しましたが、執行猶予を付けられる事件ではないとしました。"
  },
  {
   "id": "63",
   "title": "44歳の長男の殺害",
   "headline": "76歳の父が、44歳の長男を包丁で刺して殺害した。",
   "charge": "殺人",
   "chargeNote": "殺意をもって人を死亡させる罪",
   "lawRange": "死刑、無期懲役、5年以上の懲役。事情によって減らせる",
   "facts": [
    {
     "text": "父は長年、長男の部屋を片付け、薬を届けるなどして、支えてきた。",
     "direction": "lighter"
    },
    {
     "text": "同居を始めた次の日、父は長男から暴力を受けて、恐怖を感じていた。",
     "direction": "lighter"
    },
    {
     "text": "傷は30か所以上あった。長男が抵抗する前に、父がほぼ一方的に刺していた。",
     "direction": "heavier"
    }
   ],
   "answer": {
    "kind": "prison",
    "months": 72,
    "probationYears": null,
    "display": "懲役6年（一審も懲役6年）"
   },
   "prosecutorRequest": "懲役8年",
   "court": "東京高等裁判所",
   "year": 2021,
   "instance": "二審",
   "source": {
    "type": "court",
    "url": "https://www.courts.go.jp/assets/hanrei/hanrei-pdf-90036.pdf",
    "known": "元農水事務次官長男殺害事件",
    "wiki": "元農水事務次官長男殺害事件",
    "show": true
   },
   "checks": {
    "facts": "ai",
    "human": null,
    "finality": null
   },
   "record": {
    "court": "東京高等裁判所",
    "date": "2021-02-02",
    "number": "令和2年（う）第201号"
   },
   "why": "傷が30か所以上ある強い殺意と、医師や警察に相談できたのにしなかったことを重く見ました。一方で、長年支えてきたこと、暴力を受けて恐怖を感じていたこと、自首したことも考えに入れました。正当防衛だったという主張は、差し迫った危険がなかったとして認めませんでした。",
   "final": "上告がなく、2021年2月に確定",
   "requestSource": "Wikipedia"
  },
  {
   "id": "77",
   "title": "交番での射殺",
   "headline": "19歳の警察官が、交番で、41歳の先輩の警察官を拳銃で撃って殺害した。",
   "charge": "殺人、銃刀法違反",
   "chargeNote": "殺意をもって人を死亡させる罪と、拳銃を撃った罪など",
   "lawRange": "殺人は、死刑、無期懲役、5年以上の懲役。拳銃を撃った罪と合わせて、年数の上限は30年",
   "facts": [
    {
     "text": "亡くなったのは、仕事を教える担当の先輩だった。警察官は、指導のされ方に悩んでいた。",
     "direction": "lighter"
    },
    {
     "text": "警察官は、近くから2発撃った。そのあと、パトカーで逃げた。",
     "direction": "heavier"
    },
    {
     "text": "前から計画したものではなく、突然の犯行だった。警察官になって、1年ほどだった。",
     "direction": "lighter"
    }
   ],
   "answer": {
    "kind": "prison",
    "months": 264,
    "probationYears": null,
    "display": "懲役22年"
   },
   "prosecutorRequest": "懲役25年",
   "court": "大津地方裁判所",
   "year": 2019,
   "instance": "一審",
   "source": {
    "type": "court",
    "url": "https://www.courts.go.jp/assets/hanrei/hanrei-pdf-88517.pdf",
    "known": "河瀬駅前交番警察官射殺事件",
    "wiki": "河瀬駅前交番警察官射殺事件",
    "show": true
   },
   "checks": {
    "facts": "ai",
    "human": null,
    "finality": null
   },
   "record": {
    "court": "大津地方裁判所",
    "date": "2019-02-08",
    "number": "平成30年（わ）第235号"
   },
   "why": "近くから2発撃った強い殺意と、拳銃を持つことを許された警察官が信頼を裏切ったことを重く見ました。相談するなど、ほかの方法もあったとしました。一方で、計画した犯行ではなく、新人を育てる体制にも問題があったことなどを考えに入れ、求刑より軽い刑にしました。",
   "final": "控訴がなく、2019年2月に確定"
  },
  {
   "id": "70",
   "title": "顧客情報の持ち出し",
   "headline": "システムエンジニアが、会社の顧客の情報を約2989万件持ち出し、一部を名簿業者に渡した。",
   "charge": "不正競争防止法違反",
   "chargeNote": "会社の秘密の情報を、不正に持ち出したり、渡したりする罪",
   "lawRange": "10年以下の懲役か、1000万円以下の罰金。両方の場合もある",
   "facts": [
    {
     "text": "会社は、対策のために約200億円の費用を計上した。",
     "direction": "heavier"
    },
    {
     "text": "エンジニアは、妻の出産で高い医療費がかかり、お金に困っていた。",
     "direction": "notCounted",
     "courtNote": "身勝手で短絡的な動機だとした"
    },
    {
     "text": "仕事部屋には、私物のスマートフォンを持ち込めた。大量の持ち出しを知らせる仕組みも、動いていなかった。",
     "direction": "lighter"
    }
   ],
   "answer": {
    "kind": "prison",
    "months": 30,
    "probationYears": null,
    "display": "懲役2年6か月（ほかに、罰金300万円。一審は懲役3年6か月と、罰金300万円）"
   },
   "prosecutorRequest": "懲役5年と、罰金300万円",
   "court": "東京高等裁判所",
   "year": 2017,
   "instance": "二審",
   "source": {
    "type": "court",
    "url": "https://www.courts.go.jp/assets/hanrei/hanrei-pdf-87028.pdf",
    "known": "ベネッセ個人情報流出事件",
    "wiki": "ベネッセ個人情報流出事件",
    "show": true
   },
   "checks": {
    "facts": "ai",
    "human": null,
    "finality": null
   },
   "record": {
    "court": "東京高等裁判所",
    "date": "2017-03-21",
    "number": "平成28年（う）第974号"
   },
   "why": "大量の情報を持ち出し、約1年の間に十数回繰り返したことを重く見ました。一方で二審は、会社の情報の管理にも不備があり、それが被害を広げた一因だとしました。一審はこの点を考えに入れていなかったとして、懲役を1年短くしました。",
   "final": "上告を取り下げ、2017年6月に確定",
   "requestSource": "https://www.nikkei.com/article/DGKKASDG29HEU_Z20C16A3CC1000/"
  },
  {
   "id": "129",
   "title": "市役所の相談室",
   "headline": "生活保護の申請に来た人が、市役所の相談室で、担当の56歳の職員をナイフで刺して殺害した。",
   "charge": "殺人、公務執行妨害など",
   "chargeNote": "殺意をもって人を死亡させる罪と、公務員の仕事を妨害する罪",
   "lawRange": "死刑、無期懲役、5年以上の懲役。事情によって減らせる",
   "facts": [
    {
     "text": "申請した人は、生活保護を受けるのは難しいと言われ、職員たちに笑われたと思い込んだ。",
     "direction": "notCounted",
     "courtNote": "笑われた事実は考えられないとした"
    },
    {
     "text": "ナイフは、謝らせるために見せたものだった。手を払われ、顔をたたかれて、かっとなって刺した。",
     "direction": "unknown"
    },
    {
     "text": "申請した人は、年金を担保に借りたお金の大半を、競艇に使っていた。",
     "direction": "heavier"
    }
   ],
   "answer": {
    "kind": "prison",
    "months": 180,
    "probationYears": null,
    "display": "懲役15年"
   },
   "prosecutorRequest": "懲役20年",
   "court": "長崎地方裁判所",
   "year": 2005,
   "instance": "一審",
   "source": {
    "type": "court",
    "url": "https://www.courts.go.jp/assets/hanrei/hanrei-pdf-8241.pdf"
   },
   "checks": {
    "facts": "ai",
    "human": null,
    "finality": null
   },
   "record": {
    "court": "長崎地方裁判所",
    "date": "2005-11-11",
    "number": "平成17年（わ）第192号"
   },
   "why": "職員は、申請を受け付けるために書類を用意するなど、誠実に対応していて、責められる点は何もないとしました。素手の人を何度も深く刺したことも重く見ました。この事件で、各地の役所が窓口の安全を見直すことになり、社会に与えた影響も大きいとしました。"
  },
  {
   "id": "84",
   "title": "記者の連続放火",
   "headline": "記者が、深夜の住宅街で、8回続けて火をつけた。1軒が全焼し、2軒の一部が焼けた。",
   "charge": "現住建造物等放火など",
   "chargeNote": "人が住んでいる建物や、人がいる建物に火をつける罪",
   "lawRange": "死刑、無期懲役、5年以上の懲役。事情によって減らせる",
   "facts": [
    {
     "text": "記者は、仕事のことで上司に厳しく叱られ続けて、落ち込んでいた。火を見て気がまぎれたことから、放火を繰り返した。",
     "direction": "unknown"
    },
    {
     "text": "約1か月半の間に、人が寝ている家や、建築中の家をねらった。死んだ人やけがをした人はいなかった。",
     "direction": "heavier"
    },
    {
     "text": "記者には、気分が大きく変わる病気があった。事件の時は、行動を抑える力がかなり弱っていた。",
     "direction": "lighter"
    }
   ],
   "answer": {
    "kind": "prison",
    "months": 84,
    "probationYears": null,
    "display": "懲役7年"
   },
   "prosecutorRequest": "懲役12年",
   "court": "大津地方裁判所",
   "year": 2007,
   "instance": "一審",
   "source": {
    "type": "court",
    "url": "https://www.courts.go.jp/assets/hanrei/hanrei-pdf-92096.pdf"
   },
   "checks": {
    "facts": "ai",
    "human": null,
    "finality": null
   },
   "record": {
    "court": "大津地方裁判所",
    "date": "2007-01-23",
    "number": "平成18年（わ）第171号"
   },
   "why": "自分の悩みを晴らすために他人の家に火をつけたことに、同情できる点はないとしました。深夜の住宅街で8回も続けた危険さも重く見ました。一方で、病気のために行動を抑える力がかなり弱っていたと認めました。両親が1250万円の弁償をしたことなども考えに入れました。"
  },
  {
   "id": "66",
   "title": "男性3人への詐欺",
   "headline": "女が、男性3人から、合わせて約1億5000万円をだまし取った。",
   "charge": "詐欺、詐欺の手助け、所得税法違反",
   "chargeNote": "人をだましてお金を受け取る罪と、税金をごまかす罪",
   "lawRange": "詐欺は10年以下の懲役。複数の罪をまとめて裁くと、上限は15年になる",
   "facts": [
    {
     "text": "女は、マッチングアプリなどで知り合った男性に好意を持たせ、お金に困っているとうそをついた。",
     "direction": "heavier"
    },
    {
     "text": "女は、だまし方を文書にまとめて、ネットで売っていた。買った人も、男性からお金をだまし取った。",
     "direction": "heavier"
    },
    {
     "text": "お金は、ホストクラブなどで使っていた。ホストは、約1800万円を返すために話し合っている。",
     "direction": "lighter"
    }
   ],
   "answer": {
    "kind": "prison",
    "months": 102,
    "probationYears": null,
    "display": "懲役8年6か月（ほかに、罰金800万円。一審は懲役9年と、罰金800万円）"
   },
   "prosecutorRequest": "懲役13年と、罰金1200万円",
   "court": "名古屋高等裁判所",
   "year": 2024,
   "instance": "二審",
   "source": {
    "type": "court",
    "url": "https://www.courts.go.jp/assets/hanrei/hanrei-pdf-93394.pdf",
    "known": "頂き女子りりちゃん事件",
    "wiki": "頂き女子りりちゃん事件",
    "show": true
   },
   "checks": {
    "facts": "ai",
    "human": null,
    "finality": null
   },
   "record": {
    "court": "名古屋高等裁判所",
    "date": "2024-09-30",
    "number": "令和6年（う）第170号"
   },
   "why": "男性の気持ちを利用したずるいやり方で、被害が弁償されていないことを重く見ました。だまし方を売って、同じ犯罪を広めたことも重いとしました。二審は、一審のあとに反省が深まり、弁償の見通しも出てきたとして、懲役を6か月短くしました。",
   "final": "2025年1月に、最高裁が認めて確定",
   "requestSource": "Wikipedia"
  },
  {
   "id": "124",
   "title": "バイクを追いかけた車",
   "headline": "車を運転していた男が、バイクを追いかけて衝突し、乗っていた22歳の男性を死亡させた。",
   "charge": "殺人",
   "chargeNote": "殺意をもって人を死亡させる罪",
   "lawRange": "死刑、無期懲役、5年以上の懲役。事情によって減らせる",
   "facts": [
    {
     "text": "男は、バイクが自分の車の前に入ったことに怒っていた。",
     "direction": "notCounted",
     "courtNote": "バイクの男性に落ち度はないとした"
    },
    {
     "text": "男は時速約100キロまで加速し、約10メートルまで近づいてから、弱いブレーキをかけただけだった。",
     "direction": "heavier"
    },
    {
     "text": "衝突したあと、男が軽い調子で「はい、終わり」と言う声が、車の記録に残っていた。",
     "direction": "heavier"
    }
   ],
   "answer": {
    "kind": "prison",
    "months": 192,
    "probationYears": null,
    "display": "懲役16年（一審も懲役16年。二審は一審の刑を認めた）"
   },
   "prosecutorRequest": "懲役18年",
   "court": "大阪高等裁判所",
   "year": 2019,
   "instance": "二審",
   "source": {
    "type": "court",
    "url": "https://www.courts.go.jp/assets/hanrei/hanrei-pdf-88929.pdf",
    "known": "堺市のあおり運転殺人事件"
   },
   "checks": {
    "facts": "ai",
    "human": null,
    "finality": null
   },
   "record": {
    "court": "大阪高等裁判所",
    "date": "2019-09-11",
    "number": "平成31年（う）第239号"
   },
   "why": "男は「殺すつもりはなかった」と主張しましたが、ぶつかれば死ぬかもしれないと分かっていて衝突したとして、殺人の罪を認めました。速度を落とせば避けられたことや、「はい、終わり」という言葉などが理由です。一方で、殺意は一瞬のもので、強くはなかったことも考えに入れました。",
   "final": "最高裁も認め、2020年7月に決定",
   "requestSource": "報道"
  },
  {
   "id": "86",
   "title": "トイレで産まれた赤ちゃん",
   "headline": "女が、自宅のトイレで赤ちゃんを産み、便器の中で水を流すなどして殺害しようとした。",
   "charge": "殺人未遂",
   "chargeNote": "殺意をもって人を死亡させようとしたが、死亡しなかった場合の罪",
   "lawRange": "死刑、無期懲役、5年以上の懲役の範囲から減らせる",
   "facts": [
    {
     "text": "女には、軽い知的障害があった。出産は、予想していなかった。",
     "direction": "lighter"
    },
    {
     "text": "女は途中で助けると決め、自分で119番に通報した。赤ちゃんは命を取り留めた。",
     "direction": "lighter"
    },
    {
     "text": "赤ちゃんには、とても重い障害が残った。寝たきりになると見込まれている。",
     "direction": "heavier"
    }
   ],
   "answer": {
    "kind": "prison",
    "months": 48,
    "probationYears": null,
    "display": "懲役4年"
   },
   "prosecutorRequest": "懲役6年",
   "court": "水戸地方裁判所",
   "year": 2025,
   "instance": "一審",
   "source": {
    "type": "court",
    "url": "https://www.courts.go.jp/assets/hanrei/hanrei-pdf-93982.pdf"
   },
   "checks": {
    "facts": "ai",
    "human": null,
    "finality": null
   },
   "record": {
    "court": "水戸地方裁判所",
    "date": "2025-03-11",
    "number": "令和6年（わ）第57号"
   },
   "why": "産まれたばかりの子に対する危険な行為で、残った障害もとても重いとしました。知的障害の影響で出産を予想できなかったことは、軽くする方に考えました。自分で通報しましたが、助けを呼ぶまでに時間がかかったため、大きくは考えられないとしました。父親が立ち直りを支えると約束したことなども考えに入れました。",
   "help": "child"
  },
  {
   "id": "01",
   "title": "郵便局員の着服",
   "headline": "郵便局員が、客のお金など1億1300万円あまりを着服し、だまし取った。",
   "charge": "業務上横領、詐欺",
   "chargeNote": "業務上横領は、仕事で預かっている物を自分の物にする罪",
   "lawRange": "業務上横領も詐欺も10年以下の懲役。複数の罪をまとめて裁くと上限は15年になる",
   "facts": [
    {
     "text": "被告人は、家族のことでストレスを抱えていたと話した。",
     "direction": "notCounted",
     "courtNote": "同情できる動機とは認めなかった"
    },
    {
     "text": "お金の大半はギャンブルに使われた。起訴された分だけで、9000万円以上が返されていない。",
     "direction": "heavier"
    },
    {
     "text": "自宅を売って一部を返し、被害者全員に謝罪文を送った。",
     "direction": "lighter"
    }
   ],
   "answer": {
    "kind": "prison",
    "months": 72,
    "probationYears": null,
    "display": "懲役6年"
   },
   "prosecutorRequest": "懲役8年",
   "court": "福岡地裁",
   "year": 2020,
   "instance": "一審",
   "source": {
    "type": "court",
    "url": "https://www.courts.go.jp/assets/hanrei/hanrei-pdf-89807.pdf"
   },
   "checks": {
    "facts": "ai",
    "human": null,
    "finality": null
   },
   "record": {
    "court": "福岡地方裁判所",
    "date": "2020-10-14",
    "number": "令和2年（わ）第327号"
   },
   "why": "家族のことでストレスがあったと話しましたが、同情できる動機とは認めませんでした。約2年間、巧妙な手口で繰り返し、9000万円以上が返されていないことを重く見ました。自宅を売って一部を返したことと、反省していることは、刑を軽くする方に考えました。"
  },
  {
   "id": "19",
   "title": "自衛官と部下",
   "headline": "自衛官が、53歳の部下の顔を殴り、腹を膝で蹴って死なせた。",
   "charge": "傷害致死",
   "chargeNote": "人にけがをさせ、その結果死亡させる罪。殺すつもりがなかった場合",
   "lawRange": "当時の傷害致死は、2年以上15年以下の懲役",
   "facts": [
    {
     "text": "先に殴ったのは部下だった。酒の席で被告人の仕事の失敗を責め、顔を4、5回殴った。",
     "direction": "lighter"
    },
    {
     "text": "部下は一度倒れた。被告人は部下を引き起こして謝るように言い、また殴り合いになった。",
     "direction": "unknown"
    },
    {
     "text": "被告人の膝蹴りで、部下の肝臓は破裂していた。遺族に払った弁償は11万円だけだった。",
     "direction": "heavier"
    }
   ],
   "answer": {
    "kind": "prison",
    "months": 30,
    "probationYears": null,
    "display": "懲役2年6か月"
   },
   "prosecutorRequest": "不明",
   "court": "広島高裁",
   "year": 2003,
   "instance": "二審",
   "source": {
    "type": "court",
    "url": "https://www.courts.go.jp/assets/hanrei/hanrei-pdf-3795.pdf"
   },
   "checks": {
    "facts": "ai",
    "human": null,
    "finality": null
   },
   "record": {
    "court": "広島高等裁判所",
    "date": "2003-10-09",
    "number": "平成15年（う）第73号"
   },
   "why": "部下が先に殴り、その言動にもかなり問題があったとして、身を守るための行為が行き過ぎたものだと認めました。それでも、腹を膝で蹴るなど暴行が激しく、遺族への弁償も十分ではないとして、刑務所に入る刑にしました。"
  },
  {
   "id": "89",
   "title": "27歳の一人息子の殺害",
   "headline": "父が、祖父と一緒に、27歳の一人息子の首をロープで絞めて殺害した。",
   "charge": "殺人",
   "chargeNote": "殺意をもって人を死亡させる罪",
   "lawRange": "当時の殺人は、死刑、無期懲役、3年以上の懲役。事情によって減らせる",
   "facts": [
    {
     "text": "息子は酒を飲むと暴れ、家族に暴力を振るっていた。家族は、祈祷をする人にも相談していた。",
     "direction": "lighter"
    },
    {
     "text": "その日も、息子は母に酒代を出せと言って暴れた。酒を飲んだまま、車で出かけようとした。",
     "direction": "lighter"
    },
    {
     "text": "父と祖父は、息子を押さえつけて、動けなくしていた。そのあとで、父は殺すことを決めた。",
     "direction": "heavier"
    }
   ],
   "answer": {
    "kind": "prison",
    "months": 72,
    "probationYears": null,
    "display": "懲役6年"
   },
   "prosecutorRequest": "懲役8年",
   "court": "仙台地方裁判所",
   "year": 2002,
   "instance": "一審",
   "source": {
    "type": "court",
    "url": "https://www.courts.go.jp/assets/hanrei/hanrei-pdf-8409.pdf"
   },
   "checks": {
    "facts": "ai",
    "human": null,
    "finality": null
   },
   "record": {
    "court": "仙台地方裁判所",
    "date": "2002-10-07",
    "number": "平成14年（わ）第351号"
   },
   "why": "家族が暴力に困り果てていたことや、酒を飲んだ息子の運転を止めようとしたことには、同情できるとしました。息子の側にも、責められる点があるとしました。一方で、父は暴れないように機嫌を取るだけで、問題を解決しようとする姿勢が弱かったと指摘しました。"
  },
  {
   "id": "91",
   "title": "コンビニの元同僚の殺害",
   "headline": "男が、コンビニの事務室で、元同僚の28歳の女性を刺して殺害した。",
   "charge": "殺人、銃刀法違反",
   "chargeNote": "殺意をもって人を死亡させる罪と、ナイフを持ち歩いた罪",
   "lawRange": "死刑、無期懲役、5年以上の懲役。事情によって減らせる",
   "facts": [
    {
     "text": "男は前に、女性に交際を申し込んで断られていた。女性ははっきり断ったあとも、普通に接していた。",
     "direction": "heavier"
    },
    {
     "text": "男はナイフを買い、車の日よけを改造して隠した。客がいない時をねらって、店に入った。",
     "direction": "heavier"
    },
    {
     "text": "男は事実を認めた。前科はなく、母が監督すると約束した。",
     "direction": "lighter"
    }
   ],
   "answer": {
    "kind": "prison",
    "months": 192,
    "probationYears": null,
    "display": "懲役16年"
   },
   "prosecutorRequest": "懲役20年",
   "court": "仙台地方裁判所",
   "year": 2006,
   "instance": "一審",
   "source": {
    "type": "court",
    "url": "https://www.courts.go.jp/assets/hanrei/hanrei-pdf-32850.pdf"
   },
   "checks": {
    "facts": "ai",
    "human": null,
    "finality": null
   },
   "record": {
    "court": "仙台地方裁判所",
    "date": "2006-02-03",
    "number": "平成17年（わ）第733号"
   },
   "why": "断られて一方的に憎んだという動機は短絡的で、女性に落ち度は全くないとしました。ナイフを用意して隠し、客のいない時をねらった計画性も重く見ました。検察官は、つきまといの性質が表れた犯行だと主張しましたが、裁判所は認めませんでした。前科がないことなども考えに入れました。"
  },
  {
   "id": "87",
   "title": "3歳の長男の死亡",
   "headline": "親が、寝ていた3歳の長男を浴槽に沈めて殺害した。",
   "charge": "殺人",
   "chargeNote": "殺意をもって人を死亡させる罪",
   "lawRange": "死刑、無期懲役、5年以上の懲役。事情によって減らせる",
   "facts": [
    {
     "text": "長男には、発達の遅れや、自閉症の疑いがあった。親は3人の子を育てていて、疲れきっていた。",
     "direction": "lighter"
    },
    {
     "text": "親にも心の病気があった。家族の理解や助けは十分ではなく、孤立していた。",
     "direction": "lighter"
    },
    {
     "text": "前から計画したものではなく、虐待もなかった。寝ていた子を急に浴室へ連れて行き、沈めた。",
     "direction": "heavier"
    }
   ],
   "answer": {
    "kind": "prison",
    "months": 54,
    "probationYears": null,
    "display": "懲役4年6か月"
   },
   "prosecutorRequest": "懲役8年",
   "court": "京都地方裁判所",
   "year": 2022,
   "instance": "一審",
   "source": {
    "type": "court",
    "url": "https://www.courts.go.jp/assets/hanrei/hanrei-pdf-91672.pdf"
   },
   "checks": {
    "facts": "ai",
    "human": null,
    "finality": null
   },
   "record": {
    "court": "京都地方裁判所",
    "date": "2022-12-07",
    "number": "令和3年（わ）第1385号"
   },
   "why": "寝ていた子が突然命を奪われた結果は重大で、育てる苦しさから逃れたいという動機そのものには、同情できないとしました。一方で、家族の理解や助けが足りない中で、自分の病気も重なって追い詰められたとして、そこに至るまでには同情できる事情があると認めました。",
   "help": "child"
  },
  {
   "id": "74",
   "title": "夜行バスの事故",
   "headline": "夜行バスの運転手が、高速道路で居眠りをして、バスを壁に衝突させた。乗客7人が死亡し、38人がけがをした。",
   "charge": "自動車運転過失致死傷、道路運送法違反など",
   "chargeNote": "運転の不注意で人を死なせたり、けがをさせたりする罪と、無許可でバスを営業した罪",
   "lawRange": "当時の自動車運転過失致死傷は、7年以下の懲役か禁錮、または100万円以下の罰金。ほかの罪と合わせて、懲役の上限は10年6か月",
   "facts": [
    {
     "text": "運転手は眠気を感じていた。休めるパーキングエリアがあったのに、運転を続けた。",
     "direction": "heavier"
    },
    {
     "text": "運転手は裁判で「眠気はなかった」と話した。",
     "direction": "notCounted",
     "courtNote": "運転の記録と合わず、信用できないとした"
    },
    {
     "text": "運転手には、眠っている間に呼吸が止まる病気があった。",
     "direction": "notCounted",
     "courtNote": "病気があっても、眠気を感じていたことは変わらないとした"
    }
   ],
   "answer": {
    "kind": "prison",
    "months": 114,
    "probationYears": null,
    "display": "懲役9年6か月（ほかに、罰金200万円）"
   },
   "prosecutorRequest": "懲役10年と、罰金200万円",
   "court": "前橋地方裁判所",
   "year": 2014,
   "instance": "一審",
   "source": {
    "type": "court",
    "url": "https://www.courts.go.jp/assets/hanrei/hanrei-pdf-84112.pdf",
    "known": "関越自動車道高速バス居眠り運転事故",
    "wiki": "関越自動車道高速バス居眠り運転事故",
    "show": true
   },
   "checks": {
    "facts": "ai",
    "human": null,
    "finality": null
   },
   "record": {
    "court": "前橋地方裁判所",
    "date": "2014-03-25",
    "number": "平成24年（わ）第237号"
   },
   "why": "眠気を感じながら、休まずに運転を続けたことを重く見ました。多くの乗客の命を預かる、プロの運転手だったことも理由です。壁の作りやバス業界の問題は、刑を軽くする理由にはならないとしました。",
   "final": "控訴がなく、2014年4月に確定"
  },
  {
   "id": "85",
   "title": "3億8400万円の強奪",
   "headline": "10人のグループが、駐車場で男性に催涙スプレーを吹きかけ、現金3億8400万円の入ったスーツケースを奪った。被告人は、その1人だった。",
   "charge": "強盗致傷",
   "chargeNote": "暴力や脅しで物を奪い、人にけがをさせる罪",
   "lawRange": "無期懲役、または6年以上の懲役",
   "facts": [
    {
     "text": "被告人は、男性を襲う場にはいなかった。計画した人と、実行した人の間の連絡役だった。",
     "direction": "notCounted",
     "courtNote": "なくてはならない重要な役割だったとした"
    },
    {
     "text": "被告人は、奪った現金を受け取って隠し、スーツケースを捨てた。報酬は約4000万円だった。",
     "direction": "heavier"
    },
    {
     "text": "男性のけがは、治るまで約5日の比較的軽いものだった。被告人は警察に話し、事件の全体を明らかにするのに役立った。",
     "direction": "lighter"
    }
   ],
   "answer": {
    "kind": "prison",
    "months": 156,
    "probationYears": null,
    "display": "懲役13年"
   },
   "prosecutorRequest": "懲役14年",
   "court": "福岡地方裁判所",
   "year": 2018,
   "instance": "一審",
   "source": {
    "type": "court",
    "url": "https://www.courts.go.jp/assets/hanrei/hanrei-pdf-88146.pdf"
   },
   "checks": {
    "facts": "ai",
    "human": null,
    "finality": null
   },
   "record": {
    "court": "福岡地方裁判所",
    "date": "2018-09-25",
    "number": "平成29年（わ）第1243号"
   },
   "why": "3億8400万円という巨額の被害を、一番重く見ました。被告人は襲う場にいませんでしたが、計画した人と実行した人をつなぐ、なくてはならない役割をしたとしました。約4000万円の報酬は、役割の大きさを示すものだとしました。事件の解明に役立ったことや、幼い子どもがいることも考えに入れました。"
  },
  {
   "id": "82",
   "title": "偽の牛ひき肉",
   "headline": "食肉会社の社長が、豚や鶏などの肉を混ぜたひき肉を、牛肉だけだと偽って売った。",
   "charge": "不正競争防止法違反、詐欺",
   "chargeNote": "品物の中身を偽って表示する罪と、人をだましてお金を受け取る罪",
   "lawRange": "詐欺は10年以下の懲役。複数の罪をまとめて裁くと、上限は15年になる",
   "facts": [
    {
     "text": "1年余りで、約138トンを売った。だまし取った代金は、3926万円余りだった。",
     "direction": "heavier"
    },
    {
     "text": "社長が偽装の方法を考え、従業員に指示していた。検査の時は、隠すように言っていた。",
     "direction": "heavier"
    },
    {
     "text": "社長は全部認めた。会社も社長も破産した。",
     "direction": "lighter"
    }
   ],
   "answer": {
    "kind": "prison",
    "months": 48,
    "probationYears": null,
    "display": "懲役4年"
   },
   "prosecutorRequest": "懲役6年",
   "court": "札幌地方裁判所",
   "year": 2008,
   "instance": "一審",
   "source": {
    "type": "court",
    "url": "https://www.courts.go.jp/assets/hanrei/hanrei-pdf-36276.pdf",
    "known": "ミートホープ事件",
    "wiki": "ミートホープ",
    "show": true
   },
   "checks": {
    "facts": "ai",
    "human": null,
    "finality": null
   },
   "record": {
    "court": "札幌地方裁判所",
    "date": "2008-03-19",
    "number": "平成19年（わ）第1454号"
   },
   "why": "会社ぐるみの大がかりな犯行で、社長が方法を考えて指示したことを重く見ました。食べ物の安全への信頼を傷つけたともしています。一方で、全部認めていること、会社とともに破産して社会的な罰を受けたことなどを考えに入れ、求刑より軽い刑にしました。",
   "final": "控訴がなく、確定"
  },
  {
   "id": "13",
   "title": "海外からの詐欺電話",
   "headline": "被告人は海外から日本に電話をかけ、銀行協会の職員などになりすまして、2人からカードや現金をだまし取った。",
   "charge": "詐欺、組織的犯罪処罰法違反",
   "chargeNote": "人をだましてお金や物を受け取る罪と、犯罪で得たお金の受け取り方をごまかす罪",
   "lawRange": "詐欺は10年以下の懲役。複数の罪や、前に服役したことがある場合は上限が上がる",
   "facts": [
    {
     "text": "計画を立てて人を集めた首謀者は、別にいた。被告人は指示どおりに電話をかけていた。",
     "direction": "lighter"
    },
    {
     "text": "被告人は、実家の写真を見せられ、断れば家族が危ないと思ったと主張した。",
     "direction": "notCounted",
     "courtNote": "詐欺をやめて離れる機会や、警察に連絡する機会があったとした"
    },
    {
     "text": "以前に窃盗で服役し、出所から約3年後の犯行だった。",
     "direction": "heavier"
    }
   ],
   "answer": {
    "kind": "prison",
    "months": 36,
    "probationYears": null,
    "display": "懲役3年"
   },
   "prosecutorRequest": "懲役4年",
   "court": "岐阜地裁",
   "year": 2024,
   "instance": "一審",
   "source": {
    "type": "court",
    "url": "https://www.courts.go.jp/assets/hanrei/hanrei-pdf-93760.pdf"
   },
   "checks": {
    "facts": "ai",
    "human": null,
    "finality": null
   },
   "record": {
    "court": "岐阜地方裁判所",
    "date": "2024-12-26",
    "number": "令和5年（わ）第390号"
   },
   "why": "断れば家族が危ないと思ったと主張しましたが、詐欺をやめて離れる機会や、警察に連絡する機会があったとしました。組織的な詐欺で欠かせない役割をし、服役を終えて約3年での犯行だったことを重く見ました。一方で、首謀者は別にいて、謝罪と弁償の申し出もありました。"
  },
  {
   "id": "62",
   "title": "2人の子どもの死亡",
   "headline": "母が、3歳の娘と1歳の息子を部屋に残したまま約50日間帰らず、2人を死なせた。",
   "charge": "殺人",
   "chargeNote": "殺意をもって人を死亡させる罪",
   "lawRange": "死刑、無期懲役、5年以上の懲役。2人を殺害した時は、年数の上限は30年",
   "facts": [
    {
     "text": "母は、粘着テープや鍵を使って、2人が部屋から出られないようにしていた。",
     "direction": "heavier"
    },
    {
     "text": "母は、男性の家に泊まるなどして、遊んでいた。",
     "direction": "heavier"
    },
    {
     "text": "母は離婚したあと、1人で働きながら2人を育てていた。周りの助けを十分に受けられず、孤立していた。",
     "direction": "lighter"
    }
   ],
   "answer": {
    "kind": "prison",
    "months": 360,
    "probationYears": null,
    "display": "懲役30年"
   },
   "prosecutorRequest": "無期懲役",
   "court": "大阪地方裁判所",
   "year": 2012,
   "instance": "一審",
   "source": {
    "type": "court",
    "url": "https://www.courts.go.jp/assets/hanrei/hanrei-pdf-82267.pdf",
    "known": "大阪2児餓死事件",
    "wiki": "大阪2児餓死事件",
    "show": true
   },
   "checks": {
    "facts": "ai",
    "human": null,
    "finality": null
   },
   "record": {
    "court": "大阪地方裁判所",
    "date": "2012-03-16",
    "number": "平成23年（わ）第398号"
   },
   "why": "母は、2人が死ぬかもしれないと分かっていたとして、殺人の罪を認めました。長い間苦しませたことと、助けを求めることもできたのにしなかったことを重く見ました。一方で、死なせることを積極的に望んではいなかったこと、1人で仕事と育児を抱えて孤立していたことなどを考えに入れました。そのため、求刑の無期懲役ではなく、年数の決まった刑の上限にしました。",
   "final": "二審と最高裁も認め、2013年3月に確定",
   "help": "child"
  },
  {
   "id": "36",
   "title": "塗装店の経営者の死亡",
   "headline": "被告人が、昔勤めていた塗装店の62歳の経営者を殴って死なせた。",
   "charge": "傷害致死",
   "chargeNote": "人にけがをさせ、その結果死亡させる罪。殺すつもりがなかった場合",
   "lawRange": "当時の傷害致死は、2年以上15年以下の懲役",
   "facts": [
    {
     "text": "被告人は病気で、経営者が自分をばかにして仕事を邪魔する声や姿を、本物だと感じていた。",
     "direction": "lighter"
    },
    {
     "text": "経営者に落ち度はなかった。遺族への弁償もされていない。",
     "direction": "heavier"
    },
    {
     "text": "被告人は次の日に自首した。後悔して謝っている。前科はない。",
     "direction": "lighter"
    }
   ],
   "answer": {
    "kind": "prison",
    "months": 30,
    "probationYears": null,
    "display": "懲役2年6か月（一審は無罪。1回目の二審は懲役3年）"
   },
   "prosecutorRequest": "不明",
   "court": "東京高裁",
   "year": 2009,
   "instance": "最高裁が差し戻したあとの二審",
   "source": {
    "type": "court",
    "url": "https://www.courts.go.jp/assets/hanrei/hanrei-pdf-38222.pdf"
   },
   "checks": {
    "facts": "ai",
    "human": null,
    "finality": null
   },
   "record": {
    "court": "東京高等裁判所",
    "date": "2009-05-25",
    "number": "平成20年（う）第1097号"
   },
   "why": "人が亡くなった結果はとても重く、経営者に落ち度はないとしました。一方で、病気の影響で、判断する力や行動を抑える力がかなり弱っていたと認めました。この場合は、法律で必ず刑を減らすことになっています。次の日に自首したことも、考えに入れました。"
  },
  {
   "id": "76",
   "title": "歩行者4人のひき逃げ",
   "headline": "男が運転する車が、道を歩いていた4人をうしろからはねた。3人が死亡し、1人が大けがをした。",
   "charge": "危険運転致死傷、道路交通法違反",
   "chargeNote": "酒の影響などで正常な運転が難しい状態や、ほかの車を妨害する運転などで、人を死なせたり、けがをさせたりする罪",
   "lawRange": "危険運転致死は、1年以上20年以下の懲役。ひき逃げの罪と合わせて、上限は30年",
   "facts": [
    {
     "text": "男は、前の夜から寝ずに酒を飲んでいた。運転した時も、酒が残っていると分かっていた。",
     "direction": "heavier"
    },
    {
     "text": "男は、15秒から20秒の間、スマートフォンの画面を見ていた。はねたあとは、助けずに走り去った。",
     "direction": "heavier"
    },
    {
     "text": "男は「酒が残っていなくても、よそ見で事故を起こしていた」と話した。",
     "direction": "notCounted",
     "courtNote": "酒の影響だと認めた"
    }
   ],
   "answer": {
    "kind": "prison",
    "months": 264,
    "probationYears": null,
    "display": "懲役22年"
   },
   "prosecutorRequest": "懲役22年",
   "court": "札幌地方裁判所",
   "year": 2015,
   "instance": "一審",
   "source": {
    "type": "court",
    "url": "https://www.courts.go.jp/assets/hanrei/hanrei-pdf-85299.pdf"
   },
   "checks": {
    "facts": "ai",
    "human": null,
    "finality": null
   },
   "record": {
    "court": "札幌地方裁判所",
    "date": "2015-07-09",
    "number": "平成26年（わ）第644号"
   },
   "why": "事故の原因は、ただのよそ見ではなく酒の影響だとして、危険運転の罪を認めました。15秒以上も前を見ないのは、よそ見の域を超えた危険な運転だとしました。3人が亡くなった被害の大きさと、助けずに逃げたことも重く見ました。"
  },
  {
   "id": "92",
   "title": "夜道の女性2人への襲撃",
   "headline": "男が、夜道を1人で帰る女性をうしろから刃物で何度も刺した。約3週間の間に、2人が襲われた。",
   "charge": "殺人未遂",
   "chargeNote": "殺意をもって人を死亡させようとしたが、死亡しなかった場合の罪",
   "lawRange": "死刑、無期懲役、5年以上の懲役の範囲から減らせる",
   "facts": [
    {
     "text": "男は、交際相手と別れたばかりだった。幸せそうに見える女性を困らせれば、寂しさが消えると考えた。",
     "direction": "heavier"
    },
    {
     "text": "傷は、1人が18か所、もう1人が12か所だった。数ミリずれていれば、死んでいた傷もあった。",
     "direction": "heavier"
    },
    {
     "text": "2人とも、命は助かった。",
     "direction": "lighter"
    }
   ],
   "answer": {
    "kind": "prison",
    "months": 216,
    "probationYears": null,
    "display": "懲役18年"
   },
   "prosecutorRequest": "懲役18年",
   "court": "札幌地方裁判所",
   "year": 2007,
   "instance": "一審",
   "source": {
    "type": "court",
    "url": "https://www.courts.go.jp/assets/hanrei/hanrei-pdf-35761.pdf"
   },
   "checks": {
    "facts": "ai",
    "human": null,
    "finality": null
   },
   "record": {
    "court": "札幌地方裁判所",
    "date": "2007-11-02",
    "number": "平成18年（わ）第1664号"
   },
   "why": "知らない人を襲って寂しさを晴らそうとした動機は、あまりにも身勝手だとしました。襲うために自転車を盗むなど計画的で、頭や背中を何度も刺した強い殺意があったとしました。2人が助かったのは運がよかっただけだとして、求刑どおりの刑にしました。"
  },
  {
   "id": "73",
   "title": "父と母の殺害",
   "headline": "19歳の長男が、父と母を刺して殺害した。",
   "charge": "殺人",
   "chargeNote": "殺意をもって人を死亡させる罪",
   "lawRange": "死刑、無期懲役、5年以上の懲役。2人を殺害した時は、年数の上限は30年",
   "facts": [
    {
     "text": "長男は、前もってナイフを買っていた。止めに入った母も刺した。",
     "direction": "heavier"
    },
    {
     "text": "長男は幼いころから、父に暴力や暴言を受けていた。大学の成績のことで、1時間から2時間、正座をさせられ、強く叱られた。",
     "direction": "lighter"
    },
    {
     "text": "妹など多くの遺族が、刑を軽くするよう求めた。",
     "direction": "lighter"
    }
   ],
   "answer": {
    "kind": "prison",
    "months": 288,
    "probationYears": null,
    "display": "懲役24年"
   },
   "prosecutorRequest": "懲役28年",
   "court": "佐賀地方裁判所",
   "year": 2023,
   "instance": "一審",
   "source": {
    "type": "court",
    "url": "https://www.courts.go.jp/assets/hanrei/hanrei-pdf-92865.pdf",
    "known": "九州大学生両親殺害事件",
    "wiki": "九州大学生両親殺害事件",
    "show": true
   },
   "checks": {
    "facts": "ai",
    "human": null,
    "finality": null
   },
   "record": {
    "court": "佐賀地方裁判所",
    "date": "2023-09-15",
    "number": "令和5年（わ）第44号"
   },
   "why": "前もってナイフを用意していて、2人の命を奪った結果はきわめて重いとしました。一方で、父の虐待がなければ事件は起きなかったとして、同情すべき点を認めました。遺族が軽い刑を望んでいることなども考えに入れ、求刑より軽い刑にしました。",
   "final": "二審と最高裁も認め、2024年8月に確定",
   "after": "2022年4月から、事件の時に18歳か19歳だった人は「特定少年」と呼ばれ、20歳以上の人とほとんど同じ刑を科せるようになりました。",
   "afterTitle": "18歳と19歳に対する刑"
  },
  {
   "id": "02",
   "title": "理事長の横領",
   "headline": "保育園の理事長が、園のお金2億5100万円を、自分の口座などに移した。",
   "charge": "業務上横領",
   "chargeNote": "仕事で預かっている物を自分の物にする罪",
   "lawRange": "10年以下の懲役。複数の罪をまとめて裁くと上限は15年になる",
   "facts": [
    {
     "text": "理事長は会計の責任者でもあった。お金を移した回数は7回だった。",
     "direction": "heavier"
    },
    {
     "text": "理事長は、マッチングアプリで知り合った相手にだまされて、園のお金に手を付けた。",
     "direction": "notCounted",
     "courtNote": "だまされていたとしても、同情できる動機ではないとした"
    },
    {
     "text": "2600万円を支払い、残りも分割で返す約束で示談が成立した。園の法人も、刑を軽くするよう求めた。",
     "direction": "lighter"
    }
   ],
   "answer": {
    "kind": "prison",
    "months": 48,
    "probationYears": null,
    "display": "懲役4年"
   },
   "prosecutorRequest": "懲役7年6か月",
   "court": "名古屋地裁",
   "year": 2024,
   "instance": "一審",
   "source": {
    "type": "court",
    "url": "https://www.courts.go.jp/assets/hanrei/hanrei-pdf-93012.pdf"
   },
   "checks": {
    "facts": "ai",
    "human": null,
    "finality": null
   },
   "record": {
    "court": "名古屋地方裁判所",
    "date": "2024-04-23",
    "number": "令和5年（わ）第2082号"
   },
   "why": "だまされて手を付けたとしても、同情できる動機ではないとしました。会計の責任者の立場を使い、7回にわたって2億5100万円を移したことを重く見ました。一方で、示談が成立し、園の法人が寛大な処分を求めたことも考えに入れ、求刑より軽い刑にしました。"
  },
  {
   "id": "79",
   "title": "12歳の長男の殺害",
   "headline": "父が、12歳の長男の胸を包丁で刺して殺害した。",
   "charge": "殺人",
   "chargeNote": "殺意をもって人を死亡させる罪",
   "lawRange": "死刑、無期懲役、5年以上の懲役。事情によって減らせる",
   "facts": [
    {
     "text": "長男は中学受験を控えていた。父は勉強を教える時に、刃物を見せて脅していた。",
     "direction": "heavier"
    },
    {
     "text": "父は刺したあと、すぐに長男を病院へ運んだ。計画した犯行ではなかった。",
     "direction": "lighter"
    },
    {
     "text": "父は「包丁が偶然刺さった」と主張した。",
     "direction": "notCounted",
     "courtNote": "強い力で刺したとして、殺意を認めた"
    }
   ],
   "answer": {
    "kind": "prison",
    "months": 156,
    "probationYears": null,
    "display": "懲役13年"
   },
   "prosecutorRequest": "懲役16年",
   "court": "名古屋地方裁判所",
   "year": 2019,
   "instance": "一審",
   "source": {
    "type": "court",
    "url": "https://www.courts.go.jp/assets/hanrei/hanrei-pdf-89062.pdf",
    "known": "名古屋小6受験殺人事件",
    "wiki": "名古屋小6受験殺人事件"
   },
   "checks": {
    "facts": "ai",
    "human": null,
    "finality": null
   },
   "record": {
    "court": "名古屋地方裁判所",
    "date": "2019-07-19",
    "number": "平成28年（わ）第2573号"
   },
   "why": "子を守る立場の父が命を奪った、身勝手な犯行だとしました。刃物で脅す教え方が、だんだんひどくなっていたことも重く見ました。一方で、突然の犯行で、すぐに病院へ運んだことなどを考えに入れ、求刑より軽い刑にしました。",
   "final": "二審と最高裁も認め、2020年6月に確定",
   "help": "child"
  },
  {
   "id": "90",
   "title": "病棟での殺人",
   "headline": "入院中の男が、同じ病棟に入院していた人の首を絞めて殺害した。",
   "charge": "殺人",
   "chargeNote": "殺意をもって人を死亡させる罪",
   "lawRange": "死刑、無期懲役、5年以上の懲役。事情によって減らせる",
   "facts": [
    {
     "text": "男は約7か月前にも、別の病院で入院患者を殺害していた。その時は、病気のために責任を問えないとされ、罰を受けなかった。",
     "direction": "unknown"
    },
    {
     "text": "男は、自分をキリストだと信じる病気だった。今回も、行動を抑える力がかなり弱っていた。",
     "direction": "lighter"
    },
    {
     "text": "男は、病院から出たくて殺したと話した。裁判でも反省せず、殺してよかったと述べた。",
     "direction": "heavier"
    }
   ],
   "answer": {
    "kind": "prison",
    "months": 120,
    "probationYears": null,
    "display": "懲役10年"
   },
   "prosecutorRequest": "懲役20年",
   "court": "横浜地方裁判所",
   "year": 2012,
   "instance": "一審",
   "source": {
    "type": "court",
    "url": "https://www.courts.go.jp/assets/hanrei/hanrei-pdf-82832.pdf"
   },
   "checks": {
    "facts": "ai",
    "human": null,
    "finality": null
   },
   "record": {
    "court": "横浜地方裁判所",
    "date": "2012-10-26",
    "number": "平成24年（わ）第280号"
   },
   "why": "病院から出るために人を殺すという動機は身勝手で、計画的で冷酷だったとしました。ただ、動機の主な部分は病気による妄想の影響だとして、責める程度は減らすべきだとしました。行動を抑える力がかなり弱っていた時は、法律で必ず刑を減らします。裁判所は、減らしたあとに選べる一番長い刑にしました。"
  },
  {
   "id": "29",
   "title": "隣の家への騒音",
   "headline": "被告人が、隣の家に向けて約1年半、ラジオや目覚まし時計を大きな音で鳴らし続け、住人を病気にさせた。",
   "charge": "傷害",
   "chargeNote": "人にけがをさせたり、病気にさせたりする罪",
   "lawRange": "当時の傷害は、10年以下の懲役か、30万円以下の罰金など",
   "facts": [
    {
     "text": "被告人と隣の家の住人は、前からもめていた。",
     "direction": "unknown"
    },
    {
     "text": "被告人は、名誉毀損で住人に訴えられて逮捕されたことを恨み、嫌がらせで音を鳴らしていた。",
     "direction": "heavier"
    },
    {
     "text": "住人には頭痛、不眠、耳鳴りが続いている。治る見込みは分からない。",
     "direction": "heavier"
    }
   ],
   "answer": {
    "kind": "prison",
    "months": 12,
    "probationYears": null,
    "display": "懲役1年"
   },
   "prosecutorRequest": "懲役2年",
   "court": "奈良地裁",
   "year": 2004,
   "instance": "一審",
   "source": {
    "type": "court",
    "url": "https://www.courts.go.jp/assets/hanrei/hanrei-pdf-7365.pdf"
   },
   "checks": {
    "facts": "ai",
    "human": null,
    "finality": null
   },
   "record": {
    "court": "奈良地方裁判所",
    "date": "2004-04-09",
    "number": "平成15年（わ）第570号"
   },
   "why": "嫌がらせが目的で、警察に警告されたあとも続け、反省の態度もないとしました。前科がないこと、家族が監督を約束していることなども考えに入れたうえで、刑務所に入る刑にしました。"
  },
  {
   "id": "11",
   "title": "酒と薬を飲んだ運転",
   "headline": "酒と薬を飲んだ被告人が、車で33歳の人をはねて死なせた。",
   "charge": "危険運転致死",
   "chargeNote": "酒や薬の影響で正常な運転が難しい状態で車を走らせ、人を死亡させる罪",
   "lawRange": "1年以上20年以下の懲役",
   "facts": [
    {
     "text": "睡眠の薬の一つを、医師に指示された量の3倍飲んでいた。",
     "direction": "heavier"
    },
    {
     "text": "事故の直前に民家にぶつかったが、そのまま運転を続けた。",
     "direction": "heavier"
    },
    {
     "text": "保険で賠償金が支払われる見込みがある。夫は、今後も支えると述べた。",
     "direction": "lighter"
    }
   ],
   "answer": {
    "kind": "prison",
    "months": 84,
    "probationYears": null,
    "display": "懲役7年"
   },
   "prosecutorRequest": "懲役8年",
   "court": "函館地裁",
   "year": 2015,
   "instance": "一審",
   "source": {
    "type": "court",
    "url": "https://www.courts.go.jp/assets/hanrei/hanrei-pdf-85186.pdf"
   },
   "checks": {
    "facts": "ai",
    "human": null,
    "finality": null
   },
   "record": {
    "court": "函館地方裁判所",
    "date": "2015-06-19",
    "number": "平成27年（わ）第16号"
   },
   "why": "酒と複数の薬の影響が強く、民家にぶつかったあとも運転を続けたことを重く見ました。遺族の処罰感情も、きわめて厳しいものでした。保険で賠償される見込みと、反省の態度は、刑を軽くする方に考えました。"
  },
  {
   "id": "93",
   "title": "兄の妻への襲撃",
   "headline": "男が、兄の店で、26歳の兄の妻の腹を包丁で刺し、大けがをさせた。",
   "charge": "殺人未遂",
   "chargeNote": "殺意をもって人を死亡させようとしたが、死亡しなかった場合の罪",
   "lawRange": "死刑、無期懲役、5年以上の懲役の範囲から減らせる",
   "facts": [
    {
     "text": "男は、兄の店で働きながら、住まわせてもらっていた。兄の妻に、冷たくされていると感じていた。",
     "direction": "unknown"
    },
    {
     "text": "出て行く時に兄がくれると約束したお金に、妻が反対した。男は妻を殴り、妻が通報しようとしたところを刺した。",
     "direction": "heavier"
    },
    {
     "text": "男は前に何度も刑務所に入っていた。その多くは、暴力の罪だった。",
     "direction": "heavier"
    }
   ],
   "answer": {
    "kind": "prison",
    "months": 96,
    "probationYears": null,
    "display": "懲役8年"
   },
   "prosecutorRequest": "懲役10年",
   "court": "静岡地方裁判所沼津支部",
   "year": 2010,
   "instance": "一審",
   "source": {
    "type": "court",
    "url": "https://www.courts.go.jp/assets/hanrei/hanrei-pdf-80098.pdf"
   },
   "checks": {
    "facts": "ai",
    "human": null,
    "finality": null
   },
   "record": {
    "court": "静岡地方裁判所沼津支部",
    "date": "2010-03-17",
    "number": "平成21年（わ）第544号"
   },
   "why": "通報しようとした無防備な人を、刃のほとんどが入るほどの力で刺した危険な犯行だとしました。女性の態度に、思いやりが足りないと思われる点はあっても、許される理由にはならないとしました。暴力の罪で何度も服役していたことも重く見ました。一方で、反省の言葉を述べたことなどから、求刑はやや厳しいとしました。"
  },
  {
   "id": "95",
   "title": "訪問販売員の強盗",
   "headline": "訪問販売の男が、83歳の女性の家に押し入り、工具で頭を殴って、現金5万5000円などを奪った。",
   "charge": "強盗致傷",
   "chargeNote": "暴力や脅しで物を奪い、人にけがをさせる罪",
   "lawRange": "当時は、無期懲役、または7年以上の懲役",
   "facts": [
    {
     "text": "男は、訪問販売がうまくいかず、収入が大きく減っていた。",
     "direction": "notCounted",
     "courtNote": "自分勝手な動機だとした"
    },
    {
     "text": "男は、お金を奪ったあと、逃げようとする女性を、倒れ込むまで殴り続けた。",
     "direction": "heavier"
    },
    {
     "text": "前から計画していたのではなく、販売を断られて、急に決めた。罰金のほかに、前科はなかった。",
     "direction": "lighter"
    }
   ],
   "answer": {
    "kind": "prison",
    "months": 96,
    "probationYears": null,
    "display": "懲役8年"
   },
   "prosecutorRequest": "懲役15年",
   "court": "広島地方裁判所",
   "year": 2005,
   "instance": "一審",
   "source": {
    "type": "court",
    "url": "https://www.courts.go.jp/assets/hanrei/hanrei-pdf-7933.pdf"
   },
   "checks": {
    "facts": "ai",
    "human": null,
    "finality": null
   },
   "record": {
    "court": "広島地方裁判所",
    "date": "2005-02-02",
    "number": "平成16年（わ）第334号"
   },
   "why": "抵抗する力の弱いお年寄りをねらい、逃げようとする人を倒れ込むまで殴ったことを重く見ました。弁償や謝罪の手当てもされていませんでした。一方で、計画的とまでは言えないこと、大きな前科がないこと、盗んだ物を捨てた場所を教えたことなどを考えに入れ、求刑より大幅に軽い刑にしました。"
  },
  {
   "id": "20",
   "title": "隣の工場主の殺害",
   "headline": "被告人が、昼間の路上で、隣で工場を営む48歳の男性を、包丁2本で何十か所も刺して殺害した。",
   "charge": "殺人など",
   "chargeNote": "殺意をもって人を死亡させる罪",
   "lawRange": "当時の殺人は、死刑、無期懲役、3年以上の懲役。事情によって減らせる",
   "facts": [
    {
     "text": "この男性は、被告人の家の敷地に部品などのごみを捨て、車庫の前に何度も車を止めていた。騒音もあった。",
     "direction": "notCounted",
     "courtNote": "嫌がらせがあっても、殺されてよい理由にはならないとした"
    },
    {
     "text": "被告人は、逃げる男性を追いかけて刺し続けた。",
     "direction": "heavier"
    },
    {
     "text": "被告人は精神の不調で、善悪を判断したり、行動を抑えたりする力がかなり弱っていた。",
     "direction": "lighter"
    }
   ],
   "answer": {
    "kind": "prison",
    "months": 96,
    "probationYears": null,
    "display": "懲役8年"
   },
   "prosecutorRequest": "不明",
   "court": "さいたま地裁",
   "year": 2003,
   "instance": "一審",
   "source": {
    "type": "court",
    "url": "https://www.courts.go.jp/assets/hanrei/hanrei-pdf-6074.pdf"
   },
   "checks": {
    "facts": "ai",
    "human": null,
    "finality": null
   },
   "record": {
    "court": "さいたま地方裁判所",
    "date": "2003-02-06",
    "number": "平成13年（わ）第1790号"
   },
   "why": "嫌がらせがあっても、殺されてよい理由にはならないとしました。逃げる相手を追いかけて、何十か所も刺したことを重く見ました。一方で、事件の時、善悪を判断する力や行動を抑える力がかなり弱っていたと認めました。この場合は、法律で必ず刑を減らすことになっています。"
  },
  {
   "id": "113",
   "title": "入浴中の4歳の女の子",
   "headline": "男が、交際相手の4歳の娘を風呂に入れている時、4分以上目を離し、女の子はおぼれて死亡した。",
   "charge": "重過失致死、恐喝など",
   "chargeNote": "ひどい不注意で人を死なせる罪と、人をおどしてお金を取る罪",
   "lawRange": "重過失致死は5年以下の懲役か禁錮、または100万円以下の罰金。恐喝は10年以下の懲役",
   "facts": [
    {
     "text": "女の子は朝から熱があり、自分で歩けないほどぐったりしていた。男はそれを知っていた。",
     "direction": "heavier"
    },
    {
     "text": "目を離している間、男は風呂場で、すね毛の手入れと髪を洗うことをしていた。前の日には、女の子の頭を殴っていた。",
     "direction": "heavier"
    },
    {
     "text": "男は、事件のことでネットに悪口を書いた知人を脅した。その交際相手に借金までさせて、46万円を取った。",
     "direction": "heavier"
    }
   ],
   "answer": {
    "kind": "prison",
    "months": 30,
    "probationYears": null,
    "display": "懲役2年6か月"
   },
   "prosecutorRequest": "懲役3年6か月",
   "court": "鹿児島地方裁判所",
   "year": 2025,
   "instance": "一審",
   "source": {
    "type": "court",
    "url": "https://www.courts.go.jp/assets/hanrei/hanrei-pdf-93984.pdf"
   },
   "checks": {
    "facts": "ai",
    "human": null,
    "finality": null
   },
   "record": {
    "court": "鹿児島地方裁判所",
    "date": "2025-03-13",
    "number": "令和4年（わ）第17号"
   },
   "why": "少し目を離しただけの不幸な事故とは、全く違うとしました。女の子の具合が悪いと知りながら長い時間風呂に入れ、すぐそばで顔が水につかっているのに気づきませんでした。不注意の程度は、同じ罪の中でも非常に重いとしました。反省も見られないとしました。",
   "help": "child"
  },
  {
   "id": "98",
   "title": "43人が暮らす建物への放火",
   "headline": "入居者が、43人が暮らす建物の自分の部屋で、布団に火をつけた。",
   "charge": "現住建造物等放火未遂",
   "chargeNote": "人が住んでいる建物に火をつけようとした罪",
   "lawRange": "死刑、無期懲役、5年以上の懲役の範囲から減らせる",
   "facts": [
    {
     "text": "建物には、お年寄りや障害のある人が多く、すぐに逃げるのは難しかった。",
     "direction": "heavier"
    },
    {
     "text": "入居者は、ここでの生活が不満で、騒ぎを起こして刑務所に入りたいと考えていた。",
     "direction": "unknown"
    },
    {
     "text": "入居者には軽い知的障害があり、事の重大さが分かりにくかった。火は、消防隊が消した。",
     "direction": "lighter"
    }
   ],
   "answer": {
    "kind": "prison",
    "months": 48,
    "probationYears": null,
    "display": "懲役4年"
   },
   "prosecutorRequest": "懲役5年",
   "court": "札幌地方裁判所",
   "year": 2018,
   "instance": "一審",
   "source": {
    "type": "court",
    "url": "https://www.courts.go.jp/assets/hanrei/hanrei-pdf-87843.pdf"
   },
   "checks": {
    "facts": "ai",
    "human": null,
    "finality": null
   },
   "record": {
    "court": "札幌地方裁判所",
    "date": "2018-06-01",
    "number": "平成30年（わ）第103号"
   },
   "why": "逃げるのが難しい人たちが大勢いる所で火をつけた、危険な犯行だとしました。建物から出て行きたいという動機は身勝手だとしました。知的障害の影響は無視できないとしましたが、責任が大きく下がるとは言えないとして、同じような事件の中では中くらいの重さだと考えました。"
  },
  {
   "id": "99",
   "title": "うその投資家グループ",
   "headline": "男が、国際的な投資家グループの代表だとうそをつき、47人から8900万円をだまし取った。",
   "charge": "詐欺",
   "chargeNote": "人をだましてお金を受け取る罪",
   "lawRange": "詐欺は10年以下の懲役。複数の罪をまとめて裁くと、上限は15年になる",
   "facts": [
    {
     "text": "男は、水と油を混ぜた新しい燃料の会社を作ると説明した。燃料は完成しておらず、投資家グループもなかった。",
     "direction": "heavier"
    },
    {
     "text": "同じやり方で集めたお金は、1400人以上から27億円を超えていた。",
     "direction": "heavier"
    },
    {
     "text": "男は、会社ができない理由を「石油会社から圧力がかかるから」などと説明し、出資者を待たせていた。",
     "direction": "unknown"
    }
   ],
   "answer": {
    "kind": "prison",
    "months": 48,
    "probationYears": null,
    "display": "懲役4年"
   },
   "prosecutorRequest": "懲役5年",
   "court": "前橋地方裁判所",
   "year": 2003,
   "instance": "一審",
   "source": {
    "type": "court",
    "url": "https://www.courts.go.jp/assets/hanrei/hanrei-pdf-6313.pdf"
   },
   "checks": {
    "facts": "ai",
    "human": null,
    "finality": null
   },
   "record": {
    "court": "前橋地方裁判所",
    "date": "2003-06-30",
    "number": "平成12年（わ）第97号"
   },
   "why": "大規模で計画的な、とても巧妙なやり方だったとしました。もっともらしい説明で会社の設立を先に延ばし、次々と新しい出資者を集めていました。起訴された分だけでも8900万円の被害があり、結果は重いとしました。"
  },
  {
   "id": "75",
   "title": "赤信号の交差点での事故",
   "headline": "男2人が、車2台で競うように走り、赤信号の交差点に入って、別の車に衝突した。4人が死亡し、1人が大けがをした。",
   "charge": "危険運転致死傷、道路交通法違反",
   "chargeNote": "酒の影響などで正常な運転が難しい状態や、ほかの車を妨害する運転などで、人を死なせたり、けがをさせたりする罪",
   "lawRange": "危険運転致死は、1年以上20年以下の懲役。酒気帯び運転の罪と合わせて、上限は23年",
   "facts": [
    {
     "text": "2人は、酒を飲みに行く途中だった。信号は約32秒前から赤で、車は時速100キロを超えていた。",
     "direction": "heavier"
    },
    {
     "text": "1人は、道路に投げ出された人をひいたあと、助けずに逃げた。",
     "direction": "heavier"
    },
    {
     "text": "2人は、赤信号に気づかなかったと話した。",
     "direction": "notCounted",
     "courtNote": "見落としたとは考えられず、無視したと認めた"
    }
   ],
   "answer": {
    "kind": "prison",
    "months": 276,
    "probationYears": null,
    "display": "懲役23年（2人とも、同じ刑）"
   },
   "prosecutorRequest": "懲役23年",
   "court": "札幌地方裁判所",
   "year": 2016,
   "instance": "一審",
   "source": {
    "type": "court",
    "url": "https://www.courts.go.jp/assets/hanrei/hanrei-pdf-86302.pdf",
    "known": "砂川市一家5人死傷事故",
    "wiki": "砂川市一家5人死傷事故",
    "show": true
   },
   "checks": {
    "facts": "ai",
    "human": null,
    "finality": null
   },
   "record": {
    "court": "札幌地方裁判所",
    "date": "2016-11-10",
    "number": "平成27年（わ）第532号"
   },
   "why": "必要もないのに高速で競い、赤信号を無視した、交通ルールをまるで無視した運転だとしました。4人が亡くなった結果はとても重く、2人とも本当に反省しているとは言えないとしました。そのため、法律で選べる上限の刑がふさわしいとしました。",
   "final": "二審と最高裁も認め、2018年までに2人とも確定"
  },
  {
   "id": "97",
   "title": "走る車からの転落",
   "headline": "中学校の教師が、女の子を手錠でつないで車に閉じ込めた。女の子は高速道路で車から飛び降り、別の車にひかれて死亡した。",
   "charge": "監禁致死、強盗",
   "chargeNote": "人を閉じ込めて、その結果死亡させる罪と、暴力や脅しで物を奪う罪",
   "lawRange": "当時の監禁致死は、2年以上15年以下の懲役。強盗は、5年以上15年以下の懲役",
   "facts": [
    {
     "text": "教師は、電話で知り合った女の子に催涙スプレーをかけ、手錠をかけていた。性的な目的だった。",
     "direction": "heavier"
    },
    {
     "text": "教師は、前の月にも、別の16歳の女の子に同じことをして、約3万円を奪っていた。",
     "direction": "heavier"
    },
    {
     "text": "教師は、学級の運営に自信を失い、「心因反応」と診断されて、仕事を休んでいた。",
     "direction": "unknown"
    }
   ],
   "answer": {
    "kind": "prison",
    "months": 72,
    "probationYears": null,
    "display": "懲役6年"
   },
   "prosecutorRequest": "不明",
   "court": "神戸地方裁判所",
   "year": 2002,
   "instance": "一審",
   "source": {
    "type": "court",
    "url": "https://www.courts.go.jp/assets/hanrei/hanrei-pdf-7231.pdf"
   },
   "checks": {
    "facts": "ai",
    "human": null,
    "finality": null
   },
   "record": {
    "court": "神戸地方裁判所",
    "date": "2002-03-25",
    "number": "平成13年（わ）第1009号"
   },
   "why": "教師は長い間、見知らぬ女性と会うことを繰り返すうちに、欲望をふくらませたとしました。そして、前もって催涙スプレーと手錠を用意し、2つの事件を起こしたとしました。女の子が走る車から飛び降りたのは、怖さのためだったと認めています。求刑は判決文に書かれていません。",
   "help": "sexual"
  },
  {
   "id": "100",
   "title": "農協の貯金の無断解約",
   "headline": "農協の職員が、組合員の定期貯金を勝手に解約し、現金約5270万円を盗んだ。",
   "charge": "窃盗、私電磁的記録不正作出など",
   "chargeNote": "人の物を盗む罪と、うその電子データを作る罪",
   "lawRange": "窃盗は10年以下の懲役か、50万円以下の罰金。複数の罪をまとめて裁くと、懲役の上限は15年になる",
   "facts": [
    {
     "text": "職員は、約2年の間に30回、口座の管理ができていなさそうなお年寄りをねらって解約した。",
     "direction": "heavier"
    },
    {
     "text": "お金は、美容、高級ブランド品、旅行などに使った。交際相手のためにも使った。",
     "direction": "heavier"
    },
    {
     "text": "親族の助けも受けて、約1833万円を弁償した。前科はなく、母が監督すると約束した。",
     "direction": "lighter"
    }
   ],
   "answer": {
    "kind": "prison",
    "months": 54,
    "probationYears": null,
    "display": "懲役4年6か月"
   },
   "prosecutorRequest": "懲役6年",
   "court": "釧路地方裁判所帯広支部",
   "year": 2025,
   "instance": "一審",
   "source": {
    "type": "court",
    "url": "https://www.courts.go.jp/assets/hanrei/hanrei-pdf-93906.pdf"
   },
   "checks": {
    "facts": "ai",
    "human": null,
    "finality": null
   },
   "record": {
    "court": "釧路地方裁判所帯広支部",
    "date": "2025-02-25",
    "number": "令和6年（わ）第45号"
   },
   "why": "仕事の立場を悪用し、お年寄りの口座をねらって、書類も偽造した悪質なやり方だとしました。約2年間で30回も解約し、お金を自分や交際相手のために使ったことに、同情できる点は全くないとしました。約1833万円を弁償したことや、反省していることも考えに入れ、求刑より軽い刑にしました。"
  },
  {
   "id": "61",
   "title": "9年2か月の監禁",
   "headline": "男が、9歳の女の子を連れ去り、約9年2か月の間、自分の部屋に閉じ込めた。",
   "charge": "未成年者略取、逮捕監禁致傷、窃盗",
   "chargeNote": "子どもを無理に連れ去る罪、人を閉じ込めてけがをさせる罪、物を盗む罪",
   "lawRange": "当時の逮捕監禁致傷は、10年以下の懲役。ほかの罪と合わせて、上限は15年",
   "facts": [
    {
     "text": "女の子は、見つかった時、19歳になっていた。",
     "direction": "heavier"
    },
    {
     "text": "当時の法律では、閉じ込めてけがをさせた罪の上限は、懲役10年だった。",
     "direction": "unknown"
    },
    {
     "text": "男は、女の子に着せる服を、店で盗んだ罪にも問われた。",
     "direction": "unknown"
    }
   ],
   "answer": {
    "kind": "prison",
    "months": 168,
    "probationYears": null,
    "display": "懲役14年（一審は懲役14年、二審は懲役11年。最高裁が一審の刑に戻した）"
   },
   "prosecutorRequest": "懲役15年",
   "court": "最高裁判所",
   "year": 2003,
   "instance": "最高裁",
   "source": {
    "type": "court",
    "url": "https://www.courts.go.jp/assets/hanrei/hanrei-pdf-50069.pdf",
    "known": "新潟少女監禁事件",
    "wiki": "新潟少女監禁事件",
    "show": true
   },
   "checks": {
    "facts": "ai",
    "human": null,
    "finality": null
   },
   "record": {
    "court": "最高裁判所",
    "date": "2003-07-10",
    "number": "平成15年（あ）第60号"
   },
   "why": "閉じ込めてけがをさせた罪の上限は懲役10年でしたが、服を盗んだ罪と合わせると、上限は15年になります。二審は、1つの罪を上限より重く評価することはできないとして、懲役11年にしました。最高裁は、全部の罪をまとめて刑を決めてよいとして、一審の懲役14年に戻しました。",
   "final": "最高裁の判断で確定",
   "requestSource": "Wikipedia"
  },
  {
   "id": "47",
   "title": "10歳の娘の死亡",
   "headline": "父が、10歳の娘に食事を与えず、冷水を浴びせるなどして、死なせた。",
   "charge": "傷害致死など",
   "chargeNote": "人にけがをさせ、その結果死亡させる罪。殺すつもりがなかった場合",
   "lawRange": "3年以上20年以下の懲役。事情によって減らせる",
   "facts": [
    {
     "text": "虐待は、約1年2か月にわたって続いた。",
     "direction": "heavier"
    },
    {
     "text": "父は娘に、「暴力はうそだった」という書面を書かせた。児童相談所の職員には、威圧的な態度を取った。",
     "direction": "heavier"
    },
    {
     "text": "父は裁判で、反省の言葉を述べた。ただし、暴行の多くを否定した。",
     "direction": "notCounted",
     "courtNote": "本当に反省しているとは認めなかった"
    }
   ],
   "answer": {
    "kind": "prison",
    "months": 192,
    "probationYears": null,
    "display": "懲役16年"
   },
   "prosecutorRequest": "懲役18年",
   "court": "千葉地裁",
   "year": 2020,
   "instance": "一審",
   "source": {
    "type": "court",
    "url": "https://www.courts.go.jp/assets/hanrei/hanrei-pdf-89455.pdf",
    "known": "野田小4女児虐待事件",
    "wiki": "野田小4女児虐待事件"
   },
   "checks": {
    "facts": "ai",
    "human": null,
    "finality": null
   },
   "record": {
    "court": "千葉地方裁判所",
    "date": "2020-03-19",
    "number": "平成31年（わ）第243号"
   },
   "requestSource": "https://ja.wikipedia.org/wiki/野田小4女児虐待事件",
   "why": "食事や眠りを奪う虐待を長く続け、児童相談所などの助けを遠ざけたことを重く見ました。責任を娘や妻に押し付けていて、本当に反省しているとは認めませんでした。1人が亡くなった傷害致死の中で、最も重い部類に入るとしました。",
   "help": "child",
   "final": "二審も懲役16年。2021年3月に確定"
  },
  {
   "id": "08",
   "title": "夫を殺害した妻",
   "headline": "妻が、76歳の夫の首を絞めて殺害した。",
   "charge": "殺人",
   "chargeNote": "殺意をもって人を死亡させる罪",
   "lawRange": "死刑、無期懲役、5年以上の懲役。事情によって減らせる",
   "facts": [
    {
     "text": "夫は認知症だった。妻は左半身にまひがあるなか、夫を介護していた。家族の協力も十分ではなかった。",
     "direction": "lighter"
    },
    {
     "text": "夫が苦しいと訴えて抵抗しても、妻は首を絞め続けた。",
     "direction": "heavier"
    },
    {
     "text": "妻は周囲に助けを求めず、ほかの方法を十分に探さなかった。",
     "direction": "heavier"
    }
   ],
   "answer": {
    "kind": "prison",
    "months": 30,
    "probationYears": null,
    "display": "懲役2年6か月"
   },
   "prosecutorRequest": "懲役6年",
   "court": "大津地裁",
   "year": 2025,
   "instance": "一審",
   "source": {
    "type": "court",
    "url": "https://www.courts.go.jp/assets/hanrei/hanrei-pdf-95341.pdf"
   },
   "checks": {
    "facts": "ai",
    "human": null,
    "finality": null
   },
   "record": {
    "court": "大津地方裁判所",
    "date": "2025-12-11",
    "number": "令和7年（わ）第249号"
   },
   "why": "夫が抵抗しても続けたほど殺意が強く、助けを求めるなどの方法も十分に探さなかったとしました。一方で、自分にもまひがあるなかで重い介護を担い、夫の認知症が急に悪化して追い詰められていたことを考えに入れました。そのため、下限の5年より軽い刑にしましたが、執行猶予は付けませんでした。",
   "help": "care"
  },
  {
   "id": "105",
   "title": "税務署長の賄賂",
   "headline": "税務署長が、会社の税務調査で便宜を図ったお礼として、50万円を受け取った。",
   "charge": "収賄",
   "chargeNote": "公務員が、仕事に関係するお金や物を受け取る罪",
   "lawRange": "5年以下の懲役",
   "facts": [
    {
     "text": "署長は、調査の情報を教えると約束した。会社の住所を自分の税務署の担当地域に移す方法も教えた。",
     "direction": "heavier"
    },
    {
     "text": "署長は、退職したあとに、この会社の顧問税理士になれると期待していた。",
     "direction": "unknown"
    },
    {
     "text": "会社は、税金をごまかしているのが見つかることを恐れて、署長を頼っていた。",
     "direction": "heavier"
    }
   ],
   "answer": {
    "kind": "prison",
    "months": 10,
    "probationYears": null,
    "display": "懲役10か月（ほかに、50万円の追徴）"
   },
   "prosecutorRequest": "懲役1年6か月",
   "court": "大阪地方裁判所",
   "year": 2002,
   "instance": "一審",
   "source": {
    "type": "court",
    "url": "https://www.courts.go.jp/assets/hanrei/hanrei-pdf-6659.pdf"
   },
   "checks": {
    "facts": "ai",
    "human": null,
    "finality": null
   },
   "record": {
    "court": "大阪地方裁判所",
    "date": "2002-04-25",
    "number": "平成13年（わ）第7465号"
   },
   "why": "税務署長は強い権限を持つので、ほかの公務員よりも、清く正しくあることが強く求められるとしました。調べる相手の会社と不透明な付き合いを続け、税金の公平さへの信頼を傷つけたことを重く見ました。50万円の追徴も命じました。"
  },
  {
   "id": "118",
   "title": "深夜の車の競走",
   "headline": "男が、友人の車と競走していて、その前に割り込んだ。友人の車が事故を起こし、乗っていた20歳の人が死亡した。",
   "charge": "危険運転致死傷、酒気帯び運転",
   "chargeNote": "酒の影響などで正常な運転が難しい状態や、ほかの車を妨害する運転などで、人を死なせたり、けがをさせたりする罪",
   "lawRange": "当時の危険運転致死は、1年以上15年以下の懲役",
   "facts": [
    {
     "text": "競走に誘ったのは男だった。酒を飲んでいて、時速約80キロを超えていた。",
     "direction": "heavier"
    },
    {
     "text": "亡くなった人は助手席で眠っていて、競走のことを何も知らなかった。",
     "direction": "heavier"
    },
    {
     "text": "亡くなった人は、男の幼なじみだった。その夜は一緒に酒を飲み、運転する人も飲んでいたと知って乗っていた。",
     "direction": "notCounted",
     "courtNote": "亡くなった人にも、一定の落ち度があるとした"
    }
   ],
   "answer": {
    "kind": "prison",
    "months": 42,
    "probationYears": null,
    "display": "懲役3年6か月"
   },
   "prosecutorRequest": "懲役6年",
   "court": "神戸地方裁判所姫路支部",
   "year": 2003,
   "instance": "一審",
   "source": {
    "type": "court",
    "url": "https://www.courts.go.jp/assets/hanrei/hanrei-pdf-7044.pdf"
   },
   "checks": {
    "facts": "ai",
    "human": null,
    "finality": null
   },
   "record": {
    "court": "神戸地方裁判所姫路支部",
    "date": "2003-02-19",
    "number": "平成14年（わ）第593号"
   },
   "why": "公共の道路で競走をして、友人を驚かせようと割り込んだ、自己中心的で危険な運転だとしました。眠っている間に命を奪われた無念さを重く見ました。一方で、酒を飲んだ人の車だと知って乗ったことには、一定の落ち度があるとしました。若くて前科がないことや、保険で弁償される見込みがあることも考えに入れました。"
  },
  {
   "id": "108",
   "title": "ダイナマイトの時限爆弾",
   "headline": "工事現場で爆破の仕事をしていた男が、時限爆弾を作って3か所に仕掛け、2か所で爆発させた。",
   "charge": "爆発物取締罰則違反",
   "chargeNote": "人や物を傷つける目的で、爆発物を作ったり、使ったりする罪",
   "lawRange": "爆発物を使う罪は、死刑、無期懲役、7年以上の懲役",
   "facts": [
    {
     "text": "男は、パチンコ店なら人を怖がらせることができると考えた。会社の物置にあったダイナマイトを使った。",
     "direction": "heavier"
    },
    {
     "text": "男は、爆発させることに快感を覚えていた。工事現場ではない所でも、爆発させてみたかったと話した。",
     "direction": "heavier"
    },
    {
     "text": "男には多くの借金があった。爆発のあと、警察に電話をかけ、次の爆破を予告してお金を要求した。",
     "direction": "heavier"
    }
   ],
   "answer": {
    "kind": "prison",
    "months": 120,
    "probationYears": null,
    "display": "懲役10年"
   },
   "prosecutorRequest": "懲役12年",
   "court": "仙台地方裁判所",
   "year": 2004,
   "instance": "一審",
   "source": {
    "type": "court",
    "url": "https://www.courts.go.jp/assets/hanrei/hanrei-pdf-8373.pdf"
   },
   "checks": {
    "facts": "ai",
    "human": null,
    "finality": null
   },
   "record": {
    "court": "仙台地方裁判所",
    "date": "2004-06-03",
    "number": "平成15年（わ）第751号"
   },
   "why": "爆発させて借金の重い気持ちを晴らしたい、人を怖がらせてお金を取りたいという動機に、同情できる点は全くないとしました。男は裁判で「お金が目的ではない」と話しましたが、警察への電話でお金を要求していたことなどから、信用できないとしました。"
  },
  {
   "id": "27",
   "title": "母への暴行",
   "headline": "被告人が、78歳の母の背中を何度も蹴って死なせた。",
   "charge": "傷害致死",
   "chargeNote": "人にけがをさせ、その結果死亡させる罪。殺すつもりがなかった場合",
   "lawRange": "3年以上20年以下の懲役",
   "facts": [
    {
     "text": "母の肋骨は何本も折れ、肺も傷ついていた。",
     "direction": "heavier"
    },
    {
     "text": "母は、救急車を呼ばないように強く言った。被告人は1日以上たってから、救急に電話した。",
     "direction": "lighter"
    },
    {
     "text": "被告人の弟2人は、どちらも処罰を望んでいない。",
     "direction": "lighter"
    }
   ],
   "answer": {
    "kind": "prison",
    "months": 48,
    "probationYears": null,
    "display": "懲役4年"
   },
   "prosecutorRequest": "懲役6年",
   "court": "札幌地裁",
   "year": 2024,
   "instance": "一審",
   "source": {
    "type": "court",
    "url": "https://www.courts.go.jp/assets/hanrei/hanrei-pdf-92907.pdf"
   },
   "checks": {
    "facts": "ai",
    "human": null,
    "finality": null
   },
   "record": {
    "court": "札幌地方裁判所",
    "date": "2024-03-15",
    "number": "令和5年（わ）第768号"
   },
   "why": "高齢の母を何度も蹴り、動機は身勝手で、同情できる点がないとしました。一方で、後悔していること、弟2人が処罰を望んでいないこと、母を気遣っていた面もあることから、求刑より軽い刑にしました。"
  },
  {
   "id": "94",
   "title": "特別養護老人ホームの殺人",
   "headline": "特別養護老人ホームの50歳の職員が、入所者の92歳の女性に暴行し、殺害した。",
   "charge": "殺人",
   "chargeNote": "殺意をもって人を死亡させる罪",
   "lawRange": "死刑、無期懲役、5年以上の懲役。事情によって減らせる",
   "facts": [
    {
     "text": "職員は、女性が自分にだけ繰り返す言葉に悩んでいた。上司に相談していたが、施設は何もしなかった。",
     "direction": "lighter"
    },
    {
     "text": "職員は女性を何度も殴り、髪をつかんで引きずった。別の部屋からポットを持ってきて、熱い湯もかけた。",
     "direction": "heavier"
    },
    {
     "text": "職員は、幼い時に母がいなくなり、父から虐待を受けていた。",
     "direction": "notCounted",
     "courtNote": "同情はできるが、30年以上、罪を犯さずに生きてきたので、刑を軽くする理由にはしなかった"
    }
   ],
   "answer": {
    "kind": "prison",
    "months": 204,
    "probationYears": null,
    "display": "懲役17年"
   },
   "prosecutorRequest": "懲役18年",
   "court": "東京地方裁判所",
   "year": 2023,
   "instance": "一審",
   "source": {
    "type": "court",
    "url": "https://www.courts.go.jp/assets/hanrei/hanrei-pdf-92671.pdf"
   },
   "checks": {
    "facts": "ai",
    "human": null,
    "finality": null
   },
   "record": {
    "court": "東京地方裁判所",
    "date": "2023-12-15",
    "number": "令和4年（合わ）第210号"
   },
   "why": "体の小さい、抵抗できない人に対する残虐なやり方だとしました。安心して暮らせるはずの場所で、世話をする立場の人が殺害したことも強く責めました。施設が対応しなかったことには同情の余地があるとしましたが、応援を呼んだり、距離を置いたりできたとして、大きくは考えませんでした。"
  },
  {
   "id": "114",
   "title": "8歳の子の置き去り",
   "headline": "母が、重い障害のある8歳の子を家に残して外泊した。子どもは、息ができなくなって死亡した。",
   "charge": "保護責任者遺棄致死",
   "chargeNote": "世話をする立場の人が必要な世話をせずに死なせる罪",
   "lawRange": "3年以上20年以下の懲役。事情によって減らせる",
   "facts": [
    {
     "text": "子どもは、数時間おきに、たんを吸い取ってもらう必要があった。母は、交際相手の家に泊まっていた。",
     "direction": "heavier"
    },
    {
     "text": "母は仕事をしながら、ほかに2人の子も育てていた。一時的に預けられる施設は、なかなか使えなかった。",
     "direction": "lighter"
    },
    {
     "text": "母は、ふだんから世話を怠っていたわけではなかった。帰ってすぐに119番へ通報した。",
     "direction": "lighter"
    }
   ],
   "answer": {
    "kind": "prison",
    "months": 32,
    "probationYears": null,
    "display": "懲役2年8か月"
   },
   "prosecutorRequest": "懲役4年",
   "court": "神戸地方裁判所姫路支部",
   "year": 2025,
   "instance": "一審",
   "source": {
    "type": "court",
    "url": "https://www.courts.go.jp/assets/hanrei/hanrei-pdf-97221.pdf"
   },
   "checks": {
    "facts": "ai",
    "human": null,
    "finality": null
   },
   "record": {
    "court": "神戸地方裁判所姫路支部",
    "date": "2025-11-28",
    "number": "令和6年（わ）第533号"
   },
   "why": "息ができない苦しさの中で、1人で亡くなった子どもは哀れだとしました。一方で、母の負担はかなり大きく、ひとときの解放感を求めた行動を、ためらいなく責めることはできないとも述べました。それでも、昼間に家を出て泊まるのは限度を超えていて、執行猶予を付けられるほど軽くはないとしました。",
   "help": "child"
  },
  {
   "id": "71",
   "title": "漫画を無断で載せたサイト",
   "headline": "男が、漫画を無断で載せたサイトを運営し、広告で収入を得ていた。",
   "charge": "著作権法違反、組織的犯罪処罰法違反",
   "chargeNote": "人の作品を無断で使う罪と、犯罪で得たお金を隠す罪",
   "lawRange": "著作権法違反は、10年以下の懲役か、1000万円以下の罰金。両方の場合もある。複数の罪をまとめて裁くと、懲役の上限は15年になる",
   "facts": [
    {
     "text": "作者や出版社の許しを得ずに、大量の漫画を、だれでも無料で読めるようにしていた。",
     "direction": "heavier"
    },
    {
     "text": "6000万円を超えるお金を、海外の会社や他人の口座を使って隠すなどしていた。",
     "direction": "heavier"
    },
    {
     "text": "男は若く、前科がなかった。一緒に罪に問われた仲間の1人は、執行猶予になっていた。",
     "direction": "lighter"
    }
   ],
   "answer": {
    "kind": "prison",
    "months": 36,
    "probationYears": null,
    "display": "懲役3年（ほかに、罰金1000万円。約6257万円の追徴も命じた）"
   },
   "prosecutorRequest": "懲役4年6か月と、罰金1000万円",
   "court": "福岡地方裁判所",
   "year": 2021,
   "instance": "一審",
   "source": {
    "type": "court",
    "url": "https://www.courts.go.jp/assets/hanrei/hanrei-pdf-90489.pdf",
    "known": "漫画村",
    "wiki": "漫画村",
    "show": true
   },
   "checks": {
    "facts": "ai",
    "human": null,
    "finality": null
   },
   "record": {
    "court": "福岡地方裁判所",
    "date": "2021-06-02",
    "number": "令和元年（わ）第1181号"
   },
   "why": "漫画の作り手が収入を得る仕組みを、根元から壊すものだとしました。男はサイトの仕組みを考え、技術の役割を全部担っていたので、仲間より責任がずっと重いとしました。若くて前科がないこと、仲間の刑とのつり合いも考えに入れて、求刑より軽い刑にしました。"
  },
  {
   "id": "96",
   "title": "時計店の強盗",
   "headline": "男が仲間と時計店に押し入り、店員をハンマーで脅して、約6900万円分の腕時計41本を奪った。",
   "charge": "強盗",
   "chargeNote": "暴力や脅しで、人の物を奪う罪",
   "lawRange": "5年以上20年以下の懲役。事情によって減らせる",
   "facts": [
    {
     "text": "男は、店の持ち主も仲間で、店員だけが知らない、と指示役に言われていた。それは、うそだった。",
     "direction": "unknown"
    },
    {
     "text": "仲間がハンマーでケースを割り、男が時計を取り出して、リュックサックに入れた。",
     "direction": "heavier"
    },
    {
     "text": "男は、指示に従う末端の立場だった。罪を認め、交際相手が監督すると約束した。",
     "direction": "lighter"
    }
   ],
   "answer": {
    "kind": "prison",
    "months": 32,
    "probationYears": null,
    "display": "懲役2年8か月"
   },
   "prosecutorRequest": "懲役5年",
   "court": "京都地方裁判所",
   "year": 2022,
   "instance": "一審",
   "source": {
    "type": "court",
    "url": "https://www.courts.go.jp/assets/hanrei/hanrei-pdf-91538.pdf"
   },
   "checks": {
    "facts": "ai",
    "human": null,
    "finality": null
   },
   "record": {
    "court": "京都地方裁判所",
    "date": "2022-10-20",
    "number": "令和4年（わ）第731号"
   },
   "why": "持ち主も仲間だといううそを信じていても、店員が知らないと聞いていたので、強盗の危険は分かっていたとしました。奪った額がとても大きく、時計を取り出す重要な役割をしたとして、執行猶予は付けられないとしました。末端の立場だったことや、反省していることを考えに入れました。"
  },
  {
   "id": "119",
   "title": "雨のトンネル",
   "headline": "同級生を乗せた若い男の車が、トンネルで対向車線に飛び出し、向かってきた車の58歳の人を死亡させた。",
   "charge": "危険運転致死傷",
   "chargeNote": "酒の影響などで正常な運転が難しい状態や、ほかの車を妨害する運転などで、人を死なせたり、けがをさせたりする罪",
   "lawRange": "当時の危険運転致死は、1年以上15年以下の懲役",
   "facts": [
    {
     "text": "道路は雨でぬれていて、狭くて曲がっていた。男は時速約90キロから100キロで走っていた。",
     "direction": "heavier"
    },
    {
     "text": "男が日常的に運転するようになって、1か月ほどだった。",
     "direction": "unknown"
    },
    {
     "text": "亡くなった人は、家族の大黒柱だった。経営していた店は、閉めることになった。",
     "direction": "heavier"
    }
   ],
   "answer": {
    "kind": "prison",
    "months": 54,
    "probationYears": null,
    "display": "懲役4年6か月"
   },
   "prosecutorRequest": "懲役5年6か月",
   "court": "長野地方裁判所",
   "year": 2004,
   "instance": "一審",
   "source": {
    "type": "court",
    "url": "https://www.courts.go.jp/assets/hanrei/hanrei-pdf-6486.pdf"
   },
   "checks": {
    "facts": "ai",
    "human": null,
    "finality": null
   },
   "record": {
    "court": "長野地方裁判所",
    "date": "2004-03-17",
    "number": "平成15年（わ）第142号"
   },
   "why": "運転に慣れていないのに自分の腕を信じすぎ、見通しの悪いトンネルを、ほかの車よりずっと速く走った無謀な運転だとしました。自分の車線を普通に走っていて突然命を奪われた人には、何の落ち度もありませんでした。遺族の悲しみと、同乗者4人のけがも重く見ました。"
  },
  {
   "id": "35",
   "title": "76歳の男性の死亡",
   "headline": "64歳の被告人が、76歳の男性を殴って倒し、さらに腹を蹴り、男性は死亡した。",
   "charge": "傷害致死（起訴された罪）",
   "chargeNote": "人にけがをさせ、その結果死亡させる罪。殺すつもりがなかった場合",
   "lawRange": "傷害致死は3年以上20年以下の懲役。もっと軽い罪だけが認められることもある",
   "facts": [
    {
     "text": "先に殴りかかったのは男性だった。被告人は、以前にもこの男性に暴行されたことがあった。",
     "direction": "lighter"
    },
    {
     "text": "男性が金属の灰皿を投げつけ、被告人は殴り返した。男性は倒れて動かなくなった。死因はこの時の頭のけがだった。",
     "direction": "lighter"
    },
    {
     "text": "被告人は、動かない男性に「甘く見ているな」と言い、腹を蹴ったり踏みつけたりした。",
     "direction": "heavier"
    }
   ],
   "answer": {
    "kind": "prison",
    "months": 30,
    "probationYears": null,
    "display": "懲役2年6か月（一審は懲役3年6か月）"
   },
   "prosecutorRequest": "不明",
   "court": "最高裁",
   "year": 2008,
   "instance": "最高裁",
   "source": {
    "type": "court",
    "url": "https://www.courts.go.jp/assets/hanrei/hanrei-pdf-36523.pdf"
   },
   "checks": {
    "facts": "ai",
    "human": null,
    "finality": null
   },
   "record": {
    "court": "最高裁判所",
    "date": "2008-06-25",
    "number": "平成20年（あ）第124号"
   },
   "why": "死因になった1回目の殴打は、身を守るための行為で、罪にならないとしました。罪になったのは、男性が倒れたあとの暴行だけです。男性が動けないと分かったうえで腹を蹴り、けがをさせたことは、身を守るためとは言えないとしました。"
  },
  {
   "id": "103",
   "title": "震災で両親を亡くした甥のお金",
   "headline": "おじが、両親を亡くした9歳の甥の後見人になり、甥のお金約6685万円を使い込んだ。",
   "charge": "業務上横領、詐欺、窃盗",
   "chargeNote": "仕事や役目で預かっている物を自分の物にする罪など",
   "lawRange": "業務上横領は10年以下の懲役。複数の罪をまとめて裁くと、上限は15年になる",
   "facts": [
    {
     "text": "甥の両親は、東日本大震災で亡くなった。お金の大半は、死亡共済金、義援金、寄付金だった。",
     "direction": "heavier"
    },
    {
     "text": "おじは、店の開業や高級車に使った。裁判所には、うその報告をしていた。",
     "direction": "heavier"
    },
    {
     "text": "弁護人は、家庭裁判所がもっと早く調べていれば、被害は広がらなかったと主張した。",
     "direction": "notCounted",
     "courtNote": "おじがうそを続けていたので、軽くする理由にはしなかった"
    }
   ],
   "answer": {
    "kind": "prison",
    "months": 72,
    "probationYears": null,
    "display": "懲役6年"
   },
   "prosecutorRequest": "懲役10年",
   "court": "仙台地方裁判所",
   "year": 2017,
   "instance": "一審",
   "source": {
    "type": "court",
    "url": "https://www.courts.go.jp/assets/hanrei/hanrei-pdf-87239.pdf"
   },
   "checks": {
    "facts": "ai",
    "human": null,
    "finality": null
   },
   "record": {
    "court": "仙台地方裁判所",
    "date": "2017-02-02",
    "number": "平成28年（わ）第39号"
   },
   "why": "後見人は、子どもの財産を誠実に守る義務があります。おじは初めから口座や共済金があることを隠し、3年以上使い込みました。甥の将来のためのお金が失われ、人生に大きな悪い影響を与えたとして、同じような事件の中でもかなり重いとしました。一方で、震災に関係する事件だからといって、特別に重くはできないとしました。"
  },
  {
   "id": "104",
   "title": "自治会費の使い込み",
   "headline": "団地の自治会の会計係が、自治会のお金約141万円を使い込み、働いていた店からも約139万円を盗んだ。",
   "charge": "業務上横領、窃盗",
   "chargeNote": "役目で預かっている物を自分の物にする罪と、人の物を盗む罪",
   "lawRange": "業務上横領は10年以下の懲役。複数の罪をまとめて裁くと、上限は15年になる",
   "facts": [
    {
     "text": "会計係は、生活費や借金の返済、ホストクラブで遊ぶお金に使ったと話した。",
     "direction": "unknown"
    },
    {
     "text": "返したお金は、元夫が払った分を合わせても、約18万円だけだった。",
     "direction": "heavier"
    },
    {
     "text": "会計係は罪を認めた。前科はなかった。",
     "direction": "lighter"
    }
   ],
   "answer": {
    "kind": "prison",
    "months": 28,
    "probationYears": null,
    "display": "懲役2年4か月"
   },
   "prosecutorRequest": "懲役3年",
   "court": "甲府地方裁判所",
   "year": 2024,
   "instance": "一審",
   "source": {
    "type": "court",
    "url": "https://www.courts.go.jp/assets/hanrei/hanrei-pdf-93561.pdf"
   },
   "checks": {
    "facts": "ai",
    "human": null,
    "finality": null
   },
   "record": {
    "court": "甲府地方裁判所",
    "date": "2024-05-13",
    "number": "令和6年（わ）第26号"
   },
   "why": "自治会の会計係や店員という立場を悪用し、繰り返し行ったとしました。被害のほとんどが弁償されていないことを重く見ました。店には保険金が支払われましたが、それは店が自分でかけていた保険なので、軽くする理由にはならないとしました。前科がなく、反省していることも考えに入れました。"
  },
  {
   "id": "51",
   "title": "1歳8か月の娘の死亡",
   "headline": "親が、1歳8か月の娘の頭を強くたたくなどして、死なせた。もう1人の親は、暴行を止めなかった。",
   "charge": "傷害致死",
   "chargeNote": "人にけがをさせ、その結果死亡させる罪。殺すつもりがなかった場合",
   "lawRange": "3年以上20年以下の懲役。事情によって減らせる",
   "facts": [
    {
     "text": "2人は以前から、娘に暴行を繰り返していた。",
     "direction": "heavier"
    },
    {
     "text": "2人は、娘の姉に責任を押し付けるようなことを言った。",
     "direction": "heavier"
    },
    {
     "text": "2人は、身勝手な理由で、娘に必要な世話をしないこともあった。",
     "direction": "heavier"
    }
   ],
   "answer": {
    "kind": "prison",
    "months": 120,
    "probationYears": null,
    "display": "懲役10年（一審と二審は懲役15年。止めなかった親は懲役8年）"
   },
   "prosecutorRequest": "懲役10年",
   "court": "最高裁",
   "year": 2014,
   "instance": "最高裁",
   "source": {
    "type": "court",
    "url": "https://www.courts.go.jp/assets/hanrei/hanrei-pdf-84339.pdf"
   },
   "checks": {
    "facts": "ai",
    "human": null,
    "finality": null
   },
   "record": {
    "court": "最高裁判所",
    "date": "2014-07-24",
    "number": "平成25年（あ）第689号"
   },
   "why": "以前から暴行を繰り返し、1歳8か月の子の命を奪ったことは、重く見ました。ただ、一審と二審の懲役15年は、求刑の懲役10年を大きく超えていました。最高裁は、似た事件の刑より大幅に重くする具体的な理由が示されていないとして、刑を下げました。",
   "help": "child"
  },
  {
   "id": "67",
   "title": "20歳の女性への襲撃",
   "headline": "男が、20歳の女性をナイフで何度も刺し、大けがをさせた。",
   "charge": "殺人未遂、銃刀法違反",
   "chargeNote": "殺意をもって人を死亡させようとしたが、死亡しなかった場合の罪と、ナイフを持ち歩いた罪",
   "lawRange": "殺人未遂は、死刑、無期懲役、5年以上の懲役の範囲から減らせる",
   "facts": [
    {
     "text": "男は、芸能活動をしていた女性のファンだった。贈り物を送り返されて、恨んでいた。",
     "direction": "heavier"
    },
    {
     "text": "傷は、主なものだけで34か所あった。女性は約107日入院し、判決の時もリハビリを続けていた。",
     "direction": "heavier"
    },
    {
     "text": "男に前科はなかった。女性に200万円の弁償を申し出た。",
     "direction": "lighter"
    }
   ],
   "answer": {
    "kind": "prison",
    "months": 174,
    "probationYears": null,
    "display": "懲役14年6か月"
   },
   "prosecutorRequest": "懲役17年",
   "court": "東京地方裁判所立川支部",
   "year": 2017,
   "instance": "一審",
   "source": {
    "type": "court",
    "url": "https://www.courts.go.jp/assets/hanrei/hanrei-pdf-86712.pdf",
    "known": "小金井ストーカー殺人未遂事件",
    "wiki": "小金井ストーカー殺人未遂事件"
   },
   "checks": {
    "facts": "ai",
    "human": null,
    "finality": null
   },
   "record": {
    "court": "東京地方裁判所立川支部",
    "date": "2017-02-28",
    "number": "平成28年（わ）第944号"
   },
   "why": "命に関わる所を何度も刺した、とても強い殺意があったとしました。ナイフを前もって買っていて、女性に落ち度はなく、動機に同情できる点もないとしました。前科がないことや、弁償を申し出たことなども考えに入れて、求刑より軽い刑にしました。",
   "final": "本人が控訴を取り下げ、2017年3月に確定"
  },
  {
   "id": "106",
   "title": "報道機関での人質",
   "headline": "男が、報道機関の支店に入り、受付の女性に包丁を突きつけて人質にした。",
   "charge": "人質による強要など",
   "chargeNote": "人質を取って、要求を通そうとする罪",
   "lawRange": "人質による強要は、6か月以上10年以下の懲役",
   "facts": [
    {
     "text": "男は、報道のしかたに文句を言うため、社長に会わせろと要求した。",
     "direction": "unknown"
    },
    {
     "text": "男はギャンブルで多くの借金を抱え、生活を後悔していた。自分の考えを行動で示して、気持ちを晴らそうとした。",
     "direction": "notCounted",
     "courtNote": "身勝手な動機だとした"
    },
    {
     "text": "男は約15分で取り押さえられた。前科はなく、今後は合法的な方法で意見を言うと話した。",
     "direction": "lighter"
    }
   ],
   "answer": {
    "kind": "prison",
    "months": 24,
    "probationYears": null,
    "display": "懲役2年"
   },
   "prosecutorRequest": "懲役3年",
   "court": "名古屋地方裁判所",
   "year": 2003,
   "instance": "一審",
   "source": {
    "type": "court",
    "url": "https://www.courts.go.jp/assets/hanrei/hanrei-pdf-7598.pdf"
   },
   "checks": {
    "facts": "ai",
    "human": null,
    "finality": null
   },
   "record": {
    "court": "名古屋地方裁判所",
    "date": "2003-11-11",
    "number": "平成15年（わ）第2421号"
   },
   "why": "計画的で、女性の首に包丁を突きつけた危険な犯行だとしました。報道機関をねらい、暴力で自分の考えを通そうとしたことは、社会にとっても危険だとしました。すぐに取り押さえられたことや、反省していることを考えても、執行猶予を付けられる事件ではないとしました。"
  },
  {
   "id": "121",
   "title": "下校中の小学生の列",
   "headline": "トラックが、下校中の小学生5人の列に突っ込んだ。2人が死亡し、3人が大けがをした。",
   "charge": "危険運転致死傷",
   "chargeNote": "酒の影響などで正常な運転が難しい状態や、ほかの車を妨害する運転などで、人を死なせたり、けがをさせたりする罪",
   "lawRange": "危険運転致死は、1年以上20年以下の懲役",
   "facts": [
    {
     "text": "運転手は、配送の仕事の途中で酒を飲んでいた。運転しながら眠りこみ、電柱にぶつかっても、そのまま進んだ。",
     "direction": "heavier"
    },
    {
     "text": "小学生は、道の端を1列に並んで歩いていた。1人は頭に大けがをし、治療の先が見えない。",
     "direction": "heavier"
    },
    {
     "text": "運転手は、これまでにも交通違反を重ねていた。",
     "direction": "heavier"
    }
   ],
   "answer": {
    "kind": "prison",
    "months": 168,
    "probationYears": null,
    "display": "懲役14年"
   },
   "prosecutorRequest": "懲役15年",
   "court": "千葉地方裁判所",
   "year": 2022,
   "instance": "一審",
   "source": {
    "type": "court",
    "url": "https://www.courts.go.jp/assets/hanrei/hanrei-pdf-91083.pdf",
    "known": "八街児童5人死傷事故",
    "wiki": "八街児童5人死傷事故",
    "show": true
   },
   "checks": {
    "facts": "ai",
    "human": null,
    "finality": null
   },
   "record": {
    "court": "千葉地方裁判所",
    "date": "2022-03-25",
    "number": "令和3年（わ）第1204号"
   },
   "why": "約6.4トンのトラックを、酒を飲んで運転する危険はとても高いとしました。小学生は逃げることもできず、2人の命が失われました。安全運転を心がけるべきプロの運転手だったことも、強く責める理由にしました。",
   "final": "控訴がなく、2022年4月に確定"
  },
  {
   "id": "107",
   "title": "飛行機をめぐるうその電話",
   "headline": "男が、空港に電話をかけ、これから出る飛行機で「危ないことが起こる」とうそを言って、航空会社の仕事を妨害した。",
   "charge": "威力業務妨害",
   "chargeNote": "人をおどすなどして、仕事を妨害する罪",
   "lawRange": "3年以下の懲役か、50万円以下の罰金",
   "facts": [
    {
     "text": "電話をしたのは、アメリカで同時多発テロが起きた約1か月後だった。航空会社は警戒を強めていた。",
     "direction": "heavier"
    },
    {
     "text": "男は、知人のホステスに裏切られたと思い込んでいた。その人が乗る予定の飛行機だった。",
     "direction": "heavier"
    },
    {
     "text": "男は、これほど大きな騒ぎになるとは思っていなかった。後悔していて、最近の前科はなかった。",
     "direction": "lighter"
    }
   ],
   "answer": {
    "kind": "prison",
    "months": 16,
    "probationYears": null,
    "display": "懲役1年4か月"
   },
   "prosecutorRequest": "懲役2年",
   "court": "名古屋地方裁判所",
   "year": 2002,
   "instance": "一審",
   "source": {
    "type": "court",
    "url": "https://www.courts.go.jp/assets/hanrei/hanrei-pdf-7787.pdf"
   },
   "checks": {
    "facts": "ai",
    "human": null,
    "finality": null
   },
   "record": {
    "court": "名古屋地方裁判所",
    "date": "2002-01-23",
    "number": "平成13年（わ）第2553号"
   },
   "why": "テロのあとで警戒が強まっていたことを利用した、悪質な犯行だとしました。個人的な恨みのために、航空会社や乗客への影響を考えなかった動機は、身勝手だとしました。航空会社のほかにも大きな負担をかけ、弁償もしていませんでした。後悔して反省していることは、軽くする方に考えました。"
  },
  {
   "id": "80",
   "title": "海での28歳の妻の死亡",
   "headline": "夫が、海で28歳の妻を溺れさせて殺害したとして、殺人の罪に問われた。",
   "charge": "殺人",
   "chargeNote": "殺意をもって人を死亡させる罪",
   "lawRange": "死刑、無期懲役、5年以上の懲役。事情によって減らせる",
   "facts": [
    {
     "text": "夫は「事故だった」と主張した。",
     "direction": "notCounted",
     "courtNote": "妻は海の中で押さえつけられたと認めた"
    },
    {
     "text": "夫には交際相手がいて、その女性は妊娠していた。夫は妻に、新しい死亡保険をかけていた。",
     "direction": "heavier"
    },
    {
     "text": "夫は事件の前の日に、事故に見せかける方法をネットで調べていた。",
     "direction": "heavier"
    }
   ],
   "answer": {
    "kind": "prison",
    "months": 228,
    "probationYears": null,
    "display": "懲役19年"
   },
   "prosecutorRequest": "懲役20年",
   "court": "和歌山地方裁判所",
   "year": 2021,
   "instance": "一審",
   "source": {
    "type": "court",
    "url": "https://www.courts.go.jp/assets/hanrei/hanrei-pdf-90225.pdf"
   },
   "checks": {
    "facts": "ai",
    "human": null,
    "finality": null
   },
   "record": {
    "court": "和歌山地方裁判所",
    "date": "2021-03-23",
    "number": "平成30年（わ）第142号"
   },
   "why": "妻の胃から多くの砂が見つかったことなどから、事故ではなく、海の中で押さえつけられたと認めました。保険金を得る目的もあった、計画的で残酷な犯行だとしました。犯行を認めず、反省の態度がないことも考えに入れました。",
   "final": "二審と最高裁も認め、2024年9月に確定"
  },
  {
   "id": "109",
   "title": "同級生の実家に置かれた爆弾",
   "headline": "男が、手作りの爆弾を、高校時代の同級生の両親が住む家に置き、爆発させた。",
   "charge": "爆発物取締罰則違反",
   "chargeNote": "人や物を傷つける目的で、爆発物を作ったり、使ったりする罪",
   "lawRange": "爆発物を使う罪は、死刑、無期懲役、7年以上の懲役",
   "facts": [
    {
     "text": "男は、高校でいじめられて中退し、そのあと長く家に引きこもっていたと話した。復讐のためだった。",
     "direction": "notCounted",
     "courtNote": "深刻ないじめがあったとは認めなかった"
    },
    {
     "text": "高校を中退してから、約16年がたっていた。同級生とは、その間まったく付き合いがなかった。",
     "direction": "unknown"
    },
    {
     "text": "男は、ほかにも手作りの爆弾を7個持っていた。",
     "direction": "heavier"
    }
   ],
   "answer": {
    "kind": "prison",
    "months": 144,
    "probationYears": null,
    "display": "懲役12年"
   },
   "prosecutorRequest": "懲役15年",
   "court": "福井地方裁判所",
   "year": 2004,
   "instance": "一審",
   "source": {
    "type": "court",
    "url": "https://www.courts.go.jp/assets/hanrei/hanrei-pdf-7864.pdf"
   },
   "checks": {
    "facts": "ai",
    "human": null,
    "finality": null
   },
   "record": {
    "court": "福井地方裁判所",
    "date": "2004-09-07",
    "number": "平成15年（わ）第252号"
   },
   "why": "同級生の言動が、中退の原因の1つになったことはうかがえるとしました。ただ、深刻ないじめだったとは認めませんでした。もしいじめがあったとしても、約16年の間に自立する機会はいくらでもあったとして、復讐を理由に刑を軽くすることはしませんでした。"
  },
  {
   "id": "68",
   "title": "長女の監禁と死亡",
   "headline": "両親が、長女を約10年間、家の敷地の狭い部屋に閉じ込めた。長女は33歳で死亡した。",
   "charge": "監禁、保護責任者遺棄致死",
   "chargeNote": "人を閉じ込める罪と、世話をする立場の人が必要な世話をせずに死なせる罪",
   "lawRange": "保護責任者遺棄致死は、3年以上20年以下の懲役。監禁の罪と合わせて、上限は27年",
   "facts": [
    {
     "text": "長女には、統合失調症などの診断があった。部屋は、初めは長女の症状に合わせる目的もあった。",
     "direction": "unknown"
    },
    {
     "text": "部屋は内側から開けられなかった。食事は1日1回で、冬の暖房は約10度に設定されていた。",
     "direction": "heavier"
    },
    {
     "text": "両親は、病院にほとんど見せず、役所にも相談していなかった。",
     "direction": "heavier"
    }
   ],
   "answer": {
    "kind": "prison",
    "months": 156,
    "probationYears": null,
    "display": "懲役13年（父と母は、同じ刑）"
   },
   "prosecutorRequest": "懲役13年",
   "court": "大阪地方裁判所",
   "year": 2020,
   "instance": "一審",
   "source": {
    "type": "court",
    "url": "https://www.courts.go.jp/assets/hanrei/hanrei-pdf-89480.pdf",
    "known": "寝屋川監禁死事件",
    "show": true
   },
   "checks": {
    "facts": "ai",
    "human": null,
    "finality": null
   },
   "record": {
    "court": "大阪地方裁判所",
    "date": "2020-03-12",
    "number": "平成30年（わ）第124号"
   },
   "why": "約10年間も狭い所に閉じ込めたことは、人としての最低限の尊厳を否定する行為だとしました。心も体も弱りきっていたのに、治療を受けさせず、食事も1日1回だったことを重く見ました。前科がないことなども考えに入れたうえで、求刑どおりの刑にしました。",
   "final": "二審と最高裁も認め、2021年10月に確定"
  },
  {
   "id": "110",
   "title": "島の山火事",
   "headline": "男が、島の雑木林に火をつけた。火は燃え広がり、約31万平方メートルが焼けた。",
   "charge": "森林法違反（森林放火）など",
   "chargeNote": "他人の森林に火をつける罪など",
   "lawRange": "他人の森林への放火は、2年以上の懲役。複数の罪をまとめて裁くと、上限は30年になる",
   "facts": [
    {
     "text": "男は、日ごろから気持ちがふさいでいた。お堂で線香とマッチを見つけ、林に入って火をつけた。",
     "direction": "unknown"
    },
    {
     "text": "男は火の勢いが怖くなって逃げた。家に帰りにくくなり、工場などで盗みを繰り返した。",
     "direction": "heavier"
    },
    {
     "text": "山火事が大きくなったあとも、嫌なことを忘れようとして、近くの山や工場にさらに火をつけた。",
     "direction": "heavier"
    }
   ],
   "answer": {
    "kind": "prison",
    "months": 216,
    "probationYears": null,
    "display": "懲役18年"
   },
   "prosecutorRequest": "懲役25年",
   "court": "松山地方裁判所",
   "year": 2006,
   "instance": "一審",
   "source": {
    "type": "court",
    "url": "https://www.courts.go.jp/assets/hanrei/hanrei-pdf-33361.pdf"
   },
   "checks": {
    "facts": "ai",
    "human": null,
    "finality": null
   },
   "record": {
    "court": "松山地方裁判所",
    "date": "2006-06-22",
    "number": "平成17年（わ）第370号"
   },
   "why": "約31万平方メートルが焼けた、大規模な山火事でした。火が広がったのを知ったあとも、忘れるためにさらに火をつけ、盗みも続けていました。裁判所は、最初の放火の重大さを考えない行動だったとしました。"
  },
  {
   "id": "115",
   "title": "87歳の母の置き去り",
   "headline": "息子が、自分で起き上がれない87歳の母を家に残してパチンコに出かけ、母は凍死した。",
   "charge": "保護責任者遺棄致死",
   "chargeNote": "世話をする立場の人が必要な世話をせずに死なせる罪",
   "lawRange": "当時は、2年以上15年以下の懲役",
   "facts": [
    {
     "text": "1月の寒い時だった。息子は、食べ物も暖房も用意しなかった。",
     "direction": "heavier"
    },
    {
     "text": "息子は、母の入院の準備のために市からもらった3万円を、パチンコに使おうとした。",
     "direction": "heavier"
    },
    {
     "text": "息子は約7年間、十分ではなくても、1人で母の世話をしてきた。前科はなかった。",
     "direction": "lighter"
    }
   ],
   "answer": {
    "kind": "prison",
    "months": 48,
    "probationYears": null,
    "display": "懲役4年"
   },
   "prosecutorRequest": "懲役5年",
   "court": "金沢地方裁判所",
   "year": 2004,
   "instance": "一審",
   "source": {
    "type": "court",
    "url": "https://www.courts.go.jp/assets/hanrei/hanrei-pdf-7887.pdf"
   },
   "checks": {
    "facts": "ai",
    "human": null,
    "finality": null
   },
   "record": {
    "court": "金沢地方裁判所",
    "date": "2004-06-24",
    "number": "平成16年（わ）第55号"
   },
   "why": "パチンコのために母を置き去りにした動機に、同情できる点は全くないとしました。母が弱っていて、寒さで命が危ないと十分に分かるのに、最低限の用意もしませんでした。1人で世話をしてきたことや、反省していることを考えても、執行猶予は付けられないとしました。"
  },
  {
   "id": "123",
   "title": "時速146キロの車",
   "headline": "一般道を時速約146キロで走っていた車が、道を横切ろうとしたタクシーに衝突した。4人が死亡し、1人が大けがをした。",
   "charge": "過失運転致死傷",
   "chargeNote": "運転の不注意で人を死なせたり、けがをさせたりする罪",
   "lawRange": "7年以下の懲役か禁錮、または100万円以下の罰金",
   "facts": [
    {
     "text": "道路の制限速度は、時速60キロだった。運転していた男は、前にもスピード違反で罰金を受けていた。",
     "direction": "heavier"
    },
    {
     "text": "弁護人は、タクシーの安全確認も十分ではなかったと主張した。",
     "direction": "notCounted",
     "courtNote": "事故の原因は、男の異常な運転だけだとした"
    },
    {
     "text": "検察官は、刑の重い「危険運転」の罪で裁くよう求めた。この罪になるかどうかが、裁判で争われた。",
     "direction": "unknown"
    }
   ],
   "answer": {
    "kind": "prison",
    "months": 84,
    "probationYears": null,
    "display": "懲役7年（一審も懲役7年。二審は一審の刑を認めた）"
   },
   "prosecutorRequest": "懲役15年",
   "court": "名古屋高等裁判所",
   "year": 2021,
   "instance": "二審",
   "source": {
    "type": "court",
    "url": "https://www.courts.go.jp/assets/hanrei/hanrei-pdf-90118.pdf",
    "known": "津市のタクシー死傷事故",
    "show": true
   },
   "checks": {
    "facts": "ai",
    "human": null,
    "finality": null
   },
   "record": {
    "court": "名古屋高等裁判所",
    "date": "2021-02-12",
    "number": "令和2年（う）第195号"
   },
   "why": "裁判所は、検察官が求めた「危険運転」の罪を認めず、不注意で人を死なせた罪（過失運転致死傷）にしました。車がまっすぐ走れていて、法律の「制御が難しい速さ」に当てはまるかや、男にその自覚があったかが争われたためです。そのうえで、過失の罪で選べる一番重い懲役7年にしました。",
   "final": "二審で確定。2026年に、危険運転に速度などの数字の基準を入れる法律の改正が成立した",
   "requestSource": "報道"
  },
  {
   "id": "56",
   "title": "学生団体の性的暴行",
   "headline": "学生たちの団体の代表が、酒に酔わせた女性3人に、仲間と一緒に性的暴行をした。",
   "charge": "準強姦（当時の罪名）",
   "chargeNote": "酔うなどして抵抗できない人に、性的暴行をする罪。いまは「不同意性交等」という罪になっている",
   "lawRange": "当時の準強姦は、2年以上15年以下の懲役。複数の罪をまとめて裁くと、上限は20年になる",
   "facts": [
    {
     "text": "この団体では、強い酒を飲ませる役や、見張りの役などを、仲間で分担していた。",
     "direction": "heavier"
    },
    {
     "text": "代表は「指示も計画もしていない」と主張した。",
     "direction": "notCounted",
     "courtNote": "代表が中心になっていたと認めた"
    },
    {
     "text": "代表に前科はなかった。父親は、被害者への償いに力を尽くすと話した。",
     "direction": "lighter"
    }
   ],
   "answer": {
    "kind": "prison",
    "months": 168,
    "probationYears": null,
    "display": "懲役14年"
   },
   "prosecutorRequest": "懲役15年",
   "court": "東京地裁",
   "year": 2004,
   "instance": "一審",
   "source": {
    "type": "court",
    "url": "https://www.courts.go.jp/assets/hanrei/hanrei-pdf-5530.pdf",
    "known": "スーパーフリー事件",
    "wiki": "スーパーフリー事件",
    "show": true
   },
   "checks": {
    "facts": "ai",
    "human": null,
    "finality": null
   },
   "record": {
    "court": "東京地方裁判所",
    "date": "2004-11-02",
    "number": "平成15年合（わ）第275号など"
   },
   "requestSource": "https://kazz.exblog.jp/1260194/（共同通信の記事の転載）",
   "why": "代表が中心になって、組織的で計画的な犯行を繰り返したと認めました。被害が重大で、本当に反省しているかにも、重大な疑いがあるとしました。謝罪の言葉を述べたこと、前科がないことなども考えに入れて、求刑より1年短い刑にしました。",
   "help": "sexual",
   "final": "二審と最高裁も認め、2005年11月に確定"
  },
  {
   "id": "122",
   "title": "100人への現金",
   "headline": "現職の国会議員が、妻を選挙で当選させるため、地元の政治家など100人に、合わせて約2870万円を配った。",
   "charge": "公職選挙法違反（買収）",
   "chargeNote": "選挙で当選させるために、お金を配る罪",
   "lawRange": "選挙運動の中心だった人の買収は、4年以下の懲役か禁錮、または100万円以下の罰金",
   "facts": [
    {
     "text": "受け取りを断る人に何度も迫ったり、無理やり受け取らせたりしたこともあった。",
     "direction": "heavier"
    },
    {
     "text": "議員は事件のあと、証拠を消していた。",
     "direction": "heavier"
    },
    {
     "text": "議員は初めは無罪を主張したが、裁判の途中で、ほとんどを認めた。",
     "direction": "lighter"
    }
   ],
   "answer": {
    "kind": "prison",
    "months": 36,
    "probationYears": null,
    "display": "懲役3年（ほかに、130万円の追徴）"
   },
   "prosecutorRequest": "懲役4年",
   "court": "東京地方裁判所",
   "year": 2021,
   "instance": "一審",
   "source": {
    "type": "court",
    "url": "https://www.courts.go.jp/assets/hanrei/hanrei-pdf-90558.pdf",
    "known": "2019年の参議院選挙の買収事件",
    "wiki": "河井夫妻選挙違反事件",
    "show": true
   },
   "checks": {
    "facts": "ai",
    "human": null,
    "finality": null
   },
   "record": {
    "court": "東京地方裁判所",
    "date": "2021-06-18",
    "number": "令和2年（特わ）第1573号"
   },
   "why": "民主主義の土台である選挙の公平さを、著しく傷つけたとしました。だれにいくら渡すかを決め、大半を自分で配っていました。人数も金額も多く、同じような事件の中でも際立って重いとしました。罪をほとんど認めたことを考えても、刑務所に入る刑が必要だとしました。",
   "final": "本人が控訴を取り下げ、2021年10月に確定"
  },
  {
   "id": "69",
   "title": "難病の女性と、77歳の男性の殺害",
   "headline": "医師が、難病の51歳の女性を、本人に頼まれて殺害した。77歳の男性を殺害した罪にも問われた。",
   "charge": "殺人、嘱託殺人、有印公文書偽造",
   "chargeNote": "嘱託殺人は、本人に頼まれて人を殺害する罪",
   "lawRange": "殺人は、死刑、無期懲役、5年以上の懲役。嘱託殺人は、6か月以上7年以下の懲役か禁錮。まとめて裁くと、年数の上限は30年",
   "facts": [
    {
     "text": "女性は、体を動かせなくなるALSという病気で、苦しんでいた。医師とは、SNSでやりとりをしていた。",
     "direction": "lighter"
    },
    {
     "text": "医師が女性に会ったのは、その日が初めてだった。会っていた時間は約15分で、130万円を受け取っていた。",
     "direction": "heavier"
    },
    {
     "text": "77歳の男性は、仲間の父だった。医師は仲間と計画を立て、うその死亡診断書を使った。",
     "direction": "heavier"
    }
   ],
   "answer": {
    "kind": "prison",
    "months": 216,
    "probationYears": null,
    "display": "懲役18年"
   },
   "prosecutorRequest": "懲役23年",
   "court": "京都地方裁判所",
   "year": 2024,
   "instance": "一審",
   "source": {
    "type": "court",
    "url": "https://www.courts.go.jp/assets/hanrei/hanrei-pdf-92835.pdf",
    "known": "ALS患者嘱託殺人事件",
    "wiki": "ALS患者嘱託殺人事件"
   },
   "checks": {
    "facts": "ai",
    "human": null,
    "finality": null
   },
   "record": {
    "court": "京都地方裁判所",
    "date": "2024-03-05",
    "number": "令和2年（わ）第773号"
   },
   "why": "男性の殺害だけでも、懲役15年を下らないとしました。女性については、診察も意思の確認も不十分なまま、約15分で殺害していて、お金のためだったとしました。「死を選ぶ権利がある」という主張は、憲法からは導けないとして認めませんでした。",
   "final": "二審と最高裁も認め、2025年6月に確定",
   "help": "wish"
  },
  {
   "id": "53",
   "title": "生後2か月の子の死亡",
   "headline": "父が、生後2か月の子を激しく揺さぶって、死なせた。",
   "charge": "傷害致死",
   "chargeNote": "人にけがをさせ、その結果死亡させる罪。殺すつもりがなかった場合",
   "lawRange": "3年以上20年以下の懲役。事情によって減らせる",
   "facts": [
    {
     "text": "夜泣きが続き、子の母は体調を崩していた。父は、育児と仕事のストレスを抱えていた。",
     "direction": "lighter"
    },
    {
     "text": "父は、親族に助けを頼むなど、ほかの方法を真剣に考えなかった。",
     "direction": "heavier"
    },
    {
     "text": "父は、すぐに救命の手当てをした。罪を認め、後悔していると話した。",
     "direction": "lighter"
    }
   ],
   "answer": {
    "kind": "prison",
    "months": 60,
    "probationYears": null,
    "display": "懲役5年"
   },
   "prosecutorRequest": "懲役10年",
   "court": "福岡地裁",
   "year": 2019,
   "instance": "一審",
   "source": {
    "type": "court",
    "url": "https://www.courts.go.jp/assets/hanrei/hanrei-pdf-88773.pdf"
   },
   "checks": {
    "facts": "ai",
    "human": null,
    "finality": null
   },
   "record": {
    "court": "福岡地方裁判所",
    "date": "2019-05-15",
    "number": "平成30年（わ）第833号"
   },
   "why": "首もすわらない子を激しく揺さぶり、ほかの方法を真剣に考えなかったことを重く見ました。一方で、愛情をもって育児に関わり、繰り返し虐待していた事件とは違うこと、すぐに救命の手当てをしたことから、求刑より軽い刑にしました。",
   "help": "child"
  },
  {
   "id": "101",
   "title": "睡眠薬入りのチョコレート",
   "headline": "女が、出会い系サイトで知り合った男性に睡眠薬入りのチョコレートを食べさせ、眠っている間にクレジットカードを盗んだ。",
   "charge": "昏酔強盗、詐欺",
   "chargeNote": "人を薬などで眠らせて物を盗む罪と、人をだます罪",
   "lawRange": "昏酔強盗は、強盗と同じ5年以上20年以下の懲役。事情によって減らせる",
   "facts": [
    {
     "text": "女は、約2週間で4回、同じやり方をした。盗んだカードは9枚だった。",
     "direction": "heavier"
    },
    {
     "text": "女には、心の病気や摂食障害があったと、医師が述べた。",
     "direction": "lighter"
    },
    {
     "text": "4人の男性全員に弁償し、示談が成立した。3人は、女を許すと言った。",
     "direction": "lighter"
    }
   ],
   "answer": {
    "kind": "prison",
    "months": 48,
    "probationYears": null,
    "display": "懲役4年"
   },
   "prosecutorRequest": "懲役7年",
   "court": "仙台地方裁判所",
   "year": 2016,
   "instance": "一審",
   "source": {
    "type": "court",
    "url": "https://www.courts.go.jp/assets/hanrei/hanrei-pdf-86511.pdf"
   },
   "checks": {
    "facts": "ai",
    "human": null,
    "finality": null
   },
   "record": {
    "court": "仙台地方裁判所",
    "date": "2016-12-15",
    "number": "平成27年（わ）第394号"
   },
   "why": "前もって薬入りのチョコレートを作り、居酒屋で食べさせるという、計画的でずるいやり方だったとしました。薬は体に害を与える危険があり、まねされやすいことも重く見ました。病気が、判断する力に大きく影響したとは認めませんでした。弁償が済み、3人が許していることは、軽くする方に考えました。"
  },
  {
   "id": "21",
   "title": "82歳の知人への暴行",
   "headline": "被告人が、路上に倒れた82歳の知人の頭や胸を、安全靴で20回以上蹴った。",
   "charge": "殺人未遂（起訴された罪）",
   "chargeNote": "殺意をもって人を死亡させようとしたが、死亡しなかった場合の罪",
   "lawRange": "殺人未遂は、殺人と同じ幅から減らせる。殺意がなかったと判断されると、もっと軽い傷害罪になる",
   "facts": [
    {
     "text": "知人は、仕事を手伝うなど、ふだんから被告人の世話をしていた。",
     "direction": "unknown"
    },
    {
     "text": "被告人は酔って、知人の家の玄関ドアを約20分間蹴り続けた。知人に一撃を受けて、激しく怒った。",
     "direction": "heavier"
    },
    {
     "text": "知人のけがは、約2週間の安静で治る程度だった。被告人は知人に20万円を払い、謝った。",
     "direction": "lighter"
    }
   ],
   "answer": {
    "kind": "prison",
    "months": 18,
    "probationYears": null,
    "display": "懲役1年6か月"
   },
   "prosecutorRequest": "懲役6年",
   "court": "福岡地裁",
   "year": 2004,
   "instance": "一審",
   "source": {
    "type": "court",
    "url": "https://www.courts.go.jp/assets/hanrei/hanrei-pdf-8126.pdf"
   },
   "checks": {
    "facts": "ai",
    "human": null,
    "finality": null
   },
   "record": {
    "court": "福岡地方裁判所",
    "date": "2004-10-18",
    "number": "平成16年（わ）第257号"
   },
   "why": "殺意があったとは言い切れないとして、殺人未遂ではなく、傷害の罪にしました。抵抗しない高齢の人を何度も蹴ったことは命に関わる危険があり、暴行などの前科も多いとしました。20万円を払って謝罪したことも、考えに入れました。"
  },
  {
   "id": "58",
   "title": "17歳の高校生の殺害",
   "headline": "18歳の少年が、仲間と一緒に、17歳の女子高校生を約40日間閉じ込め、暴行を続けて殺害した。",
   "charge": "殺人、監禁など",
   "chargeNote": "殺意をもって人を死亡させる罪や、人を閉じ込める罪",
   "lawRange": "当時の殺人は、死刑、無期懲役、3年以上の懲役。複数の罪をまとめて裁くと、年数の上限は20年",
   "facts": [
    {
     "text": "少年は、仲間の中心になって事件を進めた。",
     "direction": "heavier"
    },
    {
     "text": "少年は中学で柔道に打ち込み、就職してから約1年は、まじめに働いていた。",
     "direction": "lighter"
    },
    {
     "text": "少年の両親は、遺族に5000万円を差し出した。",
     "direction": "lighter"
    }
   ],
   "answer": {
    "kind": "prison",
    "months": 240,
    "probationYears": null,
    "display": "懲役20年（一審は懲役17年。一緒に裁かれた3人は、最も重い人で懲役5年以上10年以下）"
   },
   "prosecutorRequest": "無期懲役",
   "court": "東京高裁",
   "year": 1991,
   "instance": "二審",
   "source": {
    "type": "court",
    "url": "https://www.courts.go.jp/assets/hanrei/hanrei-pdf-20261.pdf",
    "known": "女子高生コンクリート詰め殺人事件",
    "wiki": "女子高生コンクリート詰め殺人事件",
    "show": true
   },
   "checks": {
    "facts": "ai",
    "human": null,
    "finality": null
   },
   "record": {
    "court": "東京高等裁判所",
    "date": "1991-07-12",
    "number": "平成2年（う）第1058号"
   },
   "after": "罪を犯した時に18歳未満だった人に、死刑を科すことは、法律で禁じられています。この少年は18歳だったので、死刑や無期懲役を選ぶこともできました。少年法は、罪を犯した時に少年だった人の名前や顔写真を伝えることを、原則として禁じています。",
   "afterTitle": "少年に対する刑",
   "requestSource": "https://ja.wikipedia.org/wiki/女子高生コンクリート詰め殺人事件",
   "why": "中心になって、むごい暴行と殺害を進めたことを重く見ました。少年だということだけを理由に、刑を軽くすることはできないとしました。まじめに働いた時期があったこと、両親が遺族に5000万円を差し出したことなども考えに入れたうえで、一審より重い刑にしました。",
   "final": "上告せず、1991年7月に確定"
  },
  {
   "id": "135",
   "title": "パトカーから逃げた車",
   "headline": "パトカーに追われた男の車が、時速約160キロで赤信号の交差点に入り、別の車に衝突した。1人が死亡し、4人がけがをした。",
   "charge": "危険運転致死傷、道路交通法違反、詐欺",
   "chargeNote": "危険な運転で人を死なせたり、けがをさせたりする罪と、助けずに逃げる罪、人をだます罪",
   "lawRange": "危険運転致死は、1年以上20年以下の懲役。複数の罪をまとめて裁くと、上限は30年になる",
   "facts": [
    {
     "text": "男は酒を飲んでいた。助けも呼ばずに、そのまま逃げた。",
     "direction": "heavier"
    },
    {
     "text": "男は、警察官のふりをしてお年寄り3人から約3600万円をだまし取った詐欺にも、関わっていた。それが見つかるのも恐れていた。",
     "direction": "heavier"
    },
    {
     "text": "詐欺での男の役割は、お金を受け取る人を紹介することだった。受け取った報酬は、約30万円だった。",
     "direction": "lighter"
    }
   ],
   "answer": {
    "kind": "prison",
    "months": 204,
    "probationYears": null,
    "display": "懲役17年"
   },
   "prosecutorRequest": "懲役20年",
   "court": "東京地方裁判所",
   "year": 2017,
   "instance": "一審",
   "source": {
    "type": "court",
    "url": "https://www.courts.go.jp/assets/hanrei/hanrei-pdf-87305.pdf"
   },
   "checks": {
    "facts": "ai",
    "human": null,
    "finality": null
   },
   "record": {
    "court": "東京地方裁判所",
    "date": "2017-10-17",
    "number": "平成28年（合わ）第94号"
   },
   "why": "交通ルールを全く無視した、危険きわまりない運転だとしました。青信号で進んでいた人には、何の落ち度もありませんでした。詐欺でも、なくてはならない役割をしたとしました。恵まれない生い立ちがあったとしても、責任を大きく減らすものではないとしました。"
  },
  {
   "id": "111",
   "title": "弁護士への嫌がらせ",
   "headline": "男が、弁護士に嫌がらせをする集まりで目立とうとして、大学に爆破予告を送り、他人の名前で書類を作るなどした。",
   "charge": "威力業務妨害、著作権法違反、窃盗など",
   "chargeNote": "仕事を妨害する罪、人の作品を無断で使う罪、人の物を盗む罪など",
   "lawRange": "窃盗と著作権法違反は、どちらも10年以下の懲役など。複数の罪をまとめて裁くと、上限は15年になる",
   "facts": [
    {
     "text": "男は、ネットで知り合った匿名の人たちの集まりに入っていた。だれもしていないことをして、認められたいと考えた。",
     "direction": "unknown"
    },
    {
     "text": "男は、アニメなど109作品の動画を違法にアップロードした。他人のカードでDVDも買い、盗んでいた。",
     "direction": "heavier"
    },
    {
     "text": "爆破予告を送る作業をしたのは仲間だった。男に前科はなく、反省していた。",
     "direction": "lighter"
    }
   ],
   "answer": {
    "kind": "prison",
    "months": 36,
    "probationYears": null,
    "display": "懲役3年"
   },
   "prosecutorRequest": "懲役5年",
   "court": "東京地方裁判所",
   "year": 2024,
   "instance": "一審",
   "source": {
    "type": "court",
    "url": "https://www.courts.go.jp/assets/hanrei/hanrei-pdf-93545.pdf"
   },
   "checks": {
    "facts": "ai",
    "human": null,
    "finality": null
   },
   "record": {
    "court": "東京地方裁判所",
    "date": "2024-06-13",
    "number": "令和5年（刑わ）第1462号"
   },
   "why": "集まりの中で認められたいという身勝手な動機で、次々と罪を重ねたとしました。爆破予告は、男が言い出し、大学のFAX番号も集めていたので、重要な役割をしたとしました。学生を帰らせるなど、大学に大きな影響が出ました。罪を認めて反省していることや、前科がないことも考えに入れました。"
  },
  {
   "id": "112",
   "title": "無言電話1212回",
   "headline": "交際相手とほかの女性の仲を疑った人が、その女性の夫の会社に、1212回の無言電話をかけるなどした。",
   "charge": "脅迫、業務妨害、名誉毀損など",
   "chargeNote": "人をおどす罪、仕事を妨害する罪、人の評判を傷つける罪など",
   "lawRange": "名誉毀損と業務妨害は、どちらも3年以下の懲役か、50万円以下の罰金",
   "facts": [
    {
     "text": "家の鍵穴に3回接着剤を入れ、車のタイヤを4本ともパンクさせた。「殺してやる」というメールも送った。",
     "direction": "heavier"
    },
    {
     "text": "女性の子どもが通う小学校で、悪口を書いた紙をまいた。子どもの名前も書いてあった。",
     "direction": "heavier"
    },
    {
     "text": "この人は、前に学校の先生をしていた。",
     "direction": "heavier"
    }
   ],
   "answer": {
    "kind": "prison",
    "months": 24,
    "probationYears": null,
    "display": "懲役2年"
   },
   "prosecutorRequest": "懲役3年",
   "court": "福岡地方裁判所",
   "year": 2001,
   "instance": "一審",
   "source": {
    "type": "court",
    "url": "https://www.courts.go.jp/assets/hanrei/hanrei-pdf-8217.pdf"
   },
   "checks": {
    "facts": "ai",
    "human": null,
    "finality": null
   },
   "record": {
    "court": "福岡地方裁判所",
    "date": "2001-12-19",
    "number": "平成13年（わ）第184号"
   },
   "why": "家、車、学校、夫の会社と、家族の生活のあらゆる場所をねらった、とても陰湿でしつこい犯行だとしました。特に、先生をしていたのに、子どもたちへの悪い影響を考えず、小学校で紙をまいたことを重く見ました。"
  },
  {
   "id": "78",
   "title": "5歳の男の子の死亡",
   "headline": "女が、知り合いの母親と一緒に、その5歳の息子に十分な食事を与えず、死なせた。",
   "charge": "保護責任者遺棄致死、詐欺、窃盗",
   "chargeNote": "世話をする立場の人が必要な世話をせずに死なせる罪、人をだましてお金を受け取る罪、物を盗む罪",
   "lawRange": "保護責任者遺棄致死は、3年以上20年以下の懲役。複数の罪をまとめて裁くと、上限は30年になる",
   "facts": [
    {
     "text": "女は母親の「ママ友」だった。うそを重ねて母親を孤立させ、198万円余りを取っていた。",
     "direction": "heavier"
    },
    {
     "text": "女は家族ではなく、男の子を育てる立場ではなかった。",
     "direction": "notCounted",
     "courtNote": "中心になっていたことを重く見て、刑を軽くする理由にしなかった"
    },
    {
     "text": "女は「母親に頼まれて、演技をしただけだ」と主張した。",
     "direction": "notCounted",
     "courtNote": "不自然で、信用できないとした"
    }
   ],
   "answer": {
    "kind": "prison",
    "months": 180,
    "probationYears": null,
    "display": "懲役15年（母親は別の裁判で、懲役5年）"
   },
   "prosecutorRequest": "懲役15年",
   "court": "福岡地方裁判所",
   "year": 2022,
   "instance": "一審",
   "source": {
    "type": "court",
    "url": "https://www.courts.go.jp/assets/hanrei/hanrei-pdf-92340.pdf",
    "known": "篠栗男児餓死事件",
    "wiki": "篠栗男児餓死事件",
    "show": true
   },
   "checks": {
    "facts": "ai",
    "human": null,
    "finality": null
   },
   "record": {
    "court": "福岡地方裁判所",
    "date": "2022-09-21",
    "number": "令和3年（わ）第299号"
   },
   "why": "うそと支配で母親を孤立させ、食事を与えない状態を、中心になって作ったとしました。長い間飢えさせたことは、あまりにも残酷だとしました。反省もしておらず、同情できる点は全くないとして、求刑どおりの刑にしました。",
   "final": "二審も認め、2023年3月に確定",
   "help": "child"
  },
  {
   "id": "72",
   "title": "38歳の妻の死亡",
   "headline": "夫が、自宅で38歳の妻の首を圧迫して殺害したとして、殺人の罪に問われた。",
   "charge": "殺人",
   "chargeNote": "殺意をもって人を死亡させる罪",
   "lawRange": "死刑、無期懲役、5年以上の懲役。事情によって減らせる",
   "facts": [
    {
     "text": "夫は「妻は自殺した」と話し、無罪を主張した。",
     "direction": "notCounted",
     "courtNote": "夫の話は不自然で、信用できないとした"
    },
    {
     "text": "寝室のマットレスに、妻のだ液がまじった血の跡などが残っていた。",
     "direction": "heavier"
    },
    {
     "text": "最高裁は一度、調べ方が足りないとして、二審をやり直させた。",
     "direction": "unknown"
    }
   ],
   "answer": {
    "kind": "prison",
    "months": 132,
    "probationYears": null,
    "display": "懲役11年（一審も懲役11年。やり直したあとの二審でも変わらなかった）"
   },
   "prosecutorRequest": "不明",
   "court": "東京高等裁判所",
   "year": 2024,
   "instance": "やり直しの二審",
   "source": {
    "type": "court",
    "url": "https://www.courts.go.jp/assets/hanrei/hanrei-pdf-93305.pdf"
   },
   "checks": {
    "facts": "ai",
    "human": null,
    "finality": null
   },
   "record": {
    "court": "東京高等裁判所",
    "date": "2024-07-18",
    "number": "令和4年（う）第1834号"
   },
   "why": "寝室に残った跡などから、夫が寝室で妻の首を圧迫したと認めました。自殺だったという夫の話は、救急隊にそのことを説明していないなど、不自然だとしました。そのため、一審の有罪の判断を支持し、懲役11年のままにしました。",
   "final": "2025年3月に、最高裁が認めて確定"
  },
  {
   "id": "116",
   "title": "カナダから届いた郵便",
   "headline": "被告人は、覚醒剤約2キロが入ったカナダからの郵便物を、日本で受け取る役をした。",
   "charge": "覚醒剤取締法違反、関税法違反",
   "chargeNote": "利益のために、覚醒剤を日本に持ち込む罪",
   "lawRange": "無期懲役、または3年以上の懲役。1000万円以下の罰金を一緒に科すこともできる",
   "facts": [
    {
     "text": "被告人は、仲間の指示に従う立場だった。計画を立てた人は、別にいた。",
     "direction": "unknown"
    },
    {
     "text": "被告人は、違法な薬物かもしれないと強く感じていた。それでも、報酬がほしくて引き受けた。",
     "direction": "heavier"
    },
    {
     "text": "被告人は事実を認めた。母が監督すると約束した。",
     "direction": "lighter"
    }
   ],
   "answer": {
    "kind": "prison",
    "months": 108,
    "probationYears": null,
    "display": "懲役9年（ほかに、罰金300万円）"
   },
   "prosecutorRequest": "懲役10年と、罰金300万円",
   "court": "札幌地方裁判所",
   "year": 2019,
   "instance": "一審",
   "source": {
    "type": "court",
    "url": "https://www.courts.go.jp/assets/hanrei/hanrei-pdf-88966.pdf"
   },
   "checks": {
    "facts": "ai",
    "human": null,
    "finality": null
   },
   "record": {
    "court": "札幌地方裁判所",
    "date": "2019-09-20",
    "number": "令和元年（わ）第333号"
   },
   "why": "約2キロという大量の覚醒剤が、日本で広まる危険が大きかったとしました。指示に従う立場でも、受け取る役はなくてはならないものだとしました。薬物の密輸を防ぐため、厳しく罰する必要があるとも述べています。罰金300万円も命じました。"
  },
  {
   "id": "54",
   "title": "酔った女性への性的暴行",
   "headline": "男が、飲食店で酒に酔い、眠り込んだ女性に、性的暴行をした。",
   "charge": "準強姦（当時の罪名）",
   "chargeNote": "酔うなどして抵抗できない人に、性的暴行をする罪。いまは「不同意性交等」という罪になっている",
   "lawRange": "当時の準強姦は、3年以上20年以下の懲役",
   "facts": [
    {
     "text": "男は「女性が抵抗できない状態だとは、思わなかった」と話した。",
     "direction": "notCounted",
     "courtNote": "眠り込んでいるのを直接見ていたので、分かっていたことは明らかだとした"
    },
    {
     "text": "女性が酒に酔って抵抗できない状態だったことは、一審も認めた。",
     "direction": "heavier"
    },
    {
     "text": "二審で裁判官たちが改めて質問した時、男は答えなかった。",
     "direction": "unknown"
    }
   ],
   "answer": {
    "kind": "prison",
    "months": 48,
    "probationYears": null,
    "display": "懲役4年（一審は無罪。二審で懲役4年になり、最高裁も認めた）"
   },
   "prosecutorRequest": "懲役4年",
   "court": "最高裁",
   "year": 2021,
   "instance": "最高裁",
   "source": {
    "type": "court",
    "url": "https://www.courts.go.jp/assets/hanrei/hanrei-pdf-90293.pdf"
   },
   "checks": {
    "facts": "ai",
    "human": null,
    "finality": null
   },
   "record": {
    "court": "最高裁判所",
    "date": "2021-05-12",
    "number": "令和2年（あ）第343号"
   },
   "requestSource": "http://jin115.com/archives/52250502.html（当時の報道の転載）",
   "why": "男は「抵抗できない状態だとは思わなかった」と話しました。女性が眠り込んでいるのを直接見ていたので、分かっていたことは明らかだとして、有罪を認めました。",
   "help": "sexual"
  },
  {
   "id": "117",
   "title": "床下に隠された母",
   "headline": "子が、亡くなった93歳の母の遺体を家の床下に隠し、母の年金を受け取り続けた。",
   "charge": "死体遺棄、詐欺",
   "chargeNote": "遺体を隠したり捨てたりする罪と、人をだましてお金を受け取る罪",
   "lawRange": "死体遺棄は3年以下の懲役。詐欺は10年以下の懲役",
   "facts": [
    {
     "text": "子は、母の年金に頼って暮らしていた。死亡を届けると、生活できなくなると考えた。",
     "direction": "unknown"
    },
    {
     "text": "子は、生きていた時の母を、熱心に介護していたようだった。",
     "direction": "lighter"
    },
    {
     "text": "子は別の罪で、執行猶予の期間中だった。だまし取った年金は、約53万円だった。",
     "direction": "heavier"
    }
   ],
   "answer": {
    "kind": "prison",
    "months": 18,
    "probationYears": null,
    "display": "懲役1年6か月"
   },
   "prosecutorRequest": "懲役2年6か月",
   "court": "大分地方裁判所",
   "year": 2025,
   "instance": "一審",
   "source": {
    "type": "court",
    "url": "https://www.courts.go.jp/assets/hanrei/hanrei-pdf-94709.pdf"
   },
   "checks": {
    "facts": "ai",
    "human": null,
    "finality": null
   },
   "record": {
    "court": "大分地方裁判所",
    "date": "2025-09-05",
    "number": "令和7年（わ）第138号"
   },
   "why": "年金をもらい続けるために遺体を隠したことを、強く責めました。シートやブロックで隠すなど手が込んでいて、執行猶予の期間中だったことも重いとしました。一方で、罪を認めて反省していることと、母を熱心に介護していた様子があることを考えに入れました。"
  },
  {
   "id": "126",
   "title": "駅前での元交際相手の殺害",
   "headline": "男が、駅の近くの路上で、38歳の元交際相手を包丁で刺して殺害した。",
   "charge": "殺人、ストーカー規制法違反、傷害など",
   "chargeNote": "殺意をもって人を死亡させる罪と、つきまとう罪など",
   "lawRange": "死刑、無期懲役、5年以上の懲役。事情によって減らせる",
   "facts": [
    {
     "text": "男は、女性に近づいてはいけないという命令を、警察から受けていた。女性は何度も警察に相談していた。",
     "direction": "heavier"
    },
    {
     "text": "待ち伏せしたのではなく、偶然見かけて声をかけた。女性が警察を呼ぼうとしたため、かっとなって刺した。",
     "direction": "notCounted",
     "courtNote": "計画的ではなかったと認めた"
    },
    {
     "text": "男は職場でも責められ、「罰金」として多額のお金を求められて、生活に困っていた。",
     "direction": "unknown"
    }
   ],
   "answer": {
    "kind": "prison",
    "months": 240,
    "probationYears": null,
    "display": "懲役20年"
   },
   "prosecutorRequest": "懲役30年",
   "court": "福岡地方裁判所",
   "year": 2024,
   "instance": "一審",
   "source": {
    "type": "court",
    "url": "https://www.courts.go.jp/assets/hanrei/hanrei-pdf-93338.pdf",
    "known": "博多駅前のストーカー殺人事件"
   },
   "checks": {
    "facts": "ai",
    "human": null,
    "finality": null
   },
   "record": {
    "court": "福岡地方裁判所",
    "date": "2024-06-28",
    "number": "令和5年（わ）第61号"
   },
   "why": "少なくとも17回刺し、倒れたあとも続けた、強い殺意による残忍な犯行だとしました。警察に相談した女性に落ち度は全くなく、逆恨みだとしました。一方で、計画的ではなかったことや、職場で追い詰められていたことは、すべてが自業自得とまでは言えないとして、求刑より軽い刑にしました。",
   "final": "控訴がなく、2024年7月に確定"
  },
  {
   "id": "59",
   "title": "写真館の店主の殺害",
   "headline": "16歳の少年が、写真館の71歳の店主を襲い、殺害した。",
   "charge": "殺人",
   "chargeNote": "殺意をもって人を死亡させる罪",
   "lawRange": "16歳には死刑を科せない。当時選べたのは、無期懲役、10年以上15年以下の懲役、「5年以上10年以下」のように幅のある懲役など",
   "facts": [
    {
     "text": "少年は、いら立ちをぶつけるために襲った。店主とは、数回会っただけだった。",
     "direction": "heavier"
    },
    {
     "text": "少年に、非行の記録はなかった。人との付き合い方が、十分に身についていなかった。",
     "direction": "lighter"
    },
    {
     "text": "少年の母親は、遺族に1000万円を払うと申し出た。",
     "direction": "lighter"
    }
   ],
   "answer": {
    "kind": "prison",
    "months": 120,
    "probationYears": null,
    "display": "懲役5年以上10年以下"
   },
   "prosecutorRequest": "懲役15年",
   "court": "和歌山地裁",
   "year": 2007,
   "instance": "一審",
   "source": {
    "type": "court",
    "url": "https://www.courts.go.jp/assets/hanrei/hanrei-pdf-36271.pdf"
   },
   "checks": {
    "facts": "ai",
    "human": null,
    "finality": null
   },
   "record": {
    "court": "和歌山地方裁判所",
    "date": "2007-07-31",
    "number": "平成18年（わ）第506号"
   },
   "after": "「5年以上10年以下」のように幅のある刑は、立ち直りの様子を見て、出る時期を決められるようにしたものです。当時は、これが幅のある刑の上限でした。2014年に「10年以上15年以下」まで重くできるように変わりました。",
   "afterTitle": "少年に対する刑",
   "why": "身を守ろうとする相手を、一方的に攻撃し続けたことを重く見ました。反省が足りず、母親のせいにする態度も目立ったとしました。一方で、心の不調の影響もあり、それまで非行がなく、立ち直る可能性は十分あるとしました。"
  },
  {
   "id": "127",
   "title": "連続ガスボンベ爆発",
   "headline": "被告人が、約2か月の間に、駐車場や大型店などで、ガスボンベを5回爆発させた。",
   "charge": "現住建造物等放火、激発物破裂、窃盗など",
   "chargeNote": "建物に火をつける罪、ガスなどを爆発させて物を壊す罪、人の物を盗む罪など",
   "lawRange": "死刑、無期懲役、5年以上の懲役。事情によって減らせる",
   "facts": [
    {
     "text": "被告人は、年賀はがき約1900枚を盗んだ疑いで調べられ、警察を恨んでいた。",
     "direction": "unknown"
    },
    {
     "text": "回を重ねるごとに、ボンベの数を増やし、画びょうや釘が飛び散るようにしていた。",
     "direction": "heavier"
    },
    {
     "text": "裁判では、盗みは認めたが、爆発については「自分ではない」と主張した。",
     "direction": "unknown"
    }
   ],
   "answer": {
    "kind": "prison",
    "months": 216,
    "probationYears": null,
    "display": "懲役18年"
   },
   "prosecutorRequest": "懲役20年",
   "court": "札幌地方裁判所",
   "year": 2016,
   "instance": "一審",
   "source": {
    "type": "court",
    "url": "https://www.courts.go.jp/assets/hanrei/hanrei-pdf-85911.pdf",
    "known": "札幌連続ボンベ爆発事件",
    "wiki": "札幌連続ボンベ爆発事件",
    "show": true
   },
   "checks": {
    "facts": "ai",
    "human": null,
    "finality": null
   },
   "record": {
    "court": "札幌地方裁判所",
    "date": "2016-03-11",
    "number": "平成26年（わ）第396号"
   },
   "why": "営業中の店や、夜の共同住宅など、人が大勢いる場所をねらった、とても危険な犯行だとしました。警察の調べ方に責められる点はなく、逆恨みだとしました。関係のない店や人を巻き込んだことも強く責め、同じような事件の中でも、まれに見るほど重いとしました。"
  },
  {
   "id": "128",
   "title": "歌う投資家",
   "headline": "男が、海外で成功した資産家だとうそをつき、高い利息が付くと言って、8人から約1億円をだまし取った。",
   "charge": "詐欺、出資法違反",
   "chargeNote": "人をだましてお金を受け取る罪と、許可なく大勢からお金を集める罪",
   "lawRange": "詐欺は10年以下の懲役。複数の罪をまとめて裁くと、上限は15年になる",
   "facts": [
    {
     "text": "集めたお金は運用せず、前の客への支払いに回していた。毎月2％から3％の利息を約束していた。",
     "direction": "heavier"
    },
    {
     "text": "男は全国で会議を開き、歌手のようなライブまで開いて、客を信じさせていた。勧誘した人たちも、だまされていた。",
     "direction": "heavier"
    },
    {
     "text": "男は事業に失敗し、億単位の借金を抱えていた。返ってきたお金は、600万円余りだけだった。",
     "direction": "heavier"
    }
   ],
   "answer": {
    "kind": "prison",
    "months": 96,
    "probationYears": null,
    "display": "懲役8年（ほかに、罰金200万円）"
   },
   "prosecutorRequest": "懲役10年と、罰金200万円",
   "court": "名古屋地方裁判所",
   "year": 2021,
   "instance": "一審",
   "source": {
    "type": "court",
    "url": "https://www.courts.go.jp/assets/hanrei/hanrei-pdf-90639.pdf"
   },
   "checks": {
    "facts": "ai",
    "human": null,
    "finality": null
   },
   "record": {
    "court": "名古屋地方裁判所",
    "date": "2021-06-16",
    "number": "平成31年（わ）第451号"
   },
   "why": "初めは約束どおり利息を払って信用させ、ライブまで開いて客をだます、巧妙で大胆なやり方だったとしました。だまされた人が、知らずに次の人を誘う仕組みを作ったことも重く見ました。払うお金が足りなくなっても、さらに集めるよう指示していて、同情できる点は全くないとしました。"
  },
  {
   "id": "125",
   "title": "5歳の娘の死亡",
   "headline": "母が、夫と一緒に、5歳の娘に十分な食事を与えず、弱っても病院に連れて行かずに死なせた。",
   "charge": "保護責任者遺棄致死",
   "chargeNote": "世話をする立場の人が必要な世話をせずに死なせる罪",
   "lawRange": "3年以上20年以下の懲役。事情によって減らせる",
   "facts": [
    {
     "text": "約1か月の間に、娘の体重は4分の1減った。母は夫の暴力を知っていて、虐待が見つかることを恐れて病院へ行かなかった。",
     "direction": "heavier"
    },
    {
     "text": "母は、夫から言葉などで追い詰める暴力を受けていて、逆らいにくかった。",
     "direction": "lighter"
    },
    {
     "text": "母は、夫に隠れて娘に食べさせたり、離婚を切り出したりしたこともあった。",
     "direction": "notCounted",
     "courtNote": "自分の意思で動けていた証拠だとも見た"
    }
   ],
   "answer": {
    "kind": "prison",
    "months": 96,
    "probationYears": null,
    "display": "懲役8年（一審も懲役8年。二審は一審の刑を認めた。夫は別の裁判で、懲役13年）"
   },
   "prosecutorRequest": "懲役11年",
   "court": "東京高等裁判所",
   "year": 2020,
   "instance": "二審",
   "source": {
    "type": "court",
    "url": "https://www.courts.go.jp/assets/hanrei/hanrei-pdf-89742.pdf",
    "known": "目黒女児虐待事件",
    "wiki": "目黒女児虐待事件",
    "show": true
   },
   "checks": {
    "facts": "ai",
    "human": null,
    "finality": null
   },
   "record": {
    "court": "東京高等裁判所",
    "date": "2020-09-08",
    "number": "令和元年（う）第1922号"
   },
   "why": "食事の制限はひどいもので、娘の命は両親だけにかかっていたとしました。夫に追い詰められていた影響は、考えに入れるべきだとしました。一方で、夫に隠れて食べさせるなど、自分の意思で動けていたので、完全に支配されていたとは言えないとしました。助けられたのに助けなかった責任は重いとしています。",
   "help": "child"
  },
  {
   "id": "132",
   "title": "高速バスの乗っ取り",
   "headline": "男が、走っている高速バスの運転手に包丁を突きつけ、乗客ら34人を人質にした。",
   "charge": "人質による強要など",
   "chargeNote": "人質を取って、要求を通そうとする罪",
   "lawRange": "人質による強要は、6か月以上10年以下の懲役",
   "facts": [
    {
     "text": "男は80万円の借金があり、仕事も失っていた。この日、母に家を出るように言われ、見捨てられたと思い込んだ。",
     "direction": "unknown"
    },
    {
     "text": "男は、社会を騒がせて注目されたいと考えた。デパートで、乗客からよく見える大きな包丁を選んで買った。",
     "direction": "heavier"
    },
    {
     "text": "止まってから、乗客は約8分後に、運転手は約45分後に解放された。",
     "direction": "lighter"
    }
   ],
   "answer": {
    "kind": "prison",
    "months": 48,
    "probationYears": null,
    "display": "懲役4年"
   },
   "prosecutorRequest": "懲役5年",
   "court": "長野地方裁判所",
   "year": 2004,
   "instance": "一審",
   "source": {
    "type": "court",
    "url": "https://www.courts.go.jp/assets/hanrei/hanrei-pdf-6490.pdf"
   },
   "checks": {
    "facts": "ai",
    "human": null,
    "finality": null
   },
   "record": {
    "court": "長野地方裁判所",
    "date": "2004-02-18",
    "number": "平成15年（わ）第231号"
   },
   "why": "絶望してやけになり、注目を集めるために多くの人を危険にさらした、短絡的で自己中心的な犯行だとしました。目立つ包丁を選び、乗客の様子を前もって確かめるなど、準備もしていました。同情できる点はないとしました。"
  },
  {
   "id": "133",
   "title": "会社のコピー機で作った偽札",
   "headline": "会社員が、会社のパソコンとコピー機で1万円札を18枚作り、そのうち3枚を使った。",
   "charge": "通貨偽造、偽造通貨行使",
   "chargeNote": "偽のお金を作ったり、使ったりする罪",
   "lawRange": "無期懲役、または3年以上の懲役。事情によって減らせる",
   "facts": [
    {
     "text": "会社員は、女子高校生にお金を払って会う約束をしていて、そのお金に困っていた。相手は警察に言えないだろうと考えた。",
     "direction": "heavier"
    },
    {
     "text": "会社員は、仕事のあとに約1週間、色や大きさを直しながら作った。渡す時は、封筒に入れていた。",
     "direction": "heavier"
    },
    {
     "text": "会社の社長は雇い続けると話し、従業員も軽い刑を求める書面を出した。前科はなかった。",
     "direction": "lighter"
    }
   ],
   "answer": {
    "kind": "prison",
    "months": 20,
    "probationYears": null,
    "display": "懲役1年8か月"
   },
   "prosecutorRequest": "不明",
   "court": "新潟地方裁判所",
   "year": 2003,
   "instance": "一審",
   "source": {
    "type": "court",
    "url": "https://www.courts.go.jp/assets/hanrei/hanrei-pdf-6513.pdf"
   },
   "checks": {
    "facts": "ai",
    "human": null,
    "finality": null
   },
   "record": {
    "court": "新潟地方裁判所",
    "date": "2003-09-16",
    "number": "平成15年（わ）第211号"
   },
   "why": "会社の機械を使い、ばれないように工夫した、ずるくて計画的な犯行だとしました。お金への信用を守るため、まねをする人を防ぐ必要もあるとしました。本物とは色や紙が違っていたことや、立ち直りを支える人がいることを、最大限考えに入れても、刑務所に入る刑が必要だとしました。求刑は判決文に書かれていません。"
  },
  {
   "id": "134",
   "title": "住宅のそばのたき火",
   "headline": "ホームレスの男が、深夜、住宅のすぐそばで物を燃やした。火が家に燃え移り、住んでいた2人が死亡した。",
   "charge": "現住建造物等放火、重過失致死など",
   "chargeNote": "人が住んでいる建物に火をつける罪と、ひどい不注意で人を死なせる罪",
   "lawRange": "死刑、無期懲役、5年以上の懲役。事情によって減らせる",
   "facts": [
    {
     "text": "男は、ホームレスの生活などでたまった気持ちを晴らそうとしていた。",
     "direction": "unknown"
    },
    {
     "text": "初めから家を燃やすつもりだったとまでは、認められなかった。油も使っていなかった。",
     "direction": "notCounted",
     "courtNote": "それでも、同じような事件の中で重い方だとした"
    },
    {
     "text": "男には認知症があり、知的な力も低かった。前科はなかった。",
     "direction": "notCounted",
     "courtNote": "事件に直接は関係しないとして、大きくは考えなかった"
    }
   ],
   "answer": {
    "kind": "prison",
    "months": 192,
    "probationYears": null,
    "display": "懲役16年"
   },
   "prosecutorRequest": "懲役16年",
   "court": "大阪地方裁判所",
   "year": 2020,
   "instance": "一審",
   "source": {
    "type": "court",
    "url": "https://www.courts.go.jp/assets/hanrei/hanrei-pdf-89617.pdf"
   },
   "checks": {
    "facts": "ai",
    "human": null,
    "finality": null
   },
   "record": {
    "court": "大阪地方裁判所",
    "date": "2020-07-08",
    "number": "令和元年（わ）第2326号"
   },
   "why": "何の落ち度もない2人が亡くなった、取り返しのつかない結果を重く見ました。人が住んでいると知っていて、火が見つかりにくい深夜に、燃えそうな物を足して炎を大きくしていました。関係のない家を巻き込んだ動機に、同情できる点はないとして、求刑どおりの刑にしました。"
  },
  {
   "id": "136",
   "title": "夜の道にいた子ども2人",
   "headline": "男が運転する軽トラックが、夜、道の端にいた12歳と8歳の子ども2人をはねて、死亡させた。",
   "charge": "危険運転致死、器物損壊",
   "chargeNote": "酒の影響などで正常な運転が難しい状態や、ほかの車を妨害する運転などで、人を死なせたり、けがをさせたりする罪",
   "lawRange": "危険運転致死は、1年以上20年以下の懲役",
   "facts": [
    {
     "text": "男は酒を飲んでいて、運転しながら居眠りをした。コンビニの駐車場を出て、約3分後のことだった。",
     "direction": "heavier"
    },
    {
     "text": "男は前から、酒を飲んで運転することを繰り返していた。",
     "direction": "heavier"
    },
    {
     "text": "男は反省していた。保険から賠償金の一部が支払われ、残りも払われる見込みだった。",
     "direction": "lighter"
    }
   ],
   "answer": {
    "kind": "prison",
    "months": 168,
    "probationYears": null,
    "display": "懲役14年"
   },
   "prosecutorRequest": "懲役18年",
   "court": "神戸地方裁判所",
   "year": 2012,
   "instance": "一審",
   "source": {
    "type": "court",
    "url": "https://www.courts.go.jp/assets/hanrei/hanrei-pdf-83437.pdf"
   },
   "checks": {
    "facts": "ai",
    "human": null,
    "finality": null
   },
   "record": {
    "court": "神戸地方裁判所",
    "date": "2012-12-12",
    "number": "平成23年（わ）第1226号"
   },
   "why": "幼い子どもを一度に2人失った遺族の悲しみは、察しきれないとしました。飲酒運転を繰り返し、いけないことだという意識が弱かったことが、事故の原因の1つだとしました。反省していることや、賠償が進んでいることなどを考えに入れ、求刑より軽い刑にしました。"
  },
  {
   "id": "137",
   "title": "学校法人の補助金",
   "headline": "学校法人の理事長が、小学校の建設費や幼稚園の先生の数などを偽り、国や府や市の補助金、約1億7000万円をだまし取った。",
   "charge": "詐欺",
   "chargeNote": "人をだましてお金を受け取る罪",
   "lawRange": "詐欺は10年以下の懲役。複数の罪をまとめて裁くと、上限は15年になる",
   "facts": [
    {
     "text": "お金は、建てる予定の小学校や、運営する幼稚園のために使うつもりだった。",
     "direction": "notCounted",
     "courtNote": "自分のために使うつもりがなくても、詐欺になるとした"
    },
    {
     "text": "役所から指摘されたあと、関係者に指示して、うその書類を作らせていた。",
     "direction": "heavier"
    },
    {
     "text": "この学校法人に国の土地が大きく値引きされて売られたことが、国会でも問題になっていた。",
     "direction": "unknown"
    }
   ],
   "answer": {
    "kind": "prison",
    "months": 60,
    "probationYears": null,
    "display": "懲役5年（一審も懲役5年。二審は一審の刑を認めた。妻は懲役2年6か月）"
   },
   "prosecutorRequest": "懲役7年",
   "court": "大阪高等裁判所",
   "year": 2022,
   "instance": "二審",
   "source": {
    "type": "court",
    "url": "https://www.courts.go.jp/assets/hanrei/hanrei-pdf-91249.pdf",
    "known": "森友学園問題",
    "wiki": "森友学園問題",
    "show": true
   },
   "checks": {
    "facts": "ai",
    "human": null,
    "finality": null
   },
   "record": {
    "court": "大阪高等裁判所",
    "date": "2022-04-18",
    "number": "令和2年（う）第479号"
   },
   "why": "理事長は、契約書の金額を水増しするなどして補助金を申請していて、事件の中心人物だったとしました。幼稚園の経営のためでも、本来受け取れないお金をだまし取ったことに変わりはないとしました。妻も一緒に罪に問われ、一審の執行猶予が、二審で懲役2年6か月の実刑に変わりました。",
   "final": "最高裁も認め、2023年1月に決定",
   "requestSource": "報道"
  }
 ]
};
