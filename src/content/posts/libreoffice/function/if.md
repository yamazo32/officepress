---
title: "IF｜論理式に応じて値を返します"
slug: "if"
permalink: "/libreoffice/function/if/"
pubDate: "2010-11-08T09:00:16+09:00"
updatedDate: "2021-10-17T18:32:34+09:00"
firstImage: "/images/uploads/calc/calc-if-qes.jpg"
parentCategory:
  name: "LibreOffice"
  slug: "libreoffice"
childCategory:
  name: "カルク関数"
  slug: "function"
tags:
  - name: "論理｜Calc"
    slug: "logic-calc"
seo:
  title: "IF｜論理式に応じて値を返します【LibreOffice,OpenOffice】"
  keywords: "IF,条件判定,分岐,calc,カルク,libreoffice,リブレオフィス,openoffice,オープンオフィス"
recommend: 2
---

## 構文

### 論理式の結果に応じて、指定した値を返します

#### IF(論理式; TRUEの場合; FALSEの場合)

-   論理式：結果がTRUEまたはFALSEとなる値または式。
-   TRUEの場合：論理式の結果がTRUEのときに返す値。
-   FALSEの場合：論理式の結果がFALSEのときに返す値。

## 問題

![](/images/uploads/calc/calc-if-qes.jpg)
<span>【[サンプルファイル](https://drive.google.com/file/d/0B2pV1rgqnqlseF9YZlZaT0ZocHc/view?usp=sharing&resourcekey=0-34uizCpKkFtauFfElJVR_g)】</span>
<span class="text-danger" style="font-size: 8pt;">GoogleDreiveで表示されます。ダウンロードし、Calcで開いてください。</span>

合計点が400点以上の場合は「合格」、それ以外は「不合格」の判定をする。

## 回答

![](/images/uploads/calc/calc-if-wzd.jpg)

1.  セル「C11」を選択状態にする。
2.  「挿入」-「関数」で関数ウィザードを表示させる。
3.  分類項目「論理」、関数「IF」を選択。
4.  論理式には、400点以上なので<kbd>I4>=400</kbd>と入力。
5.  TRUEの場合には、<kbd>"合格"</kbd>と入力。
6.  FALSEの場合には、<kbd>"不合格"</kbd>と入力し「OK」。

## 結果

![](/images/uploads/calc/calc-if-rlt.jpg)
