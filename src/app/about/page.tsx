export default function AboutPage() {
    return (
        <div className="container mx-auto max-w-4xl py-12 md:py-24 px-6">
            <div className="space-y-6 mb-16">
                <h1 className="text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl">About Us</h1>
                <p className="text-xl text-muted-foreground">
                    私たちはテクノロジーを通じて、世界をより良い場所にするための挑戦を続けています。
                </p>
            </div>

            <div className="grid gap-12 md:grid-cols-[200px_1fr]">
                <div className="font-bold text-lg">Mission</div>
                <div className="space-y-4 text-muted-foreground leading-relaxed">
                    <p>
                        革新的なアイデアと確かな技術力で、社会課題の解決に取り組みます。
                        常にユーザー目線で考え、期待を超える価値を提供し続けることが私たちの使命です。
                    </p>
                </div>

                <div className="font-bold text-lg">Company</div>
                <div className="rounded-lg border overflow-hidden">
                    <table className="w-full text-sm">
                        <tbody className="divide-y">
                            <tr className="bg-muted/50">
                                <th className="px-4 py-3 text-left font-medium w-32 md:w-48">会社名</th>
                                <td className="px-4 py-3">Corporate Inc.</td>
                            </tr>
                            <tr>
                                <th className="px-4 py-3 text-left font-medium">設立</th>
                                <td className="px-4 py-3">2020年1月1日</td>
                            </tr>
                            <tr className="bg-muted/50">
                                <th className="px-4 py-3 text-left font-medium">代表者</th>
                                <td className="px-4 py-3">野村 太郎</td>
                            </tr>
                            <tr>
                                <th className="px-4 py-3 text-left font-medium">所在地</th>
                                <td className="px-4 py-3">東京都渋谷区...</td>
                            </tr>
                            <tr className="bg-muted/50">
                                <th className="px-4 py-3 text-left font-medium">事業内容</th>
                                <td className="px-4 py-3">Webサービス開発、コンサルティング</td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}
