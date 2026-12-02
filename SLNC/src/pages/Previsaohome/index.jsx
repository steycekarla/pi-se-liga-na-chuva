import {
    MdArrowBack,
    MdLocationPin,
    MdCloud,
    MdHome,
    MdMap,
    MdNotifications,
    MdPerson
} from "react-icons/md";

import { useNavigate } from "react-router-dom";
import "./index.css";

export default function Previsaohome() {

    const navigate = useNavigate();

    return (
        <>
            {/* HEADER */}

            <header className="header-previsao">

                <div
                    className="voltar"
                    onClick={() => navigate("/home")}
                >
                    <MdArrowBack />
                </div>

                <div className="titulo-previsao">

                    <h1>
                        Previsão do Tempo
                    </h1>

                    <div className="local-previsao">

                        <MdLocationPin />

                        <p>
                            Recife, PE
                        </p>

                    </div>

                </div>

            </header>


            {/* SELETOR DE PERÍODO */}

            <section className="periodo">

                <button className="periodo-ativo">
                    Hoje
                </button>

                <button>
                    7 dias
                </button>

                <button>
                    15 dias
                </button>

            </section>


            {/* RESUMO DO TEMPO */}

            <section className="resumo-tempo">

                <p className="data">
                    Hoje, 22 de junho
                </p>

                <div className="principal-tempo">

                    <div className="temperatura-principal">

                        <strong>
                            27°
                        </strong>

                    </div>

                    <div className="clima-principal">

                        <MdCloud className="nuvem-previsao" />

                        <div className="chuva">

                            <span>
                                Chuva 90%
                            </span>

                            <span>
                                Volume 18 mm
                            </span>

                        </div>

                    </div>

                </div>


                <div className="informacoes">

                    <div className="info">

                        <span>
                            Vento
                        </span>

                        <strong>
                            14 km/h
                        </strong>

                    </div>


                    <div className="info">

                        <span>
                            Umidade
                        </span>

                        <strong>
                            82%
                        </strong>

                    </div>


                    <div className="info">

                        <span>
                            Índice UV
                        </span>

                        <strong className="uv-baixo">
                            Baixo
                        </strong>

                    </div>

                </div>

            </section>

            {/* PREVISÃO DOS PRÓXIMOS DIAS */}

<section className="previsao-dias">

    <p className="titulo-dias">
        Previsão diária
    </p>

    <div className="dia-previsao">

        <div className="dia-info">
            <strong>
                Terça-feira
            </strong>

            <small>
                13/07
            </small>
        </div>

        <MdCloud className="icone-dia" />

        <div className="temperaturas-dia">
            <strong>
                30°
            </strong>

            <span>
                24°
            </span>
        </div>

    </div>


    <div className="dia-previsao">

        <div className="dia-info">
            <strong>
                Quarta-feira
            </strong>

            <small>
                14/07
            </small>
        </div>

        <MdCloud className="icone-dia" />

        <div className="temperaturas-dia">
            <strong>
                29°
            </strong>

            <span>
                23°
            </span>
        </div>

    </div>


    <div className="dia-previsao">

        <div className="dia-info">
            <strong>
                Quinta-feira
            </strong>

            <small>
                15/07
            </small>
        </div>

        <MdCloud className="icone-dia" />

        <div className="temperaturas-dia">
            <strong>
                28°
            </strong>

            <span>
                23°
            </span>
        </div>

    </div>


    <div className="dia-previsao">

        <div className="dia-info">
            <strong>
                Sexta-feira
            </strong>

            <small>
                16/07
            </small>
        </div>

        <MdCloud className="icone-dia" />

        <div className="temperaturas-dia">
            <strong>
                30°
            </strong>

            <span>
                24°
            </span>
        </div>

    </div>

</section>

{/* MENU INFERIOR */}

<nav className="menu-inferior">

    <div onClick={() => navigate("/home")}>
        <MdHome />
        <span>Início</span>
    </div>

    <div className="menu-ativo">
        <MdCloud />
        <span>Previsão</span>
    </div>

    <div onClick={() => navigate("/inicio")}>
        <MdMap />
        <span>Mapa</span>
    </div>

    <div onClick={() => navigate("/alertashome")}>
        <MdNotifications />
        <span>Alertas</span>
    </div>

    <div onClick={() => navigate("/previsaohome")}>
        <MdPerson />
        <span>Perfil</span>
    </div>

</nav>


        </>
    );
}