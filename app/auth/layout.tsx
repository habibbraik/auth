import { db } from "@/lib/db"

const AuthLayout = async({children} : { children: React.ReactNode }) => {
    // const user = await db.user.findMany({})
    return (
        <div className="h-full flex items-center justify-center bg-sky-600">
        {children}
        </div>
    )
}

export default AuthLayout