import { Sun, Moon, Check } from 'lucide-react';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '../../../components/ui/Card';
import { ColorPaletteCard } from '../../../components/ui/ColorPaletteCard';
import { Logo } from '../../../components/Logo';
import { CharacterAvatar } from '../../../components/ui/CharacterAvatar';
import { useTheme } from '../../../contexts/ThemeContext';
import { useBrand, BRAND_CONFIGS, type Brand } from '../../../contexts/BrandContext';
import { useAuth } from '../../../contexts/AuthContext';

const BRAND_OPTIONS: Brand[] = ['birthhub360'];

export function Settings() {
    const { theme, toggleTheme } = useTheme();
    const { activeBrand, setActiveBrand } = useBrand();
    const { currentUser } = useAuth();

    return (
        <div className="flex-1 overflow-y-auto bg-transparent p-8">
            <div className="max-w-3xl mx-auto space-y-6">
                <div className="flex items-center gap-4 border-b border-line pb-6">
                    <CharacterAvatar character="sudo" size="lg" state="idle" />
                    <div>
                        <h1 className="text-3xl font-bold font-display text-[var(--color-title)]">Configurações & Governança Sudo</h1>
                        <p data-subtitle="true" className="text-[var(--color-subtitle)]">Tema do Design System Birth Hub 360°, identidade ativa e dados da sua conta.</p>
                    </div>
                </div>

                <Card>
                    <CardHeader>
                        <CardTitle>Aparência</CardTitle>
                        <CardDescription>Tema da interface, paleta ativa e identidade institucional.</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-5">
                        <div className="flex items-center justify-between gap-4 p-4 rounded-card border border-line bg-surface-2">
                            <div>
                                <p className="text-sm font-bold text-[var(--color-title)]">Tema</p>
                                <p data-subtitle="true" className="text-xs text-[var(--color-subtitle)] mt-0.5">
                                    {theme === 'dark' ? 'Escuro (#18303A / #264653)' : 'Claro (#F2E8D5 / #FBF6EA)'} — muda em toda a plataforma.
                                </p>
                            </div>
                            <button
                                type="button"
                                onClick={toggleTheme}
                                className="flex items-center gap-2 px-4 py-2 rounded-xl border border-line bg-surface text-[var(--color-title)] text-sm font-bold hover:bg-surface-2 transition-colors cursor-pointer"
                            >
                                {theme === 'dark' ? <Sun className="w-4 h-4 text-[var(--color-title)]" /> : <Moon className="w-4 h-4 text-[var(--color-subtitle)]" />}
                                Mudar para {theme === 'dark' ? 'claro' : 'escuro'}
                            </button>
                        </div>

                        <div>
                            <p className="text-sm font-bold text-[var(--color-title)] mb-2">Paleta oficial ativa</p>
                            <ColorPaletteCard label="264653 · 2A9D8F · E9C46A · F4A261 · E76F51" />
                        </div>

                        <div>
                            <p className="text-sm font-bold text-[var(--color-title)] mb-2">Marca ativa</p>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                                {BRAND_OPTIONS.map((brand) => {
                                    const info = BRAND_CONFIGS[brand];
                                    const isActive = activeBrand === brand || activeBrand === 'atlasgr' || activeBrand === 'totaltrac';
                                    return (
                                        <button
                                            key={brand}
                                            type="button"
                                            onClick={() => setActiveBrand(brand)}
                                            aria-pressed={isActive}
                                            className={`relative flex items-center gap-3 p-4 rounded-card border text-left transition-all cursor-pointer ${
                                                isActive
                                                    ? 'border-brand bg-surface-2'
                                                    : 'border-line bg-surface-2/70 hover:bg-surface-2'
                                            }`}
                                        >
                                            <Logo variant="symbol" className="h-8 w-8 shrink-0" />
                                            <div className="min-w-0">
                                                <p className="text-sm font-black text-[var(--color-title)] font-display">{info.name}</p>
                                                <p data-subtitle="true" className="text-xs text-[var(--color-subtitle)] truncate">{info.operatingSystemName}</p>
                                            </div>
                                            {isActive && (
                                                <Check className="w-4 h-4 text-brand ml-auto shrink-0" aria-hidden="true" />
                                            )}
                                        </button>
                                    );
                                })}
                            </div>
                        </div>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader>
                        <CardTitle>Perfil</CardTitle>
                        <CardDescription>Dados da conta autenticada — somente leitura.</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            <div>
                                <dt className="text-xs font-bold font-mono uppercase tracking-wide text-[var(--color-subtitle)]">Nome</dt>
                                <dd className="text-sm text-[var(--color-title)] mt-1">{currentUser?.name ?? '—'}</dd>
                            </div>
                            <div>
                                <dt className="text-xs font-bold font-mono uppercase tracking-wide text-[var(--color-subtitle)]">E-mail</dt>
                                <dd className="text-sm text-[var(--color-title)] mt-1 font-mono">{currentUser?.email ?? '—'}</dd>
                            </div>
                            <div>
                                <dt className="text-xs font-bold font-mono uppercase tracking-wide text-[var(--color-subtitle)]">Função</dt>
                                <dd className="text-sm text-[var(--color-title)] mt-1">{currentUser?.roleTitle ?? '—'}</dd>
                            </div>
                        </dl>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}
