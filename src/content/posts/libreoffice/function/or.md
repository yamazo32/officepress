---
title: 'OR｜ORの論理演算子'
slug: 'or'
permalink: '/libreoffice/function/or/'
pubDate: '2010-12-10T09:00:30+09:00'
updatedDate: '2021-10-17T18:18:16+09:00'
firstImage: '/images/uploads/calc/calc-or-qes.jpg'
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
  title: 'OR｜ORの論理演算子【LibreOffice,OpenOffice】'
  keywords: 'OR,複数条件判定,calc,カルク,libreoffice,リブレオフィス,openoffice,オープンオフィス'
recommend: false
---

## 構文

### いずれかの引数がTRUEのときTRUEを返します

#### OR(論理値1; 論理値2 …論理値30)

- 理論値：TRUEかFALSEかを調べる0～30までの条件。

## 問題

![](/images/uploads/calc/calc-or-qes.jpg)
<span>【[サンプルファイル](https://drive.google.com/file/d/0B2pV1rgqnqlsTFpiUzg5VU1hbU0/view?usp=sharing&resourcekey=0-eqeGJf60F9Jr_pY2-kjSnA)】</span>
<span class="text-danger" style="font-size: 8pt;">GoogleDreiveで表示されます。ダウンロードし、Calcで開いてください。</span>

ORによる値1と値2の判定結果を調べる。

## 回答

![](/images/uploads/calc/calc-or-wzd.jpg)

1.  セル「D3」を選択状態にする。
2.  「挿入」-「関数」で関数ウィザードを表示させる。
3.  分類項目「論理」、関数「IF」を選択。
4.  論理式1には、<kbd>B3="山"</kbd>と入力。
5.  論理式2には、<kbd>C3="川"</kbd>と入力し「OK」。

## 結果

![](/images/uploads/calc/calc-or-rlt.jpg)

ご覧のとおり、どちらかに「"山"」または「"川"」があれば場合はTrueを返し、そうでなければFalseを返します。
