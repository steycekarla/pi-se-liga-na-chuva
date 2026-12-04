import ButtonNav from "../ButtonNav"
import { MdNotifications, MdHome, MdCloud, MdMap, MdPerson } from "react-icons/md";
import { useLocation } from "react-router-dom";
import './index.css'

export default function NavBar(){
    const { pathname } = useLocation()
    const buttons = [
        {"route": "/home", "icon": <MdHome/>, "desc": "Início"},
        {"route": "/previsaohome", "icon": <MdCloud/>, "desc": "Previsão"},
        {"route": "/localizacao", "icon": <MdMap/>, "desc": "Mapa"},
        {"route": "/alertashome", "icon": <MdNotifications/>, "desc": "Alertas"},
        {"route": "/login", "icon": <MdPerson/>, "desc": "Perfil"}
    ]
    return(
        <nav className="navbar" aria-label="Navegação principal">
            {buttons.map((button) => (
                <ButtonNav
                    key={button.route}
                    route={button.route}
                    icon={button.icon}
                    desc={button.desc}
                    active={pathname === button.route}
                />
            ))}
        </nav>
    )
}