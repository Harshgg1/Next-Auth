"use client"

import { signIn, signOut, useSession } from "next-auth/react"

export default function Appbar() {
    const session = useSession();
    return <div>
        <button onClick={()=> {
            signIn()
        }}>Signin</button><br></br>
        <button onClick={() => {
            signOut()
        }}>signOut</button><br></br>
        {JSON.stringify(session)}
    </div>
}