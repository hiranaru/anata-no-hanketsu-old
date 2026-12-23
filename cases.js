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
 "version": "2026-12-23-21",
 "cases": [
  {
   "id": "81",
   "title": "銀行の貸金庫",
   "headline": "銀行の支店長代理が、客の貸金庫から、約3億9000万円分の金塊や現金を盗んだ。",
   "charge": "窃盗",
   "chargeNote": "人の物を盗む罪",
   "lawRange": "窃盗は10年以下の懲役か、50万円以下の罰金。複数の罪をまとめて裁くと、懲役の上限は15年になる",
   "ruler": {
    "fine": false,
    "suspended": true,
    "prisonMin": 12,
    "prisonMax": 180,
    "life": false,
    "death": false
   },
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
   "reasonHeavier": [
    "銀行に信頼された立場と、予備の鍵を悪用した",
    "別の客の物を移して、被害を広げた",
    "家族や上司に相談せず、短絡的に繰り返した"
   ],
   "reasonLighter": [
    "ほかの盗みも説明し、被害の回復につながった",
    "反省し、治療に取り組んでいる",
    "前科が見当たらない"
   ],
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
   "care": "",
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
   "ruler": {
    "fine": false,
    "suspended": true,
    "prisonMin": 12,
    "prisonMax": 240,
    "life": true,
    "death": true
   },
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
   "reasonHeavier": [
    "動機が短絡的で身勝手だった",
    "施設の人たちに与えた衝撃が大きい"
   ],
   "reasonLighter": [
    "計画性がなく衝動的だった",
    "反省し謝罪している",
    "前科がなく、77歳と高齢である"
   ],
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
   "why": "動機は短絡的で身勝手で、施設の人たちに与えた衝撃も大きいとしました。一方で、前から計画した犯行ではないこと、反省して謝罪していること、77歳で前科がないことも考えに入れ、求刑より軽い刑にしました。",
   "care": "death"
  },
  {
   "id": "70",
   "title": "顧客情報の持ち出し",
   "headline": "システムエンジニアが、会社の顧客の情報を約2989万件持ち出し、一部を名簿業者に渡した。",
   "charge": "不正競争防止法違反",
   "chargeNote": "会社の秘密の情報を、不正に持ち出したり、渡したりする罪",
   "lawRange": "10年以下の懲役か、1000万円以下の罰金。両方の場合もある",
   "ruler": {
    "fine": false,
    "suspended": true,
    "prisonMin": 12,
    "prisonMax": 120,
    "life": false,
    "death": false
   },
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
   "reasonHeavier": [
    "きわめて大量の情報を持ち出した",
    "約1年の間に十数回繰り返した",
    "会社の信用を失わせた"
   ],
   "reasonLighter": [
    "会社の情報の管理にも不備があった",
    "事実を認め、捜査に協力した",
    "妻が監督すると約束した"
   ],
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
   "care": "",
   "why": "大量の情報を持ち出し、約1年の間に十数回繰り返したことを重く見ました。一方で二審は、会社の情報の管理にも不備があり、それが被害を広げた一因だとしました。一審はこの点を考えに入れていなかったとして、懲役を1年短くしました。",
   "final": "上告を取り下げ、2017年6月に確定",
   "requestSource": "https://www.nikkei.com/article/DGKKASDG29HEU_Z20C16A3CC1000/"
  },
  {
   "id": "16",
   "title": "内縁の夫の殺害",
   "headline": "被告人が、同居していた59歳の内縁の夫を、包丁で刺して殺害した。",
   "charge": "殺人",
   "chargeNote": "殺意をもって人を死亡させる罪",
   "lawRange": "死刑、無期懲役、5年以上の懲役。事情によって減らせる",
   "ruler": {
    "fine": false,
    "suspended": true,
    "prisonMin": 12,
    "prisonMax": 240,
    "life": true,
    "death": true
   },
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
   "reasonHeavier": [
    "抵抗していない相手を突然刺した",
    "同じ所を続けて4回刺すなど、殺意が強かった"
   ],
   "reasonLighter": [
    "約2年間、暴言や暴力を受けていて、動機に同情できる点がある",
    "前から計画した犯行ではなかった",
    "認知症の影響で、行動を抑える力が弱まっていた可能性がある",
    "前科がない"
   ],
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
   "why": "抵抗していない夫を突然刺し、同じ所を続けて4回刺した殺意の強さを重く見ました。一方で、約2年間、暴言や暴力を受けていて、動機に同情できる点があり、認知症の影響で行動を抑える力が弱まっていた可能性もあるとしました。この事情を考えに入れて、求刑より軽い刑にしました。",
   "care": "death"
  },
  {
   "id": "65",
   "title": "高速道路で車を止めた事故",
   "headline": "男が、高速道路で別の車の前に割り込み、車を止まらせた。止まった車にトラックが追突し、夫婦2人が死亡し、娘2人がけがをした。",
   "charge": "危険運転致死傷など",
   "chargeNote": "酒の影響などで正常な運転が難しい状態や、ほかの車を妨害する運転などで、人を死なせたり、けがをさせたりする罪",
   "lawRange": "危険運転致死は、1年以上20年以下の懲役。複数の罪をまとめて裁くと、上限は30年になる",
   "ruler": {
    "fine": false,
    "suspended": true,
    "prisonMin": 12,
    "prisonMax": 360,
    "life": false,
    "death": false
   },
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
   "reasonHeavier": [
    "妨害する運転を4回繰り返した",
    "2人が亡くなった"
   ],
   "reasonLighter": [],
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
   "care": "death",
   "why": "男の車がぶつかったわけではなくても、妨害する運転を4回繰り返して車を止まらせたことが、事故につながったとしました。追突したトラックの不注意も、特別におかしなことではないとしました。そのため、危険運転の罪を認めました。",
   "final": "2026年1月に、最高裁が認めて確定"
  },
  {
   "id": "13",
   "title": "海外からの詐欺電話",
   "headline": "被告人は海外から日本に電話をかけ、銀行協会の職員などになりすまして、2人からカードや現金をだまし取った。",
   "charge": "詐欺、組織的犯罪処罰法違反",
   "chargeNote": "人をだましてお金や物を受け取る罪と、犯罪で得たお金の受け取り方をごまかす罪",
   "lawRange": "詐欺は10年以下の懲役。複数の罪や、前に服役したことがある場合は上限が上がる",
   "ruler": {
    "fine": false,
    "suspended": true,
    "prisonMin": 12,
    "prisonMax": 240,
    "life": false,
    "death": false
   },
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
   "reasonHeavier": [
    "海外の拠点を使った組織的で巧妙な詐欺だった",
    "電話をかける役は欠かせない役割だった",
    "服役を終えてから約3年での犯行だった"
   ],
   "reasonLighter": [
    "首謀者は別にいた",
    "謝罪し、被害の弁償を申し出ている"
   ],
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
   "why": "断れば家族が危ないと思ったと主張しましたが、詐欺をやめて離れる機会や、警察に連絡する機会があったとしました。組織的な詐欺で欠かせない役割をし、服役を終えて約3年での犯行だったことを重く見ました。一方で、首謀者は別にいて、謝罪と弁償の申し出もありました。",
   "care": ""
  },
  {
   "id": "64",
   "title": "58歳の母の殺害",
   "headline": "31歳の娘が、58歳の母を殺害し、遺体を切断して捨てた。",
   "charge": "殺人、死体損壊、死体遺棄",
   "chargeNote": "殺意をもって人を死亡させる罪と、遺体を傷つけて捨てる罪",
   "lawRange": "殺人は、死刑、無期懲役、5年以上の懲役。遺体を傷つけて捨てた罪と合わせて、年数の上限は23年",
   "ruler": {
    "fine": false,
    "suspended": true,
    "prisonMin": 12,
    "prisonMax": 276,
    "life": true,
    "death": true
   },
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
   "reasonHeavier": [
    "動機は短絡的だった",
    "遺体を切断して捨てた"
   ],
   "reasonLighter": [
    "長年の束縛で追い詰められた経緯に、同情できる点がある",
    "二審で殺害を認め、反省を深めている",
    "父が支えると約束した",
    "前科がない"
   ],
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
   "care": "death",
   "why": "一審は、遺体を切断して捨てたことの残忍さから、事件全体を重く見ました。二審は、殺害そのものは特に残忍とはいえず、長年の束縛で追い詰められた経緯には同情できる点があるとしました。殺害を認めて反省を深めたことと、父が支えると話したことも考えに入れ、一審の刑は重すぎるとしました。",
   "final": "上告がなく、確定",
   "requestSource": "Wikipedia"
  },
  {
   "id": "01",
   "title": "郵便局員の着服",
   "headline": "郵便局員が、客のお金など1億1300万円あまりを着服し、だまし取った。",
   "charge": "業務上横領、詐欺",
   "chargeNote": "業務上横領は、仕事で預かっている物を自分の物にする罪",
   "lawRange": "業務上横領も詐欺も10年以下の懲役。複数の罪をまとめて裁くと上限は15年になる",
   "ruler": {
    "fine": false,
    "suspended": true,
    "prisonMin": 12,
    "prisonMax": 180,
    "life": false,
    "death": false
   },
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
   "reasonHeavier": [
    "約2年間、巧妙な手口で繰り返した",
    "発覚後も詐欺を行った",
    "9000万円以上が返されていない"
   ],
   "reasonLighter": [
    "自宅を売って被害の回復に努めた",
    "事実を認めて反省している",
    "前科がない"
   ],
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
   "why": "家族のことでストレスがあったと話しましたが、同情できる動機とは認めませんでした。約2年間、巧妙な手口で繰り返し、9000万円以上が返されていないことを重く見ました。自宅を売って一部を返したことと、反省していることは、刑を軽くする方に考えました。",
   "care": ""
  },
  {
   "id": "60",
   "title": "橋の上の追突事故",
   "headline": "22歳の男が運転する車が、橋の上で別の車に追突した。追突された車は海に落ち、乗っていた1歳、3歳、4歳の子ども3人が死亡した。",
   "charge": "危険運転致死傷など",
   "chargeNote": "酒の影響などで正常な運転が難しい状態や、ほかの車を妨害する運転などで、人を死なせたり、けがをさせたりする罪",
   "lawRange": "当時の危険運転致死は、1年以上20年以下の懲役。ひき逃げの罪と合わせて、上限は25年",
   "ruler": {
    "fine": false,
    "suspended": true,
    "prisonMin": 12,
    "prisonMax": 300,
    "life": false,
    "death": false
   },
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
   "reasonHeavier": [
    "3人の幼い子が亡くなった",
    "酒を飲んで制限速度の約2倍で走った",
    "逃げて、身代わりを頼むなど証拠を隠そうとした"
   ],
   "reasonLighter": [
    "反省と謝罪の姿勢を示した",
    "懲戒免職になった",
    "前科がない"
   ],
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
   "care": "death",
   "why": "一審は、危険運転の罪を認めず、より軽い罪にしました。二審と最高裁は、前の車に約8秒間気づかなかったのは酒の影響だとして、危険運転の罪を認めました。二審は、幼い子ども3人が亡くなったことと、酒を隠そうとしたことを重く見て、懲役20年にしました。",
   "final": "最高裁の判断で確定",
   "requestSource": "Wikipedia"
  },
  {
   "id": "23",
   "title": "寺の放火",
   "headline": "寺の修行僧が、寺に火をつけ、寺の建物を燃やした。",
   "charge": "現住建造物等放火",
   "chargeNote": "人が住んでいる建物や、人がいる建物に火をつける罪",
   "lawRange": "死刑、無期懲役、5年以上の懲役。事情によって減らせる",
   "ruler": {
    "fine": false,
    "suspended": true,
    "prisonMin": 12,
    "prisonMax": 240,
    "life": true,
    "death": true
   },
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
   "reasonHeavier": [
    "近所の人に大きな不安を与えた",
    "事件への関わりを隠すため、うそを話した",
    "計画的で、直前にも3回火をつけていた",
    "寺の建物が全焼し、文化的な価値が失われた"
   ],
   "reasonLighter": [
    "1607万円が支払われた",
    "僧の資格を失う可能性があり、社会的な罰も受ける",
    "前科がない",
    "おおむね罪を認め、反省している"
   ],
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
   "why": "計画的で、直前にも3回火をつけ、事件への関わりを隠すうそを話したとしました。寺の建物は全焼し、文化的な価値も失われました。一方で、1607万円が支払われ、前科がなく、おおむね罪を認めて反省していることから、求刑より軽い刑にしました。",
   "care": ""
  },
  {
   "id": "63",
   "title": "44歳の長男の殺害",
   "headline": "76歳の父が、44歳の長男を包丁で刺して殺害した。",
   "charge": "殺人",
   "chargeNote": "殺意をもって人を死亡させる罪",
   "lawRange": "死刑、無期懲役、5年以上の懲役。事情によって減らせる",
   "ruler": {
    "fine": false,
    "suspended": true,
    "prisonMin": 12,
    "prisonMax": 240,
    "life": true,
    "death": true
   },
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
   "reasonHeavier": [
    "30か所以上の傷があり、殺意が強かった",
    "医師や警察に相談できたのに、しなかった"
   ],
   "reasonLighter": [
    "長年、長男を支えてきた",
    "長男から暴力を受け、恐怖を感じていた",
    "自首した"
   ],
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
   "care": "death",
   "why": "傷が30か所以上ある強い殺意と、医師や警察に相談できたのにしなかったことを重く見ました。一方で、長年支えてきたこと、暴力を受けて恐怖を感じていたこと、自首したことも考えに入れました。正当防衛だったという主張は、差し迫った危険がなかったとして認めませんでした。",
   "final": "上告がなく、2021年2月に確定",
   "requestSource": "Wikipedia"
  },
  {
   "id": "66",
   "title": "男性3人への詐欺",
   "headline": "女が、男性3人から、合わせて約1億5000万円をだまし取った。",
   "charge": "詐欺、詐欺の手助け、所得税法違反",
   "chargeNote": "人をだましてお金を受け取る罪と、税金をごまかす罪",
   "lawRange": "詐欺は10年以下の懲役。複数の罪をまとめて裁くと、上限は15年になる",
   "ruler": {
    "fine": false,
    "suspended": true,
    "prisonMin": 12,
    "prisonMax": 180,
    "life": false,
    "death": false
   },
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
   "reasonHeavier": [
    "男性の気持ちを利用した、ずるい犯行だった",
    "被害額が非常に多く、弁償されていない",
    "だまし方を売り、同じ犯罪を広めた"
   ],
   "reasonLighter": [
    "事実を認め、謝罪と弁償の意思を示した",
    "一審のあと、反省を深めた",
    "弁償の見通しが出てきた"
   ],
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
   "care": "",
   "why": "男性の気持ちを利用したずるいやり方で、被害が弁償されていないことを重く見ました。だまし方を売って、同じ犯罪を広めたことも重いとしました。二審は、一審のあとに反省が深まり、弁償の見通しも出てきたとして、懲役を6か月短くしました。",
   "final": "2025年1月に、最高裁が認めて確定",
   "requestSource": "Wikipedia"
  },
  {
   "id": "19",
   "title": "自衛官と部下",
   "headline": "自衛官が、53歳の部下の顔を殴り、腹を膝で蹴って死なせた。",
   "charge": "傷害致死",
   "chargeNote": "人にけがをさせ、その結果死亡させる罪。殺すつもりがなかった場合",
   "lawRange": "当時の傷害致死は、2年以上15年以下の懲役",
   "ruler": {
    "fine": false,
    "suspended": true,
    "prisonMin": 12,
    "prisonMax": 180,
    "life": false,
    "death": false
   },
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
   "reasonHeavier": [
    "腹を膝で蹴るなど、暴行が激しかった",
    "遺族への弁償が十分ではない",
    "遺族の怒りと悲しみが強い"
   ],
   "reasonLighter": [
    "部下が先に暴行し、部下の言動にもかなり問題があった",
    "身を守るための行為が行き過ぎたものだった",
    "酒の席で偶然起きた",
    "反省している"
   ],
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
   "why": "部下が先に殴り、その言動にもかなり問題があったとして、身を守るための行為が行き過ぎたものだと認めました。それでも、腹を膝で蹴るなど暴行が激しく、遺族への弁償も十分ではないとして、刑務所に入る刑にしました。",
   "care": "death"
  },
  {
   "id": "82",
   "title": "偽の牛ひき肉",
   "headline": "食肉会社の社長が、豚や鶏などの肉を混ぜたひき肉を、牛肉だけだと偽って売った。",
   "charge": "不正競争防止法違反、詐欺",
   "chargeNote": "品物の中身を偽って表示する罪と、人をだましてお金を受け取る罪",
   "lawRange": "詐欺は10年以下の懲役。複数の罪をまとめて裁くと、上限は15年になる",
   "ruler": {
    "fine": false,
    "suspended": true,
    "prisonMin": 12,
    "prisonMax": 180,
    "life": false,
    "death": false
   },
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
   "reasonHeavier": [
    "会社ぐるみの大がかりな犯行を、社長が主導した",
    "1年余りで300回以上繰り返した",
    "食べ物の安全への信頼を傷つけた"
   ],
   "reasonLighter": [
    "事実を全部認めた",
    "会社も社長も破産し、社会的な罰を受けた"
   ],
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
   "care": "",
   "why": "会社ぐるみの大がかりな犯行で、社長が方法を考えて指示したことを重く見ました。食べ物の安全への信頼を傷つけたともしています。一方で、全部認めていること、会社とともに破産して社会的な罰を受けたことなどを考えに入れ、求刑より軽い刑にしました。",
   "final": "控訴がなく、確定"
  },
  {
   "id": "77",
   "title": "交番での射殺",
   "headline": "19歳の警察官が、交番で、41歳の先輩の警察官を拳銃で撃って殺害した。",
   "charge": "殺人、銃刀法違反",
   "chargeNote": "殺意をもって人を死亡させる罪と、拳銃を撃った罪など",
   "lawRange": "殺人は、死刑、無期懲役、5年以上の懲役。拳銃を撃った罪と合わせて、年数の上限は30年",
   "ruler": {
    "fine": false,
    "suspended": true,
    "prisonMin": 12,
    "prisonMax": 360,
    "life": true,
    "death": true
   },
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
   "reasonHeavier": [
    "近くから2発撃ち、殺意が強かった",
    "拳銃を持つことを許された警察官が、信頼を裏切った",
    "相談するなど、ほかの方法があった"
   ],
   "reasonLighter": [
    "計画した犯行ではなかった",
    "新人を育てる体制にも問題があった",
    "悔やんでいる"
   ],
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
   "care": "youth",
   "why": "近くから2発撃った強い殺意と、拳銃を持つことを許された警察官が信頼を裏切ったことを重く見ました。相談するなど、ほかの方法もあったとしました。一方で、計画した犯行ではなく、新人を育てる体制にも問題があったことなどを考えに入れ、求刑より軽い刑にしました。",
   "final": "控訴がなく、2019年2月に確定"
  },
  {
   "id": "29",
   "title": "隣の家への騒音",
   "headline": "被告人が、隣の家に向けて約1年半、ラジオや目覚まし時計を大きな音で鳴らし続け、住人を病気にさせた。",
   "charge": "傷害",
   "chargeNote": "人にけがをさせたり、病気にさせたりする罪",
   "lawRange": "当時の傷害は、10年以下の懲役か、30万円以下の罰金など",
   "ruler": {
    "fine": false,
    "suspended": true,
    "prisonMin": 12,
    "prisonMax": 120,
    "life": false,
    "death": false
   },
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
   "reasonHeavier": [
    "嫌がらせが目的で、動機が身勝手だった",
    "住人は長い間苦しみ、治る見込みも分からない",
    "警察に警告されたあとも続けた",
    "反省の態度がない"
   ],
   "reasonLighter": [
    "前科がない",
    "家族が監督を約束している",
    "隣の家から離れるため、アパートを借りた"
   ],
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
   "why": "嫌がらせが目的で、警察に警告されたあとも続け、反省の態度もないとしました。前科がないこと、家族が監督を約束していることなども考えに入れたうえで、刑務所に入る刑にしました。",
   "care": ""
  },
  {
   "id": "36",
   "title": "塗装店の経営者の死亡",
   "headline": "被告人が、昔勤めていた塗装店の62歳の経営者を殴って死なせた。",
   "charge": "傷害致死",
   "chargeNote": "人にけがをさせ、その結果死亡させる罪。殺すつもりがなかった場合",
   "lawRange": "当時の傷害致死は、2年以上15年以下の懲役",
   "ruler": {
    "fine": false,
    "suspended": true,
    "prisonMin": 12,
    "prisonMax": 180,
    "life": false,
    "death": false
   },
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
   "reasonHeavier": [
    "人が亡くなり、結果がとても重い",
    "経営者に落ち度がない",
    "遺族の処罰感情が厳しい",
    "弁償の見込みがない"
   ],
   "reasonLighter": [
    "病気の影響で、判断する力や行動を抑える力がかなり弱っていた",
    "次の日に自首した",
    "反省し、謝っている",
    "前科がない"
   ],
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
   "why": "人が亡くなった結果はとても重く、経営者に落ち度はないとしました。一方で、病気の影響で、判断する力や行動を抑える力がかなり弱っていたと認めました。この場合は、法律で必ず刑を減らすことになっています。次の日に自首したことも、考えに入れました。",
   "care": "death"
  },
  {
   "id": "74",
   "title": "夜行バスの事故",
   "headline": "夜行バスの運転手が、高速道路で居眠りをして、バスを壁に衝突させた。乗客7人が死亡し、38人がけがをした。",
   "charge": "自動車運転過失致死傷、道路運送法違反など",
   "chargeNote": "運転の不注意で人を死なせたり、けがをさせたりする罪と、無許可でバスを営業した罪",
   "lawRange": "当時の自動車運転過失致死傷は、7年以下の懲役か禁錮、または100万円以下の罰金。ほかの罪と合わせて、懲役の上限は10年6か月",
   "ruler": {
    "fine": false,
    "suspended": true,
    "prisonMin": 12,
    "prisonMax": 120,
    "life": false,
    "death": false
   },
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
   "reasonHeavier": [
    "眠気を感じながら運転を続けた",
    "多くの乗客の命を預かるプロだった",
    "本当に反省しているとは言えない"
   ],
   "reasonLighter": [
    "保険で賠償される見込みがある",
    "前科がない",
    "謝罪の手紙を送った"
   ],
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
   "care": "death",
   "why": "眠気を感じながら、休まずに運転を続けたことを重く見ました。多くの乗客の命を預かる、プロの運転手だったことも理由です。壁の作りやバス業界の問題は、刑を軽くする理由にはならないとしました。",
   "final": "控訴がなく、2014年4月に確定"
  },
  {
   "id": "02",
   "title": "理事長の横領",
   "headline": "保育園の理事長が、園のお金2億5100万円を、自分の口座などに移した。",
   "charge": "業務上横領",
   "chargeNote": "仕事で預かっている物を自分の物にする罪",
   "lawRange": "10年以下の懲役。複数の罪をまとめて裁くと上限は15年になる",
   "ruler": {
    "fine": false,
    "suspended": true,
    "prisonMin": 12,
    "prisonMax": 180,
    "life": false,
    "death": false
   },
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
   "reasonHeavier": [
    "会計の責任者の立場を利用した",
    "7回にわたって繰り返した",
    "被害額がきわめて大きい"
   ],
   "reasonLighter": [
    "示談が成立した",
    "法人が寛大な処分を求めた"
   ],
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
   "why": "だまされて手を付けたとしても、同情できる動機ではないとしました。会計の責任者の立場を使い、7回にわたって2億5100万円を移したことを重く見ました。一方で、示談が成立し、園の法人が寛大な処分を求めたことも考えに入れ、求刑より軽い刑にしました。",
   "care": ""
  },
  {
   "id": "73",
   "title": "父と母の殺害",
   "headline": "19歳の長男が、父と母を刺して殺害した。",
   "charge": "殺人",
   "chargeNote": "殺意をもって人を死亡させる罪",
   "lawRange": "死刑、無期懲役、5年以上の懲役。2人を殺害した時は、年数の上限は30年",
   "ruler": {
    "fine": false,
    "suspended": true,
    "prisonMin": 12,
    "prisonMax": 360,
    "life": true,
    "death": true
   },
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
   "reasonHeavier": [
    "前もってナイフを用意した",
    "2人の命を奪った",
    "証拠を隠そうとした"
   ],
   "reasonLighter": [
    "父の虐待が事件の原因になった",
    "遺族が軽い刑を望んでいる",
    "前科がなく、謝罪している"
   ],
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
   "care": "youth",
   "why": "前もってナイフを用意していて、2人の命を奪った結果はきわめて重いとしました。一方で、父の虐待がなければ事件は起きなかったとして、同情すべき点を認めました。遺族が軽い刑を望んでいることなども考えに入れ、求刑より軽い刑にしました。",
   "final": "二審と最高裁も認め、2024年8月に確定",
   "after": "2022年4月から、事件の時に18歳か19歳だった人は「特定少年」と呼ばれ、20歳以上の人とほとんど同じ刑を科せるようになりました。",
   "afterTitle": "18歳と19歳に対する刑"
  },
  {
   "id": "71",
   "title": "漫画を無断で載せたサイト",
   "headline": "男が、漫画を無断で載せたサイトを運営し、広告で収入を得ていた。",
   "charge": "著作権法違反、組織的犯罪処罰法違反",
   "chargeNote": "人の作品を無断で使う罪と、犯罪で得たお金を隠す罪",
   "lawRange": "著作権法違反は、10年以下の懲役か、1000万円以下の罰金。両方の場合もある。複数の罪をまとめて裁くと、懲役の上限は15年になる",
   "ruler": {
    "fine": false,
    "suspended": true,
    "prisonMin": 12,
    "prisonMax": 180,
    "life": false,
    "death": false
   },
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
   "reasonHeavier": [
    "漫画の収入の仕組みを、根元から壊すものだった",
    "巧妙な方法でお金を隠した",
    "サイトの仕組みを考え、技術の役割を全部担った"
   ],
   "reasonLighter": [
    "若く、前科がない",
    "母が身元を引き受けている",
    "仲間の刑とのつり合い"
   ],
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
   "care": "",
   "why": "漫画の作り手が収入を得る仕組みを、根元から壊すものだとしました。男はサイトの仕組みを考え、技術の役割を全部担っていたので、仲間より責任がずっと重いとしました。若くて前科がないこと、仲間の刑とのつり合いも考えに入れて、求刑より軽い刑にしました。"
  },
  {
   "id": "20",
   "title": "隣の工場主の殺害",
   "headline": "被告人が、昼間の路上で、隣で工場を営む48歳の男性を、包丁2本で何十か所も刺して殺害した。",
   "charge": "殺人など",
   "chargeNote": "殺意をもって人を死亡させる罪",
   "lawRange": "当時の殺人は、死刑、無期懲役、3年以上の懲役。事情によって減らせる",
   "ruler": {
    "fine": false,
    "suspended": true,
    "prisonMin": 12,
    "prisonMax": 180,
    "life": true,
    "death": true
   },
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
   "reasonHeavier": [
    "人が通る昼間の道で起きた",
    "逃げる相手を追いかけて何十か所も刺した",
    "遺族の処罰感情が厳しい",
    "社会に大きな恐怖を与えた"
   ],
   "reasonLighter": [
    "判断する力や、行動を抑える力がかなり弱っていた",
    "前科がない"
   ],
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
   "why": "嫌がらせがあっても、殺されてよい理由にはならないとしました。逃げる相手を追いかけて、何十か所も刺したことを重く見ました。一方で、事件の時、善悪を判断する力や行動を抑える力がかなり弱っていたと認めました。この場合は、法律で必ず刑を減らすことになっています。",
   "care": "death"
  },
  {
   "id": "62",
   "title": "2人の子どもの死亡",
   "headline": "母が、3歳の娘と1歳の息子を部屋に残したまま約50日間帰らず、2人を死なせた。",
   "charge": "殺人",
   "chargeNote": "殺意をもって人を死亡させる罪",
   "lawRange": "死刑、無期懲役、5年以上の懲役。2人を殺害した時は、年数の上限は30年",
   "ruler": {
    "fine": false,
    "suspended": true,
    "prisonMin": 12,
    "prisonMax": 360,
    "life": true,
    "death": true
   },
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
   "reasonHeavier": [
    "幼い2人を長い間苦しませた",
    "助けを求めることもできたのに、しなかった",
    "遺族の処罰感情がきわめて厳しい"
   ],
   "reasonLighter": [
    "死なせることを積極的に望んではいなかった",
    "1人で仕事と育児を抱え、孤立していた",
    "前科がない"
   ],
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
   "care": "child",
   "why": "母は、2人が死ぬかもしれないと分かっていたとして、殺人の罪を認めました。長い間苦しませたことと、助けを求めることもできたのにしなかったことを重く見ました。一方で、死なせることを積極的に望んではいなかったこと、1人で仕事と育児を抱えて孤立していたことなどを考えに入れました。そのため、求刑の無期懲役ではなく、年数の決まった刑の上限にしました。",
   "final": "二審と最高裁も認め、2013年3月に確定",
   "help": "child"
  },
  {
   "id": "35",
   "title": "76歳の男性の死亡",
   "headline": "64歳の被告人が、76歳の男性を殴って倒し、さらに腹を蹴り、男性は死亡した。",
   "charge": "傷害致死（起訴された罪）",
   "chargeNote": "人にけがをさせ、その結果死亡させる罪。殺すつもりがなかった場合",
   "lawRange": "傷害致死は3年以上20年以下の懲役。もっと軽い罪だけが認められることもある",
   "ruler": {
    "fine": false,
    "suspended": true,
    "prisonMin": 12,
    "prisonMax": 240,
    "life": false,
    "death": false
   },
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
   "reasonHeavier": [
    "男性が動けないと分かったうえで、腹を蹴って骨などにけがをさせた",
    "倒れたあとの暴行は、身を守るためとは言えない"
   ],
   "reasonLighter": [
    "死因になった1回目の殴打は、身を守るための行為で、罪にならない"
   ],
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
   "why": "死因になった1回目の殴打は、身を守るための行為で、罪にならないとしました。罪になったのは、男性が倒れたあとの暴行だけです。男性が動けないと分かったうえで腹を蹴り、けがをさせたことは、身を守るためとは言えないとしました。",
   "care": "death"
  },
  {
   "id": "76",
   "title": "歩行者4人のひき逃げ",
   "headline": "男が運転する車が、道を歩いていた4人をうしろからはねた。3人が死亡し、1人が大けがをした。",
   "charge": "危険運転致死傷、道路交通法違反",
   "chargeNote": "酒の影響などで正常な運転が難しい状態や、ほかの車を妨害する運転などで、人を死なせたり、けがをさせたりする罪",
   "lawRange": "危険運転致死は、1年以上20年以下の懲役。ひき逃げの罪と合わせて、上限は30年",
   "ruler": {
    "fine": false,
    "suspended": true,
    "prisonMin": 12,
    "prisonMax": 360,
    "life": false,
    "death": false
   },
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
   "reasonHeavier": [
    "長い時間、大量に酒を飲んでいた",
    "15秒以上も前をほとんど見なかった",
    "3人が亡くなり、助けずに逃げた"
   ],
   "reasonLighter": [
    "被害者や遺族に謝罪している"
   ],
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
   "care": "death",
   "why": "事故の原因は、ただのよそ見ではなく酒の影響だとして、危険運転の罪を認めました。15秒以上も前を見ないのは、よそ見の域を超えた危険な運転だとしました。3人が亡くなった被害の大きさと、助けずに逃げたことも重く見ました。"
  },
  {
   "id": "69",
   "title": "難病の女性と、77歳の男性の殺害",
   "headline": "医師が、難病の51歳の女性を、本人に頼まれて殺害した。77歳の男性を殺害した罪にも問われた。",
   "charge": "殺人、嘱託殺人、有印公文書偽造",
   "chargeNote": "嘱託殺人は、本人に頼まれて人を殺害する罪",
   "lawRange": "殺人は、死刑、無期懲役、5年以上の懲役。嘱託殺人は、6か月以上7年以下の懲役か禁錮。まとめて裁くと、年数の上限は30年",
   "ruler": {
    "fine": false,
    "suspended": true,
    "prisonMin": 12,
    "prisonMax": 360,
    "life": true,
    "death": true
   },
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
   "reasonHeavier": [
    "男性の殺害は計画的で、医師の知識を悪用した",
    "女性の診察や意思の確認が不十分だった",
    "お金のためだった"
   ],
   "reasonLighter": [
    "前科がない",
    "女性の気持ちは理解できる"
   ],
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
   "care": "wish",
   "why": "男性の殺害だけでも、懲役15年を下らないとしました。女性については、診察も意思の確認も不十分なまま、約15分で殺害していて、お金のためだったとしました。「死を選ぶ権利がある」という主張は、憲法からは導けないとして認めませんでした。",
   "final": "二審と最高裁も認め、2025年6月に確定",
   "help": "wish"
  },
  {
   "id": "21",
   "title": "82歳の知人への暴行",
   "headline": "被告人が、路上に倒れた82歳の知人の頭や胸を、安全靴で20回以上蹴った。",
   "charge": "殺人未遂（起訴された罪）",
   "chargeNote": "殺意をもって人を死亡させようとしたが、死亡しなかった場合の罪",
   "lawRange": "殺人未遂は、殺人と同じ幅から減らせる。殺意がなかったと判断されると、もっと軽い傷害罪になる",
   "ruler": {
    "fine": false,
    "suspended": true,
    "prisonMin": 12,
    "prisonMax": 180,
    "life": true,
    "death": true
   },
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
   "reasonHeavier": [
    "抵抗しない高齢の人を何度も蹴り、命に関わる危険があった",
    "知人に落ち度はなかった",
    "暴行などの前科が多く、くり返すおそれがある"
   ],
   "reasonLighter": [
    "殺意があったとは言い切れず、傷害罪にとどまる",
    "凶器を使っていない",
    "20万円を払い、謝罪した"
   ],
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
   "why": "殺意があったとは言い切れないとして、殺人未遂ではなく、傷害の罪にしました。抵抗しない高齢の人を何度も蹴ったことは命に関わる危険があり、暴行などの前科も多いとしました。20万円を払って謝罪したことも、考えに入れました。",
   "care": ""
  },
  {
   "id": "61",
   "title": "9年2か月の監禁",
   "headline": "男が、9歳の女の子を連れ去り、約9年2か月の間、自分の部屋に閉じ込めた。",
   "charge": "未成年者略取、逮捕監禁致傷、窃盗",
   "chargeNote": "子どもを無理に連れ去る罪、人を閉じ込めてけがをさせる罪、物を盗む罪",
   "lawRange": "当時の逮捕監禁致傷は、10年以下の懲役。ほかの罪と合わせて、上限は15年",
   "ruler": {
    "fine": false,
    "suspended": true,
    "prisonMin": 12,
    "prisonMax": 180,
    "life": false,
    "death": false
   },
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
   "reasonHeavier": [
    "連れ去りと監禁の事情は、まれにみるほど悪質"
   ],
   "reasonLighter": [
    "盗んだ服は比較的少額で、弁償が済んでいる"
   ],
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
   "care": "captive",
   "why": "閉じ込めてけがをさせた罪の上限は懲役10年でしたが、服を盗んだ罪と合わせると、上限は15年になります。二審は、1つの罪を上限より重く評価することはできないとして、懲役11年にしました。最高裁は、全部の罪をまとめて刑を決めてよいとして、一審の懲役14年に戻しました。",
   "final": "最高裁の判断で確定",
   "requestSource": "Wikipedia"
  },
  {
   "id": "08",
   "title": "夫を殺害した妻",
   "headline": "妻が、76歳の夫の首を絞めて殺害した。",
   "charge": "殺人",
   "chargeNote": "殺意をもって人を死亡させる罪",
   "lawRange": "死刑、無期懲役、5年以上の懲役。事情によって減らせる",
   "ruler": {
    "fine": false,
    "suspended": true,
    "prisonMin": 12,
    "prisonMax": 240,
    "life": true,
    "death": true
   },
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
   "reasonHeavier": [
    "抵抗されても続けるなど、殺意が強かった",
    "助けを求めるなど、ほかの手段を十分に探さなかった"
   ],
   "reasonLighter": [
    "まひがあるなかで重い介護を担っていた",
    "夫の認知症が急に悪化し、追い詰められていた",
    "前科がなく、反省している"
   ],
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
   "care": "death",
   "help": "care"
  },
  {
   "id": "67",
   "title": "20歳の女性への襲撃",
   "headline": "男が、20歳の女性をナイフで何度も刺し、大けがをさせた。",
   "charge": "殺人未遂、銃刀法違反",
   "chargeNote": "殺意をもって人を死亡させようとしたが、死亡しなかった場合の罪と、ナイフを持ち歩いた罪",
   "lawRange": "殺人未遂は、死刑、無期懲役、5年以上の懲役の範囲から減らせる",
   "ruler": {
    "fine": false,
    "suspended": true,
    "prisonMin": 12,
    "prisonMax": 240,
    "life": true,
    "death": true
   },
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
   "reasonHeavier": [
    "命に関わる所を何度も刺し、殺意がとても強かった",
    "ナイフを前もって買っていた",
    "女性に落ち度がなく、動機に同情できる点もない"
   ],
   "reasonLighter": [
    "前科がない",
    "200万円の弁償を申し出た",
    "父が監督すると約束した"
   ],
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
   "care": "",
   "why": "命に関わる所を何度も刺した、とても強い殺意があったとしました。ナイフを前もって買っていて、女性に落ち度はなく、動機に同情できる点もないとしました。前科がないことや、弁償を申し出たことなども考えに入れて、求刑より軽い刑にしました。",
   "final": "本人が控訴を取り下げ、2017年3月に確定"
  },
  {
   "id": "11",
   "title": "酒と薬を飲んだ運転",
   "headline": "酒と薬を飲んだ被告人が、車で33歳の人をはねて死なせた。",
   "charge": "危険運転致死",
   "chargeNote": "酒や薬の影響で正常な運転が難しい状態で車を走らせ、人を死亡させる罪",
   "lawRange": "1年以上20年以下の懲役",
   "ruler": {
    "fine": false,
    "suspended": true,
    "prisonMin": 12,
    "prisonMax": 240,
    "life": false,
    "death": false
   },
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
   "reasonHeavier": [
    "酒と複数の薬の強い影響があった",
    "民家にぶつかったあとも運転を続けた",
    "遺族の処罰感情がきわめて厳しい"
   ],
   "reasonLighter": [
    "保険による賠償が見込まれる",
    "家族の支えと、反省の態度がある"
   ],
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
   "why": "酒と複数の薬の影響が強く、民家にぶつかったあとも運転を続けたことを重く見ました。遺族の処罰感情も、きわめて厳しいものでした。保険で賠償される見込みと、反省の態度は、刑を軽くする方に考えました。",
   "care": "death"
  },
  {
   "id": "80",
   "title": "海での28歳の妻の死亡",
   "headline": "夫が、海で28歳の妻を溺れさせて殺害したとして、殺人の罪に問われた。",
   "charge": "殺人",
   "chargeNote": "殺意をもって人を死亡させる罪",
   "lawRange": "死刑、無期懲役、5年以上の懲役。事情によって減らせる",
   "ruler": {
    "fine": false,
    "suspended": true,
    "prisonMin": 12,
    "prisonMax": 240,
    "life": true,
    "death": true
   },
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
   "reasonHeavier": [
    "前もって計画していた",
    "保険金を得る目的もあった",
    "犯行を認めず、反省の態度がない"
   ],
   "reasonLighter": [],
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
   "care": "death",
   "why": "妻の胃から多くの砂が見つかったことなどから、事故ではなく、海の中で押さえつけられたと認めました。保険金を得る目的もあった、計画的で残酷な犯行だとしました。犯行を認めず、反省の態度がないことも考えに入れました。",
   "final": "二審と最高裁も認め、2024年9月に確定"
  },
  {
   "id": "27",
   "title": "母への暴行",
   "headline": "被告人が、78歳の母の背中を何度も蹴って死なせた。",
   "charge": "傷害致死",
   "chargeNote": "人にけがをさせ、その結果死亡させる罪。殺すつもりがなかった場合",
   "lawRange": "3年以上20年以下の懲役",
   "ruler": {
    "fine": false,
    "suspended": true,
    "prisonMin": 12,
    "prisonMax": 240,
    "life": false,
    "death": false
   },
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
   "reasonHeavier": [
    "高齢の母の胸や背中を何度も蹴った",
    "動機が身勝手で、同情できる点がない"
   ],
   "reasonLighter": [
    "反省し、後悔している",
    "弟2人が処罰を望んでいない",
    "被告人なりに母を気遣っていた"
   ],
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
   "why": "高齢の母を何度も蹴り、動機は身勝手で、同情できる点がないとしました。一方で、後悔していること、弟2人が処罰を望んでいないこと、母を気遣っていた面もあることから、求刑より軽い刑にしました。",
   "care": "death"
  },
  {
   "id": "79",
   "title": "12歳の長男の殺害",
   "headline": "父が、12歳の長男の胸を包丁で刺して殺害した。",
   "charge": "殺人",
   "chargeNote": "殺意をもって人を死亡させる罪",
   "lawRange": "死刑、無期懲役、5年以上の懲役。事情によって減らせる",
   "ruler": {
    "fine": false,
    "suspended": true,
    "prisonMin": 12,
    "prisonMax": 240,
    "life": true,
    "death": true
   },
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
   "reasonHeavier": [
    "子を守る立場の父が、命を奪った",
    "刃物で脅す教え方が、だんだんひどくなっていた",
    "長男に落ち度がなく、動機が身勝手だった"
   ],
   "reasonLighter": [
    "突然の犯行だった",
    "すぐに病院へ運んだ",
    "反省の言葉を述べた"
   ],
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
   "care": "child",
   "why": "子を守る立場の父が命を奪った、身勝手な犯行だとしました。刃物で脅す教え方が、だんだんひどくなっていたことも重く見ました。一方で、突然の犯行で、すぐに病院へ運んだことなどを考えに入れ、求刑より軽い刑にしました。",
   "final": "二審と最高裁も認め、2020年6月に確定",
   "help": "child"
  },
  {
   "id": "75",
   "title": "赤信号の交差点での事故",
   "headline": "男2人が、車2台で競うように走り、赤信号の交差点に入って、別の車に衝突した。4人が死亡し、1人が大けがをした。",
   "charge": "危険運転致死傷、道路交通法違反",
   "chargeNote": "酒の影響などで正常な運転が難しい状態や、ほかの車を妨害する運転などで、人を死なせたり、けがをさせたりする罪",
   "lawRange": "危険運転致死は、1年以上20年以下の懲役。酒気帯び運転の罪と合わせて、上限は23年",
   "ruler": {
    "fine": false,
    "suspended": true,
    "prisonMin": 12,
    "prisonMax": 276,
    "life": false,
    "death": false
   },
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
   "reasonHeavier": [
    "必要もないのに高速で競い、赤信号を無視した",
    "4人が亡くなった",
    "2人とも、本当に反省しているとは言えない"
   ],
   "reasonLighter": [],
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
   "care": "death",
   "why": "必要もないのに高速で競い、赤信号を無視した、交通ルールをまるで無視した運転だとしました。4人が亡くなった結果はとても重く、2人とも本当に反省しているとは言えないとしました。そのため、法律で選べる上限の刑がふさわしいとしました。",
   "final": "二審と最高裁も認め、2018年までに2人とも確定"
  },
  {
   "id": "56",
   "title": "学生団体の性的暴行",
   "headline": "学生たちの団体の代表が、酒に酔わせた女性3人に、仲間と一緒に性的暴行をした。",
   "charge": "準強姦（当時の罪名）",
   "chargeNote": "酔うなどして抵抗できない人に、性的暴行をする罪。いまは「不同意性交等」という罪になっている",
   "lawRange": "当時の準強姦は、2年以上15年以下の懲役。複数の罪をまとめて裁くと、上限は20年になる",
   "ruler": {
    "fine": false,
    "suspended": true,
    "prisonMin": 12,
    "prisonMax": 240,
    "life": false,
    "death": false
   },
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
   "reasonHeavier": [
    "組織的で計画的な犯行を繰り返していた",
    "代表として、中心になっていた",
    "被害が重大で、被害者と家族の処罰感情がきわめて厳しい",
    "本当に反省しているかに、重大な疑いがある"
   ],
   "reasonLighter": [
    "事件を起こしたことは認め、謝罪の言葉を述べた",
    "前科がない",
    "父親が、被害者への償いに力を尽くすと話した"
   ],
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
   "care": "sexual",
   "requestSource": "https://kazz.exblog.jp/1260194/（共同通信の記事の転載）",
   "why": "代表が中心になって、組織的で計画的な犯行を繰り返したと認めました。被害が重大で、本当に反省しているかにも、重大な疑いがあるとしました。謝罪の言葉を述べたこと、前科がないことなども考えに入れて、求刑より1年短い刑にしました。",
   "help": "sexual",
   "final": "二審と最高裁も認め、2005年11月に確定"
  },
  {
   "id": "58",
   "title": "17歳の高校生の殺害",
   "headline": "18歳の少年が、仲間と一緒に、17歳の女子高校生を約40日間閉じ込め、暴行を続けて殺害した。",
   "charge": "殺人、監禁など",
   "chargeNote": "殺意をもって人を死亡させる罪や、人を閉じ込める罪",
   "lawRange": "当時の殺人は、死刑、無期懲役、3年以上の懲役。複数の罪をまとめて裁くと、年数の上限は20年",
   "ruler": {
    "fine": false,
    "suspended": true,
    "prisonMin": 12,
    "prisonMax": 240,
    "life": true,
    "death": true
   },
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
   "reasonHeavier": [
    "中心になって、むごい暴行と殺害を進めた",
    "遺族の処罰感情が厳しく、社会への影響も大きい",
    "少年だということだけを理由に、刑を軽くすることはできない"
   ],
   "reasonLighter": [
    "仕事にまじめに取り組んでいた時期があった",
    "両親が、遺族に5000万円を差し出した",
    "一審のあとも反省を深めている"
   ],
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
   "care": "youth",
   "after": "罪を犯した時に18歳未満だった人に、死刑を科すことは、法律で禁じられています。この少年は18歳だったので、死刑や無期懲役を選ぶこともできました。少年法は、罪を犯した時に少年だった人の名前や顔写真を伝えることを、原則として禁じています。",
   "afterTitle": "少年に対する刑",
   "requestSource": "https://ja.wikipedia.org/wiki/女子高生コンクリート詰め殺人事件",
   "why": "中心になって、むごい暴行と殺害を進めたことを重く見ました。少年だということだけを理由に、刑を軽くすることはできないとしました。まじめに働いた時期があったこと、両親が遺族に5000万円を差し出したことなども考えに入れたうえで、一審より重い刑にしました。",
   "final": "上告せず、1991年7月に確定"
  },
  {
   "id": "47",
   "title": "10歳の娘の死亡",
   "headline": "父が、10歳の娘に食事を与えず、冷水を浴びせるなどして、死なせた。",
   "charge": "傷害致死など",
   "chargeNote": "人にけがをさせ、その結果死亡させる罪。殺すつもりがなかった場合",
   "lawRange": "3年以上20年以下の懲役。事情によって減らせる",
   "ruler": {
    "fine": false,
    "suspended": true,
    "prisonMin": 12,
    "prisonMax": 240,
    "life": false,
    "death": false
   },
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
   "reasonHeavier": [
    "食事や眠りを奪う、むごい虐待を長く続けた",
    "児童相談所などの助けを遠ざけた",
    "妻にも暴力を振るい、虐待に従わせた",
    "責任を娘や妻に押し付けた",
    "1人が亡くなった傷害致死の中で、最も重い部類に入る"
   ],
   "reasonLighter": [
    "前科がない（大きくは考慮できないとした）"
   ],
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
   "care": "child",
   "requestSource": "https://ja.wikipedia.org/wiki/野田小4女児虐待事件",
   "why": "食事や眠りを奪う虐待を長く続け、児童相談所などの助けを遠ざけたことを重く見ました。責任を娘や妻に押し付けていて、本当に反省しているとは認めませんでした。1人が亡くなった傷害致死の中で、最も重い部類に入るとしました。",
   "help": "child",
   "final": "二審も懲役16年。2021年3月に確定"
  },
  {
   "id": "72",
   "title": "38歳の妻の死亡",
   "headline": "夫が、自宅で38歳の妻の首を圧迫して殺害したとして、殺人の罪に問われた。",
   "charge": "殺人",
   "chargeNote": "殺意をもって人を死亡させる罪",
   "lawRange": "死刑、無期懲役、5年以上の懲役。事情によって減らせる",
   "ruler": {
    "fine": false,
    "suspended": true,
    "prisonMin": 12,
    "prisonMax": 240,
    "life": true,
    "death": true
   },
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
   "reasonHeavier": [
    "寝室に残った跡から、夫が殺害したと認めた"
   ],
   "reasonLighter": [],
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
   "care": "death",
   "why": "寝室に残った跡などから、夫が寝室で妻の首を圧迫したと認めました。自殺だったという夫の話は、救急隊にそのことを説明していないなど、不自然だとしました。そのため、一審の有罪の判断を支持し、懲役11年のままにしました。",
   "final": "2025年3月に、最高裁が認めて確定"
  },
  {
   "id": "51",
   "title": "1歳8か月の娘の死亡",
   "headline": "親が、1歳8か月の娘の頭を強くたたくなどして、死なせた。もう1人の親は、暴行を止めなかった。",
   "charge": "傷害致死",
   "chargeNote": "人にけがをさせ、その結果死亡させる罪。殺すつもりがなかった場合",
   "lawRange": "3年以上20年以下の懲役。事情によって減らせる",
   "ruler": {
    "fine": false,
    "suspended": true,
    "prisonMin": 12,
    "prisonMax": 240,
    "life": false,
    "death": false
   },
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
   "reasonHeavier": [
    "1歳8か月の子の命が失われた",
    "以前から暴行を繰り返していた"
   ],
   "reasonLighter": [
    "同じような事件の刑より大幅に重くするには、具体的な理由が必要だが、一審はそれを十分に示していない"
   ],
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
   "care": "child",
   "why": "以前から暴行を繰り返し、1歳8か月の子の命を奪ったことは、重く見ました。ただ、一審と二審の懲役15年は、求刑の懲役10年を大きく超えていました。最高裁は、似た事件の刑より大幅に重くする具体的な理由が示されていないとして、刑を下げました。",
   "help": "child"
  },
  {
   "id": "54",
   "title": "酔った女性への性的暴行",
   "headline": "男が、飲食店で酒に酔い、眠り込んだ女性に、性的暴行をした。",
   "charge": "準強姦（当時の罪名）",
   "chargeNote": "酔うなどして抵抗できない人に、性的暴行をする罪。いまは「不同意性交等」という罪になっている",
   "lawRange": "当時の準強姦は、3年以上20年以下の懲役",
   "ruler": {
    "fine": false,
    "suspended": true,
    "prisonMin": 12,
    "prisonMax": 240,
    "life": false,
    "death": false
   },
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
   "reasonHeavier": [
    "女性が眠り込んでいるのを直接見て、性的暴行をした",
    "抵抗できない状態だと知らなかった、という話は信用できない"
   ],
   "reasonLighter": [],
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
   "care": "sexual",
   "requestSource": "http://jin115.com/archives/52250502.html（当時の報道の転載）",
   "why": "男は「抵抗できない状態だとは思わなかった」と話しました。女性が眠り込んでいるのを直接見ていたので、分かっていたことは明らかだとして、有罪を認めました。",
   "help": "sexual"
  },
  {
   "id": "68",
   "title": "長女の監禁と死亡",
   "headline": "両親が、長女を約10年間、家の敷地の狭い部屋に閉じ込めた。長女は33歳で死亡した。",
   "charge": "監禁、保護責任者遺棄致死",
   "chargeNote": "人を閉じ込める罪と、世話をする立場の人が必要な世話をせずに死なせる罪",
   "lawRange": "保護責任者遺棄致死は、3年以上20年以下の懲役。監禁の罪と合わせて、上限は27年",
   "ruler": {
    "fine": false,
    "suspended": true,
    "prisonMin": 12,
    "prisonMax": 324,
    "life": false,
    "death": false
   },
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
   "reasonHeavier": [
    "人としての最低限の尊厳を否定する行為だった",
    "弱っているのに、治療も十分な食事も与えなかった",
    "発覚を恐れて、そのまま続けた"
   ],
   "reasonLighter": [
    "前科がない",
    "悔いている様子がある"
   ],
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
   "care": "captive2",
   "why": "約10年間も狭い所に閉じ込めたことは、人としての最低限の尊厳を否定する行為だとしました。心も体も弱りきっていたのに、治療を受けさせず、食事も1日1回だったことを重く見ました。前科がないことなども考えに入れたうえで、求刑どおりの刑にしました。",
   "final": "二審と最高裁も認め、2021年10月に確定"
  },
  {
   "id": "53",
   "title": "生後2か月の子の死亡",
   "headline": "父が、生後2か月の子を激しく揺さぶって、死なせた。",
   "charge": "傷害致死",
   "chargeNote": "人にけがをさせ、その結果死亡させる罪。殺すつもりがなかった場合",
   "lawRange": "3年以上20年以下の懲役。事情によって減らせる",
   "ruler": {
    "fine": false,
    "suspended": true,
    "prisonMin": 12,
    "prisonMax": 240,
    "life": false,
    "death": false
   },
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
   "reasonHeavier": [
    "首もすわらない子を、激しく揺さぶった",
    "以前にも赤ちゃんを育てた経験があった",
    "ほかの方法を真剣に考えなかった"
   ],
   "reasonLighter": [
    "愛情をもって育児に関わっていた",
    "繰り返し虐待していた事件とは違う",
    "すぐに救命の手当てをした",
    "罪を認め、反省している"
   ],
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
   "care": "child",
   "why": "首もすわらない子を激しく揺さぶり、ほかの方法を真剣に考えなかったことを重く見ました。一方で、愛情をもって育児に関わり、繰り返し虐待していた事件とは違うこと、すぐに救命の手当てをしたことから、求刑より軽い刑にしました。",
   "help": "child"
  },
  {
   "id": "78",
   "title": "5歳の男の子の死亡",
   "headline": "女が、知り合いの母親と一緒に、その5歳の息子に十分な食事を与えず、死なせた。",
   "charge": "保護責任者遺棄致死、詐欺、窃盗",
   "chargeNote": "世話をする立場の人が必要な世話をせずに死なせる罪、人をだましてお金を受け取る罪、物を盗む罪",
   "lawRange": "保護責任者遺棄致死は、3年以上20年以下の懲役。複数の罪をまとめて裁くと、上限は30年になる",
   "ruler": {
    "fine": false,
    "suspended": true,
    "prisonMin": 12,
    "prisonMax": 360,
    "life": false,
    "death": false
   },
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
   "reasonHeavier": [
    "うそで母親を孤立させ、中心になって食事を減らした",
    "長い間飢えさせた、あまりにも残酷な犯行だった",
    "反省していない"
   ],
   "reasonLighter": [],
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
   "care": "child",
   "why": "うそと支配で母親を孤立させ、食事を与えない状態を、中心になって作ったとしました。長い間飢えさせたことは、あまりにも残酷だとしました。反省もしておらず、同情できる点は全くないとして、求刑どおりの刑にしました。",
   "final": "二審も認め、2023年3月に確定",
   "help": "child"
  },
  {
   "id": "59",
   "title": "写真館の店主の殺害",
   "headline": "16歳の少年が、写真館の71歳の店主を襲い、殺害した。",
   "charge": "殺人",
   "chargeNote": "殺意をもって人を死亡させる罪",
   "lawRange": "16歳には死刑を科せない。当時選べたのは、無期懲役、10年以上15年以下の懲役、「5年以上10年以下」のように幅のある懲役など",
   "ruler": {
    "fine": false,
    "suspended": true,
    "prisonMin": 12,
    "prisonMax": 180,
    "life": true,
    "death": false
   },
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
   "reasonHeavier": [
    "身を守ろうとする相手を、一方的に攻撃し続けた",
    "遺族の処罰感情が厳しい",
    "反省が足りず、母親のせいにする態度が目立った"
   ],
   "reasonLighter": [
    "事件には、心の不調の影響もあった",
    "それまで非行がなく、立ち直る可能性は十分ある",
    "母親が、遺族に1000万円を払うと申し出ている"
   ],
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
   "care": "youth",
   "after": "「5年以上10年以下」のように幅のある刑は、立ち直りの様子を見て、出る時期を決められるようにしたものです。当時は、これが幅のある刑の上限でした。2014年に「10年以上15年以下」まで重くできるように変わりました。",
   "afterTitle": "少年に対する刑",
   "why": "身を守ろうとする相手を、一方的に攻撃し続けたことを重く見ました。反省が足りず、母親のせいにする態度も目立ったとしました。一方で、心の不調の影響もあり、それまで非行がなく、立ち直る可能性は十分あるとしました。"
  }
 ]
};
