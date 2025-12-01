import bcrypt from "bcrypt";
import { NextApiRequest, NextApiResponse } from "next";
import prismadb from "@/lib/prismadb";

export default async function handler(
    req: NextApiRequest,
    res: NextApiResponse
) {
    if (req.method !== 'POST') {
        return res.status(405).end();
    }

    try {
        const { name, email, password } = req.body;

        // if (!name || !email || !password) {
        //     return res.status(400).json({ error: "Missing required fields" });
        // }
 
        const existingUser = await prismadb.user.findUnique({
            where: { email }
        });

        if (existingUser) {
            return res.status(422).json({ error: "User already exists" });
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const user = await prismadb.user.create({
            data: {
                name,
                email,
                hashedPassword,
                image: '',
                emailVerified: new Date(),
            },
        });
        
        return res.status(200).json(user);

    } catch (error) {
        console.log(error);
        return res.status(400).end();
    }

}