---
title: 'NOT｜指定した論理値の逆を返します'
slug: 'not'
permalink: '/libreoffice/function/not/'
pubDate: '2010-12-07T09:00:54+09:00'
updatedDate: '2021-10-17T18:19:33+09:00'
firstImage: '/images/uploads/calc/calc-not-qes.jpg'
parentCategory:
  name: 'LibreOffice'
  slug: 'libreoffice'
childCategory:
  name: 'カルク関数'
  slug: 'function'
tags:
  - name: '論理｜Calc'
    slug: 'logic-calc'
seo:
  title: 'NOT｜指定した論理値の逆を返します【LibreOffice,OpenOffice】'
  keywords: 'NOT,複数条件判定,calc,カルク,libreoffice,リブレオフィス,openoffice,オープンオフィス'
recommend: false
---

## 構文

### 引数がTRUEのときFALSEを、FALSEのときTRUEを返します

#### NOT(論理値)

- 論理値：論理値あるいは結果がTRUEまたはFALSEになる論理式。

## 問題

![](/images/uploads/calc/calc-not-qes.jpg)
<span>【[サンプルファイル](https://drive.google.com/file/d/0B2pV1rgqnqlsOHI4X196SXZBdFU/view?usp=sharing&resourcekey=0-b_crnhrLwCgFRA3hWoC0CA)】</span>
<span class="text-danger" style="font-size: 8pt;">GoogleDreiveで表示されます。ダウンロードし、Calcで開いてください。</span>

NOTによる値1の判定結果を調べる。

## 回答

![](/images/uploads/calc/calc-not-wzd.jpg)

1.  セル「C3」を選択状態にする。
2.  「挿入」-「関数」で関数ウィザードを表示させる。
3.  分類項目「論理」、関数「IF」を選択。
4.  論理式には、<kbd>B3="山"</kbd>と入力し「OK」。

## 結果

![](/images/uploads/calc/calc-not-rlt.jpg)

ご覧のとおり、値1が"山"でなければTrueを返し、そうでなければFalseを返します。
