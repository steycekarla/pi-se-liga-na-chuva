import { useNavigate } from "react-router-dom"

export default function ButtonNav({route, icon, desc, active}){
    const navigate = useNavigate()

    return (
        <button
            type="button"
            className={`nav-item${active ? " active" : ""}`}
            onClick={() => navigate(route)}
            aria-current={active ? "page" : undefined}
        >
            {icon}
            <p>{desc}</p>
        </button>
    )
}