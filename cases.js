/* 「あなたの判決」出題データ
   headline: 最初に見せる唯一の文。同情や非難につながる事情をここに書かない
   facts: 1つずつ見せる事情。direction は遊んでいる間、画面に出さない
     heavier=裁判所が刑を重くした / lighter=軽くした、または無罪の理由にした / notCounted=刑に反映しなかった（理由は courtNote）
     unknown=どちらに数えたか、出典の抜粋では分からない
   why: 判決画面に出す「この刑になった理由」。reasonHeavier と reasonLighter は照合用の控えで、画面には出さない
   ground: 無罪の理由の種類（正当防衛／心神喪失／証拠が足りない／罪に当たらない）
   requestSource: 求刑が判決文になく、ほかの資料で確かめた時の出典。実名が載っている記事が多いため、画面にリンクを出さない
   title: 記録などで使う短い呼び名
   ruler: その罪名で選べる刑の範囲。prisonMin・prisonMaxは月数
   checks.facts: "ai"=AIが出典の要約か抜粋と照合済み / "none"=未照合。human と finality は、人が確認したら日付を入れる
   source.hideLink: true=実名が載っているため、画面にリンクを出さない */
window.CASE_DATA = {
 "version": "2026-12-23-15",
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
   "id": "famous1",
   "title": "広く知られた事件（その1）",
   "death": true,
   "famous": true,
   "caseIds": [
    "39",
    "40",
    "41"
   ],
   "compare": [
    {
     "label": "一審の判決",
     "values": [
      "死刑",
      "罰金150万円",
      "無罪"
     ]
    },
    {
     "label": "裁判所の見方",
     "values": [
      "動機に同情できる点はない",
      "違法に使わせるつもりがあったとは言えない",
      "善意だったが、蹴ったのは行き過ぎだった"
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
   "id": "famous2",
   "title": "広く知られた事件（その2）",
   "death": true,
   "famous": true,
   "caseIds": [
    "42",
    "43",
    "44"
   ],
   "compare": [
    {
     "label": "争われたこと",
     "values": [
      "夫が人に頼んで撃たせたのか",
      "善悪を判断する力があったか",
      "不正なプログラムと言えるか"
     ]
    },
    {
     "label": "裁判所の見方",
     "values": [
      "確かに証明されたとは言えない",
      "判断する力はあった",
      "社会で許されないものとは言えない"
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
      "一審は懲役3年6か月、二審は懲役2年6か月",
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
   "id": "famous3",
   "title": "広く知られた事件（その3）",
   "death": true,
   "famous": true,
   "caseIds": [
    "45",
    "46",
    "47"
   ],
   "compare": [
    {
     "label": "争われたこと",
     "values": [
      "証拠は本物か",
      "親を殺害した時だけ刑を重くしてよいか",
      "暴行の内容と、反省しているか"
     ]
    },
    {
     "label": "裁判所の見方",
     "values": [
      "捜査機関が証拠を作った",
      "法律が憲法に違反している",
      "1人が亡くなった傷害致死の中で最も重い部類"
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
   "id": "people",
   "title": "家族や近所の人が殺害された事件",
   "death": true,
   "caseIds": [
    "48",
    "49",
    "50"
   ],
   "compare": [
    {
     "label": "一審の判決",
     "values": [
      "無罪",
      "死刑",
      "無罪"
     ]
    },
    {
     "label": "判断する力や、行動を抑える力についての裁判所の見方",
     "values": [
      "全くなかった疑いが残る",
      "かなり弱っていたが、少しは残っていた",
      "全くなかった"
     ]
    }
   ]
  },
  {
   "id": "youth",
   "title": "10代の少年が起こした事件",
   "death": true,
   "caseIds": [
    "57",
    "58",
    "59"
   ],
   "compare": [
    {
     "label": "事件の時の年齢",
     "values": [
      "18歳",
      "18歳",
      "16歳"
     ]
    },
    {
     "label": "少年だったことについての裁判所の見方",
     "values": [
      "考えに入れても、死刑を避ける理由にはならない",
      "それだけを理由に、刑を軽くすることはできない",
      "刑務所の中で、立ち直りを目指せる"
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
   "id": "children",
   "title": "幼い子どもが亡くなった事件",
   "death": true,
   "caseIds": [
    "51",
    "52",
    "53"
   ],
   "compare": [
    {
     "label": "亡くなった原因についての裁判所の見方",
     "values": [
      "頭を強くたたくなどの暴行",
      "病気だった可能性が残る",
      "激しい揺さぶり"
     ]
    },
    {
     "label": "一審の判決",
     "values": [
      "懲役15年",
      "懲役5年6か月",
      "懲役5年"
     ]
    }
   ]
  },
  {
   "id": "sexual",
   "title": "性犯罪の事件",
   "death": false,
   "caseIds": [
    "54",
    "55",
    "56"
   ],
   "compare": [
    {
     "label": "争われたこと",
     "values": [
      "抵抗できない状態だと分かっていたか",
      "男性がやったのか",
      "代表が中心になっていたか"
     ]
    },
    {
     "label": "裁判所の見方",
     "values": [
      "分かっていたことは明らか",
      "やったと言い切るには疑いが残る",
      "代表が中心だった"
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
    "38",
    "25",
    "26"
   ],
   "compare": [
    {
     "label": "裁判所によって変わった結論",
     "values": [
      "無期懲役が確定したあと、やり直しの裁判で無罪",
      "一審は死刑、二審は無期懲役",
      "一審は無期懲役、二審は死刑"
     ]
    },
    {
     "label": "争われたこと",
     "values": [
      "2人が犯人か",
      "死刑か、無期懲役か",
      "死刑か、無期懲役か"
     ]
    }
   ]
  },
  {
   "id": "danger",
   "title": "病院や道路などで人が亡くなった事件",
   "death": true,
   "caseIds": [
    "12",
    "11",
    "37"
   ],
   "compare": [
    {
     "label": "罪に問われた行い",
     "values": [
      "おやつの形の変更を確認しなかった",
      "酒と薬の影響がある状態で運転した",
      "人工呼吸器の管を外した"
     ]
    },
    {
     "label": "裁判所の見方",
     "values": [
      "窒息の危険性は低かった",
      "危険性が高く悪質",
      "殺害されたことを示す証拠がない"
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
   },
   "record": {
    "court": "福岡地方裁判所",
    "date": "2020-10-14",
    "number": "令和2年（わ）第327号"
   },
   "why": "家族のことでストレスがあったと話しましたが、同情できる動機とは認めませんでした。約2年間、巧妙な手口で繰り返し、9000万円以上が返されていないことを重く見ました。自宅を売って一部を返したことと、反省していることは、刑を軽くする方に考えました。"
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
   "why": "だまされて手を付けたとしても、同情できる動機ではないとしました。会計の責任者の立場を使い、7回にわたって2億5100万円を移したことを重く見ました。一方で、示談が成立し、園の法人が寛大な処分を求めたことも考えに入れ、求刑より軽い刑にしました。"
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
    "display": "懲役2年6か月、執行猶予4年"
   },
   "prosecutorRequest": "懲役2年6か月",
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
   },
   "record": {
    "court": "和歌山地方裁判所",
    "date": "2025-09-10",
    "number": "令和7年（わ）第191号"
   },
   "why": "刑務官の立場と知識を悪用したことは、刑を重くする事情だとしました。それでも、品物が返されて弁償も済み、罪を認めて反省し、懲戒免職も受けていることから、執行猶予を付けました。"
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
    "url": "https://www.courts.go.jp/assets/hanrei/hanrei-pdf-6584.pdf"
   },
   "checks": {
    "facts": "ai",
    "human": null,
    "finality": null
   },
   "record": {
    "court": "大阪地方裁判所",
    "date": "2004-12-01",
    "number": "平成16年（わ）第3696号"
   },
   "why": "殺意ははっきりしていて、怒りにかられた面もあったとしました。それでも、長男の面倒を長年見て、相談や治療の努力をしてきたこと、自首して反省していること、遺族である家族が処罰を望んでいないことから、執行猶予を付けました。"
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
   "prosecutorRequest": "懲役1年6か月",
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
   },
   "record": {
    "court": "札幌地方裁判所",
    "date": "2018-12-03",
    "number": "平成30年（わ）第198号"
   },
   "why": "知人は先に殴ってきて、さらに攻撃するつもりだったと認めました。年齢と体格の差が大きく、倉庫から逃げることも簡単ではなかったので、ハンマーを使ったことは行き過ぎとはいえないとしました。",
   "ground": "正当防衛"
  },
  {
   "id": "06",
   "fileId": "conflict",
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
   "why": "動機は短絡的で身勝手で、施設の人たちに与えた衝撃も大きいとしました。一方で、前から計画した犯行ではないこと、反省して謝罪していること、77歳で前科がないことも考えに入れ、求刑より軽い刑にしました。"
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
    "url": "https://www.courts.go.jp/assets/hanrei/hanrei-pdf-93979.pdf"
   },
   "checks": {
    "facts": "ai",
    "human": null,
    "finality": null
   },
   "record": {
    "court": "千葉地方裁判所",
    "date": "2025-03-12",
    "number": "令和6年（わ）第1204号"
   },
   "why": "人の命を奪った結果は、きわめて重いとしました。それでも、長年献身的に介護してきたこと、十分な支援を得られずに追い詰められていたこと、自首して反省を深めていることから、執行猶予を付けました。法律には、事情によって下限の5年より軽くできる決まりがあります。"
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
   "why": "夫が抵抗しても続けたほど殺意が強く、助けを求めるなどの方法も十分に探さなかったとしました。一方で、自分にもまひがあるなかで重い介護を担い、夫の認知症が急に悪化して追い詰められていたことを考えに入れました。そのため、下限の5年より軽い刑にしましたが、執行猶予は付けませんでした。"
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
   },
   "record": {
    "court": "大津地方裁判所",
    "date": "2025-03-10",
    "number": "令和6年（わ）第645号"
   },
   "why": "承諾があっても、命を奪うことは許されず、負担を減らす方法もあったとしました。それでも、30年以上献身的に介護してきたこと、父自身も高齢で病気を抱え、限界を感じていたこと、親族が寛大な処罰を望んでいることから、執行猶予を付けました。"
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
   },
   "record": {
    "court": "函館地方裁判所",
    "date": "2015-06-19",
    "number": "平成27年（わ）第16号"
   },
   "why": "酒と複数の薬の影響が強く、民家にぶつかったあとも運転を続けたことを重く見ました。遺族の処罰感情も、きわめて厳しいものでした。保険で賠償される見込みと、反省の態度は、刑を軽くする方に考えました。"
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
   "prosecutorRequest": "罰金20万円",
   "court": "東京高裁",
   "year": 2020,
   "instance": "二審",
   "reasonHeavier": [],
   "reasonLighter": [
    "窒息の危険性が低く、差し迫った兆候もなかった",
    "食事は精神的な満足などにも役立ち、医療行為とは異なる"
   ],
   "source": {
    "type": "court",
    "url": "https://www.courts.go.jp/assets/hanrei/hanrei-pdf-89653.pdf"
   },
   "checks": {
    "facts": "ai",
    "human": null,
    "finality": null
   },
   "record": {
    "court": "東京高等裁判所",
    "date": "2020-07-28",
    "number": "平成31年（う）第791号"
   },
   "requestSource": "https://healthnet.jp/wp-content/uploads/2019/11/8a7da42ba60c14793fb2f8385dc6d18d.pdf",
   "why": "ドーナツで窒息する危険性は低く、差し迫った兆候もなかったとしました。食事は精神的な満足などにも役立ち、医療行為とは異なるとも述べています。おやつの変更を確認しなかったことは、刑法で罰するほどの注意不足ではないとしました。",
   "ground": "罪に当たらない"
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
   },
   "record": {
    "court": "岐阜地方裁判所",
    "date": "2024-12-26",
    "number": "令和5年（わ）第390号"
   },
   "why": "断れば家族が危ないと思ったと主張しましたが、詐欺をやめて離れる機会や、警察に連絡する機会があったとしました。組織的な詐欺で欠かせない役割をし、服役を終えて約3年での犯行だったことを重く見ました。一方で、首謀者は別にいて、謝罪と弁償の申し出もありました。"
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
    "url": "https://square.umin.ac.jp/endoflife/shiryo/pdf/shiryo03/04/312.pdf",
    "host": "umin",
    "known": "東海大学安楽死事件"
   },
   "checks": {
    "facts": "ai",
    "human": null,
    "finality": null
   },
   "record": {
    "court": "横浜地方裁判所",
    "date": "1995-03-28",
    "number": "平成4年（わ）第1172号"
   },
   "why": "余命がわずかでも、命を違法に絶ったことに変わりはないとしました。それでも、家族から強く求められていたこと、医師一人に負担が集中していたこと、懲戒解雇されたこと、家族が処罰を望んでいないことを考えに入れました。そのため、下限の3年より軽い刑にして、執行猶予を付けました。"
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
   "court": "さいたま地裁",
   "year": 2009,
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
   },
   "record": {
    "court": "さいたま地方裁判所",
    "date": "2009-05-07",
    "number": "平成20年（わ）第1822号"
   },
   "why": "強盗殺人の刑は、法律で死刑か無期懲役に限られています。被害者の言動に追い込まれた面や、自首したことは認めました。それでも、計画的で、やり方が執拗で残忍だったとして、無期懲役より軽い刑にはしませんでした。"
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
   "why": "抵抗していない夫を突然刺し、同じ所を続けて4回刺した殺意の強さを重く見ました。一方で、約2年間、暴言や暴力を受けていて、動機に同情できる点があり、認知症の影響で行動を抑える力が弱まっていた可能性もあるとしました。この事情を考えに入れて、求刑より軽い刑にしました。"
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
   },
   "record": {
    "court": "鹿児島地方裁判所",
    "date": "2014-05-16",
    "number": "平成25年（わ）第206号"
   },
   "why": "死亡の原因になった殴打は、父の暴力から身を守るための行為で、罪にならないとしました。罪になったのは、模造刀を振り回したあとに、父を押した行為だけです。この行為は軽く、危険性も低いため、罰金にしました。"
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
    "display": "無罪（一審は懲役4年。隣の女性へのけがは、懲役8か月、執行猶予3年）"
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
   },
   "record": {
    "court": "広島高等裁判所",
    "date": "2009-06-25",
    "number": "平成21年（う）第17号"
   },
   "why": "知人は、かまで攻撃してきました。かまが離れたあとも、攻撃を続けようとした可能性があるとしました。身を守る程度を超えていたとは、証明されていないとしました。",
   "ground": "正当防衛"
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
   "why": "部下が先に殴り、その言動にもかなり問題があったとして、身を守るための行為が行き過ぎたものだと認めました。それでも、腹を膝で蹴るなど暴行が激しく、遺族への弁償も十分ではないとして、刑務所に入る刑にしました。"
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
   },
   "record": {
    "court": "さいたま地方裁判所",
    "date": "2003-02-06",
    "number": "平成13年（わ）第1790号"
   },
   "why": "嫌がらせがあっても、殺されてよい理由にはならないとしました。逃げる相手を追いかけて、何十か所も刺したことを重く見ました。一方で、事件の時、善悪を判断する力や行動を抑える力がかなり弱っていたと認めました。この場合は、法律で必ず刑を減らすことになっています。"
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
   "why": "殺意があったとは言い切れないとして、殺人未遂ではなく、傷害の罪にしました。抵抗しない高齢の人を何度も蹴ったことは命に関わる危険があり、暴行などの前科も多いとしました。20万円を払って謝罪したことも、考えに入れました。"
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
   },
   "record": {
    "court": "名古屋地方裁判所豊橋支部",
    "date": "2003-05-28",
    "number": "平成14年（わ）第361号"
   },
   "why": "人をしがみつかせたまま高速道路を走ったことは、とても危険だったとしました。襲われると思ったという話も、認めませんでした。それでも、男性にけがはなく、130万円を払って示談し、許されていることなどから、執行猶予を付けました。"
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
   "why": "計画的で、直前にも3回火をつけ、事件への関わりを隠すうそを話したとしました。寺の建物は全焼し、文化的な価値も失われました。一方で、1607万円が支払われ、前科がなく、おおむね罪を認めて反省していることから、求刑より軽い刑にしました。"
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
   "prosecutorRequest": "死刑",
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
    "url": "https://www.courts.go.jp/assets/hanrei/hanrei-pdf-84840.pdf",
    "known": "南青山強盗殺人事件"
   },
   "checks": {
    "facts": "ai",
    "human": null,
    "finality": null
   },
   "record": {
    "court": "最高裁判所",
    "date": "2015-02-03",
    "number": "平成25年（あ）第1127号"
   },
   "requestSource": "https://jiadep.org/Ino_Kazuo.html",
   "why": "男は、2人の命を奪った罪で服役したあと、半年で事件を起こしていました。一審は死刑にしましたが、最高裁は、前科を重く見すぎていると考えました。前科の事件と今回の事件は関連が薄く、前から計画した殺害とも言えないとして、二審の無期懲役を認めました。"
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
    "url": "https://www.courts.go.jp/assets/hanrei/hanrei-pdf-3761.pdf",
    "known": "福山市独居老婦人殺害事件"
   },
   "checks": {
    "facts": "ai",
    "human": null,
    "finality": null
   },
   "record": {
    "court": "広島高等裁判所",
    "date": "2004-04-23",
    "number": "平成12年（う）第20号"
   },
   "why": "無期懲役の仮釈放中に、よく似た事件を起こしたことを重く見ました。計画から実行まで中心になって動き、殺害の方法も残酷だったとしました。前の服役中はまじめだったこと、早くから罪を認めて反省していることも考えに入れたうえで、死刑を選びました。"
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
   },
   "record": {
    "court": "札幌地方裁判所",
    "date": "2024-03-15",
    "number": "令和5年（わ）第768号"
   },
   "why": "高齢の母を何度も蹴り、動機は身勝手で、同情できる点がないとしました。一方で、後悔していること、弟2人が処罰を望んでいないこと、母を気遣っていた面もあることから、求刑より軽い刑にしました。"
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
   },
   "record": {
    "court": "千葉地方裁判所",
    "date": "2025-09-04",
    "number": "令和6年（わ）第2149号"
   },
   "why": "父の粗相を理由に、肋骨が8か所折れるほど強く蹴り、死なせた結果は重大だとしました。それでも、蹴ったのは1回で、頭などを狙っておらず、119番に電話して助けようとしたこと、反省していて前科もないことから、執行猶予を付けました。"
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
   },
   "record": {
    "court": "奈良地方裁判所",
    "date": "2004-04-09",
    "number": "平成15年（わ）第570号"
   },
   "why": "嫌がらせが目的で、警察に警告されたあとも続け、反省の態度もないとしました。前科がないこと、家族が監督を約束していることなども考えに入れたうえで、刑務所に入る刑にしました。"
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
   },
   "record": {
    "court": "札幌地方裁判所",
    "date": "2018-06-19",
    "number": "平成29年（わ）第656号"
   },
   "after": "病気などのために、善悪を判断する力や、行動を抑える力が全くない状態を「心神喪失」といい、刑法は罰しないと決めています。人を死亡させた人が心神喪失で無罪になった時は、裁判所が、入院や通院の治療を命じるかどうかを決める仕組みがあります（医療観察法）。",
   "why": "酒などの影響で、一時的に強い精神の症状が出ていた可能性があるとしました。そのため、事件の時、善悪を判断する力や、行動を抑える力がなかった疑いがあるとしました。",
   "ground": "心神喪失"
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
   },
   "record": {
    "court": "神戸地方裁判所姫路支部",
    "date": "2021-02-24",
    "number": "令和元年（わ）第290号"
   },
   "why": "盗みたい気持ちを抑える力が、病気で失われていた疑いがあるとしました。裁判で自分を守ることもできない状態だったとも述べています。",
   "ground": "心神喪失"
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
    "display": "罰金30万円（一審は懲役6か月、執行猶予2年と、罰金30万円）"
   },
   "prosecutorRequest": "懲役10か月と罰金50万円",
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
   },
   "record": {
    "court": "広島高等裁判所",
    "date": "2019-07-25",
    "number": "平成31年（う）第75号"
   },
   "why": "一審は、懲役と罰金の両方にしました。二審は、罰金がふさわしい、比較的軽い事件だったと考えました。有害な物を燃やしておらず、家が少ない地域で、煙の被害が出た様子もないためです。処分の手間と費用を惜しんだことと、反省が足りないことも認めています。"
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
   },
   "record": {
    "court": "広島高等裁判所",
    "date": "2008-05-13",
    "number": "平成19年（う）第241号"
   },
   "why": "ごみの収集を守るための決まりは合理的で、罰することができるとしました。業者は、市の禁止命令を受けたあとも、持ち去りを続けていました。"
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
   },
   "record": {
    "court": "大阪高等裁判所",
    "date": "2018-10-31",
    "number": "平成29年（う）第642号"
   },
   "why": "首を絞めたことが死因だとは言い切れず、薬物の影響で死亡した可能性があるとしました。首を絞めたことも、手をかまれ、身を守るためにした行為だったと認めました。",
   "ground": "証拠が足りない"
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
   "why": "死因になった1回目の殴打は、身を守るための行為で、罪にならないとしました。罪になったのは、男性が倒れたあとの暴行だけです。男性が動けないと分かったうえで腹を蹴り、けがをさせたことは、身を守るためとは言えないとしました。"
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
   "why": "人が亡くなった結果はとても重く、経営者に落ち度はないとしました。一方で、病気の影響で、判断する力や行動を抑える力がかなり弱っていたと認めました。この場合は、法律で必ず刑を減らすことになっています。次の日に自首したことも、考えに入れました。"
  },
  {
   "id": "37",
   "fileId": "danger",
   "title": "入院患者の死亡",
   "headline": "看護助手が、入院中の72歳の患者の人工呼吸器の管を外し、殺害したとして、殺人の罪に問われた。",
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
     "text": "看護助手は、警察の取り調べで「管を外して殺した」と話した。",
     "direction": "notCounted",
     "courtNote": "自分の意思で話したものではない疑いがあるとして、証拠から外した"
    },
    {
     "text": "看護助手の話は、何度も変わった。弁護士と会ったあとは否認し、取り調べを受けると、また認めた。",
     "direction": "lighter"
    },
    {
     "text": "患者は、不整脈など、ほかの原因で亡くなった可能性があった。",
     "direction": "lighter"
    }
   ],
   "answer": {
    "kind": "acquittal",
    "months": null,
    "probationYears": null,
    "display": "無罪（やり直しの裁判。前の裁判では懲役12年が確定していた）"
   },
   "prosecutorRequest": "求刑なし",
   "court": "大津地裁",
   "year": 2020,
   "instance": "やり直しの裁判（再審）",
   "reasonHeavier": [],
   "reasonLighter": [
    "警察官が、弁護士への不信感をあおるなどして、話の内容を誘導した疑いがある",
    "病気など、ほかの原因で亡くなった可能性がある",
    "自白のほかに、殺害されたことを示す証拠がない"
   ],
   "source": {
    "type": "court",
    "url": "https://www.courts.go.jp/assets/hanrei/hanrei-pdf-89471.pdf",
    "known": "湖東記念病院事件"
   },
   "checks": {
    "facts": "ai",
    "human": null,
    "finality": null
   },
   "record": {
    "court": "大津地方裁判所",
    "date": "2020-03-31",
    "number": "平成24年（た）第3号"
   },
   "requestSource": "https://ja.wikipedia.org/wiki/湖東記念病院事件",
   "why": "患者は、病気など、ほかの原因で亡くなった可能性があるとしました。「管を外して殺した」という話は、警察官が誘導した疑いがあるとして、証拠から外しました。ほかに、殺害されたことを示す証拠はありませんでした。",
   "ground": "証拠が足りない"
  },
  {
   "id": "38",
   "fileId": "robbery",
   "title": "62歳の男性の殺害",
   "headline": "被告人2人が、一人暮らしの62歳の男性を殺害し、約10万円を奪ったとして、強盗殺人の罪に問われた。",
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
     "text": "2人は、取り調べで犯行を認めた。",
     "direction": "notCounted",
     "courtNote": "話が大きく変わり、2人の話も食い違うため、信用できるか疑わしいとした"
    },
    {
     "text": "事件の夜に2人を見た、という証言があった。",
     "direction": "notCounted",
     "courtNote": "証言が信用できるかに、重大な疑問があるとした"
    },
    {
     "text": "現場で見つかった指紋や毛髪に、2人のものとはっきり認められるものはなかった。",
     "direction": "lighter"
    }
   ],
   "answer": {
    "kind": "acquittal",
    "months": null,
    "probationYears": null,
    "display": "無罪（やり直しの裁判。前の裁判では無期懲役が確定していた。窃盗など別の罪は、懲役2年、執行猶予3年）"
   },
   "prosecutorRequest": "無期懲役",
   "court": "水戸地裁土浦支部",
   "year": 2011,
   "instance": "やり直しの裁判（再審）",
   "reasonHeavier": [],
   "reasonLighter": [
    "2人と事件を直接結びつける物の証拠がない",
    "自白は、殺害の方法や奪った物など、大事な点で大きく変わっている",
    "自白が、遺体や現場の様子と合わない"
   ],
   "source": {
    "type": "court",
    "url": "https://www.courts.go.jp/assets/hanrei/hanrei-pdf-93918.pdf",
    "known": "布川事件"
   },
   "checks": {
    "facts": "ai",
    "human": null,
    "finality": null
   },
   "record": {
    "court": "水戸地方裁判所土浦支部",
    "date": "2011-05-24",
    "number": "平成13年（た）第1号"
   },
   "requestSource": "https://www.jiji.com/jc/article?k=2024091400321&g=soc",
   "why": "2人と事件を直接結びつける、物の証拠がないとしました。自白は、殺害の方法や奪った物など、大事な点で大きく変わっていて、遺体や現場の様子とも合わないとしました。",
   "ground": "証拠が足りない"
  },
  {
   "id": "39",
   "fileId": "famous1",
   "title": "歩行者天国での無差別殺人",
   "headline": "男が、歩行者天国にトラックで突っ込み、さらに通行人をナイフで次々に刺した。7人が死亡し、10人がけがをした。",
   "charge": "殺人、殺人未遂など",
   "chargeNote": "殺意をもって人を死亡させる罪",
   "lawRange": "死刑、無期懲役、5年以上の懲役",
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
     "text": "男は派遣の仕事を転々とし、孤独を深めていた。ネットの掲示板などで、嫌がらせを受けたと思い込んでいた。",
     "direction": "notCounted",
     "courtNote": "動機やいきさつに、同情できる点は見いだせないとした"
    },
    {
     "text": "男は、事件の前から念入りに準備していた。",
     "direction": "heavier"
    },
    {
     "text": "男に前科はなかった。",
     "direction": "lighter"
    }
   ],
   "answer": {
    "kind": "death",
    "months": null,
    "probationYears": null,
    "display": "死刑"
   },
   "prosecutorRequest": "死刑",
   "court": "最高裁",
   "year": 2015,
   "instance": "最高裁",
   "reasonHeavier": [
    "見知らぬ7人の命を奪い、社会に大きな衝撃を与えた",
    "念入りに準備し、強い殺意があった",
    "遺族の処罰感情がきわめて厳しい"
   ],
   "reasonLighter": [
    "前科がない"
   ],
   "source": {
    "type": "court",
    "url": "https://www.courts.go.jp/assets/hanrei/hanrei-pdf-85010.pdf",
    "known": "秋葉原通り魔事件"
   },
   "checks": {
    "facts": "ai",
    "human": null,
    "finality": null
   },
   "record": {
    "court": "最高裁判所",
    "date": "2015-02-02",
    "number": "平成24年（あ）第1647号"
   },
   "requestSource": "https://ja.wikipedia.org/wiki/秋葉原通り魔事件",
   "why": "見知らぬ7人の命を奪い、念入りに準備した、強い殺意があったことを重く見ました。動機やいきさつに、同情できる点は見いだせないとしました。前科がないことなども考えに入れたうえで、死刑を認めました。"
  },
  {
   "id": "40",
   "fileId": "famous1",
   "title": "ファイル交換ソフトの公開",
   "headline": "被告人が、ファイルを交換するソフトを作り、ネットで公開した。別の2人が、そのソフトでゲームなどを無断で配った。",
   "charge": "著作権法違反の手助け（ほう助）",
   "chargeNote": "ほかの人が著作権を侵害するのを、手助けする罪",
   "lawRange": "当時の著作権法違反は、3年以下の懲役か300万円以下の罰金。手助けした人の刑は、それより軽くなる",
   "ruler": {
    "fine": true,
    "suspended": true,
    "prisonMin": 12,
    "prisonMax": 36,
    "life": false,
    "death": false
   },
   "facts": [
    {
     "text": "このソフトで流れていたファイルの約4割は、無断で配られた著作物だと見られていた。",
     "direction": "notCounted",
     "courtNote": "当時の使われ方を正確に示す証拠はないとした"
    },
    {
     "text": "被告人は、著作権を侵害する人がいることも、その人数が増えていることも知っていた。",
     "direction": "notCounted",
     "courtNote": "例外とは言えないほど多くの人が違法に使うと分かっていた、とまでは言えないとした"
    },
    {
     "text": "被告人は、違法なファイルをやり取りしないよう、ソフトを公開したページで注意していた。",
     "direction": "lighter"
    }
   ],
   "answer": {
    "kind": "acquittal",
    "months": null,
    "probationYears": null,
    "display": "無罪（一審は罰金150万円。最高裁でも、裁判官の1人は有罪だと反対した）"
   },
   "prosecutorRequest": "懲役1年",
   "court": "最高裁",
   "year": 2011,
   "instance": "最高裁",
   "reasonHeavier": [],
   "reasonLighter": [
    "特定の人が違法に使うと知りながら渡したわけではない",
    "違法に使わないよう、いつも注意していた",
    "関心の中心は、技術にあった"
   ],
   "source": {
    "type": "court",
    "url": "https://www.courts.go.jp/assets/hanrei/hanrei-pdf-81846.pdf",
    "known": "Winny事件"
   },
   "checks": {
    "facts": "ai",
    "human": null,
    "finality": null
   },
   "record": {
    "court": "最高裁判所",
    "date": "2011-12-19",
    "number": "平成21年（あ）第1900号"
   },
   "requestSource": "https://ja.wikipedia.org/wiki/Winny事件",
   "why": "著作権を侵害する人がいると知っていても、例外とは言えないほど多くの人が違法に使うと分かっていた、とまでは言えないとしました。被告人は、違法に使わないよう、いつも注意していました。",
   "ground": "罪に当たらない"
  },
  {
   "id": "41",
   "fileId": "famous1",
   "title": "空手の蹴りによる死亡",
   "headline": "空手三段の被告人が、夜の路上で、31歳の男性の顔を蹴った。男性は転倒し、8日後に死亡した。",
   "charge": "傷害致死",
   "chargeNote": "人にけがをさせ、その結果死亡させる罪。殺すつもりがなかった場合",
   "lawRange": "当時の傷害致死は、2年以上15年以下の懲役。事情によって減らせる",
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
     "text": "被告人は、男性が女性に暴力をふるっていると思い、助けに入った。実際は、男性は酔った女性をなだめていた。",
     "direction": "lighter"
    },
    {
     "text": "男性が両手を胸の前に上げたので、被告人は殴られると思って蹴った。男性は、身を守ろうとしていただけだった。",
     "direction": "lighter"
    },
    {
     "text": "被告人は身長約180センチ、体重80キロを超えていた。男性は約160センチ、約60キロで、何も持っていなかった。",
     "direction": "heavier"
    }
   ],
   "answer": {
    "kind": "suspended",
    "months": 18,
    "probationYears": 3,
    "display": "懲役1年6か月、執行猶予3年（一審は無罪。最高裁も、この二審の結論を認めた）"
   },
   "prosecutorRequest": "不明",
   "court": "東京高裁",
   "year": 1984,
   "instance": "二審",
   "reasonHeavier": [
    "31歳の男性の命が奪われた",
    "男性に落ち度はなかった",
    "声をかける、腕を払うなど、ほかの方法があった",
    "遺族への償いがされていない"
   ],
   "reasonLighter": [
    "善意から、女性を助けようとした",
    "外国から来て、日本の生活習慣をよく知らなかったことも、思い違いの一因だった",
    "前科がなく、まじめに暮らしていた"
   ],
   "source": {
    "type": "court",
    "url": "https://www.courts.go.jp/assets/hanrei/hanrei-pdf-20342.pdf",
    "known": "勘違い騎士道事件"
   },
   "checks": {
    "facts": "ai",
    "human": null,
    "finality": null
   },
   "record": {
    "court": "東京高等裁判所",
    "date": "1984-11-22",
    "number": "昭和59年（う）第445号"
   },
   "why": "善意から、女性を助けようとしたと認めました。ただ、声をかける、腕を払うなどの方法があったのに、顔を蹴ったのは行き過ぎだとして、有罪にしました。日本の生活習慣をよく知らず、思い違いをしたことなども考えに入れて、下限の2年より軽い刑にし、執行猶予を付けました。"
  },
  {
   "id": "42",
   "fileId": "famous2",
   "title": "旅先での妻の銃撃",
   "headline": "夫が、保険金を得るため、アメリカの路上で、人に妻を銃で撃たせて殺害したとして、殺人の罪に問われた。",
   "charge": "殺人など",
   "chargeNote": "殺意をもって人を死亡させる罪",
   "lawRange": "当時の殺人は、死刑、無期懲役、3年以上の懲役",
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
     "text": "夫は、事件の約3か月前にも、人に頼んで妻を殴らせていた。その時は、殺すつもりがあった。",
     "direction": "notCounted",
     "courtNote": "以前の事件をもとに、この事件も夫がさせたと決めるのは、大雑把すぎるとした"
    },
    {
     "text": "現場には白い車がいた。夫は「見ていない」と話したが、夫が撮った写真に、その車の一部が写っていた。",
     "direction": "notCounted",
     "courtNote": "うその疑いがあるとしたが、夫が撃たせたことの証明にはならないとした"
    },
    {
     "text": "だれが撃ったのかは、分からなかった。撃った人として一緒に裁判になった人は、無罪になった。",
     "direction": "lighter"
    }
   ],
   "answer": {
    "kind": "acquittal",
    "months": null,
    "probationYears": null,
    "display": "無罪（一審は無期懲役。別の保険金詐欺の罪は、懲役1年、執行猶予3年）"
   },
   "prosecutorRequest": "不明",
   "court": "東京高裁",
   "year": 1998,
   "instance": "二審",
   "reasonHeavier": [],
   "reasonLighter": [
    "夫がだれに頼んだのか、分からない",
    "頼んだことを示す電話や、会った証拠がほとんどない",
    "疑いを残さないほど、確かに証明されたとは言えない"
   ],
   "source": {
    "type": "court",
    "url": "https://www.courts.go.jp/assets/hanrei/hanrei-pdf-20153.pdf",
    "known": "ロス疑惑"
   },
   "checks": {
    "facts": "ai",
    "human": null,
    "finality": null
   },
   "record": {
    "court": "東京高等裁判所",
    "date": "1998-07-01",
    "number": "平成6年（う）第1200号"
   },
   "why": "夫がだれに頼んだのか分からず、頼んだことを示す電話や、会った証拠もほとんどないとしました。夫の話にうその疑いはあっても、疑いを残さないほど確かに証明されたとは言えないとしました。",
   "ground": "証拠が足りない"
  },
  {
   "id": "43",
   "fileId": "famous2",
   "title": "アニメ制作会社への放火",
   "headline": "41歳の男が、アニメ制作会社の建物にガソリンをまいて、火をつけた。36人が死亡し、32人がけがをした。",
   "charge": "殺人、殺人未遂、現住建造物等放火など",
   "chargeNote": "殺意をもって人を死亡させる罪",
   "lawRange": "死刑、無期懲役、5年以上の懲役",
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
     "text": "男は、自分の小説をこの会社に盗まれたと信じ込んでいた。病気による妄想だった。",
     "direction": "notCounted",
     "courtNote": "妄想は動機に影響したが、放火という方法を選んだことには、ほとんど影響しなかったとした"
    },
    {
     "text": "男は約8か月間、実行を思いとどまっていた。事件の直前にも、十数分迷っていた。",
     "direction": "heavier"
    },
    {
     "text": "男は子どものころ、父から虐待を受けていた。裁判では、遺族に謝った。",
     "direction": "notCounted",
     "courtNote": "虐待の影響は限られ、心から反省しているとも言えないとした"
    }
   ],
   "answer": {
    "kind": "death",
    "months": null,
    "probationYears": null,
    "display": "死刑（二審の前に、本人が控訴を取り下げた。弁護人は、取り下げは無効だと申し立てた）"
   },
   "prosecutorRequest": "死刑",
   "court": "京都地裁",
   "year": 2024,
   "instance": "一審",
   "reasonHeavier": [
    "36人の命を奪った",
    "計画的で、確実に大勢を殺害しようとした",
    "ガソリンを使った危険で残酷な方法だった",
    "遺族の処罰感情が厳しい",
    "善悪を判断し、思いとどまる力はあった"
   ],
   "reasonLighter": [
    "妄想が動機に影響した（影響は大きくないとした）"
   ],
   "source": {
    "type": "court",
    "url": "https://www.courts.go.jp/assets/hanrei/hanrei-pdf-93013.pdf",
    "known": "京都アニメーション放火殺人事件"
   },
   "checks": {
    "facts": "ai",
    "human": null,
    "finality": null
   },
   "record": {
    "court": "京都地方裁判所",
    "date": "2024-01-25",
    "number": "令和2年（わ）第1282号"
   },
   "why": "計画的で、ガソリンを使って確実に大勢を殺害しようとした、危険で残酷な事件だとしました。妄想は動機に影響しましたが、放火という方法を選んだことには、ほとんど影響しなかったとしました。善悪を判断し、思いとどまる力はあったとして、死刑を選びました。"
  },
  {
   "id": "44",
   "fileId": "famous2",
   "title": "サイトに置いたプログラム",
   "headline": "被告人が、自分のサイトを見た人のパソコンを、知らせずに仮想通貨をかせぐ作業に使うプログラムを置いた。",
   "charge": "不正指令電磁的記録保管",
   "chargeNote": "人のパソコンに意図しない動きをさせる、不正なプログラムを保管する罪",
   "lawRange": "2年以下の懲役か、30万円以下の罰金",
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
     "text": "サイトを見た人に、同意を求める画面も、説明もなかった。",
     "direction": "notCounted",
     "courtNote": "見た人の意図に反する動きだと認めたが、それだけで不正なプログラムとは言えないとした"
    },
    {
     "text": "パソコンの動きは少し遅くなり、電気も少し多く使った。見た人が気づくほどではなかった。",
     "direction": "lighter"
    },
    {
     "text": "パソコンへの影響は、サイトに出る広告と、大きくは変わらなかった。",
     "direction": "lighter"
    }
   ],
   "answer": {
    "kind": "acquittal",
    "months": null,
    "probationYears": null,
    "display": "無罪（一審は無罪、二審は罰金10万円）"
   },
   "prosecutorRequest": "罰金10万円",
   "court": "最高裁",
   "year": 2022,
   "instance": "最高裁",
   "reasonHeavier": [],
   "reasonLighter": [
    "広告を出すプログラムと比べて、影響に大きな差がない",
    "仮想通貨の信用を保つための仕組みで、社会で許されないものとは言えない"
   ],
   "source": {
    "type": "court",
    "url": "https://www.courts.go.jp/assets/hanrei/hanrei-pdf-90869.pdf",
    "known": "Coinhive（コインハイブ）事件"
   },
   "checks": {
    "facts": "ai",
    "human": null,
    "finality": null
   },
   "record": {
    "court": "最高裁判所",
    "date": "2022-01-20",
    "number": "令和2年（あ）第457号"
   },
   "requestSource": "https://www.bengo4.com/c_1009/n_9261/",
   "why": "見た人の意図に反する動きだとは認めました。ただ、パソコンへの影響は、広告を出すプログラムと大きな差がなく、社会で許されないものとは言えないとしました。",
   "ground": "罪に当たらない"
  },
  {
   "id": "45",
   "fileId": "famous3",
   "title": "一家4人の殺害",
   "headline": "会社役員の一家4人が殺害され、家に火がつけられた。従業員の男が、強盗殺人などの罪に問われた。",
   "charge": "強盗殺人、放火など",
   "chargeNote": "お金や物を奪う目的で、または捕まらないために人を死亡させる罪",
   "lawRange": "強盗殺人は、死刑か無期懲役だけ。事情によっては、年数を定めた懲役まで減らせる",
   "ruler": {
    "fine": false,
    "suspended": false,
    "prisonMin": 12,
    "prisonMax": 180,
    "life": true,
    "death": true
   },
   "facts": [
    {
     "text": "男は、取り調べで犯行を認めた。取り調べは、19日間、1日平均で約12時間続いていた。",
     "direction": "notCounted",
     "courtNote": "黙秘する権利を実質的に侵した取り調べだとして、証拠から外した"
    },
    {
     "text": "事件から1年以上あと、職場のみそタンクから、血の付いた服が5点見つかった。",
     "direction": "notCounted",
     "courtNote": "捜査機関が作った証拠だとした"
    },
    {
     "text": "服の血には、赤みが残っていた。1年以上みそに漬かった血は、赤みを失うという実験の結果があった。",
     "direction": "lighter"
    }
   ],
   "answer": {
    "kind": "acquittal",
    "months": null,
    "probationYears": null,
    "display": "無罪（やり直しの裁判。前の裁判では死刑が確定していた）"
   },
   "prosecutorRequest": "死刑",
   "court": "静岡地裁",
   "year": 2024,
   "instance": "やり直しの裁判（再審）",
   "reasonHeavier": [],
   "reasonLighter": [
    "自白の調書、5点の服、布の切れ端は、捜査機関が作ったもの",
    "服は、犯人が事件の時に着ていた物ではない",
    "男は当時つかまっていて、服をタンクに入れることは事実上できなかった"
   ],
   "source": {
    "type": "court",
    "url": "https://www.courts.go.jp/assets/hanrei/hanrei-pdf-93622.pdf",
    "known": "袴田事件"
   },
   "checks": {
    "facts": "ai",
    "human": null,
    "finality": null
   },
   "record": {
    "court": "静岡地方裁判所",
    "date": "2024-09-26",
    "number": "平成20年（た）第1号"
   },
   "requestSource": "https://www.jiji.com/jc/article?k=2024091400321&g=soc",
   "why": "自白の調書、血の付いた5点の服、布の切れ端は、捜査機関が作ったものだとしました。残った証拠では、男を犯人だとは認められないとしました。",
   "ground": "証拠が足りない"
  },
  {
   "id": "46",
   "fileId": "famous3",
   "title": "父の殺害",
   "headline": "娘が、父を殺害した。",
   "charge": "尊属殺人",
   "chargeNote": "自分の父母や祖父母などを殺害する罪。いまの法律にはない",
   "lawRange": "当時の尊属殺人は、死刑か無期懲役だけ。事情によって減らせる",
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
     "text": "娘は少女のころから、父に性的虐待を受けていた。10年以上、夫婦のような生活を強いられていた。",
     "direction": "lighter"
    },
    {
     "text": "娘に結婚の話が出ると、父は反対し、10日あまりにわたって脅しや虐待を続けた。",
     "direction": "lighter"
    },
    {
     "text": "当時の法律では、親を殺害した人の刑は、死刑か無期懲役しかなかった。",
     "direction": "notCounted",
     "courtNote": "親を殺害した時だけ刑を極端に重くする法律は、憲法に違反し、無効だとした"
    }
   ],
   "answer": {
    "kind": "suspended",
    "months": 30,
    "probationYears": 3,
    "display": "懲役2年6か月、執行猶予3年（親を殺害した人の刑を死刑か無期懲役に限る法律は、この判決で無効とされた）"
   },
   "prosecutorRequest": "不明",
   "court": "最高裁",
   "year": 1973,
   "instance": "最高裁（大法廷）",
   "reasonHeavier": [],
   "reasonLighter": [
    "長い間、悲惨な境遇に置かれていた",
    "その境遇から逃れようとして起こした事件だった",
    "事件の時、判断する力や行動を抑える力がかなり弱っていた",
    "すぐに自首し、同じことを繰り返すおそれもない"
   ],
   "source": {
    "type": "court",
    "url": "https://www.courts.go.jp/assets/hanrei/hanrei-pdf-51807.pdf",
    "known": "尊属殺重罰規定違憲判決",
    "listName": "1973年に最高裁の大法廷で判決が出た事件"
   },
   "checks": {
    "facts": "ai",
    "human": null,
    "finality": null
   },
   "record": {
    "court": "最高裁判所",
    "date": "1973-04-04",
    "number": "昭和45年（あ）第1310号"
   },
   "care": "hard",
   "why": "親を殺害した時だけ、刑を死刑か無期懲役に限る法律は、憲法に違反し、無効だとしました。そのうえで、長い間悲惨な境遇に置かれ、そこから逃れようとして起こした事件だったこと、すぐに自首したことなどから、執行猶予を付けました。"
  },
  {
   "id": "47",
   "fileId": "famous3",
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
    "known": "野田小4女児虐待事件"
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
   "why": "食事や眠りを奪う虐待を長く続け、児童相談所などの助けを遠ざけたことを重く見ました。責任を娘や妻に押し付けていて、本当に反省しているとは認めませんでした。1人が亡くなった傷害致死の中で、最も重い部類に入るとしました。"
  },
  {
   "id": "48",
   "fileId": "people",
   "title": "祖父母と近所の人の殺害",
   "headline": "男が、祖父母と近所の女性の3人を殺害し、母と別の女性にけがをさせた。",
   "charge": "殺人、殺人未遂など",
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
     "text": "男は、相手を「人の姿をしているが、心のない存在」だと信じていた。倒せば、ある女性と結婚できると信じていた。",
     "direction": "lighter"
    },
    {
     "text": "男は、母を襲う時にためらう様子を見せた。逮捕されたあとは、反省の言葉も話した。",
     "direction": "notCounted",
     "courtNote": "自分の思い込みを疑っていた証拠とまでは言えないとした"
    },
    {
     "text": "2人の医師が鑑定した。1人は病気に支配されていたとし、もう1人は思いとどまる力も少しは残っていたとした。",
     "direction": "unknown"
    }
   ],
   "answer": {
    "kind": "acquittal",
    "months": null,
    "probationYears": null,
    "display": "無罪（一審も無罪）"
   },
   "prosecutorRequest": "無期懲役",
   "court": "大阪高裁",
   "year": 2023,
   "instance": "二審",
   "reasonHeavier": [],
   "reasonLighter": [
    "相手が人だと分かっていなかった疑いがある",
    "善悪を判断する力が全くなかった疑いが残る",
    "疑いが残る時は、被告人に有利に判断しなければならない"
   ],
   "source": {
    "type": "court",
    "url": "https://www.courts.go.jp/assets/hanrei/hanrei-pdf-92456.pdf",
    "known": "神戸市北区5人殺傷事件",
    "show": true
   },
   "checks": {
    "facts": "ai",
    "human": null,
    "finality": null
   },
   "record": {
    "court": "大阪高等裁判所",
    "date": "2023-09-25",
    "number": "令和3年（う）第1284号"
   },
   "after": "病気などのために、善悪を判断する力や、行動を抑える力が全くない状態を「心神喪失」といい、刑法は罰しないと決めています。人を死亡させた人が心神喪失で無罪になった時は、裁判所が、入院や通院の治療を命じるかどうかを決める仕組みがあります（医療観察法）。",
   "requestSource": "https://ja.wikipedia.org/wiki/神戸市北区5人殺傷事件",
   "why": "相手が人だと分かっていなかった疑いがあり、善悪を判断する力が全くなかった疑いが残るとしました。疑いが残る時は、被告人に有利に判断しなければなりません。",
   "ground": "心神喪失"
  },
  {
   "id": "49",
   "fileId": "people",
   "title": "近所の5人の殺害",
   "headline": "男が、近所の2つの家の、合わせて5人を刃物で殺害した。",
   "charge": "殺人など",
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
     "text": "男は、近所の人たちが「工作員」で、電磁波で自分を攻撃していると信じていた。",
     "direction": "lighter"
    },
    {
     "text": "男は、自分の行いが法律に反すると分かっていた。",
     "direction": "heavier"
    },
    {
     "text": "一審と二審で、別の医師が鑑定した。二審の鑑定は、事件の時に病状が悪くなっていたとした。",
     "direction": "lighter"
    }
   ],
   "answer": {
    "kind": "life",
    "months": null,
    "probationYears": null,
    "display": "無期懲役（一審は死刑）"
   },
   "prosecutorRequest": "死刑",
   "court": "大阪高裁",
   "year": 2020,
   "instance": "二審",
   "reasonHeavier": [
    "5人の命を奪い、きわめて重大で悪質だった",
    "法律に反すると分かっていて、行動を抑える力も少しは残っていた"
   ],
   "reasonLighter": [
    "病気による妄想のため、行動を抑える力がかなり弱っていた"
   ],
   "source": {
    "type": "court",
    "url": "https://www.courts.go.jp/assets/hanrei/hanrei-pdf-89228.pdf",
    "known": "淡路島5人殺害事件",
    "show": true
   },
   "checks": {
    "facts": "ai",
    "human": null,
    "finality": null
   },
   "record": {
    "court": "大阪高等裁判所",
    "date": "2020-01-27",
    "number": "平成29年（う）第501号"
   },
   "requestSource": "https://www.kobe-np.co.jp/rentoku/jiken_sumoto/201703/0010026118.shtml",
   "why": "5人の命を奪った、きわめて重大で悪質な事件だとしました。一審は死刑でしたが、二審は、病気による妄想のため、行動を抑える力がかなり弱っていたと認めました。この場合は、法律で必ず刑を減らすことになっているため、無期懲役にしました。"
  },
  {
   "id": "50",
   "fileId": "people",
   "title": "家庭裁判所での殺害",
   "headline": "夫が、家庭裁判所の玄関で、離婚の話し合いをしていた31歳の妻を、ナイフで切りつけて殺害した。",
   "charge": "殺人など",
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
     "text": "夫は、ナイフや火炎瓶を前もって用意し、待ち伏せしていた。",
     "direction": "notCounted",
     "courtNote": "筋の通った行動に見えても、妄想の影響がなかったとは言えないとした"
    },
    {
     "text": "夫は、妻を殺さなければ、妻と子が拷問されて殺されると信じていた。",
     "direction": "lighter"
    },
    {
     "text": "1回目の鑑定は、病気の影響はほとんどないとした。2回目の鑑定は、病気に支配されていたとした。",
     "direction": "unknown"
    }
   ],
   "answer": {
    "kind": "acquittal",
    "months": null,
    "probationYears": null,
    "display": "無罪（一審も無罪）"
   },
   "prosecutorRequest": "懲役22年",
   "court": "東京高裁",
   "year": 2024,
   "instance": "二審",
   "reasonHeavier": [],
   "reasonLighter": [
    "妄想と幻聴に支配されて起こした事件だった",
    "2回目の鑑定は、十分に信用できる",
    "殺したいと思うほどの怒りや恨みは見当たらない"
   ],
   "source": {
    "type": "court",
    "url": "https://www.courts.go.jp/assets/hanrei/hanrei-pdf-93573.pdf"
   },
   "checks": {
    "facts": "ai",
    "human": null,
    "finality": null
   },
   "record": {
    "court": "東京高等裁判所",
    "date": "2024-10-22",
    "number": "令和5年（う）第1481号"
   },
   "after": "病気などのために、善悪を判断する力や、行動を抑える力が全くない状態を「心神喪失」といい、刑法は罰しないと決めています。人を死亡させた人が心神喪失で無罪になった時は、裁判所が、入院や通院の治療を命じるかどうかを決める仕組みがあります（医療観察法）。",
   "requestSource": "https://www.bengo4.com/c_1009/n_16814/",
   "why": "殺したいと思うほどの怒りや恨みは見当たらず、妄想と幻聴に支配されて起こした事件だとしました。ナイフを用意して待ち伏せしていても、妄想の影響がなかったとは言えないとしました。",
   "ground": "心神喪失"
  },
  {
   "id": "51",
   "fileId": "children",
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
   "why": "以前から暴行を繰り返し、1歳8か月の子の命を奪ったことは、重く見ました。ただ、一審と二審の懲役15年は、求刑の懲役10年を大きく超えていました。最高裁は、似た事件の刑より大幅に重くする具体的な理由が示されていないとして、刑を下げました。"
  },
  {
   "id": "52",
   "fileId": "children",
   "title": "生後2か月の孫の死亡",
   "headline": "66歳の祖母が、生後2か月の孫の頭に強い衝撃を与え、死なせたとして、傷害致死の罪に問われた。",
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
     "text": "孫には、強く揺さぶられた時に出るとされる、3つの症状があった。",
     "direction": "notCounted",
     "courtNote": "症状だけで機械的に決めると、事実を誤るおそれがあるとした"
    },
    {
     "text": "その時間に孫のそばにいたのは、祖母と、2歳の姉だけだった。",
     "direction": "notCounted",
     "courtNote": "残った人を犯人とする決め方には、危うさがあるとした"
    },
    {
     "text": "祖母は身長146センチで、体重は約40キロだった。育児に疲れていた様子もなかった。",
     "direction": "lighter"
    }
   ],
   "answer": {
    "kind": "acquittal",
    "months": null,
    "probationYears": null,
    "display": "無罪（一審は懲役5年6か月）"
   },
   "prosecutorRequest": "懲役6年",
   "court": "大阪高裁",
   "year": 2019,
   "instance": "二審",
   "reasonHeavier": [],
   "reasonLighter": [
    "脳の静脈に血のかたまりができる病気が、原因だった可能性が残る",
    "祖母の体格で、それほど強く揺さぶることは考えにくい",
    "動機が見当たらない"
   ],
   "source": {
    "type": "court",
    "url": "https://www.courts.go.jp/assets/hanrei/hanrei-pdf-89029.pdf"
   },
   "checks": {
    "facts": "ai",
    "human": null,
    "finality": null
   },
   "record": {
    "court": "大阪高等裁判所",
    "date": "2019-10-25",
    "number": "平成29年（う）第1278号"
   },
   "care": "child",
   "requestSource": "https://gendai.media/articles/-/54698",
   "why": "孫の症状は、脳の静脈に血のかたまりができる病気が原因だった可能性が残るとしました。祖母の体格で、それほど強く揺さぶることは考えにくく、動機も見当たらないとしました。",
   "ground": "証拠が足りない"
  },
  {
   "id": "53",
   "fileId": "children",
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
   "why": "首もすわらない子を激しく揺さぶり、ほかの方法を真剣に考えなかったことを重く見ました。一方で、愛情をもって育児に関わり、繰り返し虐待していた事件とは違うこと、すぐに救命の手当てをしたことから、求刑より軽い刑にしました。"
  },
  {
   "id": "54",
   "fileId": "sexual",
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
   "why": "男は「抵抗できない状態だとは思わなかった」と話しました。女性が眠り込んでいるのを直接見ていたので、分かっていたことは明らかだとして、有罪を認めました。"
  },
  {
   "id": "55",
   "fileId": "sexual",
   "title": "電車の中の痴漢",
   "headline": "60歳の男性が、電車の中で女性に痴漢をしたとして、罪に問われた。",
   "charge": "強制わいせつ（当時の罪名）",
   "chargeNote": "暴行や脅しを使って、わいせつなことをする罪。いまは「不同意わいせつ」という罪になっている",
   "lawRange": "当時の強制わいせつは、6か月以上10年以下の懲役",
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
     "text": "女性は電車の中で、男性のネクタイをつかみ、痴漢をされたと訴えた。",
     "direction": "notCounted",
     "courtNote": "それまで避けようとしなかったことなどから、話が信用できるかに疑いが残るとした"
    },
    {
     "text": "男性は、最初からずっと「やっていない」と話していた。前科もなかった。",
     "direction": "lighter"
    },
    {
     "text": "男性がやったことを示す、物の証拠はなかった。",
     "direction": "lighter"
    }
   ],
   "answer": {
    "kind": "acquittal",
    "months": null,
    "probationYears": null,
    "display": "無罪（一審と二審は懲役1年10か月。最高裁でも、裁判官の2人は有罪だと反対した）"
   },
   "prosecutorRequest": "不明",
   "court": "最高裁",
   "year": 2009,
   "instance": "最高裁",
   "reasonHeavier": [],
   "reasonLighter": [
    "物の証拠がない事件では、特に慎重に判断する必要がある",
    "女性は一度電車を降りたあと、また男性のそばに乗っていて、不自然だった",
    "男性がやったと言い切るには、疑いが残る"
   ],
   "source": {
    "type": "court",
    "url": "https://www.courts.go.jp/assets/hanrei/hanrei-pdf-37531.pdf",
    "known": "防衛医大教授痴漢冤罪事件"
   },
   "checks": {
    "facts": "ai",
    "human": null,
    "finality": null
   },
   "record": {
    "court": "最高裁判所",
    "date": "2009-04-14",
    "number": "平成19年（あ）第1785号"
   },
   "care": "sexual",
   "why": "物の証拠がない事件では、特に慎重に判断する必要があるとしました。女性が一度電車を降りたあと、また男性のそばに乗ったことなどは不自然だとしました。そのため、男性がやったと言い切るには、疑いが残るとしました。",
   "ground": "証拠が足りない"
  },
  {
   "id": "56",
   "fileId": "sexual",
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
   "why": "代表が中心になって、組織的で計画的な犯行を繰り返したと認めました。被害が重大で、本当に反省しているかにも、重大な疑いがあるとしました。謝罪の言葉を述べたこと、前科がないことなども考えに入れて、求刑より1年短い刑にしました。"
  },
  {
   "id": "57",
   "fileId": "youth",
   "title": "女性と生後11か月の娘の殺害",
   "headline": "男が、18歳の時に、23歳の女性と、生後11か月の娘を殺害した。",
   "charge": "殺人、強姦致死など（当時の罪名）",
   "chargeNote": "殺意をもって人を死亡させる罪や、性的暴行をして人を死亡させる罪",
   "lawRange": "当時の殺人は、死刑、無期懲役、3年以上の懲役",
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
     "text": "男は事件の時、18歳になって30日だった。18歳未満なら、死刑にはできなかった。",
     "direction": "lighter"
    },
    {
     "text": "男は子どものころ、父の暴力を受けていた。中学生の時に、母を亡くした。",
     "direction": "lighter"
    },
    {
     "text": "男は、裁判が最高裁に進んだあと、「殺すつもりはなかった」と、それまでの話を変えた。",
     "direction": "heavier"
    }
   ],
   "answer": {
    "kind": "death",
    "months": null,
    "probationYears": null,
    "display": "死刑（一審と最初の二審は無期懲役。最後の最高裁でも、裁判官の1人は審理をやり直すべきだと反対した）"
   },
   "prosecutorRequest": "死刑",
   "court": "最高裁",
   "year": 2012,
   "instance": "最高裁（2回目）",
   "reasonHeavier": [
    "何の落ち度もない2人の命を奪った",
    "筋の通らない説明をしていて、本当に反省しているとは言えない",
    "遺族の処罰感情がきわめて厳しい",
    "社会に大きな衝撃を与えた"
   ],
   "reasonLighter": [
    "事件の時、少年だった",
    "初めから殺害を計画していたわけではない",
    "前科がなく、立ち直る可能性もないとは言えない",
    "遺族に、謝罪の手紙などを送った"
   ],
   "source": {
    "type": "court",
    "url": "https://www.courts.go.jp/assets/hanrei/hanrei-pdf-82012.pdf",
    "known": "光市母子殺害事件",
    "show": true
   },
   "checks": {
    "facts": "ai",
    "human": null,
    "finality": null
   },
   "record": {
    "court": "最高裁判所",
    "date": "2012-02-20",
    "number": "平成20年（あ）第1136号"
   },
   "care": "youth",
   "after": "罪を犯した時に18歳未満だった人に、死刑を科すことは、法律で禁じられています。少年法は、罪を犯した時に少年だった人の名前や顔写真を伝えることを、原則として禁じています。",
   "afterTitle": "少年に対する刑",
   "requestSource": "https://ja.wikipedia.org/wiki/光市母子殺害事件",
   "why": "何の落ち度もない2人の命を奪い、筋の通らない説明をしていて、本当に反省しているとは言えないとしました。少年だったこと、初めから殺害を計画していたわけではないことなども考えに入れましたが、死刑を避ける理由にはならないとしました。"
  },
  {
   "id": "58",
   "fileId": "youth",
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
   "why": "中心になって、むごい暴行と殺害を進めたことを重く見ました。少年だということだけを理由に、刑を軽くすることはできないとしました。まじめに働いた時期があったこと、両親が遺族に5000万円を差し出したことなども考えに入れたうえで、一審より重い刑にしました。"
  },
  {
   "id": "59",
   "fileId": "youth",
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
