---
title: 'SIN｜ラジアンで指定した角度の正弦値'
slug: 'sin'
permalink: '/libreoffice/function/sin/'
pubDate: '2010-12-29T09:00:44+09:00'
updatedDate: '2021-10-17T19:14:53+09:00'
firstImage: '/images/uploads/calc/calc-sin-qes.jpg'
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
  title: 'SIN｜ラジアンで指定した角度の正弦値【LibreOffice,OpenOffice】'
  keywords: 'SIN,指定した角度の正弦値,calc,カルク,libreoffice,リブレオフィス,openoffice,オープンオフィス'
recommend: false
---

## 構文

### 指定した角度（ラジアン）のサインを返します。

#### SIN(数値)

- 数値：角度をラジアンで指定します。

<span style="color: #dc3545;">※角度が度で表されている場合は、角度に PI()/180 を掛けるか、または RADIANS 関数を使用して角度をラジアンに変換します。</span>

## 問題

![](/images/uploads/calc/calc-sin-qes.jpg)
<span>【[サンプルファイル](https://drive.google.com/file/d/0B2pV1rgqnqlsQlZ5Qmh2c3FySVU/view?usp=sharing&resourcekey=0-4ptY5qptjkF1U07P7mXQZQ)】</span>
<span class="text-danger" style="font-size: 8pt;">GoogleDreiveで表示されます。ダウンロードし、Calcで開いてください。</span>

0°/30°/45°/60°/90°の正弦値を求める。（角度をラジアンに変換後）

## 回答

![](/images/uploads/calc/calc-sin-wzd.jpg)

1.  セル「D3」を選択状態にする。
2.  「挿入」-「関数」で関数ウィザードを表示させる。
3.  分類項目「数学」、関数「SIN」を選択。
4.  数値には、ラジアンで指定した角度があるセル<kbd>C3</kbd>を入力し「OK」。

## 結果

![](/images/uploads/calc/calc-sin-rlt.jpg)
