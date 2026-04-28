import { Outlet, useLocation, useNavigate } from 'react-router-dom'
import { Home, List, Bell, Target, User } from 'lucide-react'
import React from 'react'


export default function MainLayout() {
    const location = useLocation()
    const navigate = useNavigate()

    const navItems = [
        { path: '/dashboard', icon: Home, label: 'Home', isComponent: true },
       
    ]

    const isActive = (path) => location.pathname === path

    // Scroll to top on route change
    React.useEffect(() => {
        window.scrollTo({ top: 0, behavior: 'instant' })
    }, [location.pathname])

    return (
        <div className="bg-gray-50 font-sans min-h-screen">
            {/* Main Content - Mobile First with Desktop Scaling */}
            <div className="mx-auto w-full lg:w-[70%] lg:max-w-5xl">
                {/* Page Content */}
                <main>
                    <Outlet />
                </main>
            </div>

            {/* Bottom Navigation */}
            <nav className="fixed bottom-0 left-0 right-0 z-50 bg-white border-t border-gray-200 shadow-lg">
                <div className="mx-auto w-full lg:w-[70%] lg:max-w-5xl">
                    <div className="flex items-center justify-around h-16">
                        {navItems.map((item) => {
                            const active = isActive(item.path)
                            return (
                                <button
                                    key={item.path}
                                    onClick={() => navigate(item.path)}
                                    className="flex flex-col items-center justify-center flex-1 h-full gap-1 transition-colors"
                                >
                                    {item.isComponent ? (
                                        <item.icon
                                            className={`w-6 h-6 ${active ? 'text-purple-600' : 'text-gray-400'}`}
                                            strokeWidth={active ? 2.5 : 2}
                                        />
                                    ) : (
                                        <img
                                            src={item.icon}
                                            alt={item.label}
                                            className={`w-6 h-6 ${active ? 'brightness-0 saturate-100' : 'opacity-40'}`}
                                            style={active ? { filter: 'invert(35%) sepia(89%) saturate(2476%) hue-rotate(246deg) brightness(91%) contrast(91%)' } : {}}
                                        />
                                    )}
                                    <span
                                        className={`text-xs ${active ? 'text-purple-600 font-semibold' : 'text-gray-500'}`}
                                    >
                                        {item.label}
                                    </span>
                                </button>
                            )
                        })}
                    </div>
                </div>
            </nav>
        </div>
    )
}
