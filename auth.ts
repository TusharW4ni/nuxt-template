import { prismaAdapter } from "better-auth/adapters/prisma";
import { PrismaClient } from "./app/generated/prisma";
import { emailOTP } from "better-auth/plugins";
import { betterAuth } from "better-auth";

const client = new PrismaClient();

export const auth = betterAuth({
    database: prismaAdapter(client, {
        provider: "sqlite",
    }),
    appName: "nuxt-app",
    plugins: [
        emailOTP({
            async sendVerificationOTP({ email, otp, type }, request) {
                // Send email with OTP
            },
        }),
    ],
});
