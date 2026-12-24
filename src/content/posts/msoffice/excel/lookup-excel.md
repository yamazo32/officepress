---
title: 'LOOKUP｜範囲から値を検索します'
slug: 'lookup-excel'
permalink: '/msoffice/function-excel/lookup-excel/'
pubDate: '2015-07-27T09:00:00+09:00'
updatedDate: '2021-10-17T19:57:05+09:00'
firstImage: '/images/uploads/excel/excel-lookup-qes.jpg'
parentCategory:
  name: 'MicrosoftOffice'
  slug: 'msoffice'
childCategory:
  name: 'エクセル関数'
  slug: 'function-excel'
tags:
  - name: '検索・行列｜excel'
    slug: 'procession-excel'
seo:
  title: 'LOOKUP｜範囲から値を検索します【Excel】'
  keywords: 'LOOKUP,excel,microsoftoffice,エクセル,マイクロソフトオフィス'
recommend: false
---

## 構文

### 1行または1列のみのセル範囲、または配列に含まれる値を返します。

#### LOOKUP(検査値, 検査範囲, \[対応範囲\])

- 検査値：検索する値。数値、文字列、論理値、または値を参照する名前やセル参照を指定できます。
- 検索範囲：1行または1列のみの範囲を指定します。 文字列、数値、または論理値を指定できます。
- 対応範囲：1行または1列のみの範囲を指定します。 検査範囲と同じサイズであることが必要です。

## 問題

![](/images/uploads/excel/excel-lookup-qes.jpg)
<span>【[サンプルファイル](https://docs.google.com/spreadsheets/d/0B2pV1rgqnqlsVzI4bGlCUXM0blE/edit?usp=sharing&ouid=118216647618141366178&resourcekey=0-sAdVL_F-6kSahaBksabO-A&rtpof=true&sd=true)】</span>
<span class="text-danger" style="font-size: 8pt;">GoogleDreiveで表示されます。ダウンロードし、Excelで開いてください。</span>

商品管理表のIDに対する商品名と価格を求める。

## 回答

![](/images/uploads/excel/excel-lookup-wzd2.jpg)

1.  セル「C10」を選択状態にする。
2.  アドレスバー横の関数(fx)マークをクリック、又は「Shift」＋「F3」。
3.  関数の分類「検索/行列」、関数「LOOKUP」を選択し「OK」。
4.  検査値には、検索する値のあるセル<kbd>$B$10</kbd>と入力。
5.  検索範囲には、データのるセル範囲<kbd>$B$3:$I$7</kbd>と入力。
6.  対応範囲には、対応を返すセル範囲<kbd>C3:C7</kbd>と入力し「OK」。

※オートフィルを利用するため、検査値と検索範囲の部分は絶対参照としました。<br/>
<span class="text-danger">※絶対参照への変換は「F4」ボタン。</span>

## 結果

![](/images/uploads/excel/excel-lookup-rlt.jpg)
