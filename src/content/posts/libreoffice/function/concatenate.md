---
title: 'CONCATENATE｜文字列を結合し1つにまとめる'
slug: 'concatenate'
permalink: '/libreoffice/function/concatenate/'
pubDate: '2010-10-13T09:00:14+09:00'
updatedDate: '2021-10-17T18:51:35+09:00'
firstImage: '/images/uploads/calc/calc-concatenate-qes.jpg'
parentCategory:
  name: 'LibreOffice'
  slug: 'libreoffice'
childCategory:
  name: 'カルク関数'
  slug: 'function'
tags:
  - name: '文字列｜calc'
    slug: 'string-calc'
seo:
  title: 'CONCATENATE｜文字列を結合し1つにまとめる【LibreOffice,OpenOffice】'
  keywords: 'CONCATENATE,文字列,結合,calc,カルク,libreoffice,リブレオフィス,openoffice,オープンオフィス'
recommend: false
---

## 構文

### 複数の文字列を 1 つのテキスト文字列に結合します

#### CONCATENATE(“文字列1“; …; “文字列30″)

- 文字列1から文字列30：結合する文字列。

## 問題

![](/images/uploads/calc/calc-concatenate-qes.jpg)
<span>【[サンプルファイル](https://drive.google.com/file/d/0B2pV1rgqnqlsN0ltNTRxUk5HVW8/view?usp=sharing&resourcekey=0-ISjO9RV2yQftlCgDai_LvA)】</span>
<span class="text-danger" style="font-size: 8pt;">GoogleDreiveで表示されます。ダウンロードし、Calcで開いてください。</span>

各文字列を結合し1つにまとめる。

## 回答

![](/images/uploads/calc/calc-concatenate-wzd.jpg)

1.  セル「E3」を選択状態にする。
2.  「挿入」-「関数」で関数ウィザードを表示させる。
3.  分類項目「テキスト」、関数「CONCATENATE」を選択。
4.  文字列1には、結合したい文字列のセル<kbd>B3</kbd>と入力。
5.  文字列2には、結合したい文字列のセル<kbd>C3</kbd>と入力。
6.  文字列3には、結合したい文字列のセル<kbd>D3</kbd>と入力し「OK」。

※引数を1つ1つ入力しましたが、文字列1に範囲<kbd>B3:D3</kbd>と入力しても同様の結果となります。

## 結果

![](/images/uploads/calc/calc-concatenate-rlt.jpg)</span>
