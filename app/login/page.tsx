export default function LoginPage () {
    return (
        <div className="w-full h-dvh flex justify-center items-center">
            <div className="bg-slate-200 w-full md:w-1/3 p-5">
            <h1 className="font-bold text-2xl text-center mb-5">
                Login Bosku
            </h1>

            <input type="text"
            placeholder="Masukan Email"
            className="w-full p-2 border rounded-sm " />
            <input type="text"
            placeholder="Masukan Password"
            className="w-full p-2 border rounded-md " />

            <button className="bg-blue-400 text-white ">Masuk</button>
            <link rel="stylesheet" href="/dashboard" />
            
            </div>
        </div>
    )
}