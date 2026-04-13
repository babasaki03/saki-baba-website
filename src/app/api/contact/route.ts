import { NextRequest, NextResponse } from "next/server";

/* お問い合わせAPI: フォームデータを受け取り、保存する */
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    const { name, email, company, service, message } = body;

    // 必須項目チェック
    if (!name || !email || !service || !message) {
      return NextResponse.json(
        { error: "必須項目が入力されていません" },
        { status: 400 }
      );
    }

    // TODO: MongoDB接続後にデータを保存する
    // 現在はコンソールログで受付確認
    console.log("新規お問い合わせ:", {
      name,
      email,
      company,
      service,
      message,
      createdAt: new Date().toISOString(),
    });

    return NextResponse.json(
      { success: true, message: "お問い合わせを受け付けました" },
      { status: 200 }
    );
  } catch {
    return NextResponse.json(
      { error: "サーバーエラーが発生しました" },
      { status: 500 }
    );
  }
}
