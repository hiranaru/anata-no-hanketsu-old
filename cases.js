/* ゲームの文。build.py が作る。手で直さない */
window.CASE_DATA = {
 "version": "22",
 "cases": [
  {
   "id": "81",
   "title": "貸金庫と鍵の管理",
   "headline": "銀行の管理職が貸金庫から現金や金塊などを盗んだ。",
   "category": "財産・取引",
   "ck": 1,
   "stage": "一審",
   "sk": "first",
   "facts": [
    {
     "text": "銀行が保管する予備の鍵などを使った。"
    },
    {
     "text": "判決は一連の行為を9回に整理し、被害額は3億9000万円を超えたとした。"
    },
    {
     "text": "銀行が補償を進め、一部の金塊も回収された。"
    }
   ],
   "answer": {
    "kind": "prison",
    "months": 108,
    "probationYears": null
   },
   "real": "懲役9年",
   "first": "",
   "why": "裁判所は、貸金庫の安全を信じた顧客に落ち度はなく、管理する立場を悪用した責任が重いとした。被害回復への協力も考慮した。",
   "charge": "窃盗",
   "chargeNote": "人の物を盗む罪",
   "lawRange": "窃盗は10年以下の懲役か、50万円以下の罰金。複数の罪をまとめて裁くと、懲役の上限は15年になる",
   "request": "懲役12年",
   "year": 2025,
   "record": {
    "court": "東京地方裁判所",
    "date": "2025-10-06",
    "number": "令和7年刑（わ）第192号など"
   },
   "source": "https://www.courts.go.jp/assets/hanrei/hanrei-pdf-94903.pdf"
  },
  {
   "id": "70",
   "title": "顧客情報の持ち出し",
   "headline": "業務で顧客情報を扱う人が約2989万件の情報を不正に複製し、一部を業者に渡した。",
   "category": "情報・技術",
   "ck": 8,
   "stage": "二審",
   "sk": "second",
   "facts": [
    {
     "text": "仕事上、顧客情報を見る権限は与えられていた。"
    },
    {
     "text": "私物の端末に情報を移せる状態で、本人は実際に複製した。"
    },
    {
     "text": "大量のデータ取得を管理者に知らせる仕組みが実際には動いていなかった。"
    }
   ],
   "answer": {
    "kind": "prison",
    "months": 30,
    "probationYears": null
   },
   "real": "懲役2年6か月",
   "first": "ほかに、罰金300万円。",
   "why": "二審は会社側の管理の不備も被害が広がった一因とした。一審がその点を考慮しなかったとして、罰金を維持し、懲役を3年6か月から2年6か月に短縮した。",
   "charge": "不正競争防止法違反",
   "chargeNote": "会社の秘密の情報を、不正に持ち出したり、渡したりする罪",
   "lawRange": "10年以下の懲役か、1000万円以下の罰金。両方の場合もある",
   "request": "懲役5年と、罰金300万円",
   "news": 1,
   "year": 2017,
   "record": {
    "court": "東京高等裁判所",
    "date": "2017-03-21",
    "number": "平成28年（う）第974号"
   },
   "source": "https://www.courts.go.jp/assets/hanrei/hanrei-pdf-87028.pdf"
  },
  {
   "id": "35",
   "title": "身を守る行為とその後の行為",
   "headline": "もみ合いの相手が殴られて転倒し、倒れた後にも暴力を受けて亡くなった。",
   "category": "暴力・防衛",
   "ck": 9,
   "stage": "最高裁",
   "sk": "supreme",
   "facts": [
    {
     "text": "先に攻撃したのは亡くなった側で、金属製の灰皿を投げた。"
    },
    {
     "text": "被告人が殴り返し、相手は転倒時に負った頭のけがで亡くなった。"
    },
    {
     "text": "被告人は相手が動かなくなった後も蹴るなどして、別のけがを負わせた。"
    }
   ],
   "answer": {
    "kind": "prison",
    "months": 30,
    "probationYears": null
   },
   "real": "懲役2年6か月",
   "first": "最高裁は上告を棄却しました。",
   "why": "最高裁は、最初の反撃は正当防衛で、危険が去った後の攻撃には防衛の余地がないとした。後のけがに対する傷害罪だけを認めた二審を支持した。",
   "charge": "傷害致死",
   "chargeNote": "人にけがをさせ、その結果死亡させる罪。殺すつもりがなかった場合",
   "lawRange": "傷害致死は3年以上20年以下の懲役。傷害は15年以下の懲役か、50万円以下の罰金",
   "final": "最高裁が上告を退け、二審の刑が確定",
   "year": 2008,
   "record": {
    "court": "最高裁判所",
    "date": "2008-06-25",
    "number": "平成20年（あ）第124号"
   },
   "source": "https://www.courts.go.jp/assets/hanrei/hanrei-pdf-36523.pdf"
  },
  {
   "id": "123",
   "title": "高速度の運転と事故",
   "headline": "一般道を時速約146キロで走った車がタクシーと衝突し、4人が死亡、1人が重傷を負った。",
   "category": "交通・運輸",
   "ck": 5,
   "stage": "二審",
   "sk": "second",
   "facts": [
    {
     "text": "法定最高速度は時速60キロで、片側3車線の直線道路だった。"
    },
    {
     "text": "タクシーは道路を横切っていた。"
    },
    {
     "text": "危険運転の要件である、車の進行を制御するのが難しい速度に該当するかが争われた。"
    }
   ],
   "answer": {
    "kind": "prison",
    "months": 84,
    "probationYears": null
   },
   "real": "懲役7年",
   "first": "",
   "why": "二審はこの道路でその要件を満たすとは認めなかった。一方、相手車の動きも考慮してなお過失と結果は重大で、過失運転致死傷の当時の上限に当たる刑を維持した。",
   "charge": "危険運転致死傷か、過失運転致死傷",
   "chargeNote": "特に危険な運転か、不注意な運転で、人を死なせたり、けがをさせたりする罪",
   "lawRange": "危険運転致死は1年以上20年以下の懲役。過失運転致死傷は7年以下の懲役か禁錮、または100万円以下の罰金",
   "final": "二審の判決が確定",
   "request": "危険運転なら懲役15年、過失運転なら懲役7年",
   "year": 2021,
   "record": {
    "court": "名古屋高等裁判所",
    "date": "2021-02-12",
    "number": "令和2年（う）第195号"
   },
   "source": "https://www.courts.go.jp/assets/hanrei/hanrei-pdf-90118.pdf"
  },
  {
   "id": "122",
   "title": "選挙と現金の配布",
   "headline": "国会議員が選挙に関連して100人に金銭を渡した。",
   "category": "社会・公共",
   "ck": 6,
   "stage": "一審",
   "sk": "first",
   "facts": [
    {
     "text": "総額は約2870万円で、渡す相手や額の決定に本人が関わった。"
    },
    {
     "text": "受け取りを断った人に繰り返し働きかけた例もあった。"
    },
    {
     "text": "弁護側は、相手によっては選挙以外の正当な目的もあったと主張した。"
    }
   ],
   "answer": {
    "kind": "prison",
    "months": 36,
    "probationYears": null
   },
   "real": "懲役3年",
   "first": "ほかに、追徴130万円。",
   "why": "裁判所は、他の目的があっても候補者を当選させる目的があったと認めた。規模の大きさと選挙の公正を損なったことを特に重視した。",
   "charge": "公職選挙法違反（買収）",
   "chargeNote": "選挙で当選させるために、お金を渡すなどの罪",
   "lawRange": "選挙運動の中心だった人の買収は、4年以下の懲役か禁錮、または100万円以下の罰金",
   "final": "本人が控訴を取り下げ、2021年10月に確定",
   "request": "懲役4年と、150万円の追徴",
   "year": 2021,
   "record": {
    "court": "東京地方裁判所",
    "date": "2021-06-18",
    "number": "令和2年特（わ）第1573号"
   },
   "source": "https://www.courts.go.jp/assets/hanrei/hanrei-pdf-90558.pdf"
  },
  {
   "id": "41",
   "title": "人を助けるための行為",
   "headline": "通行人が人を助けようと介入し、蹴られた人が亡くなった。",
   "category": "暴力・防衛",
   "ck": 9,
   "stage": "二審",
   "sk": "second",
   "facts": [
    {
     "text": "被告人は、酔った知人をなだめている人を、暴力を振るっていると誤解した。"
    },
    {
     "text": "相手が身を守るために手を上げたとき、被告人は殴られると思った。"
    },
    {
     "text": "被告人は格闘技の経験があり、相手は素手だった。"
    }
   ],
   "answer": {
    "kind": "suspended",
    "months": 18,
    "probationYears": 3
   },
   "real": "懲役1年6か月、執行猶予3年",
   "first": "",
   "why": "二審は、ほかの防ぎ方もあり、顔を蹴ったのは防衛の範囲を超えたとして一審の無罪を覆した。善意の介入だったことなどを考慮し、刑の執行を猶予した。",
   "charge": "傷害致死",
   "chargeNote": "人にけがをさせ、その結果死亡させる罪。殺すつもりがなかった場合",
   "lawRange": "当時の傷害致死は、2年以上15年以下の懲役。事情によって軽くできる",
   "final": "最高裁も二審の判断を認めて上告を退け、二審の刑が確定",
   "year": 1984,
   "record": {
    "court": "東京高等裁判所",
    "date": "1984-11-22",
    "number": "昭和59年（う）第445号"
   },
   "source": "https://www.courts.go.jp/assets/hanrei/hanrei-pdf-20342.pdf"
  },
  {
   "id": "138",
   "title": "荷物の受け取りと共犯",
   "headline": "詐欺の電話が見破られた後に、荷物の受取役を引き受けた人が裁かれた。",
   "category": "財産・取引",
   "ck": 1,
   "stage": "最高裁",
   "sk": "supreme",
   "facts": [
    {
     "text": "電話をしたのは別の人物だった。"
    },
    {
     "text": "電話を受けた人は警察に相談し、だまされたふりをして現金の入っていない箱を送った。"
    },
    {
     "text": "受取役は発覚を知らず、詐欺のお金かもしれないと思いながら荷物を受け取った。"
    }
   ],
   "answer": {
    "kind": "suspended",
    "months": 36,
    "probationYears": 5
   },
   "real": "懲役3年、執行猶予5年",
   "first": "最高裁は上告を棄却しました。",
   "why": "最高裁は、電話と受け取りが最初から一体として計画されたと判断した。一審は無罪だったが、詐欺未遂の共犯とした二審の有罪判決を維持した。",
   "charge": "詐欺未遂",
   "chargeNote": "人をだましてお金などを取ろうとして、取れなかった時の罪",
   "lawRange": "詐欺は10年以下の懲役。未遂の場合は、刑を軽くできる",
   "final": "最高裁が上告を退け、二審の刑が確定",
   "request": "懲役3年",
   "year": 2017,
   "record": {
    "court": "最高裁判所",
    "date": "2017-12-11",
    "number": "平成29年（あ）第1079号"
   },
   "source": "https://www.courts.go.jp/assets/hanrei/hanrei-pdf-87302.pdf"
  },
  {
   "id": "139",
   "title": "看板の設置を止めた行為",
   "headline": "建物への立ち入りを禁じる看板を付けようとした人を押し、転倒させたとして起訴された。",
   "category": "暴力・防衛",
   "ck": 9,
   "stage": "最高裁",
   "sk": "supreme",
   "facts": [
    {
     "text": "建物の権利をめぐる争いがあり、看板は何度も取り付けられていた。"
    },
    {
     "text": "被告人は取り付けを防ぐため、相手を両手で約10回押した。"
    },
    {
     "text": "転倒は押された力だけが原因とは限らないと判断された。"
    }
   ],
   "answer": {
    "kind": "acquittal",
    "months": null,
    "probationYears": null
   },
   "real": "無罪",
   "first": "",
   "why": "最高裁は、建物に関する権利などを守るための行為で、力の程度も軽く、必要な範囲を超えていないとして正当防衛を認めた。",
   "charge": "傷害",
   "chargeNote": "人にけがをさせる罪",
   "lawRange": "傷害は15年以下の懲役か、50万円以下の罰金。暴行は2年以下の懲役か、30万円以下の罰金、拘留、科料。科料は、1万円未満のお金を払う刑",
   "final": "最高裁で無罪が確定",
   "year": 2009,
   "record": {
    "court": "最高裁判所",
    "date": "2009-07-16",
    "number": "平成20年（あ）第1870号"
   },
   "source": "https://www.courts.go.jp/assets/hanrei/hanrei-pdf-37833.pdf"
  },
  {
   "id": "140",
   "title": "施設の利用と告知",
   "headline": "施設が利用を断っている団体に属すると申告せずに利用したことが、詐欺に当たるか争われた。",
   "category": "財産・取引",
   "ck": 1,
   "stage": "最高裁",
   "sk": "supreme",
   "facts": [
    {
     "text": "ゴルフ場には暴力団関係者の利用を断る規則と掲示があった。"
    },
    {
     "text": "利用者は申込書の氏名などを正しく記入した。"
    },
    {
     "text": "所属を尋ねる欄や確認する手続はなく、利用料も支払われた。"
    }
   ],
   "answer": {
    "kind": "acquittal",
    "months": null,
    "probationYears": null
   },
   "real": "無罪",
   "first": "",
   "why": "最高裁は、この受付方法で申込みをしただけでは、対象の団体に属さないと示したことにはならないと判断した。一・二審を破棄し、犯罪の証明が十分でないとした。",
   "charge": "詐欺",
   "chargeNote": "人をだまして、お金や利益を受け取る罪",
   "lawRange": "詐欺は10年以下の懲役",
   "final": "最高裁で無罪が確定",
   "year": 2014,
   "record": {
    "court": "最高裁判所",
    "date": "2014-03-28",
    "number": "平成25年（あ）第911号"
   },
   "source": "https://www.courts.go.jp/assets/hanrei/hanrei-pdf-84156.pdf"
  },
  {
   "id": "141",
   "title": "航空管制の指示と事故",
   "headline": "旅客機2機が異常接近し、57人が負傷した。便名を言い間違えた訓練中の管制官の責任を考える。",
   "category": "交通・運輸",
   "ck": 5,
   "stage": "最高裁",
   "sk": "supreme",
   "facts": [
    {
     "text": "指導役の管制官も間違いに気づかなかった。"
    },
    {
     "text": "機長は衝突防止装置が上昇を指示した後も、管制の指示に沿って降下を続けた。"
    },
    {
     "text": "当時、矛盾する指示の優先順位が十分に徹底されていなかった。"
    }
   ],
   "answer": {
    "kind": "suspended",
    "months": 12,
    "probationYears": 3
   },
   "real": "禁錮1年、執行猶予3年",
   "first": "訓練中の管制官の刑です。最高裁は上告を棄却しました。",
   "why": "最高裁の多数意見は、誤った指示が機長の判断に影響し、負傷も予見できたとして二審の有罪を支持した。予見可能性などについて反対意見があった。",
   "charge": "業務上過失傷害",
   "chargeNote": "仕事に必要な注意を怠って、人にけがをさせる罪",
   "lawRange": "当時は、5年以下の懲役か禁錮、または罰金。禁錮は、刑務所に入り、作業の義務がない刑",
   "final": "最高裁が上告を退け、二審の刑が確定",
   "year": 2010,
   "record": {
    "court": "最高裁判所",
    "date": "2010-10-26",
    "number": "平成20年（あ）第920号"
   },
   "source": "https://www.courts.go.jp/assets/hanrei/hanrei-pdf-80801.pdf"
  },
  {
   "id": "06",
   "title": "介護施設での死亡",
   "headline": "高齢者施設で、入居者が別の入居者を刺して死亡させた。",
   "category": "医療・介護",
   "ck": 2,
   "stage": "一審",
   "sk": "first",
   "facts": [
    {
     "text": "二人の折り合いは悪く、被告人は不満を募らせていた。"
    },
    {
     "text": "当日のやり取りがきっかけで、計画性は認められなかった。"
    },
    {
     "text": "前科はなく、法廷で反省と謝罪の気持ちを述べた。"
    }
   ],
   "answer": {
    "kind": "prison",
    "months": 120,
    "probationYears": null
   },
   "real": "懲役10年",
   "first": "",
   "why": "裁判所は、暮らしの場で命を奪った結果を重く見た。衝動的な犯行だったことや本人の年齢、反省も考慮した。",
   "charge": "殺人",
   "chargeNote": "殺意をもって人を死亡させる罪",
   "request": "懲役15年",
   "year": 2005,
   "record": {
    "court": "甲府地方裁判所",
    "date": "2005-09-22",
    "number": "平成17年（わ）第197号"
   },
   "source": "https://www.courts.go.jp/assets/hanrei/hanrei-pdf-6423.pdf"
  },
  {
   "id": "130",
   "title": "子どもの誘拐",
   "headline": "小学生が連れ去られ、家族に身代金が要求された。",
   "category": "自由・安全",
   "ck": 3,
   "stage": "一審",
   "sk": "first",
   "facts": [
    {
     "text": "被告人は事業資金と借金の返済に困っていた。"
    },
    {
     "text": "数日間にわたり対象を探し、子どもをだまして連れ出した。"
    },
    {
     "text": "家族に500万円を要求し、子どもは約21時間家族と離された。"
    }
   ],
   "answer": {
    "kind": "prison",
    "months": 96,
    "probationYears": null
   },
   "real": "懲役8年",
   "first": "",
   "why": "裁判所は、金銭目的で子どもと家族に与えた不安を重視した。一方、計画は綿密とまではいえず、子どもが無事に救出されたことや反省も考慮した。",
   "charge": "身の代金拐取、拐取者身の代金要求",
   "chargeNote": "お金を要求する目的で人を連れ去る罪",
   "request": "懲役10年",
   "year": 2002,
   "record": {
    "court": "神戸地方裁判所",
    "date": "2002-06-24",
    "number": "平成13年（わ）第1420号"
   },
   "source": "https://www.courts.go.jp/assets/hanrei/hanrei-pdf-7180.pdf"
  },
  {
   "id": "88",
   "title": "親子の間で失われた命",
   "headline": "父親が、同居する成人の子を殺害した。",
   "category": "家庭・養育",
   "ck": 4,
   "stage": "一審",
   "sk": "first",
   "facts": [
    {
     "text": "父親は長年、子の日常生活を介助していた。"
    },
    {
     "text": "裁判所は、犯行時に判断や行動を制御する能力が大きく低下した心神耗弱の状態だったと認めた。"
    },
    {
     "text": "父親は自首し、犯行を認めて反省を示した。"
    }
   ],
   "answer": {
    "kind": "prison",
    "months": 42,
    "probationYears": null
   },
   "real": "懲役3年6か月",
   "first": "",
   "why": "無抵抗の子の命を奪った行為には強い殺意が表れ、実刑が必要とされた。一方、介助を続けてきた経緯や自首も刑期に反映された。",
   "charge": "殺人",
   "chargeNote": "殺意をもって人を死亡させる罪",
   "request": "懲役8年",
   "year": 2019,
   "record": {
    "court": "名古屋地方裁判所",
    "date": "2019-09-13",
    "number": "平成30年（わ）第142号"
   },
   "source": "https://www.courts.go.jp/assets/hanrei/hanrei-pdf-89174.pdf"
  },
  {
   "id": "65",
   "title": "高速道路上での停止と後続車の事故",
   "headline": "高速道路で妨害を受けた車が停止し、後続のトラックに追突された。妨害した運転者の責任を考える。",
   "category": "交通・運輸",
   "ck": 5,
   "stage": "差戻し後の二審",
   "sk": "remand",
   "facts": [
    {
     "text": "裁判所は、前に入って減速するなどの妨害が4回繰り返されたと認めた。"
    },
    {
     "text": "追突で大人2人が亡くなり、子ども2人が負傷した。"
    },
    {
     "text": "トラックの運転者にも車間距離などに関する違反があった。"
    }
   ],
   "answer": {
    "kind": "prison",
    "months": 216,
    "probationYears": null
   },
   "real": "懲役18年",
   "first": "",
   "why": "二審は、追突が高速道路上で停止を強いる行為が生んだ危険の現れだと判断した。後続車の違反も因果関係を断ち切らないとして、他の罪も含む判決を維持した。",
   "charge": "危険運転致死傷など",
   "chargeNote": "酒の影響などで正常な運転が難しい状態や、ほかの車を妨害する運転などで、人を死なせたり、けがをさせたりする罪",
   "request": "懲役18年",
   "year": 2024,
   "record": {
    "court": "東京高等裁判所",
    "date": "2024-02-26",
    "number": "令和4年（う）第1046号"
   },
   "source": "https://www.courts.go.jp/assets/hanrei/hanrei-pdf-92838.pdf"
  },
  {
   "id": "83",
   "title": "不正な送金",
   "headline": "会社の資金約168億円が、正規の取引を装って送金された。",
   "category": "財産・取引",
   "ck": 1,
   "stage": "一審",
   "sk": "first",
   "facts": [
    {
     "text": "被告人は資金の清算業務を担当し、送金の仕組みを知っていた。"
    },
    {
     "text": "半年以上かけて準備し、資金を暗号資産に換えて管理した。"
    },
    {
     "text": "事件の発覚後、最終的には被害額を上回る金額が返還された。"
    }
   ],
   "answer": {
    "kind": "prison",
    "months": 108,
    "probationYears": null
   },
   "real": "懲役9年",
   "first": "",
   "why": "裁判所は巨額の被害と職務上の立場の悪用を重視した。刑事責任の追及を避けようとした経緯を指摘しつつ、返還の結果も考慮した。",
   "charge": "詐欺、組織的犯罪処罰法違反",
   "chargeNote": "人をだましてお金を受け取る罪と、犯罪で得たお金を隠す罪",
   "request": "懲役10年",
   "year": 2022,
   "record": {
    "court": "東京地方裁判所",
    "date": "2022-11-18",
    "number": "令和3年刑（わ）第3188号"
   },
   "source": "https://www.courts.go.jp/assets/hanrei/hanrei-pdf-91975.pdf"
  },
  {
   "id": "64",
   "title": "親子関係と刑の見直し",
   "headline": "成人した娘が母親を殺害し、遺体を損壊して遺棄した。",
   "category": "家庭・養育",
   "ck": 4,
   "stage": "二審",
   "sk": "second",
   "facts": [
    {
     "text": "進路をめぐる親子の対立が長く続いていた。"
    },
    {
     "text": "一審は娘の刑事責任を認め、懲役15年とした。"
    },
    {
     "text": "娘は二審で殺害を認め、事件に至る経緯を語った。"
    }
   ],
   "answer": {
    "kind": "prison",
    "months": 120,
    "probationYears": null
   },
   "real": "懲役10年",
   "first": "",
   "why": "二審は、殺害という選択は短絡的だとした一方、心理的に追い詰められた経緯を一審が十分に考慮していないと判断した。更生への支援も踏まえて刑を軽くした。",
   "charge": "殺人、死体損壊、死体遺棄",
   "chargeNote": "殺意をもって人を死亡させる罪と、遺体を傷つけて捨てる罪",
   "year": 2021,
   "record": {
    "court": "大阪高等裁判所",
    "date": "2021-01-26",
    "number": "令和2年（う）第447号"
   },
   "source": "https://www.courts.go.jp/assets/hanrei/hanrei-pdf-90018.pdf"
  },
  {
   "id": "120",
   "title": "演説会場での爆発",
   "headline": "選挙の演説会場で、首相の近くに投げ込まれた爆発物が爆発した。",
   "category": "社会・公共",
   "ck": 6,
   "stage": "一審",
   "sk": "first",
   "facts": [
    {
     "text": "被告人は自分の訴えに世間の注目を集めようと計画した。"
    },
    {
     "text": "投げた先の近くには複数の人がいた。"
    },
    {
     "text": "2人が軽傷を負い、ほかの参加者も恐怖を感じた。"
    }
   ],
   "answer": {
    "kind": "prison",
    "months": 120,
    "probationYears": null
   },
   "real": "懲役10年",
   "first": "",
   "why": "裁判所は、人が死亡する可能性を認識しながら実行したと認めた。人が集まる場での危険を重く見て、殺人未遂などを合わせて刑を決めた。",
   "charge": "殺人未遂、爆発物取締罰則違反、公職選挙法違反など",
   "chargeNote": "殺意をもって人を死亡させようとした罪、爆発物を使う罪、選挙を妨害する罪など",
   "request": "懲役15年",
   "year": 2025,
   "record": {
    "court": "和歌山地方裁判所",
    "date": "2025-02-19",
    "number": "令和5年（わ）第285号"
   },
   "source": "https://www.courts.go.jp/assets/hanrei/hanrei-pdf-93858.pdf"
  },
  {
   "id": "23",
   "title": "寺院での火災",
   "headline": "修行中の僧が、人が暮らしている寺に放火した。",
   "category": "火災・危険",
   "ck": 7,
   "stage": "一審",
   "sk": "first",
   "facts": [
    {
     "text": "寺の中で板挟みになり、不満を募らせていた。"
    },
    {
     "text": "自分が疑われないよう、事前に準備して火をつけた。"
    },
    {
     "text": "建物はつながっていて火が広がった。損害の一部は弁償された。"
    }
   ],
   "answer": {
    "kind": "prison",
    "months": 66,
    "probationYears": null
   },
   "real": "懲役5年6か月",
   "first": "",
   "why": "裁判所は、計画性と燃えやすい建物に放火した危険を重く見た。一部の弁償や反省、前科のないことも考慮した。",
   "charge": "現住建造物等放火",
   "chargeNote": "人が住んでいる建物や、人がいる建物に火をつける罪",
   "request": "懲役8年",
   "year": 2005,
   "record": {
    "court": "福岡地方裁判所",
    "date": "2005-11-02",
    "number": "平成17年（わ）第822号"
   },
   "source": "https://www.courts.go.jp/assets/hanrei/hanrei-pdf-8109.pdf"
  },
  {
   "id": "16",
   "title": "同居する二人の間の事件",
   "headline": "同居していたパートナーを刺して死亡させた人が、殺人の罪に問われた。",
   "category": "家庭・養育",
   "ck": 4,
   "stage": "一審",
   "sk": "first",
   "facts": [
    {
     "text": "長年にわたり、相手に従わされる関係が続いていた。"
    },
    {
     "text": "裁判所は突発的な犯行と認めたが、相手が殺害を承諾していたとの説明は退けた。"
    },
    {
     "text": "病気で行動を抑える力が弱まっていたが、完全責任能力は認められた。"
    }
   ],
   "answer": {
    "kind": "prison",
    "months": 66,
    "probationYears": null
   },
   "real": "懲役5年6か月",
   "first": "",
   "why": "裁判所は攻撃の仕方から強い殺意を認めた。刑を決める際には、長く続いた負担と病気の影響も考慮した。",
   "charge": "殺人",
   "chargeNote": "殺意をもって人を死亡させる罪",
   "request": "懲役10年",
   "year": 2014,
   "record": {
    "court": "岐阜地方裁判所",
    "date": "2014-12-17",
    "number": "平成25年（わ）第297号"
   },
   "source": "https://www.courts.go.jp/assets/hanrei/hanrei-pdf-85505.pdf"
  },
  {
   "id": "131",
   "title": "人質を伴う立てこもり",
   "headline": "住宅で幼い子ども2人が人質にされ、警察に人を連れてくるよう要求が出された。",
   "category": "自由・安全",
   "ck": 3,
   "stage": "一審",
   "sk": "first",
   "facts": [
    {
     "text": "被告人は住宅に入り、子どもの一人に刃物を突きつけた。"
    },
    {
     "text": "子どもたちは約6時間拘束され、一人がけがをした。"
    },
    {
     "text": "最後は被告人が自分の意思で二人を解放した。"
    }
   ],
   "answer": {
    "kind": "prison",
    "months": 84,
    "probationYears": null
   },
   "real": "懲役7年",
   "first": "",
   "why": "裁判所は自宅で長時間、命の危険と恐怖にさらしたことを重視した。自ら解放した点は特に有利に考慮し、ほかの行為と合わせて刑を決めた。",
   "charge": "人質による強要、逮捕監禁致傷など",
   "chargeNote": "人質を取って要求を通そうとする罪と、人を閉じ込めてけがをさせる罪",
   "request": "懲役8年",
   "year": 2020,
   "record": {
    "court": "福岡地方裁判所",
    "date": "2020-11-20",
    "number": "令和2年（わ）第477号"
   },
   "source": "https://www.courts.go.jp/assets/hanrei/hanrei-pdf-89935.pdf"
  },
  {
   "id": "60",
   "title": "飲酒後の追突と危険運転",
   "headline": "飲酒後に運転中の車が前の車に追突し、子どもたちが亡くなり、大人もけがをした。",
   "category": "交通・運輸",
   "ck": 5,
   "stage": "最高裁",
   "sk": "supreme",
   "facts": [
    {
     "text": "一審は脇見が原因とし、酒の影響で正常な運転が困難だったとは認めなかった。"
    },
    {
     "text": "二審は、飲酒の影響で通常なら気づくはずの車に気づけない状態だったと判断した。"
    },
    {
     "text": "事故後に必要な救護や報告をしなかったことも裁判の対象となった。"
    }
   ],
   "answer": {
    "kind": "prison",
    "months": 240,
    "probationYears": null
   },
   "real": "懲役20年",
   "first": "最高裁は上告を棄却しました。",
   "why": "最高裁の多数意見は、酒の影響で前方の危険に気づき対処することが困難で、本人もその状態を認識していたと判断し、危険運転致死傷を認めた二審の結論を支持しました。一人の裁判官は、運転が困難な状態やその自覚があったとまでは認められないと反対しました。",
   "charge": "危険運転致死傷など",
   "chargeNote": "酒の影響などで正常な運転が難しい状態や、ほかの車を妨害する運転などで、人を死なせたり、けがをさせたりする罪",
   "request": "懲役25年",
   "year": 2011,
   "record": {
    "court": "最高裁判所",
    "date": "2011-10-31",
    "number": "平成21年（あ）第1060号"
   },
   "source": "https://www.courts.go.jp/assets/hanrei/hanrei-pdf-81743.pdf"
  },
  {
   "id": "102",
   "title": "専門職が預かったお金",
   "headline": "弁護士が依頼者3人から預かった約1195万円を私的に使った。",
   "category": "財産・取引",
   "ck": 1,
   "stage": "一審",
   "sk": "first",
   "facts": [
    {
     "text": "業務のために管理を任されたお金だった。"
    },
    {
     "text": "一部は勾留中の依頼者が保釈のために用意したものだった。"
    },
    {
     "text": "弁護士は事実を認めて反省し、弁護士会から除名された。"
    }
   ],
   "answer": {
    "kind": "prison",
    "months": 30,
    "probationYears": null
   },
   "real": "懲役2年6か月",
   "first": "",
   "why": "裁判所は、専門職への信頼の悪用、とりわけ保釈のためのお金に手を付けた点を重視し、執行猶予を付けなかった。",
   "charge": "業務上横領",
   "chargeNote": "仕事で預かっている物を自分の物にする罪",
   "request": "懲役4年",
   "year": 2025,
   "record": {
    "court": "福岡地方裁判所",
    "date": "2025-04-21",
    "number": "令和6年（わ）第108号"
   },
   "source": "https://www.courts.go.jp/assets/hanrei/hanrei-pdf-94134.pdf"
  },
  {
   "id": "63",
   "title": "家族間の事件と危険の予測",
   "headline": "父親が成人した息子を刺して殺害し、身を守るためだったと主張した。",
   "category": "家庭・養育",
   "ck": 4,
   "stage": "二審",
   "sk": "second",
   "facts": [
    {
     "text": "父親は事件の6日前に息子から暴力を受けていた。"
    },
    {
     "text": "裁判所は、父親が恐怖を抱くに至った経緯を検討した。"
    },
    {
     "text": "刺した時点では、父親の側からほぼ一方的に攻撃したと認めた。"
    }
   ],
   "answer": {
    "kind": "prison",
    "months": 72,
    "probationYears": null
   },
   "real": "懲役6年",
   "first": "",
   "why": "二審は、危害が差し迫っておらず、危険を誤信したともいえないと判断した。正当防衛も誤想防衛も認めず、一審の刑を維持した。",
   "charge": "殺人",
   "chargeNote": "殺意をもって人を死亡させる罪",
   "year": 2021,
   "record": {
    "court": "東京高等裁判所",
    "date": "2021-02-02",
    "number": "令和2年（う）第201号"
   },
   "source": "https://www.courts.go.jp/assets/hanrei/hanrei-pdf-90036.pdf"
  },
  {
   "id": "129",
   "title": "行政窓口での事件",
   "headline": "公的扶助の相談に来た人が、対応した職員を刺して死亡させた。",
   "category": "社会・公共",
   "ck": 6,
   "stage": "一審",
   "sk": "first",
   "facts": [
    {
     "text": "職員が申請の相談に応じていた。"
    },
    {
     "text": "被告人は職員たちが自分を笑っていると思い込んだ。"
    },
    {
     "text": "殺意の有無をめぐり、捜査中の供述の信用性が争われた。"
    }
   ],
   "answer": {
    "kind": "prison",
    "months": 180,
    "probationYears": null
   },
   "real": "懲役15年",
   "first": "",
   "why": "裁判所は、攻撃の強さや回数と供述を照らして殺意を認めた。職員の命を奪った結果や社会への影響を重く見た。",
   "charge": "殺人、公務執行妨害など",
   "chargeNote": "殺意をもって人を死亡させる罪と、公務員の仕事を妨害する罪",
   "request": "懲役20年",
   "year": 2005,
   "record": {
    "court": "長崎地方裁判所",
    "date": "2005-11-11",
    "number": "平成17年（わ）第192号"
   },
   "source": "https://www.courts.go.jp/assets/hanrei/hanrei-pdf-8241.pdf"
  },
  {
   "id": "84",
   "title": "住宅などへの連続放火",
   "headline": "住宅などに火をつけた一連の8件が裁かれた。",
   "category": "火災・危険",
   "ck": 7,
   "stage": "一審",
   "sk": "first",
   "facts": [
    {
     "text": "火を見て一時的に気が紛れたことが、繰り返すきっかけになったとされた。"
    },
    {
     "text": "住宅1軒が全焼した。"
    },
    {
     "text": "裁判所は犯行当時の精神状態について、判断や行動を制御する能力が大きく低下していたと認めた。"
    }
   ],
   "answer": {
    "kind": "prison",
    "months": 84,
    "probationYears": null
   },
   "real": "懲役7年",
   "first": "",
   "why": "他人の家を危険にさらした責任を重く見た一方、心神耗弱を認め、事件後に受けた社会的な制裁も考慮した。",
   "charge": "現住建造物等放火など",
   "chargeNote": "人が住んでいる建物や、人がいる建物に火をつける罪",
   "request": "懲役12年",
   "year": 2007,
   "record": {
    "court": "大津地方裁判所",
    "date": "2007-01-23",
    "number": "平成18年（わ）第171号"
   },
   "source": "https://www.courts.go.jp/assets/hanrei/hanrei-pdf-92096.pdf"
  },
  {
   "id": "66",
   "title": "金銭のやり取りをめぐる詐欺",
   "headline": "好意を寄せた3人から、うその説明で計約1億5000万円を受け取った。",
   "category": "財産・取引",
   "ck": 1,
   "stage": "二審",
   "sk": "second",
   "facts": [
    {
     "text": "被告人は出会いの場を利用して相手との関係を築いた。"
    },
    {
     "text": "詐欺の方法をまとめた文書を通じて他人の詐欺も助けた。"
    },
    {
     "text": "一審後、金銭の渡った先から被害者の一人に1800万円が支払われた。"
    }
   ],
   "answer": {
    "kind": "prison",
    "months": 102,
    "probationYears": null
   },
   "real": "懲役8年6か月",
   "first": "ほかに、罰金800万円。",
   "why": "二審は被害の大きさを踏まえつつ、一審後の賠償の進展を評価した。ほかの罪も含む懲役9年を半年短くし、罰金は維持した。",
   "charge": "詐欺、詐欺の手助け、所得税法違反",
   "chargeNote": "人をだましてお金を受け取る罪と、税金をごまかす罪",
   "year": 2024,
   "record": {
    "court": "名古屋高等裁判所",
    "date": "2024-09-30",
    "number": "令和6年（う）第170号"
   },
   "source": "https://www.courts.go.jp/assets/hanrei/hanrei-pdf-93394.pdf"
  },
  {
   "id": "124",
   "title": "追跡とバイクへの追突",
   "headline": "車がバイクを追い、追突されたバイクの運転者が亡くなった。",
   "category": "交通・運輸",
   "ck": 5,
   "stage": "二審",
   "sk": "second",
   "facts": [
    {
     "text": "車の運転者側は、追跡するつもりはなかったと争った。"
    },
    {
     "text": "裁判所は、車がバイクとの距離を詰めた経緯を調べた。"
    },
    {
     "text": "至近距離でブレーキをかけたが、弱い制動にとどまった。"
    }
   ],
   "answer": {
    "kind": "prison",
    "months": 192,
    "probationYears": null
   },
   "real": "懲役16年",
   "first": "",
   "why": "二審は、運転者が相手の死亡につながる危険を認識し、受け入れていたと判断した。殺人とした一審の認定と刑を維持した。",
   "charge": "殺人",
   "chargeNote": "殺意をもって人を死亡させる罪",
   "year": 2019,
   "record": {
    "court": "大阪高等裁判所",
    "date": "2019-09-11",
    "number": "平成31年（う）第239号"
   },
   "source": "https://www.courts.go.jp/assets/hanrei/hanrei-pdf-88929.pdf"
  },
  {
   "id": "86",
   "title": "出産直後の子どもの保護",
   "headline": "出産直後の子どもの命を危険にさらした母親が、殺人未遂に問われた。",
   "category": "家庭・養育",
   "ck": 4,
   "stage": "一審",
   "sk": "first",
   "facts": [
    {
     "text": "母親は出産前に妊娠に気づいていなかった。"
    },
    {
     "text": "裁判所は、行為の時点では自分が産んだ子だと認識していたと判断した。"
    },
    {
     "text": "母親はその後、救急車を呼んだ。子どもは一命を取り留めたが、重い後遺症が残った。"
    }
   ],
   "answer": {
    "kind": "prison",
    "months": 48,
    "probationYears": null
   },
   "real": "懲役4年",
   "first": "",
   "why": "裁判所は、死亡につながると認識して行動したとして殺人未遂を認めた。予期しない出産に至った事情を考慮しても、危険性と結果が重大だと判断した。",
   "charge": "殺人未遂",
   "chargeNote": "殺意をもって人を死亡させようとしたが、死亡しなかった場合の罪",
   "request": "懲役6年",
   "year": 2025,
   "record": {
    "court": "水戸地方裁判所",
    "date": "2025-03-11",
    "number": "令和6年（わ）第57号"
   },
   "source": "https://www.courts.go.jp/assets/hanrei/hanrei-pdf-93982.pdf",
   "help": "child"
  },
  {
   "id": "01",
   "title": "窓口業務と預かり金",
   "headline": "郵便局の職員が顧客から預かったお金を着服するなどし、被害は1億1300万円を超えた。",
   "category": "財産・取引",
   "ck": 1,
   "stage": "一審",
   "sk": "first",
   "facts": [
    {
     "text": "貯金や商品代として預かったお金を流用した。"
    },
    {
     "text": "勤務を禁じられた後も、業務を装ってお金を受け取った。"
    },
    {
     "text": "事実を認め、顧客に謝罪の手紙を送ったが、9000万円以上が未弁償だった。"
    }
   ],
   "answer": {
    "kind": "prison",
    "months": 72,
    "probationYears": null
   },
   "real": "懲役6年",
   "first": "",
   "why": "裁判所は被害の規模と個々の顧客の損害を重視した。被害回復への努力も認めたが、未弁償額が大きいと指摘した。",
   "charge": "業務上横領、詐欺",
   "chargeNote": "業務上横領は、仕事で預かっている物を自分の物にする罪",
   "request": "懲役8年",
   "year": 2020,
   "record": {
    "court": "福岡地方裁判所",
    "date": "2020-10-14",
    "number": "令和2年（わ）第327号"
   },
   "source": "https://www.courts.go.jp/assets/hanrei/hanrei-pdf-89807.pdf"
  },
  {
   "id": "19",
   "title": "もみ合いと反撃",
   "headline": "自衛官が部下とのもみ合いで反撃し、部下が亡くなった。",
   "category": "社会・公共",
   "ck": 6,
   "stage": "二審",
   "sk": "second",
   "facts": [
    {
     "text": "被告人は部下から顔や胸などを殴られた。"
    },
    {
     "text": "被告人は殴り返し、膝で蹴るなどした。"
    },
    {
     "text": "一審は防衛の意思を否定した。二審は反撃を一連の行為として検討した。"
    }
   ],
   "answer": {
    "kind": "prison",
    "months": 30,
    "probationYears": null
   },
   "real": "懲役2年6か月",
   "first": "",
   "why": "二審は、攻撃する気持ちと身を守る意思が併存したと認めた。ただし、反撃は必要な範囲を超えたとして過剰防衛を認め、一審判決を破棄した。",
   "charge": "傷害致死",
   "chargeNote": "人にけがをさせ、その結果死亡させる罪。殺すつもりがなかった場合",
   "year": 2003,
   "record": {
    "court": "広島高等裁判所",
    "date": "2003-10-09",
    "number": "平成15年（う）第73号"
   },
   "source": "https://www.courts.go.jp/assets/hanrei/hanrei-pdf-3795.pdf"
  },
  {
   "id": "89",
   "title": "家族と飲酒運転の制止",
   "headline": "父親が祖父とともに成人した息子を殺害した。父親の責任を考える。",
   "category": "家庭・養育",
   "ck": 4,
   "stage": "一審",
   "sk": "first",
   "facts": [
    {
     "text": "家庭では、息子が酒を飲んで暴れることがあった。"
    },
    {
     "text": "事件直前、家族は飲酒運転を止めようとしていた。"
    },
    {
     "text": "裁判所は、父親と祖父が意思を通じて命を奪ったと認めた。"
    }
   ],
   "answer": {
    "kind": "prison",
    "months": 72,
    "probationYears": null
   },
   "real": "懲役6年",
   "first": "",
   "why": "裁判所は、家族が置かれた状況や飲酒運転を止めようとした事情を考慮した。それでも、殺意をもって命を奪った責任は重いと判断した。",
   "charge": "殺人",
   "chargeNote": "殺意をもって人を死亡させる罪",
   "request": "懲役8年",
   "year": 2002,
   "record": {
    "court": "仙台地方裁判所",
    "date": "2002-10-07",
    "number": "平成14年（わ）第351号"
   },
   "source": "https://www.courts.go.jp/assets/hanrei/hanrei-pdf-8409.pdf"
  },
  {
   "id": "91",
   "title": "以前の仕事仲間との事件",
   "headline": "元同僚が勤務先に来て、従業員を殺害した。",
   "category": "暴力・防衛",
   "ck": 9,
   "stage": "一審",
   "sk": "first",
   "facts": [
    {
     "text": "被告人は交際を断られた後、一方的に恨みを募らせていた。"
    },
    {
     "text": "刃物を隠し持ち、客がいなくなるまで待った。"
    },
    {
     "text": "被害者は交際を断った後も、同僚として普通に接していた。"
    }
   ],
   "answer": {
    "kind": "prison",
    "months": 192,
    "probationYears": null
   },
   "real": "懲役16年",
   "first": "",
   "why": "裁判所は、相手に責任を転嫁できない動機と犯行前の行動を重く見た。前科がないことなども考慮し、刃物の携帯と合わせて刑を決めた。",
   "charge": "殺人、銃刀法違反",
   "chargeNote": "殺意をもって人を死亡させる罪と、ナイフを持ち歩いた罪",
   "request": "懲役20年",
   "year": 2006,
   "record": {
    "court": "仙台地方裁判所",
    "date": "2006-02-03",
    "number": "平成17年（わ）第733号"
   },
   "source": "https://www.courts.go.jp/assets/hanrei/hanrei-pdf-32850.pdf"
  },
  {
   "id": "87",
   "title": "幼い子どもの死亡と保護",
   "headline": "親が幼い子どもの命を奪った。",
   "category": "家庭・養育",
   "ck": 4,
   "stage": "一審",
   "sk": "first",
   "facts": [
    {
     "text": "被告人は日々の養育で疲れ切っていた。"
    },
    {
     "text": "あらかじめ計画した行為とは認められなかった。"
    },
    {
     "text": "裁判では、今後治療を受ける意思を示した。"
    }
   ],
   "answer": {
    "kind": "prison",
    "months": 54,
    "probationYears": null
   },
   "real": "懲役4年6か月",
   "first": "",
   "why": "裁判所は幼い命が失われた結果を重く見た。一方、心身の状態も影響して追い詰められた経緯を考慮し、刑を法律上の通常の下限より軽くした。",
   "charge": "殺人",
   "chargeNote": "殺意をもって人を死亡させる罪",
   "request": "懲役8年",
   "year": 2022,
   "record": {
    "court": "京都地方裁判所",
    "date": "2022-12-07",
    "number": "令和3年（わ）第1385号"
   },
   "source": "https://www.courts.go.jp/assets/hanrei/hanrei-pdf-91672.pdf",
   "help": "child"
  },
  {
   "id": "74",
   "title": "長距離バスの事故",
   "headline": "夜行バスが高速道路の防音壁に衝突し、乗客7人が死亡、38人が負傷した。",
   "category": "交通・運輸",
   "ck": 5,
   "stage": "一審",
   "sk": "first",
   "facts": [
    {
     "text": "運転者が睡眠不足だったことに争いはなかった。"
    },
    {
     "text": "裁判所は、事故の前に眠気を感じながら運転を続けたと認めた。"
    },
    {
     "text": "眠気を感じた地点と事故現場の間には休憩できる場所があった。"
    }
   ],
   "answer": {
    "kind": "prison",
    "months": 114,
    "probationYears": null
   },
   "real": "懲役9年6か月",
   "first": "ほかに、罰金200万円。",
   "why": "運転を中断できたのに続け、居眠りして多数の乗客を死傷させた点を重視した。道路運送法違反なども含めた刑である。",
   "charge": "自動車運転過失致死傷、道路運送法違反など",
   "chargeNote": "運転の不注意で人を死なせたり、けがをさせたりする罪と、無許可でバスを営業した罪",
   "request": "懲役10年と、罰金200万円",
   "year": 2014,
   "record": {
    "court": "前橋地方裁判所",
    "date": "2014-03-25",
    "number": "平成24年（わ）第237号"
   },
   "source": "https://www.courts.go.jp/assets/hanrei/hanrei-pdf-84112.pdf"
  },
  {
   "id": "85",
   "title": "多額の現金の強奪",
   "headline": "複数人が人を襲い、現金3億8400万円を奪った。連絡役を担った人の責任を考える。",
   "category": "財産・取引",
   "ck": 1,
   "stage": "一審",
   "sk": "first",
   "facts": [
    {
     "text": "被告人は入手した情報を仲間に伝え、実行を依頼した。"
    },
    {
     "text": "現場では被害者に刺激性のスプレーが使われた。"
    },
    {
     "text": "被告人は奪った現金を隠し、約4000万円の報酬を得た。"
    }
   ],
   "answer": {
    "kind": "prison",
    "months": 156,
    "probationYears": null
   },
   "real": "懲役13年",
   "first": "",
   "why": "裁判所は、直接襲っていなくても実行の手配や事件後の処理に大きく関わったと評価した。被害者の恐怖も重視した。",
   "charge": "強盗致傷",
   "chargeNote": "暴力や脅しで物を奪い、人にけがをさせる罪",
   "request": "懲役14年",
   "year": 2018,
   "record": {
    "court": "福岡地方裁判所",
    "date": "2018-09-25",
    "number": "平成29年（わ）第1243号"
   },
   "source": "https://www.courts.go.jp/assets/hanrei/hanrei-pdf-88146.pdf"
  },
  {
   "id": "82",
   "title": "食品の表示と取引",
   "headline": "食肉会社が、他の肉を混ぜたひき肉を牛肉だけと偽って販売した。",
   "category": "財産・取引",
   "ck": 1,
   "stage": "一審",
   "sk": "first",
   "facts": [
    {
     "text": "経営者は利益を増やすため、大量に製造して販売した。"
    },
    {
     "text": "取引先の抜き打ち検査では従業員に隠すよう指示した。"
    },
    {
     "text": "だまし取った金額は3900万円を超えた。"
    }
   ],
   "answer": {
    "kind": "prison",
    "months": 48,
    "probationYears": null
   },
   "real": "懲役4年",
   "first": "",
   "why": "裁判所は取引先への金銭的な被害に加え、食品表示を信頼する消費者にも不安を広げたことを重視した。",
   "charge": "不正競争防止法違反、詐欺",
   "chargeNote": "品物の中身を偽って表示する罪と、人をだましてお金を受け取る罪",
   "request": "懲役6年",
   "year": 2008,
   "record": {
    "court": "札幌地方裁判所",
    "date": "2008-03-19",
    "number": "平成19年（わ）第1454号"
   },
   "source": "https://www.courts.go.jp/assets/hanrei/hanrei-pdf-36276.pdf"
  },
  {
   "id": "13",
   "title": "海外からの電話を使った詐欺",
   "headline": "海外の拠点から日本に電話をかけた人が、詐欺グループの一員として裁かれた。",
   "category": "財産・取引",
   "ck": 1,
   "stage": "一審",
   "sk": "first",
   "facts": [
    {
     "text": "被告人は銀行関係の団体の職員などを装った。"
    },
    {
     "text": "電話で相手を信じ込ませ、仲間がカードなどを受け取った。"
    },
    {
     "text": "計画を立て、メンバーを集めたのは別の人物だった。"
    }
   ],
   "answer": {
    "kind": "prison",
    "months": 36,
    "probationYears": null
   },
   "real": "懲役3年",
   "first": "",
   "why": "裁判所は、日本語で相手をだます役割が不可欠だったと判断した。首謀者ではないことや、弁償を申し出たことも考慮した。",
   "charge": "詐欺、組織的犯罪処罰法違反",
   "chargeNote": "人をだましてお金や物を受け取る罪と、犯罪で得たお金の受け取り方をごまかす罪",
   "request": "懲役4年",
   "year": 2024,
   "record": {
    "court": "岐阜地方裁判所",
    "date": "2024-12-26",
    "number": "令和5年（わ）第390号"
   },
   "source": "https://www.courts.go.jp/assets/hanrei/hanrei-pdf-93760.pdf"
  },
  {
   "id": "62",
   "title": "子どもの生活を守る責任",
   "headline": "母親が幼い子ども2人を部屋に残し、2人が亡くなった。",
   "category": "家庭・養育",
   "ck": 4,
   "stage": "一審",
   "sk": "first",
   "facts": [
    {
     "text": "母親が家に戻らない期間は次第に長くなっていた。"
    },
    {
     "text": "子どもたちは自分で生活に必要な食事を確保できなかった。"
    },
    {
     "text": "最後に家を出てから戻るまで約50日が経過した。"
    }
   ],
   "answer": {
    "kind": "prison",
    "months": 360,
    "probationYears": null
   },
   "real": "懲役30年",
   "first": "",
   "why": "裁判所は、子どもたちが死亡する危険を知りながら放置したとして殺人を認めた。養育をめぐる事情も検討し、有期懲役の上限を選んだ。",
   "charge": "殺人",
   "chargeNote": "殺意をもって人を死亡させる罪",
   "request": "無期懲役",
   "year": 2012,
   "record": {
    "court": "大阪地方裁判所",
    "date": "2012-03-16",
    "number": "平成23年（わ）第398号"
   },
   "source": "https://www.courts.go.jp/assets/hanrei/hanrei-pdf-82267.pdf",
   "help": "child"
  },
  {
   "id": "36",
   "title": "死亡事件と裁判のやり直し",
   "headline": "かつての勤務先を訪れた人が、経営者を殴って死亡させた。",
   "category": "暴力・防衛",
   "ck": 9,
   "stage": "差戻し後の二審",
   "sk": "remand",
   "facts": [
    {
     "text": "犯行時の精神状態が争点になった。"
    },
    {
     "text": "最高裁が審理をやり直すよう求め、二審で追加の審理が行われた。"
    },
    {
     "text": "被告人は事件の翌日に自首し、事実関係を説明した。"
    }
   ],
   "answer": {
    "kind": "prison",
    "months": 30,
    "probationYears": null
   },
   "real": "懲役2年6か月",
   "first": "",
   "why": "差戻し後の二審は、判断や行動を制御する能力が著しく低下していたが、失われてはいなかったと判断した。死亡という結果と自首などを考慮した。",
   "charge": "傷害致死",
   "chargeNote": "人にけがをさせ、その結果死亡させる罪。殺すつもりがなかった場合",
   "year": 2009,
   "record": {
    "court": "東京高等裁判所",
    "date": "2009-05-25",
    "number": "平成20年（う）第1097号"
   },
   "source": "https://www.courts.go.jp/assets/hanrei/hanrei-pdf-38222.pdf"
  },
  {
   "id": "76",
   "title": "歩行者の事故と救護",
   "headline": "車が歩行者4人を後ろからはね、3人が亡くなり1人が重傷を負った。",
   "category": "交通・運輸",
   "ck": 5,
   "stage": "一審",
   "sk": "first",
   "facts": [
    {
     "text": "運転者は運転を始める前に酒を飲んでいた。"
    },
    {
     "text": "事故まで進行方向の歩行者に気づかなかった。"
    },
    {
     "text": "衝突後、直ちに停止して救護することなく現場を離れた。"
    }
   ],
   "answer": {
    "kind": "prison",
    "months": 264,
    "probationYears": null
   },
   "real": "懲役22年",
   "first": "",
   "why": "裁判所は、酒の影響で前方への注意が難しく、正常な運転が困難だったと認めた。死傷結果に加えて、ひき逃げも重く見た。",
   "charge": "危険運転致死傷、道路交通法違反",
   "chargeNote": "酒の影響などで正常な運転が難しい状態や、ほかの車を妨害する運転などで、人を死なせたり、けがをさせたりする罪",
   "request": "懲役22年",
   "year": 2015,
   "record": {
    "court": "札幌地方裁判所",
    "date": "2015-07-09",
    "number": "平成26年（わ）第644号"
   },
   "source": "https://www.courts.go.jp/assets/hanrei/hanrei-pdf-85299.pdf"
  },
  {
   "id": "92",
   "title": "夜間の路上での被害",
   "headline": "夜間の路上で2人が別々に刃物で襲われた。",
   "category": "自由・安全",
   "ck": 3,
   "stage": "一審",
   "sk": "first",
   "facts": [
    {
     "text": "約3週間の間に2件の事件が起きた。"
    },
    {
     "text": "裁判所は、被告人が自分の不満を晴らすために相手を選んだと認めた。"
    },
    {
     "text": "2人とも負傷し、命に関わる危険があった。"
    }
   ],
   "answer": {
    "kind": "prison",
    "months": 216,
    "probationYears": null
   },
   "real": "懲役18年",
   "first": "",
   "why": "裁判所は2件の殺人未遂を認めた。自分の不満を無関係な人に向け、命に関わる攻撃を繰り返した点を重視した。",
   "charge": "殺人未遂",
   "chargeNote": "殺意をもって人を死亡させようとしたが、死亡しなかった場合の罪",
   "request": "懲役18年",
   "year": 2007,
   "record": {
    "court": "札幌地方裁判所",
    "date": "2007-11-02",
    "number": "平成18年（わ）第1664号"
   },
   "source": "https://www.courts.go.jp/assets/hanrei/hanrei-pdf-35761.pdf"
  },
  {
   "id": "02",
   "title": "組織の資金の管理",
   "headline": "保育園を運営する法人の理事長が、法人の資金2億5100万円を横領した。",
   "category": "財産・取引",
   "ck": 1,
   "stage": "一審",
   "sk": "first",
   "facts": [
    {
     "text": "被告人は法人の口座を使って資金を移した。"
    },
    {
     "text": "法人と示談し、2600万円の支払いと毎月の返済を取り決めた。"
    },
    {
     "text": "法人は寛大な処分を求めた。"
    }
   ],
   "answer": {
    "kind": "prison",
    "months": 48,
    "probationYears": null
   },
   "real": "懲役4年",
   "first": "",
   "why": "裁判所は、被害の大きさと資金の扱いに関する規範意識の低さを重視した。示談を考慮しても刑の執行を猶予できないと判断した。",
   "charge": "業務上横領",
   "chargeNote": "仕事で預かっている物を自分の物にする罪",
   "request": "懲役7年6か月",
   "year": 2024,
   "record": {
    "court": "名古屋地方裁判所",
    "date": "2024-04-23",
    "number": "令和5年（わ）第2082号"
   },
   "source": "https://www.courts.go.jp/assets/hanrei/hanrei-pdf-93012.pdf"
  },
  {
   "id": "79",
   "title": "家庭内の行為と子どもの死亡",
   "headline": "父親が子どもを刃物で刺して死亡させた。偶然だったかが争われた。",
   "category": "家庭・養育",
   "ck": 4,
   "stage": "一審",
   "sk": "first",
   "facts": [
    {
     "text": "父親は受験勉強を教える際、以前から刃物を見せていた。"
    },
    {
     "text": "裁判所は、偶然刺さった可能性などを傷の状態や事件の経緯から検討した。"
    },
    {
     "text": "父親は直後に子どもを病院へ運んだ。"
    }
   ],
   "answer": {
    "kind": "prison",
    "months": 156,
    "probationYears": null
   },
   "real": "懲役13年",
   "first": "",
   "why": "裁判所は、突発的で積極的に命を奪おうとしたわけではないとしつつ、行為の危険性などから殺意を認めた。救護や反省も考慮した。",
   "charge": "殺人",
   "chargeNote": "殺意をもって人を死亡させる罪",
   "request": "懲役16年",
   "year": 2019,
   "record": {
    "court": "名古屋地方裁判所",
    "date": "2019-07-19",
    "number": "平成28年（わ）第2573号"
   },
   "source": "https://www.courts.go.jp/assets/hanrei/hanrei-pdf-89062.pdf",
   "help": "child"
  },
  {
   "id": "90",
   "title": "病棟で起きた死亡事件",
   "headline": "入院中の人が、同じ病棟の患者を殺害した。",
   "category": "医療・介護",
   "ck": 2,
   "stage": "一審",
   "sk": "first",
   "facts": [
    {
     "text": "裁判所は、病院から出たいという思いが動機になったと認めた。"
    },
    {
     "text": "行為当時、病気によって刑事責任を負う能力が著しく低下していた。"
    },
    {
     "text": "検察は懲役20年を求めた。"
    }
   ],
   "answer": {
    "kind": "prison",
    "months": 120,
    "probationYears": null
   },
   "real": "懲役10年",
   "first": "",
   "why": "裁判所は無期懲役を選ぶ事案とまではいえないとした。有期懲役を選んで心神耗弱による減軽を行い、行為の重大さなどから減軽後の上限を選んだ。",
   "charge": "殺人",
   "chargeNote": "殺意をもって人を死亡させる罪",
   "request": "懲役20年",
   "year": 2012,
   "record": {
    "court": "横浜地方裁判所",
    "date": "2012-10-26",
    "number": "平成24年（わ）第280号"
   },
   "source": "https://www.courts.go.jp/assets/hanrei/hanrei-pdf-82832.pdf"
  },
  {
   "id": "29",
   "title": "近隣の騒音と生活への影響",
   "headline": "隣家に向けて大きな音を繰り返し流し、住人に健康被害が生じた。",
   "category": "自由・安全",
   "ck": 3,
   "stage": "一審",
   "sk": "first",
   "facts": [
    {
     "text": "ラジオや目覚まし時計の音が使われた。"
    },
    {
     "text": "裁判所は音を出した期間、時間帯、音の大きさを調べた。"
    },
    {
     "text": "住人には慢性的な頭痛や睡眠障害などが生じた。"
    }
   ],
   "answer": {
    "kind": "prison",
    "months": 12,
    "probationYears": null
   },
   "real": "懲役1年",
   "first": "",
   "why": "裁判所は、音によって住人の健康を損なわせたことが傷害に当たると認めた。行為を正当化し続けた態度も踏まえ、実刑とした。",
   "charge": "傷害",
   "chargeNote": "人にけがをさせたり、病気にさせたりする罪",
   "request": "懲役2年",
   "year": 2004,
   "record": {
    "court": "奈良地方裁判所",
    "date": "2004-04-09",
    "number": "平成15年（わ）第570号"
   },
   "source": "https://www.courts.go.jp/assets/hanrei/hanrei-pdf-7365.pdf"
  },
  {
   "id": "11",
   "title": "酒や薬の影響と運転",
   "headline": "酒を飲み、薬を服用した人が車で人をはね、死亡させた。",
   "category": "交通・運輸",
   "ck": 5,
   "stage": "一審",
   "sk": "first",
   "facts": [
    {
     "text": "運転前に睡眠を促す薬などを服用していた。"
    },
    {
     "text": "一つの薬については医師が指定した量の3倍を服用していた。"
    },
    {
     "text": "遺族には自動車保険から賠償金が支払われる見込みだった。"
    }
   ],
   "answer": {
    "kind": "prison",
    "months": 84,
    "probationYears": null
   },
   "real": "懲役7年",
   "first": "",
   "why": "酒と薬の影響で前方への注意や運転操作が難しかったと認め、危険運転致死の責任を重く見た。賠償の見込みも考慮した。",
   "charge": "危険運転致死",
   "chargeNote": "酒や薬の影響で正常な運転が難しい状態で車を走らせ、人を死亡させる罪",
   "request": "懲役8年",
   "year": 2015,
   "record": {
    "court": "函館地方裁判所",
    "date": "2015-06-19",
    "number": "平成27年（わ）第16号"
   },
   "source": "https://www.courts.go.jp/assets/hanrei/hanrei-pdf-85186.pdf"
  },
  {
   "id": "93",
   "title": "親族間の暴力",
   "headline": "親族を刃物で刺して重傷を負わせた人が、殺人未遂に問われた。",
   "category": "暴力・防衛",
   "ck": 9,
   "stage": "一審",
   "sk": "first",
   "facts": [
    {
     "text": "被告人は相手への憎しみを募らせていた。"
    },
    {
     "text": "弁護側は刺したのが1回だったことなどを挙げ、殺意の強さを争った。"
    },
    {
     "text": "裁判所は刺した位置や力の強さにも注目した。"
    }
   ],
   "answer": {
    "kind": "prison",
    "months": 96,
    "probationYears": null
   },
   "real": "懲役8年",
   "first": "",
   "why": "裁判所は無防備な相手に強い力を加えた点から強い殺意を認めた。前科や同種事件の刑も検討し、求刑の懲役10年はやや重いとした。",
   "charge": "殺人未遂",
   "chargeNote": "殺意をもって人を死亡させようとしたが、死亡しなかった場合の罪",
   "request": "懲役10年",
   "year": 2010,
   "record": {
    "court": "静岡地方裁判所沼津支部",
    "date": "2010-03-17",
    "number": "平成21年（わ）第544号"
   },
   "source": "https://www.courts.go.jp/assets/hanrei/hanrei-pdf-80098.pdf"
  },
  {
   "id": "95",
   "title": "訪問時の強盗",
   "headline": "訪問販売を断られた人が住宅に入り、住人を負傷させて現金などを奪った。",
   "category": "財産・取引",
   "ck": 1,
   "stage": "一審",
   "sk": "first",
   "facts": [
    {
     "text": "被告人は販売収入が減っていた。"
    },
    {
     "text": "住人に暴力を加え、現金5万5000円などを奪った。"
    },
    {
     "text": "住人が逃げようとした後も、通報を恐れて暴力を続けた。"
    }
   ],
   "answer": {
    "kind": "prison",
    "months": 96,
    "probationYears": null
   },
   "real": "懲役8年",
   "first": "",
   "why": "裁判所は、金品を奪う意思を認めた一方、殺意の立証は十分でないとした。強盗致傷などの責任を問い、逃げようとした人への暴力を重視した。",
   "charge": "住居侵入、強盗殺人未遂",
   "chargeNote": "人の家に入る罪と、物を奪う時に、殺意をもって人を死亡させようとした罪",
   "request": "懲役15年",
   "year": 2005,
   "record": {
    "court": "広島地方裁判所",
    "date": "2005-02-02",
    "number": "平成16年（わ）第334号"
   },
   "source": "https://www.courts.go.jp/assets/hanrei/hanrei-pdf-7933.pdf"
  },
  {
   "id": "20",
   "title": "近隣の対立と路上での事件",
   "headline": "自宅の隣で工場を営む人を、路上で襲って殺害した。",
   "category": "暴力・防衛",
   "ck": 9,
   "stage": "一審",
   "sk": "first",
   "facts": [
    {
     "text": "自宅の隣の工場から騒音が出るなどの問題があった。"
    },
    {
     "text": "被告人は人通りのある道路で相手を襲い、逃げる相手を追った。"
    },
    {
     "text": "裁判所は当時、責任を負う能力が著しく低下していたと認めた。"
    }
   ],
   "answer": {
    "kind": "prison",
    "months": 96,
    "probationYears": null
   },
   "real": "懲役8年",
   "first": "",
   "why": "公道で攻撃を続けた危険と命を奪った責任を重く見た一方、心神耗弱により刑を減じた。",
   "charge": "殺人など",
   "chargeNote": "殺意をもって人を死亡させる罪",
   "year": 2003,
   "record": {
    "court": "さいたま地方裁判所",
    "date": "2003-02-06",
    "number": "平成13年（わ）第1790号"
   },
   "source": "https://www.courts.go.jp/assets/hanrei/hanrei-pdf-6074.pdf"
  },
  {
   "id": "113",
   "title": "入浴中の子どもの死亡と見守り",
   "headline": "幼い子どもが入浴中に溺れて亡くなった。一緒にいた大人の責任を考える。",
   "category": "家庭・養育",
   "ck": 4,
   "stage": "一審",
   "sk": "first",
   "facts": [
    {
     "text": "子どもは朝から熱があり、日中は自力で歩くのも難しい状態だった。"
    },
    {
     "text": "被告人は浴槽にいる子どもの様子を見ていなかった。"
    },
    {
     "text": "子どもの口と鼻が水につかった状態に、少なくとも約4分間気づかなかった。"
    }
   ],
   "answer": {
    "kind": "prison",
    "months": 30,
    "probationYears": null
   },
   "real": "懲役2年6か月",
   "first": "",
   "why": "裁判所は体調と時間の長さから、わずかな不注意を超える重大な過失を認めた。刑には別の恐喝と恐喝未遂も含まれる。",
   "charge": "重過失致死、恐喝など",
   "chargeNote": "ひどい不注意で人を死なせる罪と、人をおどしてお金を取る罪",
   "request": "懲役3年6か月",
   "year": 2025,
   "record": {
    "court": "鹿児島地方裁判所",
    "date": "2025-03-13",
    "number": "令和4年（わ）第17号"
   },
   "source": "https://www.courts.go.jp/assets/hanrei/hanrei-pdf-93984.pdf",
   "help": "child"
  },
  {
   "id": "98",
   "title": "寝具の火と建物への危険",
   "headline": "多くの人が暮らす建物で、入居者が自室の寝具に火をつけた。",
   "category": "火災・危険",
   "ck": 7,
   "stage": "一審",
   "sk": "first",
   "facts": [
    {
     "text": "被告人は騒ぎを起こして建物を出たいと考えていた。"
    },
    {
     "text": "寝具などは燃えたが、建物自体は焼けなかった。"
    },
    {
     "text": "建物にも火が移る可能性を理解していたかが争点となった。"
    }
   ],
   "answer": {
    "kind": "prison",
    "months": 48,
    "probationYears": null
   },
   "real": "懲役4年",
   "first": "",
   "why": "裁判所は燃え移る可能性を認識していたと判断し、人が住む建物への放火未遂を認めた。危険な行為に至った動機も検討した。",
   "charge": "現住建造物等放火未遂",
   "chargeNote": "人が住んでいる建物に火をつけようとした罪",
   "request": "懲役5年",
   "year": 2018,
   "record": {
    "court": "札幌地方裁判所",
    "date": "2018-06-01",
    "number": "平成30年（わ）第103号"
   },
   "source": "https://www.courts.go.jp/assets/hanrei/hanrei-pdf-87843.pdf"
  },
  {
   "id": "99",
   "title": "投資をめぐる勧誘",
   "headline": "燃料事業への出資を募り、47人から計8900万円を集めた人が詐欺に問われた。",
   "category": "財産・取引",
   "ck": 1,
   "stage": "一審",
   "sk": "first",
   "facts": [
    {
     "text": "新会社を設立するための資金と説明していた。"
    },
    {
     "text": "裁判所は、勧誘時に燃料の一つが完成しておらず、近く完成する見込みもなかったと認めた。"
    },
    {
     "text": "会社設立を延期する一方で、別の地域でも募集を続けた。"
    }
   ],
   "answer": {
    "kind": "prison",
    "months": 48,
    "probationYears": null
   },
   "real": "懲役4年",
   "first": "",
   "why": "事業の実態と説明の隔たり、延期を重ねながら募集を広げた経緯から詐欺と認めた。被害の規模と前科のないことなどを考慮した。",
   "charge": "詐欺",
   "chargeNote": "人をだましてお金を受け取る罪",
   "request": "懲役5年",
   "year": 2003,
   "record": {
    "court": "前橋地方裁判所",
    "date": "2003-06-30",
    "number": "平成12年（わ）第97号"
   },
   "source": "https://www.courts.go.jp/assets/hanrei/hanrei-pdf-6313.pdf"
  },
  {
   "id": "75",
   "title": "交差点の事故と複数の運転者",
   "headline": "車2台が競うように赤信号の交差点に進入し、4人が亡くなり1人が重傷を負った。",
   "category": "交通・運輸",
   "ck": 5,
   "stage": "一審",
   "sk": "first",
   "facts": [
    {
     "text": "両運転者は飲酒後、高速で走っていた。"
    },
    {
     "text": "Aの車が被害車両に衝突し、3人が亡くなった。"
    },
    {
     "text": "Bの車は被害車両には当たらなかったが、車外に投げ出された1人を死亡させた。Bは救護せずに立ち去った。"
    }
   ],
   "answer": {
    "kind": "prison",
    "months": 276,
    "probationYears": null
   },
   "real": "懲役23年",
   "first": "2人にそれぞれ言い渡されました。",
   "why": "裁判所は両者が一緒に危険な運転をしたと認めた。Aの直接の衝突や酒気帯び、Bの救護・報告義務違反などを個別に検討し、同じ刑を言い渡した。",
   "charge": "危険運転致死傷、道路交通法違反",
   "chargeNote": "酒の影響などで正常な運転が難しい状態や、ほかの車を妨害する運転などで、人を死なせたり、けがをさせたりする罪",
   "request": "2人にそれぞれ懲役23年",
   "year": 2016,
   "record": {
    "court": "札幌地方裁判所",
    "date": "2016-11-10",
    "number": "平成27年（わ）第532号"
   },
   "source": "https://www.courts.go.jp/assets/hanrei/hanrei-pdf-86302.pdf"
  },
  {
   "id": "97",
   "title": "車内での監禁と逃れる際の被害",
   "headline": "車に閉じ込められた未成年者が逃れようとして走行中の車から出て、後続車にはねられ亡くなった。",
   "category": "自由・安全",
   "ck": 3,
   "stage": "一審",
   "sk": "first",
   "facts": [
    {
     "text": "裁判所は、被告人が性的な目的で子どもを連れて行くために暴力を使ったと認めた。"
    },
    {
     "text": "子どもは拘束されたまま、走行中の車から逃れようとして路上で動けなくなった。"
    },
    {
     "text": "この裁判では、別の被害者から現金を奪った行為も審理された。"
    }
   ],
   "answer": {
    "kind": "prison",
    "months": 72,
    "probationYears": null
   },
   "real": "懲役6年",
   "first": "",
   "why": "裁判所は、逃れようとした末の死亡を監禁による結果と認め、強盗も含めて刑を決めた。前科がないことなども考慮した。",
   "charge": "監禁致死、強盗",
   "chargeNote": "人を閉じ込めて、その結果死亡させる罪と、暴力や脅しで物を奪う罪",
   "request": "懲役12年",
   "year": 2002,
   "record": {
    "court": "神戸地方裁判所",
    "date": "2002-03-25",
    "number": "平成13年（わ）第1009号"
   },
   "source": "https://www.courts.go.jp/assets/hanrei/hanrei-pdf-7231.pdf",
   "help": "sexual"
  },
  {
   "id": "100",
   "title": "預金の無断解約",
   "headline": "金融業務を担当する職員が、組合員の定期貯金を無断で解約して現金を盗んだ。",
   "category": "財産・取引",
   "ck": 1,
   "stage": "一審",
   "sk": "first",
   "facts": [
    {
     "text": "職員は口座の開設や解約を扱っていた。"
    },
    {
     "text": "約2年間に30回の無断解約と25回の現金の持ち出しがあり、被害は約5270万円だった。"
    },
    {
     "text": "親族の援助も受け、約1833万円を弁償した。"
    }
   ],
   "answer": {
    "kind": "prison",
    "months": 54,
    "probationYears": null
   },
   "real": "懲役4年6か月",
   "first": "",
   "why": "職務を利用して長期にわたり繰り返した点を重く見た。弁償や反省、前科のないことも考慮した。",
   "charge": "窃盗、私電磁的記録不正作出など",
   "chargeNote": "人の物を盗む罪と、うその電子データを作る罪",
   "request": "懲役6年",
   "year": 2025,
   "record": {
    "court": "釧路地方裁判所帯広支部",
    "date": "2025-02-25",
    "number": "令和6年（わ）第45号"
   },
   "source": "https://www.courts.go.jp/assets/hanrei/hanrei-pdf-93906.pdf"
  },
  {
   "id": "61",
   "title": "監禁と複数の罪の量刑",
   "headline": "未成年者の連れ去りと監禁による負傷に加え、窃盗も同じ裁判で審理された。",
   "category": "自由・安全",
   "ck": 3,
   "stage": "最高裁",
   "sk": "supreme",
   "facts": [
    {
     "text": "連れ去りと監禁による負傷は、重い方の罪の刑で扱われた。"
    },
    {
     "text": "当時、その罪だけなら懲役の上限は10年だった。"
    },
    {
     "text": "窃盗を合わせた場合に、個々の罪の上限がどのように影響するかで判断が分かれた。"
    }
   ],
   "answer": {
    "kind": "prison",
    "months": 168,
    "probationYears": null
   },
   "real": "懲役14年",
   "first": "最高裁は二審を破棄し、一審を維持しました。",
   "why": "最高裁は、全体の刑の範囲を定めた後は個々の罪の上限に別々に縛られないとした。この事件では上限15年の範囲で一審の刑を認め、二審判決を破棄した。",
   "charge": "未成年者略取、逮捕監禁致傷、窃盗",
   "chargeNote": "子どもを無理に連れ去る罪、人を閉じ込めてけがをさせる罪、物を盗む罪",
   "year": 2003,
   "record": {
    "court": "最高裁判所",
    "date": "2003-07-10",
    "number": "平成15年（あ）第60号"
   },
   "source": "https://www.courts.go.jp/assets/hanrei/hanrei-pdf-50069.pdf"
  },
  {
   "id": "47",
   "title": "子どもへの暴力と保護",
   "headline": "父親が子どもに暴力を繰り返し、食事も与えず、子どもが亡くなった。",
   "category": "家庭・養育",
   "ck": 4,
   "stage": "一審",
   "sk": "first",
   "facts": [
    {
     "text": "子どもは被害を訴え、児童相談所が一時保護したことがあった。"
    },
    {
     "text": "父親は子どもに、訴えは事実でなかったという書面を書かせた。"
    },
    {
     "text": "裁判の対象になっただけでも虐待は1年以上にわたった。"
    }
   ],
   "answer": {
    "kind": "prison",
    "months": 192,
    "probationYears": null
   },
   "real": "懲役16年",
   "first": "",
   "why": "裁判所は繰り返された虐待と、外部が介入しようとした際に子どもの訴えを封じた経緯を重視した。傷害致死や強要などを合わせた刑である。",
   "charge": "傷害致死など",
   "chargeNote": "人にけがをさせ、その結果死亡させる罪。殺すつもりがなかった場合",
   "year": 2020,
   "record": {
    "court": "千葉地方裁判所",
    "date": "2020-03-19",
    "number": "平成31年（わ）第243号"
   },
   "source": "https://www.courts.go.jp/assets/hanrei/hanrei-pdf-89455.pdf",
   "help": "child"
  },
  {
   "id": "08",
   "title": "配偶者間の死亡事件",
   "headline": "介護を担っていた妻が夫を殺害した。",
   "category": "家庭・養育",
   "ck": 4,
   "stage": "一審",
   "sk": "first",
   "facts": [
    {
     "text": "夫の状態が急に悪化し、夜間も対応が必要になった。"
    },
    {
     "text": "妻は今後も続く介護に追い詰められていた。"
    },
    {
     "text": "周囲には助けを求めれば支援が得られる可能性も残っていた。"
    }
   ],
   "answer": {
    "kind": "prison",
    "months": 30,
    "probationYears": null
   },
   "real": "懲役2年6か月",
   "first": "",
   "why": "裁判所は、夫が抵抗しても行為を続けた点を重く見た。一方、介護負担の増加と、今後家族の支えを得られることも考慮した。",
   "charge": "殺人",
   "chargeNote": "殺意をもって人を死亡させる罪",
   "request": "懲役6年",
   "year": 2025,
   "record": {
    "court": "大津地方裁判所",
    "date": "2025-12-11",
    "number": "令和7年（わ）第249号"
   },
   "source": "https://www.courts.go.jp/assets/hanrei/hanrei-pdf-95341.pdf",
   "help": "care"
  },
  {
   "id": "105",
   "title": "公務と金品の授受",
   "headline": "税務署長が、税務調査の対象だった会社の関係者から50万円を受け取った。",
   "category": "社会・公共",
   "ck": 6,
   "stage": "一審",
   "sk": "first",
   "facts": [
    {
     "text": "署長には税務調査に関する権限があった。"
    },
    {
     "text": "金銭には、既に受けた便宜への謝礼と今後の便宜への期待が込められていた。"
    },
    {
     "text": "被告人から金銭を要求した事件ではなかった。"
    }
   ],
   "answer": {
    "kind": "prison",
    "months": 10,
    "probationYears": null
   },
   "real": "懲役10か月",
   "first": "ほかに、追徴50万円。",
   "why": "金銭の趣旨を知って受け取ったとして収賄を認め、税務行政の公平さを守る立場にあったことを重視した。",
   "charge": "収賄",
   "chargeNote": "公務員が、仕事に関係するお金や物を受け取る罪",
   "request": "懲役1年6か月と、50万円の追徴",
   "year": 2002,
   "record": {
    "court": "大阪地方裁判所",
    "date": "2002-04-25",
    "number": "平成13年（わ）第7465号"
   },
   "source": "https://www.courts.go.jp/assets/hanrei/hanrei-pdf-6659.pdf"
  },
  {
   "id": "118",
   "title": "公道での競走",
   "headline": "公道で車2台が競走し、割り込みを受けた車の同乗者が亡くなった。割り込んだ運転者の責任を考える。",
   "category": "交通・運輸",
   "ck": 5,
   "stage": "一審",
   "sk": "first",
   "facts": [
    {
     "text": "被告人から競走を持ちかけた。"
    },
    {
     "text": "相手を驚かせようと、高速で走行中に無理な車線変更をした。"
    },
    {
     "text": "亡くなった同乗者は競走が行われることを知らなかった。"
    }
   ],
   "answer": {
    "kind": "prison",
    "months": 42,
    "probationYears": null
   },
   "real": "懲役3年6か月",
   "first": "",
   "why": "裁判所は周囲を危険にさらした運転と、競走に関与しない人が亡くなったことを重く見た。酒気帯び運転も含む刑である。",
   "charge": "危険運転致死傷、酒気帯び運転",
   "chargeNote": "酒の影響などで正常な運転が難しい状態や、ほかの車を妨害する運転などで、人を死なせたり、けがをさせたりする罪",
   "request": "懲役6年",
   "year": 2003,
   "record": {
    "court": "神戸地方裁判所姫路支部",
    "date": "2003-02-19",
    "number": "平成14年（わ）第593号"
   },
   "source": "https://www.courts.go.jp/assets/hanrei/hanrei-pdf-7044.pdf"
  },
  {
   "id": "108",
   "title": "爆発物による危険",
   "headline": "3か所に爆発物が置かれ、うち2か所で爆発した。",
   "category": "火災・危険",
   "ck": 7,
   "stage": "一審",
   "sk": "first",
   "facts": [
    {
     "text": "被告人は仕事で発破に携わった経験があった。"
    },
    {
     "text": "爆発で設備などに財産的な損害が出た。"
    },
    {
     "text": "その後、警察にさらに爆発が起きると予告して金銭を要求した。"
    }
   ],
   "answer": {
    "kind": "prison",
    "months": 120,
    "probationYears": null
   },
   "real": "懲役10年",
   "first": "",
   "why": "裁判所は、爆発によって周囲を危険にさらしたことと、実際の物的被害が弁償されていない点などを重く見た。",
   "charge": "爆発物取締罰則違反",
   "chargeNote": "人や物を傷つける目的で、爆発物を作ったり、使ったりする罪",
   "request": "懲役12年",
   "year": 2004,
   "record": {
    "court": "仙台地方裁判所",
    "date": "2004-06-03",
    "number": "平成15年（わ）第751号"
   },
   "source": "https://www.courts.go.jp/assets/hanrei/hanrei-pdf-8373.pdf"
  },
  {
   "id": "27",
   "title": "親への暴力",
   "headline": "自宅で高齢の母親に暴力を振るい、死亡させた。",
   "category": "家庭・養育",
   "ck": 4,
   "stage": "一審",
   "sk": "first",
   "facts": [
    {
     "text": "被告人は食事をめぐるやり取りがきっかけだったと説明した。"
    },
    {
     "text": "凶器は使わなかったが、強い暴力を繰り返した。"
    },
    {
     "text": "救急に連絡したのは暴行から1日以上後だった。"
    }
   ],
   "answer": {
    "kind": "prison",
    "months": 48,
    "probationYears": null
   },
   "real": "懲役4年",
   "first": "",
   "why": "裁判所は一方的な暴行の激しさを重視した。救急車を呼ぶのを母親が拒んだ経緯や、被告人の反省なども考慮した。",
   "charge": "傷害致死",
   "chargeNote": "人にけがをさせ、その結果死亡させる罪。殺すつもりがなかった場合",
   "request": "懲役6年",
   "year": 2024,
   "record": {
    "court": "札幌地方裁判所",
    "date": "2024-03-15",
    "number": "令和5年（わ）第768号"
   },
   "source": "https://www.courts.go.jp/assets/hanrei/hanrei-pdf-92907.pdf"
  },
  {
   "id": "94",
   "title": "高齢者施設での死亡",
   "headline": "介護施設の職員が、世話をしていた入居者を殺害した。",
   "category": "医療・介護",
   "ck": 2,
   "stage": "一審",
   "sk": "first",
   "facts": [
    {
     "text": "職員は対応に悩み、上司や同僚に相談していた。"
    },
    {
     "text": "裁判所は施設側が対応を取らなかったと指摘した。"
    },
    {
     "text": "職員は一連の暴力の途中で別室に移動してから、さらに危害を加えた。"
    }
   ],
   "answer": {
    "kind": "prison",
    "months": 204,
    "probationYears": null
   },
   "real": "懲役17年",
   "first": "",
   "why": "裁判所は、利用者を守る立場で攻撃を続けた責任を重く見た。相談後の施設の対応は考慮したが、距離を置いて見守る選択もできたとした。",
   "charge": "殺人",
   "chargeNote": "殺意をもって人を死亡させる罪",
   "request": "懲役18年",
   "year": 2023,
   "record": {
    "court": "東京地方裁判所",
    "date": "2023-12-15",
    "number": "令和4年合（わ）第210号"
   },
   "source": "https://www.courts.go.jp/assets/hanrei/hanrei-pdf-92671.pdf"
  },
  {
   "id": "114",
   "title": "医療的ケアが途切れたとき",
   "headline": "日常的に医療的ケアを必要とする子どもが、保護者の外泊中に亡くなった。",
   "category": "家庭・養育",
   "ck": 4,
   "stage": "一審",
   "sk": "first",
   "facts": [
    {
     "text": "子どもは呼吸を保つため、他の人による定期的な処置を必要としていた。"
    },
    {
     "text": "一人で養育していた被告人は、必要性を知りながら子どもを残して外出した。"
    },
    {
     "text": "普段は仕事と介護を両立させており、負担が大きかった。"
    }
   ],
   "answer": {
    "kind": "prison",
    "months": 32,
    "probationYears": null
   },
   "real": "懲役2年8か月",
   "first": "",
   "why": "裁判所は生命に必要な保護を欠いたことと死亡を結び付けた。一方、普段の介護の状況や負担を考慮して刑を減じた。",
   "charge": "保護責任者遺棄致死",
   "chargeNote": "世話をする立場の人が必要な世話をせずに死なせる罪",
   "request": "懲役4年",
   "year": 2025,
   "record": {
    "court": "神戸地方裁判所姫路支部",
    "date": "2025-11-28",
    "number": "令和6年（わ）第533号"
   },
   "source": "https://www.courts.go.jp/assets/hanrei/hanrei-pdf-97221.pdf",
   "help": "child"
  },
  {
   "id": "71",
   "title": "作品の無断掲載",
   "headline": "漫画を許可なく公開したサイトの運営者が裁かれた。",
   "category": "情報・技術",
   "ck": 8,
   "stage": "一審",
   "sk": "first",
   "facts": [
    {
     "text": "運営者は仲間と画像を繰り返し配信できる状態にした。"
    },
    {
     "text": "サイトの広告から報酬を得ていた。"
    },
    {
     "text": "犯罪による収益など6000万円を超える金額を隠す行為も審理された。"
    }
   ],
   "answer": {
    "kind": "prison",
    "months": 36,
    "probationYears": null
   },
   "real": "懲役3年",
   "first": "ほかに、罰金1000万円と、追徴6257万1336円。",
   "why": "裁判所は大量の無断配信と収益を隠した行為を重視した。別サイトに関わる報酬も含め、対象となった金額の全額を追徴した。",
   "charge": "著作権法違反、組織的犯罪処罰法違反",
   "chargeNote": "人の作品を無断で使う罪と、犯罪で得たお金を隠す罪",
   "request": "懲役4年6か月と、罰金1000万円と、判決と同じ額の追徴",
   "year": 2021,
   "record": {
    "court": "福岡地方裁判所",
    "date": "2021-06-02",
    "number": "令和元年（わ）第1181号"
   },
   "source": "https://www.courts.go.jp/assets/hanrei/hanrei-pdf-90489.pdf"
  },
  {
   "id": "96",
   "title": "店舗への強盗と役割分担",
   "headline": "時計店で従業員が脅され、腕時計41点が奪われた。商品を持ち出した人の責任を考える。",
   "category": "財産・取引",
   "ck": 1,
   "stage": "一審",
   "sk": "first",
   "facts": [
    {
     "text": "被告人は報酬を得るため、指示を受けて現場に行った。"
    },
    {
     "text": "仲間が陳列ケースを壊し、被告人が商品を袋に入れた。"
    },
    {
     "text": "奪われた時計の販売価格は合計約6900万円だった。"
    }
   ],
   "answer": {
    "kind": "prison",
    "months": 32,
    "probationYears": null
   },
   "real": "懲役2年8か月",
   "first": "",
   "why": "裁判所は従属的な立場や反省を認めた。一方、自ら商品を持ち出す重要な役割と被害の規模を踏まえ、実刑を選んだ。",
   "charge": "強盗",
   "chargeNote": "暴力や脅しで、人の物を奪う罪",
   "request": "懲役5年",
   "year": 2022,
   "record": {
    "court": "京都地方裁判所",
    "date": "2022-10-20",
    "number": "令和4年（わ）第731号"
   },
   "source": "https://www.courts.go.jp/assets/hanrei/hanrei-pdf-91538.pdf"
  },
  {
   "id": "119",
   "title": "雨のトンネルでの事故",
   "headline": "トンネル内で車が対向車線へ飛び出し、対向車の運転者が亡くなった。",
   "category": "交通・運輸",
   "ck": 5,
   "stage": "一審",
   "sk": "first",
   "facts": [
    {
     "text": "雨で路面がぬれ、道幅が狭く、見通しの悪いカーブだった。"
    },
    {
     "text": "裁判所は走行速度を時速約90〜100キロと認定した。"
    },
    {
     "text": "被告人が日常的に運転を始めてから約1か月だった。"
    }
   ],
   "answer": {
    "kind": "prison",
    "months": 54,
    "probationYears": null
   },
   "real": "懲役4年6か月",
   "first": "",
   "why": "裁判所は道路の形や路面の状態に照らし、車を制御するのが難しい速度だったと認めた。運転経験が浅い中で技術を過信した点も指摘した。",
   "charge": "危険運転致死傷",
   "chargeNote": "酒の影響などで正常な運転が難しい状態や、ほかの車を妨害する運転などで、人を死なせたり、けがをさせたりする罪",
   "request": "懲役5年6か月",
   "year": 2004,
   "record": {
    "court": "長野地方裁判所",
    "date": "2004-03-17",
    "number": "平成15年（わ）第142号"
   },
   "source": "https://www.courts.go.jp/assets/hanrei/hanrei-pdf-6486.pdf"
  },
  {
   "id": "103",
   "title": "子どもの財産を管理する人の責任",
   "headline": "未成年後見人として子どもの財産を管理していた人が、子どものお金を使い込んだとして裁判にかけられました。",
   "category": "財産・取引",
   "ck": 1,
   "stage": "一審",
   "sk": "first",
   "facts": [
    {
     "text": "預かったお金の多くは、両親を亡くした子どもの生活を支えるためのものでした。"
    },
    {
     "text": "裁判所は、後見人が一部の財産を家庭裁判所に知らせず、虚偽の報告をしながら、3年以上にわたって横領を繰り返したと認定しました。"
    },
    {
     "text": "弁護側は家庭裁判所の対応も被害拡大に関係したと主張しました。裁判所は、後見人の説明が事実と異なり、届け出ていない口座などを広く調べることは難しかったとしました。"
    }
   ],
   "answer": {
    "kind": "prison",
    "months": 72,
    "probationYears": null
   },
   "real": "懲役6年",
   "first": "",
   "why": "裁判所は、子どもの将来の資金が失われ、後見人の公的な責任が裏切られたことを重く見ました。同種の事件の刑や一部の弁償なども考慮しました。この刑には、業務上横領のほか、詐欺と窃盗も含まれます。",
   "charge": "業務上横領、詐欺、窃盗",
   "chargeNote": "仕事や役目で預かっている物を自分の物にする罪など",
   "request": "懲役10年",
   "year": 2017,
   "record": {
    "court": "仙台地方裁判所",
    "date": "2017-02-02",
    "number": "平成28年（わ）第39号"
   },
   "source": "https://www.courts.go.jp/assets/hanrei/hanrei-pdf-87239.pdf"
  },
  {
   "id": "104",
   "title": "地域で集めた会費",
   "headline": "自治会の会計担当者が会費を横領し、勤務先からも現金を盗んだ。",
   "category": "財産・取引",
   "ck": 1,
   "stage": "一審",
   "sk": "first",
   "facts": [
    {
     "text": "自治会費の集金と保管を任されていた。"
    },
    {
     "text": "横領は約141万円、勤務先での窃盗は約139万円に上った。"
    },
    {
     "text": "勤務先には、自ら掛けていた保険から保険金が支払われた。"
    }
   ],
   "answer": {
    "kind": "prison",
    "months": 28,
    "probationYears": null
   },
   "real": "懲役2年4か月",
   "first": "",
   "why": "立場と知識を利用して繰り返した点を重視した。勤務先自身の保険による補填は被告人の弁償と同じには扱わず、反省や前科のないことを考慮した。",
   "charge": "業務上横領、窃盗",
   "chargeNote": "役目で預かっている物を自分の物にする罪と、人の物を盗む罪",
   "request": "懲役3年",
   "year": 2024,
   "record": {
    "court": "甲府地方裁判所",
    "date": "2024-05-13",
    "number": "令和6年（わ）第26号"
   },
   "source": "https://www.courts.go.jp/assets/hanrei/hanrei-pdf-93561.pdf"
  },
  {
   "id": "51",
   "title": "子どもの死亡と刑の公平さ",
   "headline": "幼い子どもが家庭内の暴力で亡くなった。死亡につながる暴行を直接加えた親の責任を考える。",
   "category": "家庭・養育",
   "ck": 4,
   "stage": "最高裁",
   "sk": "supreme",
   "facts": [
    {
     "text": "両親はそれぞれ子どもに暴力を繰り返し、相手の暴力を容認していた。"
    },
    {
     "text": "一審は、両親の責任に差がないと判断した。"
    },
    {
     "text": "検察は両親に各10年を求めた。一審は各15年とし、二審も維持した。"
    }
   ],
   "answer": {
    "kind": "prison",
    "months": 120,
    "probationYears": null
   },
   "real": "懲役10年",
   "first": "直接暴行を加えた親の刑です。もう一方の親は懲役8年です。",
   "why": "最高裁は、過去の同種事件の傾向を変えること自体は認めました。ただし、刑の公平さを保つには、従来の傾向を離れて重くする具体的で説得力のある理由が必要で、この裁判では説明が足りないと判断しました。死亡につながる暴行を直接加えた親を懲役10年、直接加えていない親を懲役8年としました。",
   "charge": "傷害致死",
   "chargeNote": "人にけがをさせ、その結果死亡させる罪。殺すつもりがなかった場合",
   "request": "両親にそれぞれ懲役10年",
   "year": 2014,
   "record": {
    "court": "最高裁判所",
    "date": "2014-07-24",
    "number": "平成25年（あ）第689号"
   },
   "source": "https://www.courts.go.jp/assets/hanrei/hanrei-pdf-84339.pdf",
   "help": "child"
  },
  {
   "id": "67",
   "title": "交際の拒絶と暴力",
   "headline": "一方的に好意を抱いた相手を刃物で襲い、重傷を負わせた。",
   "category": "自由・安全",
   "ck": 3,
   "stage": "一審",
   "sk": "first",
   "facts": [
    {
     "text": "被告人は以前から相手に贈り物を渡していた。"
    },
    {
     "text": "拒絶されたことに怒り、相手を繰り返し攻撃した。"
    },
    {
     "text": "被害者は事件後もリハビリを続け、仕事に大きな影響が出た。"
    }
   ],
   "answer": {
    "kind": "prison",
    "months": 174,
    "probationYears": null
   },
   "real": "懲役14年6か月",
   "first": "",
   "why": "裁判所は殺意を認め、攻撃の危険と生活に残る影響を重く見た。弁護人を通じた弁償の申し出なども考慮した。",
   "charge": "殺人未遂、銃刀法違反",
   "chargeNote": "殺意をもって人を死亡させようとしたが、死亡しなかった場合の罪と、ナイフを持ち歩いた罪",
   "request": "懲役17年",
   "year": 2017,
   "record": {
    "court": "東京地方裁判所立川支部",
    "date": "2017-02-28",
    "number": "平成28年（わ）第944号"
   },
   "source": "https://www.courts.go.jp/assets/hanrei/hanrei-pdf-86712.pdf"
  },
  {
   "id": "106",
   "title": "報道機関と人質事件",
   "headline": "報道機関の事務所で受付担当者が人質にされた。",
   "category": "自由・安全",
   "ck": 3,
   "stage": "一審",
   "sk": "first",
   "facts": [
    {
     "text": "被告人は会社の代表者に会うことを求めた。"
    },
    {
     "text": "受付担当者を刃物で脅して拘束した。"
    },
    {
     "text": "早い段階で取り押さえられた。"
    }
   ],
   "answer": {
    "kind": "prison",
    "months": 24,
    "probationYears": null
   },
   "real": "懲役2年",
   "first": "",
   "why": "裁判所は、他の類似事件を参考にしており、社会に危険が広がるおそれもあるとした。謝罪の言葉などを考慮しても実刑が必要と判断した。",
   "charge": "人質による強要など",
   "chargeNote": "人質を取って、要求を通そうとする罪",
   "request": "懲役3年",
   "year": 2003,
   "record": {
    "court": "名古屋地方裁判所",
    "date": "2003-11-11",
    "number": "平成15年（わ）第2421号"
   },
   "source": "https://www.courts.go.jp/assets/hanrei/hanrei-pdf-7598.pdf"
  },
  {
   "id": "121",
   "title": "下校中の子どもと飲酒運転",
   "headline": "飲酒した運転者のトラックが、下校中の子どもたちに衝突しました。亡くなった子どもと、大けがをした子どもがいます。",
   "category": "交通・運輸",
   "ck": 5,
   "stage": "一審",
   "sk": "first",
   "facts": [
    {
     "text": "裁判所は、運転者が以前から勤務中に酒を飲んで運転しており、周囲に指摘され、上司から注意されたこともあったと認定しました。"
    },
    {
     "text": "運転者はその時間に子どもが通学路を使うと分かっていました。飲酒直後に運転を再開し、走行中に酒の影響で居眠りをしたと認定されました。"
    },
    {
     "text": "運転者は法廷で罪を認めました。裁判所は、反省しようとする態度がうかがわれ、保険による賠償も見込まれるとしました。"
    }
   ],
   "answer": {
    "kind": "prison",
    "months": 168,
    "probationYears": null
   },
   "real": "懲役14年",
   "first": "",
   "why": "裁判所は、危険運転致死傷の罪を認めました。運転の危険性、繰り返し飲酒運転をしていたこと、被害の重大さを重く見て、本人に有利な事情が刑に与える影響は小さいと判断しました。",
   "charge": "危険運転致死傷",
   "chargeNote": "酒の影響などで正常な運転が難しい状態や、ほかの車を妨害する運転などで、人を死なせたり、けがをさせたりする罪",
   "request": "懲役15年",
   "year": 2022,
   "record": {
    "court": "千葉地方裁判所",
    "date": "2022-03-25",
    "number": "令和3年（わ）第1204号"
   },
   "source": "https://www.courts.go.jp/assets/hanrei/hanrei-pdf-91083.pdf"
  },
  {
   "id": "107",
   "title": "航空機をめぐる虚偽の連絡",
   "headline": "出発予定の航空便に危険があるという虚偽の電話で、運航が遅れた。",
   "category": "社会・公共",
   "ck": 6,
   "stage": "一審",
   "sk": "first",
   "facts": [
    {
     "text": "大規模なテロ事件の後で、航空会社は警備を強化していた。"
    },
    {
     "text": "乗客と手荷物の厳重な検査が必要になった。"
    },
    {
     "text": "出発は1時間18分遅れた。"
    }
   ],
   "answer": {
    "kind": "prison",
    "months": 16,
    "probationYears": null
   },
   "real": "懲役1年4か月",
   "first": "",
   "why": "裁判所は、厳しい警備が必要な時期を利用し、現実に業務を大きく妨げた点を重視した。被告人の予想を超えた影響でも執行猶予は付けなかった。",
   "charge": "威力業務妨害",
   "chargeNote": "人をおどすなどして、仕事を妨害する罪",
   "request": "懲役2年",
   "year": 2002,
   "record": {
    "court": "名古屋地方裁判所",
    "date": "2002-01-23",
    "number": "平成13年（わ）第2553号"
   },
   "source": "https://www.courts.go.jp/assets/hanrei/hanrei-pdf-7787.pdf"
  },
  {
   "id": "80",
   "title": "水辺での死亡と証拠",
   "headline": "海で妻が溺れて亡くなり、夫が殺人の罪に問われた。",
   "category": "家庭・養育",
   "ck": 4,
   "stage": "一審",
   "sk": "first",
   "facts": [
    {
     "text": "夫は殺害を否定した。"
    },
    {
     "text": "裁判所は、溺れた場所の近くに第三者がおらず、夫が行為に及べる時間もあったと認めた。"
    },
    {
     "text": "事件前の保険契約やインターネットの検索履歴も調べられた。"
    }
   ],
   "answer": {
    "kind": "prison",
    "months": 228,
    "probationYears": null
   },
   "real": "懲役19年",
   "first": "",
   "why": "裁判所は溺れた経緯や現場の状況から、夫による殺人と認めた。事前の検索や契約から計画性と保険金を得る目的も認定した。",
   "charge": "殺人",
   "chargeNote": "殺意をもって人を死亡させる罪",
   "request": "懲役20年",
   "year": 2021,
   "record": {
    "court": "和歌山地方裁判所",
    "date": "2021-03-23",
    "number": "平成30年（わ）第142号"
   },
   "source": "https://www.courts.go.jp/assets/hanrei/hanrei-pdf-90225.pdf"
  },
  {
   "id": "109",
   "title": "住宅付近に置かれた爆発物",
   "headline": "かつての同級生の家族が住む住宅で爆発物を爆発させた。",
   "category": "火災・危険",
   "ck": 7,
   "stage": "一審",
   "sk": "first",
   "facts": [
    {
     "text": "被告人側は、学生時代のいじめが背景にあると主張した。"
    },
    {
     "text": "爆発したのは同級生の両親が暮らす住宅だった。"
    },
    {
     "text": "別の場所でも複数の爆発物を所持していた。"
    }
   ],
   "answer": {
    "kind": "prison",
    "months": 144,
    "probationYears": null
   },
   "real": "懲役12年",
   "first": "",
   "why": "裁判所は、主張された過去の出来事があったとしても家族まで危険にさらす理由にならないとした。使用と所持の双方の危険を考慮した。",
   "charge": "爆発物取締罰則違反",
   "chargeNote": "人や物を傷つける目的で、爆発物を作ったり、使ったりする罪",
   "request": "懲役15年",
   "year": 2004,
   "record": {
    "court": "福井地方裁判所",
    "date": "2004-09-07",
    "number": "平成15年（わ）第252号"
   },
   "source": "https://www.courts.go.jp/assets/hanrei/hanrei-pdf-7864.pdf"
  },
  {
   "id": "68",
   "title": "家庭内での監禁と死亡",
   "headline": "両親が成人の娘を約10年にわたり監禁し、娘が亡くなった。",
   "category": "家庭・養育",
   "ck": 4,
   "stage": "一審",
   "sk": "first",
   "facts": [
    {
     "text": "娘は狭い部屋から自由に出られなかった。"
    },
    {
     "text": "両親側は、娘の状態に合わせた療養だったと説明した。"
    },
    {
     "text": "著しく衰弱した後も、生きるために必要な保護を受けられなかった。"
    }
   ],
   "answer": {
    "kind": "prison",
    "months": 156,
    "probationYears": null
   },
   "real": "懲役13年",
   "first": "両親にそれぞれ言い渡されました。",
   "why": "裁判所は長期にわたり自由を奪い尊厳を損ねたことを重視した。監禁と、保護を怠って死亡させた責任を合わせて両親を同じ刑とした。",
   "charge": "監禁、保護責任者遺棄致死",
   "chargeNote": "人を閉じ込める罪と、世話をする立場の人が必要な世話をせずに死なせる罪",
   "request": "両親にそれぞれ懲役13年",
   "year": 2020,
   "record": {
    "court": "大阪地方裁判所",
    "date": "2020-03-12",
    "number": "平成30年（わ）第124号"
   },
   "source": "https://www.courts.go.jp/assets/hanrei/hanrei-pdf-89480.pdf"
  },
  {
   "id": "110",
   "title": "山林の火災",
   "headline": "林への放火で約31万平方メートルが焼けた。一連の放火や窃盗も裁かれた。",
   "category": "火災・危険",
   "ck": 7,
   "stage": "一審",
   "sk": "first",
   "facts": [
    {
     "text": "最初の山火事の後にも、別の林などに4回火をつけた。"
    },
    {
     "text": "工場に入り、休憩所にも火をつけた。"
    },
    {
     "text": "複数の場所で工具などを盗んだ。"
    }
   ],
   "answer": {
    "kind": "prison",
    "months": 216,
    "probationYears": null
   },
   "real": "懲役18年",
   "first": "",
   "why": "裁判所は類似例が少ない大規模な山火事の評価を検討した。被害の規模に加え、放火の繰り返しや侵入、窃盗も含めて刑を決めた。",
   "charge": "森林法違反（森林放火）など",
   "chargeNote": "他人の森林に火をつける罪など",
   "request": "懲役25年",
   "year": 2006,
   "record": {
    "court": "松山地方裁判所",
    "date": "2006-06-22",
    "number": "平成17年（わ）第370号"
   },
   "source": "https://www.courts.go.jp/assets/hanrei/hanrei-pdf-33361.pdf"
  },
  {
   "id": "115",
   "title": "介護を必要とする人の置き去り",
   "headline": "自力で起き上がれない母親を家に残して外出し、母親が亡くなった。",
   "category": "医療・介護",
   "ck": 2,
   "stage": "一審",
   "sk": "first",
   "facts": [
    {
     "text": "被告人は母親と二人で暮らし、世話をしてきた。"
    },
    {
     "text": "母親に介助が必要だと知りながら、必要な手配をせずに遊びに出た。"
    },
    {
     "text": "母親は栄養不足と寒さで亡くなった。"
    }
   ],
   "answer": {
    "kind": "prison",
    "months": 48,
    "probationYears": null
   },
   "real": "懲役4年",
   "first": "",
   "why": "裁判所は、保護する責任と危険を理解しながら母親を残した点を重く見た。従来の世話や反省を考慮しても実刑が必要とした。",
   "charge": "保護責任者遺棄致死",
   "chargeNote": "世話をする立場の人が必要な世話をせずに死なせる罪",
   "request": "懲役5年",
   "year": 2004,
   "record": {
    "court": "金沢地方裁判所",
    "date": "2004-06-24",
    "number": "平成16年（わ）第55号"
   },
   "source": "https://www.courts.go.jp/assets/hanrei/hanrei-pdf-7887.pdf"
  },
  {
   "id": "56",
   "title": "集団内での性被害",
   "headline": "飲酒の場で3人が性的暴力を受けた。中心となった人物の責任を考える。",
   "category": "自由・安全",
   "ck": 3,
   "stage": "一審",
   "sk": "first",
   "facts": [
    {
     "text": "複数人が関与し、被害者が抵抗できない状態で行為に及んだ。"
    },
    {
     "text": "被告人は事件の計画や実行の指示に関わった。"
    },
    {
     "text": "被害者の友人が近づくのを妨げる行動も取った。"
    }
   ],
   "answer": {
    "kind": "prison",
    "months": 168,
    "probationYears": null
   },
   "real": "懲役14年",
   "first": "",
   "why": "裁判所は被告人が一連の行為を主導したと認めた。共に関与した人の中でも責任が特に重いと判断した。",
   "charge": "準強姦（当時の罪名）",
   "chargeNote": "酔うなどして抵抗できない人に、性的暴行をする罪。いまは「不同意性交等」という罪になっている",
   "year": 2004,
   "record": {
    "court": "東京地方裁判所",
    "date": "2004-11-02",
    "number": "平成15年合（わ）第275号など"
   },
   "source": "https://www.courts.go.jp/assets/hanrei/hanrei-pdf-5530.pdf",
   "help": "sexual"
  },
  {
   "id": "69",
   "title": "医療と生命に関わる判断",
   "headline": "医師が患者の依頼を受けて命を奪った事件と、別の人の殺害などが一緒に裁かれた。",
   "category": "医療・介護",
   "ck": 2,
   "stage": "一審",
   "sk": "first",
   "facts": [
    {
     "text": "医師と患者は短いやり取りをした後、約15分間面会した。"
    },
    {
     "text": "裁判所は十分な診察や意思確認がされず、報酬の支払いを待って行動したと認めた。"
    },
    {
     "text": "別の殺人についても、医師が計画の中心を担ったとされた。"
    }
   ],
   "answer": {
    "kind": "prison",
    "months": 216,
    "probationYears": null
   },
   "real": "懲役18年",
   "first": "",
   "why": "裁判所は別の殺人の計画性を特に重く見た。患者の依頼を受けた嘱託殺人と公文書偽造も含む刑で、患者の一件だけの刑ではない。",
   "charge": "殺人、嘱託殺人、有印公文書偽造",
   "chargeNote": "嘱託殺人は、本人に頼まれて人を殺害する罪",
   "request": "懲役23年",
   "year": 2024,
   "record": {
    "court": "京都地方裁判所",
    "date": "2024-03-05",
    "number": "令和2年（わ）第773号"
   },
   "source": "https://www.courts.go.jp/assets/hanrei/hanrei-pdf-92835.pdf",
   "help": "wish"
  },
  {
   "id": "53",
   "title": "乳児の死亡と証拠",
   "headline": "乳児が父親から暴力を受け、亡くなった。",
   "category": "家庭・養育",
   "ck": 4,
   "stage": "一審",
   "sk": "first",
   "facts": [
    {
     "text": "父親は普段から育児に関わっていた。"
    },
    {
     "text": "その日は夜泣きが続き、父親は乳児を激しく揺さぶるなどした。"
    },
    {
     "text": "直後に救命のための措置を取り、裁判でも罪を認めた。"
    }
   ],
   "answer": {
    "kind": "prison",
    "months": 60,
    "probationYears": null
   },
   "real": "懲役5年",
   "first": "",
   "why": "裁判所は、他の人に育児の協力を求めるなどの方法を十分検討せず暴力に及んだ点を指摘した。救命のための行動や反省も考慮した。",
   "charge": "傷害致死",
   "chargeNote": "人にけがをさせ、その結果死亡させる罪。殺すつもりがなかった場合",
   "request": "懲役10年",
   "year": 2019,
   "record": {
    "court": "福岡地方裁判所",
    "date": "2019-05-15",
    "number": "平成30年（わ）第833号"
   },
   "source": "https://www.courts.go.jp/assets/hanrei/hanrei-pdf-88773.pdf",
   "help": "child"
  },
  {
   "id": "101",
   "title": "薬物と食べ物をめぐる事件",
   "headline": "飲食の相手を薬で抵抗できない状態にして、カードを奪った。",
   "category": "自由・安全",
   "ck": 3,
   "stage": "一審",
   "sk": "first",
   "facts": [
    {
     "text": "会う前から準備して、約2週間に4件を繰り返した。"
    },
    {
     "text": "奪ったクレジットカードは計9枚で、一部が買い物に使われた。"
    },
    {
     "text": "カードを奪われた人たちに弁償し、示談が成立した。"
    }
   ],
   "answer": {
    "kind": "prison",
    "months": 48,
    "probationYears": null
   },
   "real": "懲役4年",
   "first": "",
   "why": "計画性と身体への危険、カードが実際に使われたことを重く見た。弁償や更生支援も考慮し、昏酔強盗4件と詐欺1件を合わせて刑を決めた。",
   "charge": "昏酔強盗、詐欺",
   "chargeNote": "人を薬などで眠らせて物を盗む罪と、人をだます罪",
   "request": "懲役7年",
   "year": 2016,
   "record": {
    "court": "仙台地方裁判所",
    "date": "2016-12-15",
    "number": "平成27年（わ）第394号"
   },
   "source": "https://www.courts.go.jp/assets/hanrei/hanrei-pdf-86511.pdf"
  },
  {
   "id": "21",
   "title": "高齢の知人への暴力",
   "headline": "倒れた高齢の知人に暴力を繰り返した人が、殺人未遂に問われた。",
   "category": "暴力・防衛",
   "ck": 9,
   "stage": "一審",
   "sk": "first",
   "facts": [
    {
     "text": "相手から飲酒時の振る舞いを注意されたことがきっかけだった。"
    },
    {
     "text": "被告人は倒れて抵抗できない相手を繰り返し蹴り、けがをさせた。"
    },
    {
     "text": "事件直後の発言が殺意を示すか、過去の言動と合わせて検討された。"
    }
   ],
   "answer": {
    "kind": "prison",
    "months": 18,
    "probationYears": null
   },
   "real": "懲役1年6か月",
   "first": "",
   "why": "裁判所は発言が一時的な怒りの表れである可能性を否定できず、殺意の証明が足りないとした。殺人未遂の主張を退けて傷害罪を認めた。",
   "charge": "殺人未遂（起訴された罪）",
   "chargeNote": "殺意をもって人を死亡させようとしたが、死亡しなかった場合の罪",
   "request": "懲役6年",
   "year": 2004,
   "record": {
    "court": "福岡地方裁判所",
    "date": "2004-10-18",
    "number": "平成16年（わ）第257号"
   },
   "source": "https://www.courts.go.jp/assets/hanrei/hanrei-pdf-8126.pdf"
  },
  {
   "id": "135",
   "title": "警察の追跡中の事故",
   "headline": "警察に追われる車が赤信号の交差点に突入し、1人が死亡、4人が負傷した。",
   "category": "交通・運輸",
   "ck": 5,
   "stage": "一審",
   "sk": "first",
   "facts": [
    {
     "text": "交差点に入った時の速度は時速約160キロだった。"
    },
    {
     "text": "別の車に衝突した後、さらにもう1台に衝突した。"
    },
    {
     "text": "この裁判では、高齢者から金銭をだまし取った詐欺への関与も審理された。"
    }
   ],
   "answer": {
    "kind": "prison",
    "months": 204,
    "probationYears": null
   },
   "real": "懲役17年",
   "first": "",
   "why": "裁判所は極めて高い速度で赤信号を無視した危険と死傷結果を重視した。詐欺で担った役割など、他の罪も含めた刑である。",
   "charge": "危険運転致死傷、道路交通法違反、詐欺",
   "chargeNote": "危険な運転で人を死なせたり、けがをさせたりする罪と、助けずに逃げる罪、人をだます罪",
   "request": "懲役20年",
   "year": 2017,
   "record": {
    "court": "東京地方裁判所",
    "date": "2017-10-17",
    "number": "平成28年合（わ）第94号"
   },
   "source": "https://www.courts.go.jp/assets/hanrei/hanrei-pdf-87305.pdf"
  },
  {
   "id": "111",
   "title": "ネット上での嫌がらせと共犯",
   "headline": "大学に爆破予告が届いた。実際に送信した人とは別に、計画を提案した人が裁かれた。",
   "category": "情報・技術",
   "ck": 8,
   "stage": "一審",
   "sk": "first",
   "facts": [
    {
     "text": "背景には、特定の人への嫌がらせをする集団で認められたい思いがあった。"
    },
    {
     "text": "被告人は予告を提案し、送信先の情報を集めた。"
    },
    {
     "text": "送信は共犯者が行った。著作権侵害や文書の偽造なども裁判の対象になった。"
    }
   ],
   "answer": {
    "kind": "prison",
    "months": 36,
    "probationYears": null
   },
   "real": "懲役3年",
   "first": "",
   "why": "裁判所は、送信を直接しなくても提案や準備に関わったことを重視した。集団内での評価などを求めて複数の犯罪を重ねた点も考慮した。",
   "charge": "威力業務妨害、著作権法違反、窃盗など",
   "chargeNote": "仕事を妨害する罪、人の作品を無断で使う罪、人の物を盗む罪など",
   "request": "懲役5年",
   "year": 2024,
   "record": {
    "court": "東京地方裁判所",
    "date": "2024-06-13",
    "number": "令和5年刑（わ）第1462号"
   },
   "source": "https://www.courts.go.jp/assets/hanrei/hanrei-pdf-93545.pdf"
  },
  {
   "id": "112",
   "title": "繰り返される無言電話",
   "headline": "ある家族への嫌がらせが、勤務先への千回を超える無言電話などに広がった。",
   "category": "自由・安全",
   "ck": 3,
   "stage": "一審",
   "sk": "first",
   "facts": [
    {
     "text": "被告人は交際相手と別の人との関係を疑っていた。"
    },
    {
     "text": "家族の車が傷つけられ、名誉を傷つけるビラも配られた。"
    },
    {
     "text": "家族の勤務先への無言電話などは1212回に上った。"
    }
   ],
   "answer": {
    "kind": "prison",
    "months": 24,
    "probationYears": null
   },
   "real": "懲役2年",
   "first": "",
   "why": "裁判所は生活の場や職場にまで複数の方法で被害を広げたことを重視し、執行猶予を付けなかった。",
   "charge": "脅迫、業務妨害、名誉毀損など",
   "chargeNote": "人をおどす罪、仕事を妨害する罪、人の評判を傷つける罪など",
   "request": "懲役3年",
   "year": 2001,
   "record": {
    "court": "福岡地方裁判所",
    "date": "2001-12-19",
    "number": "平成13年（わ）第184号"
   },
   "source": "https://www.courts.go.jp/assets/hanrei/hanrei-pdf-8217.pdf"
  },
  {
   "id": "78",
   "title": "子どもの食事を制限した知人の責任",
   "headline": "食事を十分に与えられなかった子どもが亡くなった。母親の知人の責任を考える。",
   "category": "家庭・養育",
   "ck": 4,
   "stage": "一審",
   "sk": "first",
   "facts": [
    {
     "text": "裁判所は、知人が母親をだまし、収入のほとんどを取り上げたと認めた。"
    },
    {
     "text": "知人は外部から食べ物を受け取ったり、公的機関や病院に助けを求めたりしないよう指示した。"
    },
    {
     "text": "子どもが著しく衰弱した後も、こうした制限は続いた。"
    }
   ],
   "answer": {
    "kind": "prison",
    "months": 180,
    "probationYears": null
   },
   "real": "懲役15年",
   "first": "",
   "why": "裁判所は知人が食料の確保を難しくする状況を主導し、危険を認識していたことを重視した。保護責任者遺棄致死のほか財産に関する罪も含む。",
   "charge": "保護責任者遺棄致死、詐欺、窃盗",
   "chargeNote": "世話をする立場の人が必要な世話をせずに死なせる罪、人をだましてお金を受け取る罪、物を盗む罪",
   "request": "懲役15年",
   "year": 2022,
   "record": {
    "court": "福岡地方裁判所",
    "date": "2022-09-21",
    "number": "令和3年（わ）第299号"
   },
   "source": "https://www.courts.go.jp/assets/hanrei/hanrei-pdf-92340.pdf",
   "help": "child"
  },
  {
   "id": "72",
   "title": "配偶者の死亡と差戻し",
   "headline": "自宅で妻が亡くなり、夫が殺人罪に問われた。死亡に至った経緯が争われた。",
   "category": "家庭・養育",
   "ck": 4,
   "stage": "差戻し後の二審",
   "sk": "remand",
   "facts": [
    {
     "text": "一審は夫が殺害したと判断した。"
    },
    {
     "text": "最高裁が事件を差し戻し、二審で改めて証拠が検討された。"
    },
    {
     "text": "室内の痕跡や衣服に残った資料と、夫の説明が合うかが調べられた。"
    }
   ],
   "answer": {
    "kind": "prison",
    "months": 132,
    "probationYears": null
   },
   "real": "懲役11年",
   "first": "",
   "why": "差戻し後の二審は、自ら命を絶った可能性を含めて検討した上で、夫による殺害を認めた一審の判断は不合理でないとして控訴を退けた。",
   "charge": "殺人",
   "chargeNote": "殺意をもって人を死亡させる罪",
   "year": 2024,
   "record": {
    "court": "東京高等裁判所",
    "date": "2024-07-18",
    "number": "令和4年（う）第1834号"
   },
   "source": "https://www.courts.go.jp/assets/hanrei/hanrei-pdf-93305.pdf"
  },
  {
   "id": "116",
   "title": "海外からの郵便物",
   "headline": "海外から覚醒剤約2キロが入った郵便物が送られた。国内の受取役の責任を考える。",
   "category": "社会・公共",
   "ck": 6,
   "stage": "一審",
   "sk": "first",
   "facts": [
    {
     "text": "輸入は組織的に計画されていた。"
    },
    {
     "text": "被告人は他の人の指示に従う立場だった。"
    },
    {
     "text": "裁判所は、違法薬物が入っている可能性を強く認識しながら報酬を求めて関与したと認めた。"
    }
   ],
   "answer": {
    "kind": "prison",
    "months": 108,
    "probationYears": null
   },
   "real": "懲役9年",
   "first": "ほかに、罰金300万円。",
   "why": "量が多く、国内に広がる危険が大きかった。指示を受ける立場でも受取役は不可欠とし、事実を認めた点も考慮した。",
   "charge": "覚醒剤取締法違反、関税法違反",
   "chargeNote": "利益のために、覚醒剤を日本に持ち込む罪",
   "request": "懲役10年と、罰金300万円",
   "year": 2019,
   "record": {
    "court": "札幌地方裁判所",
    "date": "2019-09-20",
    "number": "令和元年（わ）第333号"
   },
   "source": "https://www.courts.go.jp/assets/hanrei/hanrei-pdf-88966.pdf"
  },
  {
   "id": "54",
   "title": "性被害と相手の状態の認識",
   "headline": "飲酒後に眠り込んだ人への性的行為をめぐり、被告人が相手の状態を認識していたかが争われた。",
   "category": "自由・安全",
   "ck": 3,
   "stage": "最高裁",
   "sk": "supreme",
   "facts": [
    {
     "text": "一審は被害者が抵抗できない状態だったと認めた。"
    },
    {
     "text": "一方、被告人がその状態を認識していたかには疑いが残るとして無罪とした。"
    },
    {
     "text": "二審は被告人に質問し、本人が相手の状態を直接見ていたことを検討した。"
    }
   ],
   "answer": {
    "kind": "prison",
    "months": 48,
    "probationYears": null
   },
   "real": "懲役4年",
   "first": "最高裁は上告を棄却しました。",
   "why": "二審は認識を認めて有罪とした。最高裁は、二審が中心的な争点について証拠を調べた上で自ら判決をした手続を認め、上告を退けた。",
   "charge": "準強姦（当時の罪名）",
   "chargeNote": "酔うなどして抵抗できない人に、性的暴行をする罪。いまは「不同意性交等」という罪になっている",
   "year": 2021,
   "record": {
    "court": "最高裁判所",
    "date": "2021-05-12",
    "number": "令和2年（あ）第343号"
   },
   "source": "https://www.courts.go.jp/assets/hanrei/hanrei-pdf-90293.pdf",
   "help": "sexual"
  },
  {
   "id": "117",
   "title": "家族が亡くなった後の行動",
   "headline": "同居していた母親の死亡を届け出ず、年金などを受け取り続けた。",
   "category": "家庭・養育",
   "ck": 4,
   "stage": "一審",
   "sk": "first",
   "facts": [
    {
     "text": "被告人は母親の遺体を自宅に隠した。"
    },
    {
     "text": "死亡を届け出ると支給が止まり、生活できなくなると考えた。"
    },
    {
     "text": "以前の刑の執行猶予期間中に起きた事件だった。"
    }
   ],
   "answer": {
    "kind": "prison",
    "months": 18,
    "probationYears": null
   },
   "real": "懲役1年6か月",
   "first": "",
   "why": "遺体を隠したことと年金などをだまし取ったことが裁かれた。裁判所は事実を認めた点や、生前に母親を介護していた事情も考慮した。",
   "charge": "死体遺棄、詐欺",
   "chargeNote": "遺体を隠したり捨てたりする罪と、人をだましてお金を受け取る罪",
   "request": "懲役2年6か月",
   "year": 2025,
   "record": {
    "court": "大分地方裁判所",
    "date": "2025-09-05",
    "number": "令和7年（わ）第138号"
   },
   "source": "https://www.courts.go.jp/assets/hanrei/hanrei-pdf-94709.pdf"
  },
  {
   "id": "126",
   "title": "禁止命令の後に起きた事件",
   "headline": "禁止命令を受けていた人が、元交際相手を路上で殺害した。",
   "category": "自由・安全",
   "ck": 3,
   "stage": "一審",
   "sk": "first",
   "facts": [
    {
     "text": "被害者はそれまでの行為について警察に相談していた。"
    },
    {
     "text": "禁止命令から事件までは約1か月半だった。"
    },
    {
     "text": "被告人は路上で相手を追い、倒れた後も攻撃を続けた。"
    }
   ],
   "answer": {
    "kind": "prison",
    "months": 240,
    "probationYears": null
   },
   "real": "懲役20年",
   "first": "",
   "why": "裁判所は被害者が相談したことへの逆恨みや、強い殺意を伴う執拗な攻撃を重く見た。ストーカー規制法違反と別の人への傷害を含む刑である。",
   "charge": "殺人、ストーカー規制法違反、傷害など",
   "chargeNote": "殺意をもって人を死亡させる罪と、つきまとう罪など",
   "request": "懲役30年",
   "year": 2024,
   "record": {
    "court": "福岡地方裁判所",
    "date": "2024-06-28",
    "number": "令和5年（わ）第61号"
   },
   "source": "https://www.courts.go.jp/assets/hanrei/hanrei-pdf-93338.pdf"
  },
  {
   "id": "127",
   "title": "相次いだ爆発と周囲の安全",
   "headline": "約2か月の間に爆発を伴う事件が5件起き、同じ人によるものかが争われた。",
   "category": "火災・危険",
   "ck": 7,
   "stage": "一審",
   "sk": "first",
   "facts": [
    {
     "text": "被告人は関与を否定した。"
    },
    {
     "text": "裁判所は文書や防犯カメラの映像などを検討した。"
    },
    {
     "text": "弁護側は、逮捕後にも似た事件があったと指摘した。"
    }
   ],
   "answer": {
    "kind": "prison",
    "months": 216,
    "probationYears": null
   },
   "real": "懲役18年",
   "first": "",
   "why": "裁判所は後の事件との違いを指摘し、複数の間接的な事実を合わせて被告人の関与を認めた。危険を増す行為の繰り返しを重く見て、窃盗なども合わせて刑を決めた。",
   "charge": "現住建造物等放火、激発物破裂、窃盗など",
   "chargeNote": "建物に火をつける罪、ガスなどを爆発させて物を壊す罪、人の物を盗む罪など",
   "request": "懲役20年",
   "year": 2016,
   "record": {
    "court": "札幌地方裁判所",
    "date": "2016-03-11",
    "number": "平成26年（わ）第396号"
   },
   "source": "https://www.courts.go.jp/assets/hanrei/hanrei-pdf-85911.pdf"
  },
  {
   "id": "128",
   "title": "投資をめぐる資金の募集",
   "headline": "資産の裏付けと高い配当をうたい、8人から合計1億円を集めた人が詐欺などに問われた。",
   "category": "財産・取引",
   "ck": 1,
   "stage": "一審",
   "sk": "first",
   "facts": [
    {
     "text": "被告人は海外で成功した資産家だと説明したが、多額の債務を抱えていた。"
    },
    {
     "text": "元本を保証し、月に2〜3％の配当を約束した。"
    },
    {
     "text": "当初の説明を信じた人が、新たに人を勧誘する側にもなった。"
    }
   ],
   "answer": {
    "kind": "prison",
    "months": 96,
    "probationYears": null
   },
   "real": "懲役8年",
   "first": "ほかに、罰金200万円。",
   "why": "裁判所は、支払いの実績を作りながら組織を通じて被害を広げた点を重視した。出資法違反による経済的な利益を戒めるため、罰金も科した。",
   "charge": "詐欺、出資法違反",
   "chargeNote": "人をだましてお金を受け取る罪と、許可なく大勢からお金を集める罪",
   "request": "懲役10年と、罰金200万円",
   "year": 2021,
   "record": {
    "court": "名古屋地方裁判所",
    "date": "2021-06-16",
    "number": "平成31年（わ）第451号"
   },
   "source": "https://www.courts.go.jp/assets/hanrei/hanrei-pdf-90639.pdf"
  },
  {
   "id": "125",
   "title": "子どもの命を守る義務",
   "headline": "幼い子どもが十分な食事や医療を受けられず亡くなった。母親の責任を考える。",
   "category": "家庭・養育",
   "ck": 4,
   "stage": "二審",
   "sk": "second",
   "facts": [
    {
     "text": "家庭で食事が制限され、子どもは栄養不良になった。"
    },
    {
     "text": "弁護側は、夫からの心理的な支配が行動を制約したと主張した。"
    },
    {
     "text": "裁判所は母親が夫に抵抗した場面や、自分で行動できた機会も調べた。"
    }
   ],
   "answer": {
    "kind": "prison",
    "months": 96,
    "probationYears": null
   },
   "real": "懲役8年",
   "first": "",
   "why": "二審は夫に逆らいにくかった面を認めつつ、その支配の程度を検討した。必要な保護をしなかった責任について、一審の刑が重すぎるとはいえないとした。",
   "charge": "保護責任者遺棄致死",
   "chargeNote": "世話をする立場の人が必要な世話をせずに死なせる罪",
   "request": "懲役11年",
   "year": 2020,
   "record": {
    "court": "東京高等裁判所",
    "date": "2020-09-08",
    "number": "令和元年（う）第1922号"
   },
   "source": "https://www.courts.go.jp/assets/hanrei/hanrei-pdf-89742.pdf",
   "help": "child"
  },
  {
   "id": "132",
   "title": "高速バスの乗客と運転者",
   "headline": "走行中の高速バスで運転者が刃物で脅され、乗客らが人質になった。",
   "category": "自由・安全",
   "ck": 3,
   "stage": "一審",
   "sk": "first",
   "facts": [
    {
     "text": "被告人は社会の注目を集めようとした。"
    },
    {
     "text": "運転者は運転中に警察と連絡するよう求められた。"
    },
    {
     "text": "休憩施設で乗客33人が先に解放され、運転者はその後も対応を続けた。"
    }
   ],
   "answer": {
    "kind": "prison",
    "months": 48,
    "probationYears": null
   },
   "real": "懲役4年",
   "first": "",
   "why": "裁判所は走行中の危険に加え、乗客が降りた後も続いた運転者の恐怖を重視した。家族の支援なども考慮した。",
   "charge": "人質による強要など",
   "chargeNote": "人質を取って、要求を通そうとする罪",
   "request": "懲役5年",
   "year": 2004,
   "record": {
    "court": "長野地方裁判所",
    "date": "2004-02-18",
    "number": "平成15年（わ）第231号"
   },
   "source": "https://www.courts.go.jp/assets/hanrei/hanrei-pdf-6490.pdf"
  },
  {
   "id": "133",
   "title": "通貨の偽造",
   "headline": "1万円札を偽造し、一部を支払いに使った。",
   "category": "財産・取引",
   "ck": 1,
   "stage": "一審",
   "sk": "first",
   "facts": [
    {
     "text": "被告人が偽造した紙幣は18枚だった。"
    },
    {
     "text": "そのうち3枚を使った行為が裁かれた。"
    },
    {
     "text": "事件後、作成に使ったデータを消去した。"
    }
   ],
   "answer": {
    "kind": "prison",
    "months": 20,
    "probationYears": null
   },
   "real": "懲役1年8か月",
   "first": "",
   "why": "裁判所は計画性や証拠を隠そうとした行動を重く見た。勤務先が雇用の継続を申し出たなど、更生を支える事情も検討した。",
   "charge": "通貨偽造、偽造通貨行使",
   "chargeNote": "偽のお金を作ったり、使ったりする罪",
   "year": 2003,
   "record": {
    "court": "新潟地方裁判所",
    "date": "2003-09-16",
    "number": "平成15年（わ）第211号"
   },
   "source": "https://www.courts.go.jp/assets/hanrei/hanrei-pdf-6513.pdf"
  },
  {
   "id": "134",
   "title": "住宅付近で火を扱う責任",
   "headline": "深夜、住宅のすぐ近くで起こした火が燃え移り、住人2人が亡くなった。",
   "category": "火災・危険",
   "ck": 7,
   "stage": "一審",
   "sk": "first",
   "facts": [
    {
     "text": "住宅が密集し、深夜で火災を発見しにくい時間だった。"
    },
    {
     "text": "被告人は燃える物を加えて火を大きくした。"
    },
    {
     "text": "当初から住宅を燃やすつもりだったとまでは認められなかった。"
    }
   ],
   "answer": {
    "kind": "prison",
    "months": 192,
    "probationYears": null
   },
   "real": "懲役16年",
   "first": "",
   "why": "裁判所は途中の行動も含めて放火の故意を認めた。延焼の危険と2人の死亡を重く見た。廃棄物の焼却や自転車の横領も含む刑である。",
   "charge": "現住建造物等放火、重過失致死など",
   "chargeNote": "人が住んでいる建物に火をつける罪と、ひどい不注意で人を死なせる罪",
   "request": "懲役16年",
   "year": 2020,
   "record": {
    "court": "大阪地方裁判所",
    "date": "2020-07-08",
    "number": "令和元年（わ）第2326号"
   },
   "source": "https://www.courts.go.jp/assets/hanrei/hanrei-pdf-89617.pdf"
  },
  {
   "id": "136",
   "title": "夜間の子どもの安全",
   "headline": "夜間に小型トラックが道路の端にいた子ども2人をはね、2人とも亡くなった。",
   "category": "自由・安全",
   "ck": 3,
   "stage": "一審",
   "sk": "first",
   "facts": [
    {
     "text": "運転者は酒を飲み、走行中に居眠り状態になった。"
    },
    {
     "text": "裁判では、運転者が自分の状態をどこまで認識していたかが争われた。"
    },
    {
     "text": "運転者は以前から飲酒運転を繰り返していた。"
    }
   ],
   "answer": {
    "kind": "prison",
    "months": 168,
    "probationYears": null
   },
   "real": "懲役14年",
   "first": "",
   "why": "裁判所は酒の影響で正常な運転が難しい状態だったと認め、危険の大きさと2人の死亡を重視した。検査用具を壊した行為も含む刑である。",
   "charge": "危険運転致死、器物損壊",
   "chargeNote": "酒の影響などで正常な運転が難しい状態や、ほかの車を妨害する運転などで、人を死なせたり、けがをさせたりする罪",
   "request": "懲役18年",
   "year": 2012,
   "record": {
    "court": "神戸地方裁判所",
    "date": "2012-12-12",
    "number": "平成23年（わ）第1226号"
   },
   "source": "https://www.courts.go.jp/assets/hanrei/hanrei-pdf-83437.pdf"
  },
  {
   "id": "137",
   "title": "学校法人への補助金",
   "headline": "学校法人の補助金申請に虚偽の内容が含まれていた。理事長だった被告人Aの責任を考える。",
   "category": "財産・取引",
   "ck": 1,
   "stage": "二審",
   "sk": "second",
   "facts": [
    {
     "text": "建設費をめぐる申請のほか、教員数などに関する申請も審理された。"
    },
    {
     "text": "複数の申請について、Aともう一人の被告人がどこまで関与したかが争われた。"
    },
    {
     "text": "Aは一審の懲役5年が重すぎると主張した。"
    }
   ],
   "answer": {
    "kind": "prison",
    "months": 60,
    "probationYears": null
   },
   "real": "懲役5年",
   "first": "Aの刑です。Bは懲役2年6か月で、いずれも実刑です。",
   "why": "二審は、他の関係者の提案でもAが了承して関与した責任は変わらないとした。Aの刑を維持し、別の被告人Bには懲役2年6か月を言い渡した。",
   "charge": "詐欺、詐欺未遂",
   "chargeNote": "人をだましてお金を受け取る罪と、だまそうとして受け取れなかった時の罪",
   "year": 2022,
   "record": {
    "court": "大阪高等裁判所",
    "date": "2022-04-18",
    "number": "令和2年（う）第479号"
   },
   "source": "https://www.courts.go.jp/assets/hanrei/hanrei-pdf-91249.pdf"
  },
  {
   "id": "40",
   "title": "ファイル共有ソフトの公開",
   "headline": "ファイル共有ソフトの開発者が、利用者の著作権侵害を手助けした罪に問われた。",
   "category": "情報・技術",
   "ck": 8,
   "stage": "最高裁",
   "sk": "supreme",
   "facts": [
    {
     "text": "ソフトには合法的な使い道もあった。"
    },
    {
     "text": "開発者は違法な利用をしないよう注意を付け、無償で公開した。"
    },
    {
     "text": "著作権を侵害する利用者がいることは認識していた。"
    }
   ],
   "answer": {
    "kind": "acquittal",
    "months": null,
    "probationYears": null
   },
   "real": "無罪",
   "first": "最高裁は上告を棄却しました。",
   "why": "最高裁の多数意見は、侵害目的の利用が一部の例外にとどまらない可能性が高いことを、開発者が認識し受け入れていたとまでは証明されていないと判断した。検察の上告を退けた。",
   "charge": "著作権法違反の手助け",
   "chargeNote": "ほかの人が著作権を侵害するのを手助けする罪",
   "year": 2011,
   "record": {
    "court": "最高裁判所",
    "date": "2011-12-19",
    "number": "平成21年（あ）第1900号"
   },
   "source": "https://www.courts.go.jp/assets/hanrei/hanrei-pdf-81846.pdf"
  },
  {
   "id": "44",
   "title": "ウェブサイト上のプログラム",
   "headline": "ウェブサイトの閲覧中に端末で計算を行うプログラムを置いた運営者が、刑事責任を問われた。",
   "category": "情報・技術",
   "ck": 8,
   "stage": "最高裁",
   "sk": "supreme",
   "facts": [
    {
     "text": "計算は暗号資産のマイニングのために行われた。"
    },
    {
     "text": "閲覧者に事前の説明や同意の機会はなかった。"
    },
    {
     "text": "裁判所は端末への負荷を、一般的な広告表示に伴う負荷と比較した。"
    }
   ],
   "answer": {
    "kind": "acquittal",
    "months": null,
    "probationYears": null
   },
   "real": "無罪",
   "first": "最高裁は二審を破棄し、一審を維持しました。",
   "why": "最高裁は利用者の意図に反する動作と認めた。一方、この件の負荷や利用方法は社会的に許容できないとまではいえず、犯罪に必要な不正性がないとして一審の無罪を維持した。",
   "charge": "不正指令電磁的記録保管",
   "chargeNote": "使う人の意図に反する不正な指令を与えるプログラムを、ほかの人の端末で動かす目的で保管する罪",
   "year": 2022,
   "record": {
    "court": "最高裁判所",
    "date": "2022-01-20",
    "number": "令和2年（あ）第457号"
   },
   "source": "https://www.courts.go.jp/assets/hanrei/hanrei-pdf-90869.pdf"
  },
  {
   "id": "12",
   "title": "介護施設での食事と事故",
   "headline": "介護施設で間食を提供された入居者が亡くなり、担当した准看護師が業務上過失致死に問われた。",
   "category": "医療・介護",
   "ck": 2,
   "stage": "二審",
   "sk": "second",
   "facts": [
    {
     "text": "入居者に提供する間食の形態が変更されていた。"
    },
    {
     "text": "准看護師は変更を把握せずドーナツを提供した。"
    },
    {
     "text": "二審は普段の業務で変更を知ることがどれほど容易だったかを調べた。"
    }
   ],
   "answer": {
    "kind": "acquittal",
    "months": null,
    "probationYears": null
   },
   "real": "無罪",
   "first": "",
   "why": "二審は窒息や死亡を予見できる可能性はかなり低く、この状況で確認しなかったことが刑法上の注意義務違反とはいえないとした。一審を破棄し、死因については結論を出さなかった。",
   "charge": "業務上過失致死",
   "chargeNote": "仕事に必要な注意を怠って、人を死なせる罪",
   "year": 2020,
   "record": {
    "court": "東京高等裁判所",
    "date": "2020-07-28",
    "number": "平成31年（う）第791号"
   },
   "source": "https://www.courts.go.jp/assets/hanrei/hanrei-pdf-89653.pdf"
  },
  {
   "id": "T01",
   "title": "入れ墨の施術と医師法",
   "headline": "医師免許を持たない彫り師が、依頼を受けて入れ墨を施し、医師法違反に問われた。",
   "category": "医療・介護",
   "ck": 2,
   "stage": "最高裁",
   "sk": "supreme",
   "facts": [
    {
     "text": "検察は行為が健康に及ぼし得る危険を重視した。"
    },
    {
     "text": "二審は一審の有罪判決を破棄した。"
    },
    {
     "text": "最高裁では、方法のほか、目的や社会での受け止め方も検討された。"
    }
   ],
   "answer": {
    "kind": "acquittal",
    "months": null,
    "probationYears": null
   },
   "real": "無罪",
   "first": "最高裁は上告を棄却しました。",
   "why": "最高裁は、依頼を受けて装飾や表現のために行うこの施術は医療や保健指導に属さないと判断した。検察の上告を退け、二審の無罪を維持した。",
   "charge": "医師法違反",
   "chargeNote": "医師でない人が、医療の行為を仕事として行う罪",
   "year": 2020,
   "record": {
    "court": "最高裁判所",
    "date": "2020-09-16",
    "number": "平成30年（あ）第1790号"
   },
   "source": "https://www.courts.go.jp/assets/hanrei/hanrei-pdf-89717.pdf"
  }
 ]
};
