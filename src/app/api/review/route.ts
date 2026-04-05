import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { name, rating, content } = body;

    if (!name || !content || !rating) {
      return NextResponse.json(
        { error: "الاسم والتقييم والمحتوى مطلوبين" },
        { status: 400 }
      );
    }

    // TODO: Save to database when PostgreSQL is connected
    // For now, log the review submission
    console.log("New review submission:", { name, rating, content });

    return NextResponse.json(
      { success: true, message: "تم استلام تقييمك بنجاح" },
      { status: 200 }
    );
  } catch {
    return NextResponse.json(
      { error: "حدث خطأ أثناء إرسال التقييم" },
      { status: 500 }
    );
  }
}
