---
title: 'TRIM｜スペースを削除（半角のみ）'
slug: 'trim'
permalink: '/libreoffice/function/trim/'
pubDate: '2011-01-10T09:00:58+09:00'
updatedDate: '2021-10-17T18:00:28+09:00'
firstImage: '/images/uploads/calc/calc-trim-qes.jpg'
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
  title: 'TRIM｜スペースを削除（半角のみ）【LibreOffice,OpenOffice】'
  keywords: 'TRIM,空白文字を削除,半角スペース,calc,カルク,libreoffice,リブレオフィス,openoffice,オープンオフィス'
recommend: false
---

## 構文

### 先頭のスペースを削除します

#### TRIM("テキスト")

- テキスト：先頭のスペースを削除する文字列

## 問題

![](/images/uploads/calc/calc-trim-qes.jpg)
<span>【[サンプルファイル](https://drive.google.com/file/d/0B2pV1rgqnqlsVFVDRHJobVVRbEk/view?usp=sharing&resourcekey=0-m7chM2tm0O_TG3p39twhVQ)】</span>
<span class="text-danger" style="font-size: 8pt;">GoogleDreiveで表示されます。ダウンロードし、Calcで開いてください。</span>

語頭の余分なスペースを削除する。

## 回答

![](/images/uploads/calc/calc-trim-wzd.jpg)

1.  セル「C3」を選択状態にする。
2.  「挿入」-「関数」で関数ウィザードを表示させる。
3.  分類項目「テキスト」、関数「TRIM」を選択。
4.  テキストには、削除したい語頭のスペースを含むデータのあるセル<kbd>B3</kbd>と入力。

## 結果

![](/images/uploads/calc/calc-trim-rlt.jpg)
<span class="text-danger">※削除されるスペースは半角のみ。</span>
