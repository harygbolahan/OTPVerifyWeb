/**
 * AuthLayout - Responsive container for auth pages
 * Mobile: Full width (100%)
 * Desktop: Centered at 70% width
 */
export default function AuthLayout({ children }) {
    return (
        <div className="min-h-screen bg-[#fbf8ff] flex items-center justify-center py-20 px-6">
            <div className="w-full lg:max-w-[70%] lg:mx-auto flex justify-center items-center">
                {children}
            </div>
        </div>
    )
}
