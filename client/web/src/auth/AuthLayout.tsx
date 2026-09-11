import type { ReactNode } from "react";

const greetings = ["Hola.", "Bonjour.", "こんにちは。", "Hej.", "Ciao."];

export function AuthLayout({ title, children }: { title: string, children: ReactNode }) {
    return (
        <div className="min-h-screen flex flex-col md:flex-row">
            {/**left */}
            <div className="">
                <div className="px-8 py-12 md:w-2/5 md:min-h-screen flex items-center">
                    <div className="space-y-1">
                        {greetings.map((greeting) => (
                        <p key={greeting} className="font-serif text-4xl md:text-5xl leading-tight">{greeting}</p>
                        ))}
                    </div>
                </div>
            </div>
            

            {/**right */}
            <div className="flex-1 flex items-center justify-center px-8 py-12">
                <div className="w-full max-w-sm">
                    <h1 className="font-serif text-3xl mb-8">{title}</h1>
                    {children}
                </div>
            </div>
        </div>
    );
}