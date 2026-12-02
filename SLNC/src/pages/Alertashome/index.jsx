
import {
    MdArrowBack,
    MdWarning,
    MdNotifications,
    MdHome,
    MdCloud,
    MdMap,
    MdPerson
} from "react-icons/md";

import { useNavigate } from "react-router-dom";
import "./index.css";

export default function Alertashome() {
    const navigate = useNavigate();

    return (
        <>
      
        <>

            {/* HEADER */}

            <header className="header-alertas">

                <MdArrowBack
                    className="voltar"
                    onClick={() => navigate(-1)}
                />

                <h2>
                    Alertas
                </h2>

            </header>


            {/* CATEGORIAS DE ALERTAS */}

            <section className="categorias-alertas">

                <button className="categoria ativa">
                    Todos
                </button>

                <button className="categoria">
                    Clima
                </button>

                <button className="categoria">
                    Alagamentos
                </button>

                <button className="categoria">
                    Risco
                </button>

            </section>
            

            {/* LISTA DE ALERTAS */}

            <section className="lista-alertas">

                <div className="card-alerta">

                    <div className="alerta-topo amarelo">

                        <MdWarning />

                        <strong>
                            Alerta de chuva
                        </strong>

                    </div>

                    <div className="alerta-conteudo">

                        <p>
                            Chuvas moderadas previstas para sua região.
                        </p>

                        <small>
                            Recife - PE
                        </small>

                    </div>

                </div>


                {/* ALERTA DE ALAGAMENTO */}

                <div className="card-alerta card-amarelo">

                    <div className="alerta-topo">

                        <MdWarning />

                        <strong>
                            Alagamento confirmado
                        </strong>

                    </div>

                    <div className="alerta-conteudo">

                        <small>
                            Rua Imperial, Boa Vista
                        </small>

                        <p>
                            Alagamento confirmado por
                            usuários há 5 minutos
                        </p>

                        <small>
                            22/07 • 09:20
                        </small>

                    </div>

                </div>

                

                {/* ALERTA DE ENCHENTE */}

                <div className="card-alerta card-laranja">

                    <div className="alerta-topo">

                        <MdWarning />

                        <strong>
                            Risco de enchente
                        </strong>

                    </div>

                    <div className="alerta-conteudo">

                        <small>
                            Rio Capibaribe
                        </small>

                        <p>
                            Nível do rio acima do normal.
                            Atenção redobrada
                        </p>

                        <small>
                            22/07 • 09:10
                        </small>

                    </div>

                </div>

            </section>

            
            {/* NAVBAR */}

            <nav className="menu-inferior">

                <div onClick={() => navigate("/home")}>
                    <MdHome />
                    <span>Início</span>
                </div>

                <div onClick={() => navigate("/previsaohome")}>
                    <MdCloud />
                    <span>Previsão</span>
                </div>

                <div onClick={() => navigate("/localizacao")}>
                    <MdMap />
                    <span>Mapa</span>
                </div>

                <div className="menu-ativo" onClick={() => navigate("alertashome")}>
                    <MdNotifications />
                    <span>Alertas</span>
                </div>

                <div onClick={() => navigate("/login")}>
                    <MdPerson />
                    <span>Perfil</span>
                </div>

            </nav>


        </>

        </>
    );
}
