---
title: 'PI()｜円周率の値を返す'
slug: 'pi'
permalink: '/libreoffice/function/pi/'
pubDate: '2010-12-12T09:00:33+09:00'
updatedDate: '2021-10-17T18:17:23+09:00'
firstImage: '/images/uploads/calc/calc-pi-qes.jpg'
parentCategory:
  name: 'LibreOffice'
  slug: 'libreoffice'
childCategory:
  name: 'カルク関数'
  slug: 'function'
tags:
  - name: '数学｜calc'
    slug: 'math-calc'
seo:
  title: 'PI（）｜円周率の値を返す【LibreOffice,OpenOffice】'
  keywords: 'PI(),3.14,calc,カルク,libreoffice,リブレオフィス,openoffice,オープンオフィス'
recommend: false
---

## 構文

### 円周率をΠ返します（3.14）

#### PI()

- PI は引数のない関数です。

## 問題

![](/images/uploads/calc/calc-pi-qes.jpg)
<span>【[サンプルファイル](https://drive.google.com/file/d/0B2pV1rgqnqlsZmVhYUo5b2J6TzA/view?usp=sharing&resourcekey=0-OPVurSyJ3ELNuJodTRyA5w)】</span>
<span class="text-danger" style="font-size: 8pt;">GoogleDreiveで表示されます。ダウンロードし、Calcで開いてください。</span>

各半径に対する円周の長さと円の面積を求める。

## 回答

![](/images/uploads/calc/calc-pi-wzd.jpg)

1.  セル「C3」を選択状態にする。
2.  「挿入」-「関数」で関数ウィザードを表示させる。
3.  分類項目「数学」、関数「PI()」を選択。
4.  円周の長さは、2πrなので、<kbd>2\*pi()\*B4</kbd>と入力し「OK」。
5.  円の面積は、πr2なので、<kbd>pi()\*(B4^2)</kbd>と入力し「OK」。

## 結果

![](/images/uploads/calc/calc-pi-rlt.jpg)
