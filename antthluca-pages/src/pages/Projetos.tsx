import { useEffect, useState } from "react"
import { CONFIG } from "../config"
import Badge from "../components/Badge"
import { ArrowUpRight, Cat, CloudUpload, Flame, Gamepad2, ShieldAlert, Square, SquareCheckBig } from "lucide-react"

interface ProjectData {
    title: string
    description: string
    category:
        "sistema"
        | "estudo"
        | "contribuição"
        | "game"
        | "mod"
    github?: string
    deploy?: string
}

export default function Projetos() {
    const [featuredProjs, setFeaturedProjs] = useState<ProjectData[]>([]);
    const [plannedProjs, setPlannedProjs] = useState<ProjectData[]>([]);
    const [loading, setLoading] = useState<boolean>(true);
    const [ currentTab, setCurrentTab ] = useState<"beta" | "versoes">("beta")

    useEffect(() => {
        document.title = `Projetos${CONFIG.APP_NAME}`
    }, [])

    useEffect(() => {
        fetch("/data/featured_projects.json")
            .then((response) => {
                if (!response.ok) {
                    throw new Error("Erro ao carregar JSON de projetos concluídos")
                }
                return response.json()
            })
            .then((data: ProjectData[]) => {
                setFeaturedProjs(data)
                setLoading(false)
            })
            .catch((error) => {
                console.error("Falha na busca:", error)
                setLoading(false)
            })
    }, [])

    useEffect(() => {
        fetch("/data/planned_projects.json")
            .then((response) => {
                if (!response.ok) {
                    throw new Error("Erro ao carregar JSON de projetos planejados")
                }
                return response.json()
            })
            .then((data: ProjectData[]) => {
                setPlannedProjs(data)
                setLoading(false)
            })
            .catch((error) => {
                console.error("Falha na busca:", error)
                setLoading(false)
            })
    }, [])

    if (loading) {
        return (<>
            <section className="relative pt-32 pb-20 px-6 max-w-6xl mx-auto overflow-hidden">
                <div className="mb-12 text-center md:text-left">
                    <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-space-tx">
                        Carregando <span className="text-gradient">projetos</span>...
                    </h2>
                </div>
            </section>
        </>)
    }

    return (<>
        {/* Title Section */}
        <section className="relative pt-32 pb-20 px-6 max-w-6xl mx-auto overflow-hidden">
            <div className="mb-12 text-center md:text-left">
                <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-space-tx">
                Projetos & <span className="text-gradient">Devlog</span>
                </h2>
                <p className="text-space-tx/60 mt-2 text-base max-w-xl">
                Do backend corporativo à programação de jogos e modificações. Aqui estão as ideias que movo e os sistemas que construo.
                </p>
            </div>
        </section>

        {/* Highlight Section */}
        <section className="relative pb-20 px-6 max-w-6xl mx-auto">
            <h4 className="text-xl font-bold text-brand-600 mb-4 flex items-center gap-2">
                DESENVOLVIMENTO DESTACADO
            </h4>
            <div className="glass-card p-6 md:p-8 relative overflow-hidden">

                {/* ================= CABEÇALHO DO PROJETO ================= */}
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                    <div className="flex items-start gap-4 w-full">
                        <img
                            src="/logo-celestia.png" 
                            alt="Celestia Logo" 
                            className="w-32 h-32 object-contain error:hidden"
                            onError={(e) => { e.currentTarget.style.display = 'none'; }}
                        />
                        <div className="flex-1 min-w-0">
                            <h3 className="text-2xl md:text-3xl font-bold text-space-tx tracking-tight">Celestia</h3>
                            <p className="text-sm text-space-tx/60 mt-1 border-b border-white/10 pb-2">Jogo 2D top-down de sobrevivência e gamedev independente desenvolvido em Godot Engine.</p>
                            <a 
                                href="celestia-pages"
                                className="flex items-center justify-center gap-2 px-4 py-2 mt-2 rounded-lg bg-white/5 border border-white/5 text-space-tx/80 hover:text-brand-400 hover:border-brand-500/30 transition-all text-sm"
                            >
                                <ArrowUpRight size={16} />
                                <span className="hidden sm:inline">Ver sobre o projeto</span>
                            </a>
                        </div>
                    </div>
                </div>

            </div>
        </section>

        {/* Featured Section */}
        <section className="relative pb-20 px-6 max-w-6xl mx-auto">
            <h4 className="text-xl font-bold text-brand-500 mb-4">Concluídos</h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {
                    featuredProjs.map(({ title, description, category, github, deploy }: ProjectData) => (
                        <div className="glass-card p-5 flex flex-col gap-3">
                            <h6 className="text-lg font-semibold text-brand-400 border-b border-white/10 pb-2">
                                {title}
                            </h6>
                            <p className="border-b border-white/10 pb-2">
                                <Badge
                                    content={<>
                                        <span className="capitalize">{category}</span>
                                    </>}
                                /><br />
                                {description}
                            </p>
                            {github && (
                                <a 
                                    href={github} 
                                    target="_blank" 
                                    rel="noreferrer"
                                    className="flex items-center justify-center md:justify-start gap-2 px-4 py-2 rounded-lg bg-white/5 border border-white/5 text-space-tx/80 hover:text-brand-400 hover:border-brand-500/30 transition-all text-sm"
                                >
                                    <Cat size={16} />
                                    <span className="hidden sm:inline">Ver no GitHub</span>
                                </a>
                            )}
                            {deploy && (
                                <a 
                                    href={deploy} 
                                    target="_blank" 
                                    rel="noreferrer"
                                    className="flex items-center justify-center md:justify-start gap-2 px-4 py-2 rounded-lg bg-white/5 border border-white/5 text-space-tx/80 hover:text-brand-400 hover:border-brand-500/30 transition-all text-sm"
                                >
                                    <CloudUpload size={16} />
                                    <span className="hidden sm:inline">Ver deploy</span>
                                </a>
                            )}
                        </div>
                    ))
                }
            </div>
        </section>

        {/* Planned Section */}
        <section className="relative pb-20 px-6 max-w-6xl mx-auto">
            <h4 className="text-xl font-bold text-brand-500 mb-4">Planejados</h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {
                    plannedProjs.map(({ title, description, category }: ProjectData) => (
                        <div className="glass-card p-5 flex flex-col gap-3">
                            <h6 className="text-lg font-semibold text-brand-400 border-b border-white/10 pb-2">
                                {title}
                            </h6>
                            <p className="border-b border-white/10 pb-2">
                                <Badge
                                    content={<>
                                        <span className="capitalize">{category}</span>
                                    </>}
                                /><br />
                                {description}
                            </p>
                        </div>
                    ))
                }
            </div>
        </section>
    </>)
}