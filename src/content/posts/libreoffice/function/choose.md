---
title: 'CHOOSE｜リストの中から特定の値を取り出す'
slug: 'choose'
permalink: '/libreoffice/function/choose/'
pubDate: '2010-10-09T08:00:14+09:00'
updatedDate: '2021-10-17T18:54:09+09:00'
firstImage: '/images/uploads/calc/calc-choose-qes.jpg'
parentCategory:
  name: 'LibreOffice'
  slug: 'libreoffice'
childCategory:
  name: 'カルク関数'
  slug: 'function'
tags:
  - name: '表｜calc'
    slug: 'table-calc'
seo:
  title: 'CHOOSE｜リストの中から特定の値を取り出す【LibreOffice,OpenOffice】'
  keywords: 'CHOOSE,calc,カルク,libreoffice,リブレオフィス,openoffice,オープンオフィス'
recommend: false
---

## 構文

### インデックスを使って、引数リストの値（1～29）の中から特定の値をひとつ選択します

#### CHOOSE(インデックス; 値1; …; 値30)

- インデックス：選択した値（1~30のインデックス）。
- 値1;値2; …;値30：引数リストの項目で、インデックスで選択する値。

## 問題

![](/images/uploads/calc/calc-choose-qes.jpg)
<span>【[サンプルファイル](https://drive.google.com/file/d/0B2pV1rgqnqlsNEtTUFJxNXVTQkU/view?usp=sharing&resourcekey=0-qGS-rF6zoLSExtOkmmKSzA)】</span>
<span class="text-danger" style="font-size: 8pt;">GoogleDreiveで表示されます。ダウンロードし、Calcで開いてください。</span>

商品リストの4行目に対応する商品名を取り出す。

## 回答

![](/images/uploads/calc/calc-choose-wzd.jpg)

1.  セル「D9」を選択状態にする。
2.  「挿入」-「関数」で関数ウィザードを表示させる。
3.  分類項目「表計算」、関数「CHOOSE」を選択。
4.  インデックスには、求めたいインデックス番号のあるセル<kbd>B9</kbd>を選択。
5.  選択1には、1番目の商品のあるセル<kbd>C3</kbd>を選択。
6.  選択2には、2番目の商品のあるセル<kbd>C4</kbd>を選択。
7.  選択3には、3番目の商品のあるセル<kbd>C5</kbd>を選択。
8.  選択4には、4番目の商品のあるセル<kbd>C6</kbd>を選択。
9.  選択5には、5番目の商品のあるセル<kbd>C7</kbd>を選択し「OK」。

## 結果

![](/images/uploads/calc/calc-choose-rlt.jpg)</span>
