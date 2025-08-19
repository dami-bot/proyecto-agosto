import prisma from  "@/app/libs/prisma";
import { NextResponse } from "next/server";

export function GET(){
    return NextResponse.json({ message: "Hello from the time API!" });
}