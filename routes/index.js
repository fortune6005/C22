
var express = require("express");
var router = express.Router();

// lib/prisma.jsからPrismaを読み込む
const prisma = require("../lib/prisma");

// reqはブラウザから届いたリクエスト、resはブラウザへの応答を扱う
router.get("/", async function (req, res, next) {
  try {
    // awaitでDBからの取得を待ち、結果の配列をpostsに入れる
    const posts = await prisma.post.findMany();

    // "index"はviews/index.ejsを指定する
    res.render("index", { posts: posts });
  } catch (error) {
    // エラーの詳細をサーバーのターミナルに表示する
    console.error(error);

    // ブラウザにはHTTPステータス500とメッセージを返す
    res.status(500).send("Error fetching data");
  }
});

// index.ejsの投稿フォームのaction="/posts"とmethod="POST"に対応する
router.post("/posts", async function (req, res, next) {
  try {
    // create()でPostテーブルに記事を1件追加し、保存が終わるまで待つ
    await prisma.post.create({
      // dataの左側はDBに保存する項目名、右側はフォームから届いた値
      data: {
        title: req.body.title,
        publishedOn: new Date(req.body.publishedOn),
        content: req.body.content,
      },
    });

    // ブラウザが改めてGET /を送り、上の一覧処理で保存後の記事を取得する
    res.redirect("/");
  } catch (error) {
    console.error(error);
    res.status(500).send("投稿の保存に失敗しました");
  }
});

// index.ejsの検索フォームのaction="/search"とmethod="POST"に対応する
router.post("/search", async function (req, res, next) {
  try {
    // キーワードの受け取り
    const keyword = req.body.keyword;

    // 一覧と同じfindMany()を使う
    const posts = await prisma.post.findMany({
      where: {
        // ORの中の条件に、どちらか一方でも当てはまれば記事を取得する
        OR: [
          { title: { contains: keyword } },
          { content: { contains: keyword } },
        ],
      },
    });

    // 条件に合った記事をpostsという名前でviews/search.ejsに渡す
    res.render("search", { posts: posts });
  } catch (error) {
    console.error(error);
    res.status(500).send("検索に失敗しました");
  }
});

// app.jsでこのルーターを読み込み、Expressに登録できるようにする
module.exports = router;
