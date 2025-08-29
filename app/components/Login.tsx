export default function Login() {
    return (
        <div className="w-[35vw] bg-gray-200 flex flex-col rounded-lg shadow-[#00000072] shadow-md gap-3 p-7 m-auto">
            <h1 className="text-2xl font-semibold text-center">Bem vindo ao Frontend</h1>
            <p className="text-center">
                Faça seu login e acesse os nossos conteúdos exclusivos para membros
            </p>

            <div
                id="loginInputs"
                className="flex flex-col gap-4">
                <div className="flex flex-col gap-1">
                    <h3>E-mail:</h3>
                    <input
                        type="email"
                        placeholder="myemail@email.com"
                        className="bg-white rounded-sm p-2 w-full border-1 focus:border-blue-400 focus"
                    />
                </div>
                <div className="flex flex-col gap-1">
                    <h3>Senha:</h3>
                    <input
                        type="password"
                        placeholder="********"
                        className="bg-white rounded-sm p-2 w-full border-1"
                    />
                </div>
            </div>

            <div id="botoes" className="flex flex-col gap-2 justify-between items-center mt-5">
                <input
                    type="submit"
                    value="Entrar"
                    className="w-full p-2 px-5 rounded-lg bg-blue-600 cursor-pointer text-white hover:bg-blue-700 transition-ease-in duration-200"
                />
                <p className="flex gap-1">
                    Esqueceu sua senha?
                    <a
                        href="#"
                        className="text-blue-500 hover:text-blue-700 transition-ease-in duration-200 hover:underline">clique aqui</a>
                </p>
            </div>
        </div>
    )
}