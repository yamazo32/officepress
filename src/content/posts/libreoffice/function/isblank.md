---
title: "ISBLANK｜参照セルが空白であるかを検証"
slug: "isblank"
permalink: "/libreoffice/function/isblank/"
pubDate: "2010-11-12T09:00:17+09:00"
updatedDate: "2021-10-17T18:31:04+09:00"
firstImage: "/images/uploads/calc/calc-isblank-qes.jpg"
parentCategory:
  name: "LibreOffice"
  slug: "libreoffice"
childCategory:
  name: "カルク関数"
  slug: "function"
tags:
  - name: "情報｜calc"
    slug: "information-calc"
seo:
  title: "ISBLANK｜参照セルが空白であるかを検証【LibreOffice,OpenOffice】"
  keywords: "ISBLANK,セルが空白,calc,カルク,libreoffice,リブレオフィス,openoffice,オープンオフィス"
recommend: 5
---

## 構文

### 値が空白セルを参照している場合、TRUEを返します

セルの内容が空の場合に TRUE を返します。この関数は、セルの内容が空であるかどうかを検査します。数式が入っているセルは空ではありません。エラーが発生すると、関数から論理値または数値が返されます。

#### ISBLANK(値)

-   値：検査の対象となる値。

## 問題

![](/images/uploads/calc/calc-isblank-qes.jpg)
<span>【[サンプルファイル](https://drive.google.com/file/d/0B2pV1rgqnqlsOEpwN3UxUENSTGs/view?usp=sharing&resourcekey=0-eOM2cgnppEqoH1Y9_uVVcg)】</span>
<span class="text-danger" style="font-size: 8pt;">GoogleDreiveで表示されます。ダウンロードし、Calcで開いてください。</span>

各セルに、値があるかどうかを調べる。(空白の場合、Trueを返す)

## 回答

![](/images/uploads/calc/calc-isblank-wzd.jpg)

1.  セル「C3」を選択状態にする。
2.  「挿入」-「関数」で関数ウィザードを表示させる。
3.  分類項目「情報」、関数「ISBLANK」を選択。
4.  値には、値の有無を調べるセル<kbd>B3</kbd>と入力し「OK」。

## 結果

![](/images/uploads/calc/calc-isblank-rlt.jpg)
<span class="text-danger">※通常、IF 関数と組み合わせて条件文で使用されます。</span>
