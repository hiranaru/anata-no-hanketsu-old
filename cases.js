/* 「あなたの判決」出題データ
   headline: 最初に見せる唯一の文。同情や非難につながる事情をここに書かない
   facts: 1つずつ見せる事情。direction は遊んでいる間、画面に出さない
     heavier=裁判所が刑を重くした / lighter=軽くした、または無罪の理由にした / notCounted=刑に反映しなかった（理由は courtNote）
     unknown=どちらに数えたか、出典の抜粋では分からない
   title: 記録などで使う短い呼び名
   ruler: その罪名で選べる刑の範囲。prisonMin・prisonMaxは月数
   checks.facts: "ai"=AIが出典の要約か抜粋と照合済み / "none"=未照合。human と finality は、人が確認したら日付を入れる
   source.hideLink: true=実名が載っているため、画面にリンクを出さない */
window.CASE_DATA = {
  "version": "2026-12-23-10",
  "files": [
    {
      "id": "conflict",
      "title": "殺人と傷害の事件",
      "death": true,
      "caseIds": [
        "04",
        "06",
        "05"
      ],
      "compare": [
        {
          "label": "争いの経緯",
          "values": [
            "長男から罵倒や暴力を受けていた",
            "相手への憎しみが積み重なっていた",
            "直前に殴られ、膝蹴りをされた"
          ]
        },
        {
          "label": "相手の被害",
          "values": [
            "死亡",
            "死亡",
            "全治約2週間のけが"
          ]
        },
        {
          "label": "裁判所の見方",
          "values": [
            "同情すべき余地がある",
            "動機に酌むべき点はない",
            "身を守るための行為だった"
          ]
        }
      ]
    },
    {
      "id": "small",
      "title": "盗みとごみの事件",
      "death": false,
      "caseIds": [
        "31",
        "32",
        "33"
      ],
      "compare": [
        {
          "label": "金額や量",
          "values": [
            "1641円",
            "約600キロ",
            "約35キロ"
          ]
        },
        {
          "label": "争われたこと",
          "values": [
            "病気で責任を負えるか",
            "罰金か、懲役も付けるか",
            "条例が正しいか"
          ]
        }
      ]
    },
    {
      "id": "death",
      "title": "人が死亡し、責任が争われた事件",
      "death": true,
      "caseIds": [
        "34",
        "35",
        "36"
      ],
      "compare": [
        {
          "label": "裁判所によって変わった結論",
          "values": [
            "一審は有罪、二審は無罪",
            "一審は懲役3年6月、二審は懲役2年6月",
            "一審は無罪、そのあと有罪"
          ]
        },
        {
          "label": "争われたこと",
          "values": [
            "死因は何か",
            "倒れたあとの暴行も、身を守る行為か",
            "病気で責任を負えるか"
          ]
        }
      ]
    },
    {
      "id": "assault",
      "title": "傷害と傷害致死の事件",
      "death": true,
      "caseIds": [
        "18",
        "28",
        "29"
      ],
      "compare": [
        {
          "label": "きっかけ",
          "values": [
            "知人が深夜に、かまを持って押しかけてきた",
            "父の飲酒やトイレの汚れをやめさせようとした",
            "住人に訴えられたことを恨んだ"
          ]
        },
        {
          "label": "相手の被害",
          "values": [
            "死亡",
            "死亡",
            "頭痛、不眠、耳鳴り"
          ]
        }
      ]
    },
    {
      "id": "parent",
      "title": "親や部下を死なせた事件",
      "death": true,
      "caseIds": [
        "17",
        "27",
        "19"
      ],
      "compare": [
        {
          "label": "裁判所が認めた罪",
          "values": [
            "暴行（傷害致死は認めなかった）",
            "傷害致死",
            "傷害致死（身を守る行為の行き過ぎ）"
          ]
        }
      ]
    },
    {
      "id": "care",
      "title": "家族を殺害した事件",
      "death": true,
      "caseIds": [
        "07",
        "08",
        "09"
      ],
      "compare": [
        {
          "label": "相手の承諾",
          "values": [
            "なし",
            "なし",
            "あり"
          ]
        },
        {
          "label": "助けを求めたかについての裁判所の見方",
          "values": [
            "相談しなかったのは無理もない面がある",
            "ほかの手段を十分に探さなかった",
            "負担を減らす選択肢があった"
          ]
        },
        {
          "label": "事件のあと",
          "values": [
            "直後に自首した",
            "公判で反省の態度を示した",
            "深く反省し、供養を続けている"
          ]
        }
      ]
    },
    {
      "id": "home",
      "title": "同居人や隣人を殺害した事件",
      "death": true,
      "caseIds": [
        "16",
        "20",
        "30"
      ],
      "compare": [
        {
          "label": "事件の前にあったこと",
          "values": [
            "約2年間の暴言や暴力",
            "ごみ、駐車、騒音などの嫌がらせ",
            "殺す理由は見つからなかった"
          ]
        },
        {
          "label": "判断する力についての裁判所の見方",
          "values": [
            "あったが、病気の影響があった可能性がある",
            "かなり弱っていた",
            "なかった疑いがある"
          ]
        }
      ]
    },
    {
      "id": "money",
      "title": "仕事で預かったお金や物の事件",
      "death": false,
      "caseIds": [
        "01",
        "02",
        "03"
      ],
      "compare": [
        {
          "label": "被害の額",
          "values": [
            "1億1300万円を超える",
            "2億5100万円",
            "約23万円"
          ]
        },
        {
          "label": "返した状況",
          "values": [
            "9000万円以上が返されていない",
            "2600万円を支払い、残りは分割で返す約束をした",
            "品物は返され、買い取った店にも弁償した"
          ]
        },
        {
          "label": "被害者側の気持ち",
          "values": [
            "不明",
            "法人が寛大な処分を求めた",
            "不明"
          ]
        }
      ]
    },
    {
      "id": "robbery",
      "title": "強盗殺人の事件",
      "death": true,
      "caseIds": [
        "24",
        "25",
        "26"
      ],
      "compare": [
        {
          "label": "前科",
          "values": [
            "窃盗で執行猶予中",
            "2人の命を奪い、懲役20年で服役",
            "強盗殺人で無期懲役、仮釈放中"
          ]
        },
        {
          "label": "計画",
          "values": [
            "殺す計画はなかった",
            "計画したとは言えない",
            "基本的な計画があった"
          ]
        }
      ]
    },
    {
      "id": "danger",
      "title": "事故で人が亡くなった事件",
      "death": true,
      "caseIds": [
        "10",
        "11",
        "12"
      ],
      "compare": [
        {
          "label": "何が危険とされたか",
          "values": [
            "スマホと飲み物を持って自転車に乗った",
            "酒と薬の影響がある状態で運転した",
            "おやつの形の変更を確認しなかった"
          ]
        },
        {
          "label": "危険の大きさについての裁判所の見方",
          "values": [
            "過失は重大",
            "危険性が高く悪質",
            "窒息の危険性は低かった"
          ]
        }
      ]
    },
    {
      "id": "attempt",
      "title": "殺人未遂と放火の事件",
      "death": false,
      "caseIds": [
        "21",
        "22",
        "23"
      ],
      "compare": [
        {
          "label": "裁判所が認めた罪",
          "values": [
            "傷害（殺人未遂は認めなかった）",
            "殺人未遂",
            "放火"
          ]
        },
        {
          "label": "払ったお金",
          "values": [
            "20万円",
            "130万円",
            "1607万円"
          ]
        }
      ]
    },
    {
      "id": "cornered",
      "title": "詐欺と殺人の事件",
      "death": true,
      "caseIds": [
        "13",
        "14",
        "15"
      ],
      "compare": [
        {
          "label": "追い込まれた事情",
          "values": [
            "実家の写真を見せられたと主張した",
            "患者の家族から強く求められた",
            "1345万円の返済を迫られていた"
          ]
        },
        {
          "label": "裁判所の見方",
          "values": [
            "詐欺から離れる機会はあった",
            "患者本人の意思表示がなかった",
            "追い込まれた事情は認めたが、刑は減らさなかった"
          ]
        }
      ]
    }
  ],
  "cases": [
    {
      "id": "01",
      "fileId": "money",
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
      }
    },
    {
      "id": "02",
      "fileId": "money",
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
      "prosecutorRequest": "懲役7年6月",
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
      }
    },
    {
      "id": "03",
      "fileId": "money",
      "title": "刑務官の横領",
      "headline": "刑務官が、保管していた受刑者の指輪など約23万円分を持ち出し、質入れなどをした。",
      "charge": "業務上横領、窃盗",
      "chargeNote": "業務上横領は、仕事で預かっている物を自分の物にする罪",
      "lawRange": "業務上横領は10年以下の懲役。罰金はない",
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
          "text": "品物は返され、買い取った店にも弁償された。",
          "direction": "lighter"
        },
        {
          "text": "この事件で懲戒免職になった。妻が、今後は自分が監督すると約束した。",
          "direction": "lighter"
        },
        {
          "text": "金庫の場所や、貴重品の保管のしかたをよく知る立場だった。",
          "direction": "heavier"
        }
      ],
      "answer": {
        "kind": "suspended",
        "months": 30,
        "probationYears": 4,
        "display": "懲役2年6月、執行猶予4年"
      },
      "prosecutorRequest": "懲役2年6月",
      "court": "和歌山地裁",
      "year": 2025,
      "instance": "一審",
      "reasonHeavier": [
        "刑務官の立場や知識を悪用した"
      ],
      "reasonLighter": [
        "品物が返され、弁償も済んだ",
        "罪を認めて反省している",
        "前科がなく、懲戒免職の処分も受けた"
      ],
      "source": {
        "type": "court",
        "url": "https://www.courts.go.jp/assets/hanrei/hanrei-pdf-94532.pdf"
      },
      "checks": {
        "facts": "ai",
        "human": null,
        "finality": null
      }
    },
    {
      "id": "04",
      "fileId": "conflict",
      "title": "長男を殺害した父",
      "headline": "父が、39歳の長男の首を絞めて殺害した。",
      "charge": "殺人",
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
          "text": "父は、長男からののしられ、暴力を受けていた。",
          "direction": "lighter"
        },
        {
          "text": "父は関係機関に相談し、長男を入院や通院もさせていた。犯行後は自首した。",
          "direction": "lighter"
        },
        {
          "text": "父には、はっきり殺すつもりがあった。怒りにまかせた面もあった。",
          "direction": "heavier"
        }
      ],
      "answer": {
        "kind": "suspended",
        "months": 36,
        "probationYears": 5,
        "display": "懲役3年、執行猶予5年"
      },
      "prosecutorRequest": "懲役7年",
      "court": "大阪地裁",
      "year": 2004,
      "instance": "一審",
      "reasonHeavier": [
        "はっきりした殺意があった",
        "怒りにかられた面もあった"
      ],
      "reasonLighter": [
        "長年、長男の面倒を見て相談や治療の努力をした",
        "自首し、一貫して認めて反省している",
        "遺族である家族が処罰を望んでいない"
      ],
      "source": {
        "type": "court",
        "url": "https://www.courts.go.jp/app/files/hanrei_jp/584/006584_hanrei.pdf"
      },
      "checks": {
        "facts": "ai",
        "human": null,
        "finality": null
      }
    },
    {
      "id": "05",
      "fileId": "conflict",
      "title": "ハンマーで殴った男",
      "headline": "76歳の男が、47歳の知人の頭をハンマーで2回殴り、全治約2週間のけがをさせた。",
      "charge": "傷害",
      "chargeNote": "人にけがをさせる罪。身を守るためにやむを得なかった場合は、正当防衛として無罪になる",
      "lawRange": "15年以下の懲役か、50万円以下の罰金",
      "ruler": {
        "fine": true,
        "suspended": true,
        "prisonMin": 12,
        "prisonMax": 180,
        "life": false,
        "death": false
      },
      "facts": [
        {
          "text": "男は直前に、この知人から殴られ、膝蹴りをされていた。男は、自分の身を守るためだったと主張した。",
          "direction": "lighter"
        },
        {
          "text": "男は身長約157cmで体重約51kg。知人は約180cmで約80kgだった。",
          "direction": "lighter"
        },
        {
          "text": "ハンマーで殴られた時、知人は背を向けてしゃがんでいた。",
          "direction": "notCounted",
          "courtNote": "知人がまだ攻撃するつもりだったとして、危険はなかったという検察の主張を認めなかった"
        }
      ],
      "answer": {
        "kind": "acquittal",
        "months": null,
        "probationYears": null,
        "display": "無罪"
      },
      "prosecutorRequest": "懲役1年6月",
      "court": "札幌地裁",
      "year": 2018,
      "instance": "一審",
      "reasonHeavier": [],
      "reasonLighter": [
        "知人がさらに攻撃する意思を示していた",
        "倉庫から逃げることは簡単ではなかった",
        "年齢と体格の差から、ハンマーを使ったことは行き過ぎとはいえない"
      ],
      "source": {
        "type": "court",
        "url": "https://www.courts.go.jp/assets/hanrei/hanrei-pdf-88247.pdf"
      },
      "checks": {
        "facts": "ai",
        "human": null,
        "finality": null
      }
    },
    {
      "id": "06",
      "fileId": "conflict",
      "title": "老人ホームの殺人",
      "headline": "老人ホームに入所する77歳の被告人が、同じ施設の入所者を刃物で刺して殺害した。",
      "charge": "殺人",
      "chargeNote": "殺意をもって人を死亡させる罪",
      "lawRange": "死刑、無期懲役、または年数を定めた懲役。下限と上限は、事件が2005年より前か後かで変わるため確認中",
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
      }
    },
    {
      "id": "07",
      "fileId": "care",
      "title": "次男を殺害した父",
      "headline": "父が、44歳の次男の首を絞めて殺害した。",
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
          "text": "次男には重い知的障害があり、父は長年介護してきた。施設や病院から十分な支援を得られず、追い詰められていた。",
          "direction": "lighter"
        },
        {
          "text": "父は、妻や弟に相談せず、引っ越し先で使える支援も調べていなかった。",
          "direction": "notCounted",
          "courtNote": "相談しなかったのは無理もない面があるとして、強く責めなかった"
        },
        {
          "text": "父は直後に、誰にも促されずに自首した。",
          "direction": "lighter"
        }
      ],
      "answer": {
        "kind": "suspended",
        "months": 36,
        "probationYears": 5,
        "display": "懲役3年、執行猶予5年"
      },
      "prosecutorRequest": "懲役5年",
      "court": "千葉地裁",
      "year": 2025,
      "instance": "一審",
      "reasonHeavier": [
        "人の命が奪われた結果はきわめて重い",
        "殺害という手段を選んだことは非難される"
      ],
      "reasonLighter": [
        "長年、献身的に介護してきた",
        "十分な支援を得られず追い詰められていた",
        "自首し、反省を深めている"
      ],
      "source": {
        "type": "court",
        "url": "https://www.courts.go.jp/app/files/hanrei_jp/979/093979_hanrei.pdf"
      },
      "checks": {
        "facts": "ai",
        "human": null,
        "finality": null
      }
    },
    {
      "id": "08",
      "fileId": "care",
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
        "display": "懲役2年6月"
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
      }
    },
    {
      "id": "09",
      "fileId": "care",
      "title": "承諾を得て長男を殺害した父",
      "headline": "82歳の父が、50歳の長男を、本人の承諾を得て殺害した。",
      "charge": "承諾殺人",
      "chargeNote": "本人の承諾を得て死亡させる罪。殺人より刑が軽い",
      "lawRange": "6か月以上7年以下の懲役か禁錮",
      "ruler": {
        "fine": false,
        "suspended": true,
        "prisonMin": 12,
        "prisonMax": 84,
        "life": false,
        "death": false
      },
      "facts": [
        {
          "text": "長男は日常のすべてに介助が必要だった。父は30年以上、長男を介護してきた。",
          "direction": "lighter"
        },
        {
          "text": "父自身も病気を抱え、限界を感じていた。親族は、刑を軽くするよう望んでいる。",
          "direction": "lighter"
        },
        {
          "text": "介護の負担を減らす方法があったのに、父は一人で抱え込んだ。",
          "direction": "heavier"
        }
      ],
      "answer": {
        "kind": "suspended",
        "months": 36,
        "probationYears": 4,
        "display": "懲役3年、執行猶予4年"
      },
      "prosecutorRequest": "懲役4年",
      "court": "大津地裁",
      "year": 2025,
      "instance": "一審",
      "reasonHeavier": [
        "承諾があっても、命を奪う行為は許されない",
        "負担を減らす選択肢があった"
      ],
      "reasonLighter": [
        "30年以上、献身的に介護してきた",
        "自分も高齢で病気を抱え、限界を感じていた",
        "親族が寛大な処罰を望んでいる"
      ],
      "source": {
        "type": "court",
        "url": "https://www.courts.go.jp/assets/hanrei/hanrei-pdf-93948.pdf"
      },
      "checks": {
        "facts": "ai",
        "human": null,
        "finality": null
      }
    },
    {
      "id": "10",
      "fileId": "danger",
      "title": "自転車の死亡事故",
      "headline": "大学生が、電動自転車で77歳の歩行者にぶつかり、死なせた。",
      "charge": "重過失致死",
      "chargeNote": "ひどい不注意で人を死亡させる罪",
      "lawRange": "5年以下の懲役か禁錮、または100万円以下の罰金",
      "ruler": {
        "fine": true,
        "suspended": true,
        "prisonMin": 12,
        "prisonMax": 60,
        "life": false,
        "death": false
      },
      "facts": [
        {
          "text": "ぶつかった時の速さは、時速約9キロだった。",
          "direction": "lighter"
        },
        {
          "text": "スマホと飲み物を持ち、イヤホンで音楽を聴きながら走っていた。",
          "direction": "heavier"
        },
        {
          "text": "現場は、自転車が通れない歩行者専用の道だった。",
          "direction": "heavier"
        }
      ],
      "answer": {
        "kind": "suspended",
        "months": 24,
        "probationYears": 4,
        "display": "禁錮2年、執行猶予4年"
      },
      "prosecutorRequest": "禁錮2年",
      "court": "横浜地裁川崎支部",
      "year": 2018,
      "instance": "一審",
      "reasonHeavier": [
        "人を死傷させるおそれの自覚がなく、過失は重大だった",
        "運転態度への反省がまだ深まっていない"
      ],
      "reasonLighter": [
        "速度は比較的遅かった",
        "家族の保険で弁償が見込まれる"
      ],
      "source": {
        "type": "news",
        "url": "https://www.kanaloco.jp/news/social/entry-35346.html"
      },
      "checks": {
        "facts": "ai",
        "human": null,
        "finality": null
      }
    },
    {
      "id": "11",
      "fileId": "danger",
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
      }
    },
    {
      "id": "12",
      "fileId": "danger",
      "title": "ドーナツと入所者の死",
      "headline": "准看護師が配ったドーナツを食べて、85歳の入所者が倒れ、その後亡くなった。",
      "charge": "業務上過失致死",
      "chargeNote": "仕事に必要な注意を怠って人を死亡させる罪",
      "lawRange": "5年以下の懲役か禁錮、または100万円以下の罰金",
      "ruler": {
        "fine": true,
        "suspended": true,
        "prisonMin": 12,
        "prisonMax": 60,
        "life": false,
        "death": false
      },
      "facts": [
        {
          "text": "この入所者のおやつは、形を変えることになっていた。准看護師は、配る時にそれを確認しなかった。",
          "direction": "notCounted",
          "courtNote": "刑法で罰するほどの注意不足ではないとした"
        },
        {
          "text": "おやつの変更は、日誌に書かれていなかった。",
          "direction": "lighter"
        },
        {
          "text": "ドーナツで窒息する危険性は低いとされた。",
          "direction": "lighter"
        }
      ],
      "answer": {
        "kind": "acquittal",
        "months": null,
        "probationYears": null,
        "display": "無罪（一審は罰金20万円）"
      },
      "prosecutorRequest": "不明",
      "court": "東京高裁",
      "year": 2020,
      "instance": "二審",
      "reasonHeavier": [],
      "reasonLighter": [
        "窒息の危険性が低く、差し迫った兆候もなかった",
        "食事は精神的な満足などにも役立ち、医療行為とは異なる"
      ],
      "source": {
        "type": "news",
        "url": "https://www.bengo4.com/c_1009/n_11529/",
        "hideLink": true
      },
      "checks": {
        "facts": "ai",
        "human": null,
        "finality": null
      }
    },
    {
      "id": "13",
      "fileId": "cornered",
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
      }
    },
    {
      "id": "14",
      "fileId": "cornered",
      "title": "患者を殺害した医師",
      "headline": "医師が、58歳の患者に薬を注射して殺害した。",
      "charge": "殺人",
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
          "text": "患者は余命わずかのがんだった。家族は「楽にしてやってほしい」と強く求めていた。",
          "direction": "lighter"
        },
        {
          "text": "患者本人が望むと示したことはなかった。意識も、痛みへの反応もなかった。",
          "direction": "heavier"
        },
        {
          "text": "この医師一人に負担が集中していた。事件後、勤め先の大学を懲戒解雇された。",
          "direction": "lighter"
        }
      ],
      "answer": {
        "kind": "suspended",
        "months": 24,
        "probationYears": 2,
        "display": "懲役2年、執行猶予2年"
      },
      "prosecutorRequest": "懲役3年",
      "court": "横浜地裁",
      "year": 1995,
      "instance": "一審",
      "reasonHeavier": [
        "余命がわずかでも、命を違法に絶ったことに変わりはない",
        "末期医療への信頼を損なうおそれがある"
      ],
      "reasonLighter": [
        "家族から強く求められていた",
        "医師一人に負担が集中していた",
        "懲戒解雇された",
        "家族は処罰を望んでいない"
      ],
      "source": {
        "type": "court",
        "url": "https://square.umin.ac.jp/endoflife/shiryo/pdf/shiryo03/04/312.pdf"
      },
      "checks": {
        "facts": "ai",
        "human": null,
        "finality": null
      }
    },
    {
      "id": "15",
      "fileId": "cornered",
      "title": "返済を求めた知人の殺害",
      "headline": "男が、お金を返すよう求めていた41歳の知人を殺害した。",
      "charge": "強盗殺人",
      "chargeNote": "お金や利益のために人を死亡させる罪。借金の返済を免れるための殺人も含まれる",
      "lawRange": "死刑か無期懲役だけ。事情によっては、年数を定めた懲役まで減らせる",
      "ruler": {
        "fine": false,
        "suspended": false,
        "prisonMin": 48,
        "prisonMax": 240,
        "life": true,
        "death": true
      },
      "facts": [
        {
          "text": "男が返すよう迫られていたのは1345万円だった。被害者の以前からの言動で、男は精神的に追い込まれていた。",
          "direction": "lighter"
        },
        {
          "text": "男は、前もって凶器と手袋を用意していた。",
          "direction": "heavier"
        },
        {
          "text": "男は犯行後に自首した。",
          "direction": "lighter"
        }
      ],
      "answer": {
        "kind": "life",
        "months": null,
        "probationYears": null,
        "display": "無期懲役"
      },
      "prosecutorRequest": "無期懲役",
      "court": "不明",
      "year": null,
      "instance": "一審",
      "reasonHeavier": [
        "計画的で、やり方が執拗で残忍だった",
        "動機が自己中心的だった",
        "証拠を隠そうとした"
      ],
      "reasonLighter": [
        "被害者の言動に追い込まれた面があった",
        "自首した",
        "働いて生活してきた"
      ],
      "source": {
        "type": "court",
        "url": "https://www.courts.go.jp/assets/hanrei/hanrei-pdf-38176.pdf"
      },
      "checks": {
        "facts": "ai",
        "human": null,
        "finality": null
      }
    },
    {
      "id": "16",
      "fileId": "home",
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
        "display": "懲役5年6月"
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
      }
    },
    {
      "id": "17",
      "fileId": "parent",
      "title": "65歳の父の死亡",
      "headline": "被告人が、一緒に酒を飲んでいた65歳の父の顔を殴り、父は死亡した。",
      "charge": "傷害致死（起訴された罪）",
      "chargeNote": "人にけがをさせ、その結果死亡させる罪。殺すつもりがなかった場合",
      "lawRange": "傷害致死は3年以上20年以下の懲役。もっと軽い罪だけが認められると、罰金になることもある",
      "ruler": {
        "fine": true,
        "suspended": true,
        "prisonMin": 12,
        "prisonMax": 240,
        "life": false,
        "death": false
      },
      "facts": [
        {
          "text": "先に手を出したのは父だった。被告人を押し倒して首を押さえつけ、「殺すぞ」と言った。",
          "direction": "lighter"
        },
        {
          "text": "被告人は、模造刀を持ち出して振り回し、テレビや壁にたたきつけた。",
          "direction": "heavier"
        },
        {
          "text": "父が立ち上がってつかみかかり、被告人は父の体を強く押した。父は家具につまずいて転び、頭を壁に打った。",
          "direction": "lighter"
        }
      ],
      "answer": {
        "kind": "fine",
        "months": null,
        "probationYears": null,
        "display": "罰金10万円"
      },
      "prosecutorRequest": "懲役3年",
      "court": "鹿児島地裁",
      "year": 2014,
      "instance": "一審",
      "reasonHeavier": [
        "模造刀を振り回したあとに父を押した行為は、身を守るためとは言えず、暴行の罪になる"
      ],
      "reasonLighter": [
        "死亡の原因になった殴打は、身を守るための行為で、罪にならない",
        "父を押した行為は軽く、危険性も低い",
        "父の一方的な暴力から始まったけんかだった"
      ],
      "source": {
        "type": "court",
        "url": "https://www.courts.go.jp/assets/hanrei/hanrei-pdf-84263.pdf"
      },
      "checks": {
        "facts": "ai",
        "human": null,
        "finality": null
      }
    },
    {
      "id": "18",
      "fileId": "assault",
      "title": "78歳の知人の死亡",
      "headline": "被告人が、78歳の知人の顔を殴るなどし、知人は死亡した。",
      "charge": "傷害致死、傷害",
      "chargeNote": "人にけがをさせ、その結果死亡させる罪。殺すつもりがなかった場合",
      "lawRange": "傷害致死は3年以上20年以下の懲役。複数の罪をまとめて裁くと上限が上がる",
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
          "text": "知人は、深夜に被告人の家へ押しかけてきて怒鳴った。かまで被告人に切りかかった。",
          "direction": "lighter"
        },
        {
          "text": "かまが知人の手から離れたあとも、争いは続いた。知人は石垣に頭を打ち付け、鼻血がのどに詰まって死亡した。",
          "direction": "unknown"
        },
        {
          "text": "被告人は同じ夜、隣の家の女性の頭も殴り、腰を蹴ってけがをさせた。",
          "direction": "unknown"
        }
      ],
      "answer": {
        "kind": "acquittal",
        "months": null,
        "probationYears": null,
        "display": "無罪（一審は懲役4年。隣の女性へのけがは、懲役8月、執行猶予3年）"
      },
      "prosecutorRequest": "懲役8年",
      "court": "広島高裁",
      "year": 2009,
      "instance": "二審",
      "reasonHeavier": [],
      "reasonLighter": [
        "知人がかまで攻撃してきたので、身を守るための行為だった",
        "かまが離れたあとも、知人が攻撃を続けようとした可能性がある",
        "身を守る程度を超えていたとは証明されていない"
      ],
      "source": {
        "type": "court",
        "url": "https://www.courts.go.jp/assets/hanrei/hanrei-pdf-38037.pdf"
      },
      "checks": {
        "facts": "ai",
        "human": null,
        "finality": null
      }
    },
    {
      "id": "19",
      "fileId": "parent",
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
        "display": "懲役2年6月"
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
      }
    },
    {
      "id": "20",
      "fileId": "home",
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
      }
    },
    {
      "id": "21",
      "fileId": "attempt",
      "title": "82歳の知人への暴行",
      "headline": "被告人が、路上に倒れた82歳の知人の頭や胸を、安全靴で20回以上蹴った。",
      "charge": "殺人未遂（起訴された罪）",
      "chargeNote": "殺意をもって人を死亡させようとしたが、死亡しなかった場合の罪",
      "lawRange": "殺人未遂は、殺人と同じ幅から減らせる。殺意がなかったと判断されると、もっと軽い傷害罪になる",
      "ruler": {
        "fine": true,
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
        "display": "懲役1年6月"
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
      }
    },
    {
      "id": "22",
      "fileId": "attempt",
      "title": "高速道路のトラック",
      "headline": "トラック運転手が、33歳の男性を車の前にしがみつかせたまま、高速道路を約5.5キロ走った。",
      "charge": "殺人未遂",
      "chargeNote": "殺意をもって人を死亡させようとしたが、死亡しなかった場合の罪",
      "lawRange": "当時の殺人は、死刑、無期懲役、3年以上の懲役。未遂の場合は減らせる",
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
          "text": "被告人は「男性たちに襲われると思い、怖くて逃げた」と話した。",
          "direction": "notCounted",
          "courtNote": "男性たちは事故の原因を確かめようとしただけで、襲おうとしていないとした"
        },
        {
          "text": "速さは最高で時速約95キロだった。被告人は走りながら、ワイパーを動かした。",
          "direction": "heavier"
        },
        {
          "text": "男性にけがはなかった。被告人は130万円を払い、男性は被告人を許している。",
          "direction": "lighter"
        }
      ],
      "answer": {
        "kind": "suspended",
        "months": 36,
        "probationYears": 5,
        "display": "懲役3年、執行猶予5年"
      },
      "prosecutorRequest": "懲役4年",
      "court": "名古屋地裁豊橋支部",
      "year": 2003,
      "instance": "一審",
      "reasonHeavier": [
        "人をしがみつかせたまま走るのは、とても危険だった",
        "ワイパーを動かし、危険をさらに大きくした",
        "男性に落ち度はない",
        "言い訳が不合理だった"
      ],
      "reasonLighter": [
        "男性にけがはなかった",
        "130万円を払って示談し、許されている",
        "必ず殺そうと思っていたわけではない",
        "勤務先の社長が監督を約束している"
      ],
      "source": {
        "type": "court",
        "url": "https://www.courts.go.jp/assets/hanrei/hanrei-pdf-7639.pdf"
      },
      "checks": {
        "facts": "ai",
        "human": null,
        "finality": null
      }
    },
    {
      "id": "23",
      "fileId": "attempt",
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
        "display": "懲役5年6月"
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
      }
    },
    {
      "id": "24",
      "fileId": "robbery",
      "title": "コンビニ店長の殺害",
      "headline": "34歳の被告人が、コンビニの33歳の店長を、ナイフで刺して殺害した。",
      "charge": "強盗殺人",
      "chargeNote": "お金や物を奪う目的で、または捕まらないために人を死亡させる罪",
      "lawRange": "死刑か無期懲役だけ。事情によっては、年数を定めた懲役まで減らせる",
      "ruler": {
        "fine": false,
        "suspended": false,
        "prisonMin": 48,
        "prisonMax": 180,
        "life": true,
        "death": true
      },
      "facts": [
        {
          "text": "被告人は万引きを見つかった。前の事件の執行猶予中で、捕まれば刑務所に入ると考えて刺した。",
          "direction": "heavier"
        },
        {
          "text": "盗んだのはパンなど合計550円分だった。初めから店長を殺す計画ではなかった。",
          "direction": "lighter"
        },
        {
          "text": "被告人は、事件の3日後に自首した。",
          "direction": "lighter"
        }
      ],
      "answer": {
        "kind": "life",
        "months": null,
        "probationYears": null,
        "display": "無期懲役（一審は懲役15年。リンク先は一審の判決文）"
      },
      "prosecutorRequest": "無期懲役",
      "court": "東京高裁",
      "year": 2003,
      "instance": "二審",
      "reasonHeavier": [
        "一審は、自首したことを重く見すぎている",
        "刃物を前もって用意していた",
        "油断していた店長を、いきなり刺した",
        "人が亡くなり、結果が重大だった"
      ],
      "reasonLighter": [],
      "source": {
        "type": "court",
        "url": "https://www.courts.go.jp/assets/hanrei/hanrei-pdf-5732.pdf"
      },
      "checks": {
        "facts": "ai",
        "human": null,
        "finality": null
      }
    },
    {
      "id": "25",
      "fileId": "robbery",
      "title": "マンションの強盗殺人",
      "headline": "男が、マンションの部屋に入り、中にいた74歳の男性を包丁で刺して殺害した。",
      "charge": "住居侵入、強盗殺人",
      "chargeNote": "お金や物を奪う目的で、または捕まらないために人を死亡させる罪",
      "lawRange": "死刑か無期懲役だけ。事情によっては、年数を定めた懲役まで減らせる",
      "ruler": {
        "fine": false,
        "suspended": false,
        "prisonMin": 48,
        "prisonMax": 240,
        "life": true,
        "death": true
      },
      "facts": [
        {
          "text": "男は以前、2人の命を奪った罪で懲役20年の刑を受けていた。刑務所を出て、半年後の事件だった。",
          "direction": "heavier"
        },
        {
          "text": "部屋に入った時点で、人を殺すつもりだったとは言い切れない。",
          "direction": "lighter"
        },
        {
          "text": "男は刑務所を出たあと就職した。しかし前科の影響で仕事が続かず、投げやりになっていた。",
          "direction": "lighter"
        }
      ],
      "answer": {
        "kind": "life",
        "months": null,
        "probationYears": null,
        "display": "無期懲役（一審は死刑）"
      },
      "prosecutorRequest": "不明",
      "court": "最高裁",
      "year": 2015,
      "instance": "最高裁",
      "reasonHeavier": [
        "殺意が強く、結果もきわめて重大だった",
        "2人の命を奪った罪で服役したあと、半年でまた事件を起こした"
      ],
      "reasonLighter": [
        "前から計画した殺害とは言えない",
        "前科の事件と今回の事件は、関連が薄い",
        "一審は、前科を重く見すぎている"
      ],
      "source": {
        "type": "court",
        "url": "https://www.courts.go.jp/assets/hanrei/hanrei-pdf-84840.pdf"
      },
      "checks": {
        "facts": "ai",
        "human": null,
        "finality": null
      }
    },
    {
      "id": "26",
      "fileId": "robbery",
      "title": "87歳の知人の殺害",
      "headline": "被告人が、もう1人と一緒に87歳の知人を殺害し、通帳を奪った。",
      "charge": "強盗殺人など",
      "chargeNote": "お金や物を奪う目的で、または捕まらないために人を死亡させる罪",
      "lawRange": "死刑か無期懲役だけ。事情によっては、年数を定めた懲役まで減らせる",
      "ruler": {
        "fine": false,
        "suspended": false,
        "prisonMin": 48,
        "prisonMax": 240,
        "life": true,
        "death": true
      },
      "facts": [
        {
          "text": "被告人は、パチンコで作った借金の返済に困っていた。",
          "direction": "heavier"
        },
        {
          "text": "被告人は早くから罪を認め、反省していた。遺族に謝罪の手紙も送った。",
          "direction": "lighter"
        },
        {
          "text": "被告人は以前にも強盗殺人で無期懲役になり、仮釈放で外に出ている間の事件だった。",
          "direction": "heavier"
        }
      ],
      "answer": {
        "kind": "death",
        "months": null,
        "probationYears": null,
        "display": "死刑（一審は無期懲役）"
      },
      "prosecutorRequest": "死刑",
      "court": "広島高裁",
      "year": 2004,
      "instance": "二審",
      "reasonHeavier": [
        "遊ぶための借金が動機で、同情できる点がない",
        "無期懲役の仮釈放中に、よく似た事件を起こした",
        "計画から実行まで、中心になって動いた",
        "殺害の方法が残酷だった",
        "遺族の処罰感情が厳しい"
      ],
      "reasonLighter": [
        "前の服役中はまじめで、出所した当初は働いていた",
        "早くから罪を認め、反省している"
      ],
      "source": {
        "type": "court",
        "url": "https://www.courts.go.jp/assets/hanrei/hanrei-pdf-3761.pdf"
      },
      "checks": {
        "facts": "ai",
        "human": null,
        "finality": null
      }
    },
    {
      "id": "27",
      "fileId": "parent",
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
      }
    },
    {
      "id": "28",
      "fileId": "assault",
      "title": "父への暴行",
      "headline": "被告人が、78歳の父の胸を1回蹴って死なせた。",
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
          "text": "父は地震で被災し、被告人と2人で暮らすようになっていた。",
          "direction": "unknown"
        },
        {
          "text": "父がトイレの床を汚したことに腹を立てて蹴った。父の肋骨は8か所折れていた。",
          "direction": "heavier"
        },
        {
          "text": "被告人は119番に電話して、父を助けようとした。罪を認め、父を弔い続けたいと話している。",
          "direction": "lighter"
        }
      ],
      "answer": {
        "kind": "suspended",
        "months": 36,
        "probationYears": 5,
        "display": "懲役3年、執行猶予5年"
      },
      "prosecutorRequest": "懲役5年",
      "court": "千葉地裁",
      "year": 2025,
      "instance": "一審",
      "reasonHeavier": [
        "高齢の父の粗相を理由に暴行した",
        "肋骨が8か所折れるほど強く蹴った",
        "父が亡くなり、結果が重大だった"
      ],
      "reasonLighter": [
        "蹴ったのは1回で、頭などを狙っていない",
        "119番に電話するなど、助けようとした",
        "罪を認め、反省している",
        "前科がない"
      ],
      "source": {
        "type": "court",
        "url": "https://www.courts.go.jp/assets/hanrei/hanrei-pdf-94472.pdf"
      },
      "checks": {
        "facts": "ai",
        "human": null,
        "finality": null
      }
    },
    {
      "id": "29",
      "fileId": "assault",
      "title": "隣の家への騒音",
      "headline": "被告人が、隣の家に向けて約1年半、ラジオや目覚まし時計を大きな音で鳴らし続け、住人を病気にさせた。",
      "charge": "傷害",
      "chargeNote": "人にけがをさせたり、病気にさせたりする罪",
      "lawRange": "当時の傷害は、10年以下の懲役か、30万円以下の罰金など",
      "ruler": {
        "fine": true,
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
      }
    },
    {
      "id": "30",
      "fileId": "home",
      "title": "同居人の殺害",
      "headline": "被告人が、同居していた人を、包丁で何度も刺して殺害した。",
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
          "text": "刺された人は横になっていて、ほとんど抵抗していなかった。",
          "direction": "unknown"
        },
        {
          "text": "被告人は、前の日に店で酒を飲み始めてからの記憶が、まったくないと話した。",
          "direction": "unknown"
        },
        {
          "text": "殺す理由は見つからなかった。被告人は事件のあと、自分で警察に電話して、殺したことを話した。",
          "direction": "lighter"
        }
      ],
      "answer": {
        "kind": "acquittal",
        "months": null,
        "probationYears": null,
        "display": "無罪"
      },
      "prosecutorRequest": "懲役6年",
      "court": "札幌地裁",
      "year": 2018,
      "instance": "一審",
      "reasonHeavier": [],
      "reasonLighter": [
        "事件の時、善悪を判断したり、行動を抑えたりする力がなかった疑いがある",
        "酒などの影響で、一時的に強い精神の症状が出ていた可能性がある"
      ],
      "source": {
        "type": "court",
        "url": "https://www.courts.go.jp/assets/hanrei/hanrei-pdf-87866.pdf"
      },
      "checks": {
        "facts": "ai",
        "human": null,
        "finality": null
      }
    },
    {
      "id": "31",
      "fileId": "small",
      "title": "店での盗み",
      "headline": "被告人が、店で弁当など4点を盗み、2日後にもパンなど2点を盗んだ。合計1641円だった。",
      "charge": "常習累犯窃盗",
      "chargeNote": "盗みで何度も刑を受けた人が、くり返し盗む罪",
      "lawRange": "3年以上20年以下の懲役。事情によって減らせる",
      "ruler": {
        "fine": false,
        "suspended": true,
        "prisonMin": 18,
        "prisonMax": 240,
        "life": false,
        "death": false
      },
      "facts": [
        {
          "text": "被告人には、盗みの前科が6件あった。3回は、刑務所に入る刑を受けていた。",
          "direction": "heavier"
        },
        {
          "text": "被告人は約7万円を持っていた。「お金が惜しかった」と話した。",
          "direction": "heavier"
        },
        {
          "text": "被告人は認知症と精神の病気で、裁判官と検察官の違いも答えられなかった。",
          "direction": "lighter"
        }
      ],
      "answer": {
        "kind": "acquittal",
        "months": null,
        "probationYears": null,
        "display": "無罪"
      },
      "prosecutorRequest": "懲役3年",
      "court": "神戸地裁姫路支部",
      "year": 2021,
      "instance": "一審",
      "reasonHeavier": [],
      "reasonLighter": [
        "盗みたい気持ちを抑える力が、病気で失われていた疑いがある",
        "病気で、裁判で自分を守ることもできない状態だった"
      ],
      "source": {
        "type": "court",
        "url": "https://www.courts.go.jp/assets/hanrei/hanrei-pdf-90104.pdf"
      },
      "checks": {
        "facts": "ai",
        "human": null,
        "finality": null
      }
    },
    {
      "id": "32",
      "fileId": "small",
      "title": "伐採した木の焼却",
      "headline": "被告人が、自分の土地で切った木を、約600キロ燃やした。",
      "charge": "廃棄物処理法違反",
      "chargeNote": "ごみを決められた方法以外で燃やすなどした罪",
      "lawRange": "5年以下の懲役か、1000万円以下の罰金。両方の場合もある",
      "ruler": {
        "fine": true,
        "suspended": true,
        "prisonMin": 12,
        "prisonMax": 60,
        "life": false,
        "death": false
      },
      "facts": [
        {
          "text": "被告人は「マムシが出ると近所の人に言われ、急いで処分した」と話した。",
          "direction": "notCounted",
          "courtNote": "刑を軽くするほどの事情ではないとした"
        },
        {
          "text": "燃やした物にビニールなどはなかった。煙の被害が出た様子もなかった。",
          "direction": "lighter"
        },
        {
          "text": "木を1年ほど積んだままにしていた。処分の手間と費用を惜しんで燃やした。",
          "direction": "heavier"
        }
      ],
      "answer": {
        "kind": "fine",
        "months": null,
        "probationYears": null,
        "display": "罰金30万円（一審は懲役6月、執行猶予2年と、罰金30万円）"
      },
      "prosecutorRequest": "懲役10月と罰金50万円",
      "court": "広島高裁",
      "year": 2019,
      "instance": "二審",
      "reasonHeavier": [
        "処分の手間と費用を惜しんだ",
        "燃やした量が比較的多い",
        "反省が足りない"
      ],
      "reasonLighter": [
        "有害な物を燃やしていない",
        "家が少ない地域で、煙の被害が出た様子がない",
        "前科は古い罰金だけ",
        "罰金がふさわしい、比較的軽い事件だった"
      ],
      "source": {
        "type": "court",
        "url": "https://www.courts.go.jp/assets/hanrei/hanrei-pdf-88906.pdf"
      },
      "checks": {
        "facts": "ai",
        "human": null,
        "finality": null
      }
    },
    {
      "id": "33",
      "fileId": "small",
      "title": "古紙の持ち去り",
      "headline": "古紙回収の業者が、ごみ置き場から、新聞などの古紙を約35キロ持ち去った。",
      "charge": "市の条例違反",
      "chargeNote": "市が禁止したごみの持ち去りを続けた罪",
      "lawRange": "条例で決められる刑は、2年以下の懲役か、100万円以下の罰金などまで",
      "ruler": {
        "fine": true,
        "suspended": true,
        "prisonMin": 12,
        "prisonMax": 24,
        "life": false,
        "death": false
      },
      "facts": [
        {
          "text": "被告人は、父から継いだ古紙回収の仕事をしていた。集めた古紙は問屋に売っていた。",
          "direction": "unknown"
        },
        {
          "text": "被告人は「捨てられた物を集めても罪にならない」という主張をした。",
          "direction": "notCounted",
          "courtNote": "ごみの収集を守るための決まりは合理的で、罰することができるとした"
        },
        {
          "text": "市から何度も注意され、禁止の命令も受けていた。それでも持ち去りを続けた。",
          "direction": "unknown"
        }
      ],
      "answer": {
        "kind": "fine",
        "months": null,
        "probationYears": null,
        "display": "罰金10万円"
      },
      "prosecutorRequest": "不明",
      "court": "広島高裁",
      "year": 2008,
      "instance": "二審",
      "reasonHeavier": [
        "市の禁止命令を受けたあとも、持ち去りを続けた"
      ],
      "reasonLighter": [],
      "source": {
        "type": "court",
        "url": "https://www.courts.go.jp/assets/hanrei/hanrei-pdf-36547.pdf"
      },
      "checks": {
        "facts": "ai",
        "human": null,
        "finality": null
      }
    },
    {
      "id": "34",
      "fileId": "death",
      "title": "21歳の交際相手の死亡",
      "headline": "被告人が、21歳の交際相手の首を腕で絞めたあと、交際相手は死亡した。",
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
          "text": "被告人は「寝ていたら手をかまれて抜けなくなり、気を失わせようとして絞めた」と話した。",
          "direction": "lighter"
        },
        {
          "text": "手が抜けたあと、交際相手がまた暴れた。被告人はもう一度首を絞めた。",
          "direction": "unknown"
        },
        {
          "text": "交際相手の体から、危険な薬物が見つかった。死因について、医師の意見が分かれた。",
          "direction": "lighter"
        }
      ],
      "answer": {
        "kind": "acquittal",
        "months": null,
        "probationYears": null,
        "display": "無罪（一審は懲役9年）"
      },
      "prosecutorRequest": "不明",
      "court": "大阪高裁",
      "year": 2018,
      "instance": "二審",
      "reasonHeavier": [],
      "reasonLighter": [
        "首を絞めたことが死因だとは言い切れない",
        "薬物の影響で死亡した可能性がある",
        "手をかまれ、身を守るためにした行為だった"
      ],
      "source": {
        "type": "court",
        "url": "https://www.courts.go.jp/assets/hanrei/hanrei-pdf-88125.pdf"
      },
      "checks": {
        "facts": "ai",
        "human": null,
        "finality": null
      }
    },
    {
      "id": "35",
      "fileId": "death",
      "title": "76歳の男性の死亡",
      "headline": "64歳の被告人が、76歳の男性を殴って倒し、さらに腹を蹴り、男性は死亡した。",
      "charge": "傷害致死（起訴された罪）",
      "chargeNote": "人にけがをさせ、その結果死亡させる罪。殺すつもりがなかった場合",
      "lawRange": "傷害致死は3年以上20年以下の懲役。もっと軽い罪だけが認められることもある",
      "ruler": {
        "fine": true,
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
        "display": "懲役2年6月（一審は懲役3年6月）"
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
      }
    },
    {
      "id": "36",
      "fileId": "death",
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
        "display": "懲役2年6月（一審は無罪。1回目の二審は懲役3年）"
      },
      "prosecutorRequest": "不明",
      "court": "東京高裁",
      "year": null,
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
      }
    }
  ]
};
