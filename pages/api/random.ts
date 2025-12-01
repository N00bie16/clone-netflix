import { NextApiRequest, NextApiResponse } from "next";

import prismadb from "@/lib/prismadb";
import serverAuth from "@/lib/serverAuth";

export default async function handler(
    req: NextApiRequest,
    res: NextApiResponse
) {
    if (req.method !== "GET") {
        return res.status(405).end();
    }

    try {
        await serverAuth(req, res);

        const randomMovie = await prismadb.movie.count();
        const randomIndex = Math.floor(Math.random() * randomMovie);

        const randomMovieData = await prismadb.movie.findMany({
            take: 1,
            skip: randomIndex,
        });

        return res.status(200).json(randomMovieData[0]);
    } catch (error) {
        console.log(error);
        return res.status(400).end();
    }
}