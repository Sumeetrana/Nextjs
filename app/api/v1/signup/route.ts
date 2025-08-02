import { PrismaClient } from "@prisma/client";
import { NextRequest, NextResponse } from "next/server";

const prismaClient = new PrismaClient();

export async function POST(req: NextRequest) {
  const response = await req.json();

  await prismaClient.user.create({
    data: {
      username: response.username,
      password: response.password,
    },
  });

  return NextResponse.json({
    message: "You have been signed up",
  });
}

export async function GET() {
  const user = await prismaClient.user.findFirst();

  return NextResponse.json({
    user,
  });
}
