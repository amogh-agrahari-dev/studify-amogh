import { signOut } from "firebase/auth";
import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import List from "./components/List";

function App()
{
  const router = useNavigate()
  const user = JSON.parse(localStorage.getItem("user"))

  useEffect(() =>
  {
    if (!user)
    {
      router("/auth/login")
    }
  }, [user, router])

  const logout = async () =>
  {
    localStorage.removeItem("user")
    router("/auth/login")
    await signOut()

  }

  return (
    <div className="bg-gray-100 h-screen">

      {/* <Sidebar /> */ }
      <div className="header min-h-[3.5rem] px-4 w-full bg-blue-500 shadow-lg text-white flex justify-between items-center">
        <h1 className="text-2xl font-bold">STUDIFY</h1>
        <div>
          <button onClick={ () => logout() } className="bg-pink-500 text-white px-3 py-1 outline-none hover:bg-pink-700 duration-150 shadow-lg rounded-sm">LOGOUT</button>
        </div>
      </div>
      <List />

    </div>
  );
}

export default App;
