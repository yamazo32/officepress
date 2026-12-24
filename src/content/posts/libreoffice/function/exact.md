---
title: 'EXACT｜２つの文字列が同一であるか検証'
slug: 'exact'
permalink: '/libreoffice/function/exact/'
pubDate: '2010-10-31T09:00:40+09:00'
updatedDate: '2021-10-17T18:36:01+09:00'
firstImage: '/images/uploads/calc/calc-exact-qes.jpg'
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
  title: 'EXACT｜２つの文字列が同一であるか検証【LibreOffice,OpenOffice】'
  keywords: 'EXACT,文字列を比較,calc,カルク,libreoffice,リブレオフィス,openoffice,オープンオフィス'
recommend: false
---

## 構文

### 2つの文字列が同じかどうかを検査する

#### EXACT(“文字列1“; “文字列2“)

- 文字列1：対象となるひとつめの文字列。
- 文字列2：対象となるもうひとつの文字列。

## 問題

![](/images/uploads/calc/calc-exact-qes.jpg)
<span>【[サンプルファイル](https://drive.google.com/file/d/0B2pV1rgqnqlsMS1EcE45RU5GNlE/view?usp=sharing&resourcekey=0-fE7BO23rzL8oEBb0ALjwdw)】</span>
<span class="text-danger" style="font-size: 8pt;">GoogleDreiveで表示されます。ダウンロードし、Calcで開いてください。</span>

2つの文字列を比較する。

## 回答

![](/images/uploads/calc/calc-exact-wzd.jpg)

1.  セル「D3」を選択状態にする。
2.  「挿入」-「関数」で関数ウィザードを表示させる。
3.  分類項目「テキスト」、関数「EXACT」を選択。
4.  文字列1には、比較したい文字列のあるセル<kbd>B3</kbd>と入力。
5.  文字列2には、比較したい文字列のあるセル<kbd>C3</kbd>と入力し「OK」。

## 結果

![](/images/uploads/calc/calc-exact-rlt.jpg)</span>
