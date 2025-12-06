// import { NextResponse } from "next/server";

const fn = () => {
    return NextResponse.json(
        {
            message: 'hello',
            status: "success"
        }
    )
}

export const GET = () => {
    return NextResponse.json(
        {
            message: 'hello',
            status: "success"
        }
    )
}
