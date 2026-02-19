import { Button } from "@/components/ui/button";

export default function ContactPage() {
    return (
        <div className="container mx-auto max-w-xl py-12 md:py-24 px-6">
            <div className="space-y-2 mb-8 text-center">
                <h1 className="text-3xl font-bold tracking-tight">Contact Us</h1>
                <p className="text-muted-foreground">
                    ご質問・ご相談などお気軽にお問い合わせください。
                </p>
            </div>

            <div className="rounded-xl border bg-card p-6 shadow-sm">
                <form className="space-y-6">
                    <div className="space-y-2">
                        <label htmlFor="name" className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">
                            お名前
                        </label>
                        <input
                            type="text"
                            id="name"
                            className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                            placeholder="山田 太郎"
                            required
                        />
                    </div>
                    <div className="space-y-2">
                        <label htmlFor="email" className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">
                            メールアドレス
                        </label>
                        <input
                            type="email"
                            id="email"
                            className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                            placeholder="name@example.com"
                            required
                        />
                    </div>
                    <div className="space-y-2">
                        <label htmlFor="message" className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">
                            お問い合わせ内容
                        </label>
                        <textarea
                            id="message"
                            className="flex min-h-[120px] w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                            placeholder="お問い合わせ内容をご記入ください"
                            required
                        />
                    </div>
                    <Button type="submit" className="w-full" disabled>
                        送信する (Mockup)
                    </Button>
                    <p className="text-xs text-center text-muted-foreground pt-2">
                        ※現在はモックアップのため送信機能はありません。
                    </p>
                </form>
            </div>
        </div>
    );
}
