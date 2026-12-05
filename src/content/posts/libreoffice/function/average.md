---
title: "AVERAGE｜数値の平均値"
slug: "average"
permalink: "/libreoffice/function/average/"
pubDate: "2010-10-05T08:00:34+09:00"
updatedDate: "2021-10-17T18:55:53+09:00"
firstImage: "/images/uploads/calc/calc-average-qes.jpg"
parentCategory:
  name: "LibreOffice"
  slug: "libreoffice"
childCategory:
  name: "カルク関数"
  slug: "function"
tags:
  - name: "統計｜calc"
    slug: "statistics-calc"
seo:
  title: "AVERAGE｜数値の平均値【LibreOffice,OpenOffice】"
  keywords: "AVERAGE,平均値,calc,カルク,libreoffice,リブレオフィス,openoffice,オープンオフィス"
recommend: 1
---

## 構文

### データの算術平均値を返します

#### AVERAGE(数値1; 数値2; …数値30)

-   数値1から数値30：算術平均値を求める30個までの引数。

## 問題

![](/images/uploads/calc/calc-average-qes.jpg)
<span>【[サンプルファイル](https://drive.google.com/file/d/0B2pV1rgqnqlsR1luQ0JzdEdhNHc/view?usp=sharing&resourcekey=0-bM0sgnMlaY3e1qXsbQQ9fw)】</span>
<span class="text-danger" style="font-size: 8pt;">GoogleDreiveで表示されます。ダウンロードし、Calcで開いてください。</span>

各科目の平均値を求める。

## 回答

  ![](/images/uploads/calc/calc-average-wzd.jpg)

1.  セル「D10」を選択状態にする。
2.  「挿入」-「関数」で関数ウィザードを表示させる。
3.  分類項目「統計」、関数「AVERAGE」を選択。
4.  数値1には、国語の点数のある範囲<kbd>D4:D8</kbd>を入力し「OK」。

## 結果

![](/images/uploads/calc/calc-average-rlt.jpg)
<span class="text-danger">※値の引数に指定したテキストはすべて無視されます。</span>

<span class="text-danger">テキスト値を 0 として解釈するには、[AVERAGEA](/libreoffice/function/averagea/) 関数を使用する。</span>
