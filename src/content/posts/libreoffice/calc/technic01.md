---
title: "一段おきのボーダー背景(MODの応用編)"
slug: "technic01"
permalink: "/libreoffice/calc/technic01/"
pubDate: "2010-03-16T09:00:19+09:00"
updatedDate: "2017-03-11T23:24:21+09:00"
firstImage: "/images/uploads/calc-guide/technic01-1.jpg"
parentCategory:
  name: "LibreOffice"
  slug: "libreoffice"
childCategory:
  name: "カルク（calc）"
  slug: "calc"
tags:
  - name: "応用｜calc"
    slug: "technic-calc"
seo:
  keywords: "一段おきのボーダー背景,MOD,calc,libreoffice,カルク,リブレオフィス"
recommend: 2
---

<p>表を作成するときにボーダーにすると結構見やすいですよね～</p>

<p>MODを利用した一段おきのボーダー柄がExcelで出来るらしいので、Calcでもやってみよう！まず、下準備として「スタイルと書式設定」で新規セルスタイルを作成し、背景を指定する。</p>

### 実践！

<p>メニューバーから「書式」→「スタイルと書式設定」。下記の要領で進め下準備。</p>

![technic01-1](/images/uploads/calc-guide/technic01-1.jpg)

<p>ここから本題に入ります。<br>
一段おきに背景色を入れたいセル範囲「B2:F11」を選択し、<br>
｢書式｣→「条件付きの書式設定」を選択。</p>

![technic01-2](/images/uploads/calc-guide/technic01-2.jpg)

<p>↓　次へ</p>

![technic01-3](/images/uploads/calc-guide/technic01-3.jpg)

<p>↓　次へ</p>

![technic01-4](/images/uploads/calc-guide/technic01-4.jpg)

<p>数式の説明としては、ROW()が行数の取得、MOD（ROW（）,2）は行数を2で割ったあまりを求める。行数が偶数の場合MOD(ROW(),2)は0、行数が奇数の場合は1。 よって、条件付き書式設定で、MOD値が1のとき背景色をボーダー（グレー）にしろ！ということですかねぇ</p><p></p>
