import { Roboto } from "next/font/google"

import "./globals.css"
import type { Metadata } from "next"
import { Provider } from "@/components/Provider";

const geistRoboto = Roboto({
    subsets: ["latin"],
    weight: ['300', '400', '500', '700']
});

export const metadata: Metadata = {
    title: "YouTube",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
    return (
        <html className={geistRoboto.className} suppressHydrationWarning>
            <body className="mx-[20px]">
                <Provider>
                    {children}
                </Provider>
            </body>
        </html>
    );
}
