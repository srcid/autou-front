import { AppForm } from "@/components/appform";

export function App() {
    return (
        <div className="min-h-screen w-full flex items-center justify-center bg-linear-to-br from-slate-50 to-slate-100 px-4 py-6">
            <div className="w-full max-w-3xl text-center animate-in fade-in slide-in-from-bottom-4 duration-500">
                <h1 className="text-3xl md:text-4xl font-semibold text-slate-800">
                    Classificador de Categorias
                </h1>
                <p className="mt-2 text-sm md:text-base text-slate-500">
                    Classificador de conteúdo produtivo
                </p>
                <div className="text-right mt-10 rounded-2xl border border-slate-200 bg-background p-6 shadow-sm animate-in slide-in-from-bottom-2 duration-500 flex flex-col gap-6">
                    <AppForm />
                    {/* <CategorizedList /> */}
                </div>
            </div>
        </div>
    )
}

export default App;