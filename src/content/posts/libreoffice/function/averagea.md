---
title: 'AVERAGEA｜空白セル以外の値の平均値'
slug: 'averagea'
permalink: '/libreoffice/function/averagea/'
pubDate: '2010-10-06T08:00:15+09:00'
updatedDate: '2021-10-17T18:55:28+09:00'
firstImage: '/images/uploads/calc/calc-averagea-qes.jpg'
parentCategory:
  name: 'LibreOffice'
  slug: 'libreoffice'
childCategory:
  name: 'カルク関数'
  slug: 'function'
tags:
  - name: '統計｜calc'
    slug: 'statistics-calc'
seo:
  title: 'AVERAGEA｜空白セル以外の平均値【LibreOffice,OpenOffice】'
  keywords: 'AVERAGEA,平均値,calc,カルク,libreoffice,リブレオフィス,openoffice,オープンオフィス'
recommend: false
---

## 構文

### 空白セル以外のデータの算術平均値を返します

#### AVERAGEA(値1; 値2; … 値30)

- 数値1から数値30：算術平均値を求める30個までの引数。

## 問題

![](/images/uploads/calc/calc-averagea-qes.jpg)
<span>【[サンプルファイル](https://drive.google.com/file/d/0B2pV1rgqnqlsQTlsVUg2VnYyTms/view?usp=sharing&resourcekey=0-GbALn07RV-LbI-FmUMDdow)】</span>
<span class="text-danger" style="font-size: 8pt;">GoogleDreiveで表示されます。ダウンロードし、Calcで開いてください。</span>

各科目の平均値を求める。

## 回答

![](/images/uploads/calc/calc-averagea-wzd.jpg)

1.  セル「D10」を選択状態にする。
2.  「挿入」-「関数」で関数ウィザードを表示させる。
3.  分類項目「統計」、関数「AVERAGEA」を選択。
4.  数値1には、金額の一覧<kbd>D4:D8</kbd>を入力し「OK」。

## 結果

![](/images/uploads/calc/calc-averagea-rlt.jpg)
<span class="text-danger">※値の引数に指定したテキストはすべて 0 と解釈され、計算に使用されます。</span>

<span class="text-danger">テキスト値を無視するには、[AVERAGE](/libreoffice/function/average/) 関数を使用してください。</span>
