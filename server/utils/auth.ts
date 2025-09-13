import { prismaAdapter } from "better-auth/adapters/prisma";
import { PrismaClient } from "@prisma/client";
import { emailOTP } from "better-auth/plugins";
import { betterAuth } from "better-auth";
import nodemailer from "nodemailer";

const client = new PrismaClient();

const transporter = nodemailer.createTransport({
  host: process.env.NUXT_EMAIL_HOST,
  port: 587,
  secure: false,
  auth: {
    user: process.env.NUXT_EMAIL_USER,
    pass: process.env.NUXT_EMAIL_PASS,
  },
});

export const auth = betterAuth({
  database: prismaAdapter(client, {
    provider: "sqlite",
  }),
  appName: "nuxt-app",
  plugins: [
    emailOTP({
      async sendVerificationOTP({ email, otp, type }, request) {
        try {
          await transporter.sendMail({
            from: `"${process.env.NUXT_EMAIL_FROM_NAME}" <${process.env.NUXT_EMAIL_FROM}>`,
            to: email,
            subject: `Your OTP for ${type}`,
            text: `Your OTP is: ${otp}`,
            html: `<b>Your OTP is: ${otp}</b>`,
          });
        } catch (error) {
          console.error("Error sending OTP email:", error);
        }
      },
    }),
  ],
});
