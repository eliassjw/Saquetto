import { useRef } from 'react'

import DashboardIcon from '../../Assets/Icons/dashboard'
import UsinagemIcon from '../../Assets/Icons/gear'
import GenericIcon from '../../Assets/Icons/generic'
import ProductionIcon from '../../Assets/Icons/production'
import Logo from '../../Assets/logo.png'
import './Header.scss'
import ReportIcon from '../../Assets/Icons/report'
import MyRouter from '../MyRouter'


const Header = (): any => {
    const prodOptionsRef = useRef<HTMLDivElement>(null)

    return <header>
        <div id="options">
            <MyRouter link={'/dashboard'}>
                <button>
                    <span className="icon"><DashboardIcon /></span>
                    <span>Dashboard</span>
                </button>
            </MyRouter>
            <div className="drop" ref={prodOptionsRef}>
                <span className="subject" onClick={() => {
                    const drop = prodOptionsRef.current
                    if (drop) drop.classList.toggle('open')
                }}>
                    <span className="icon"><ProductionIcon /></span>
                    <span>Produção</span>
                </span>
                <div className="options">
                    <MyRouter link={'/production/usinagem'}>
                        <button>
                            <span className="icon"><UsinagemIcon /></span>
                            <span>Usinagem</span>
                        </button>
                    </MyRouter>
                    <MyRouter link={'/production/caldeiraria'}>
                        <button>
                            <span className="icon"><GenericIcon /></span>
                            <span>Caldeiraria</span>
                        </button>
                    </MyRouter>
                </div>
            </div>
            {/* <MyRouter link={'/reports'}>
                <button>
                    <span className="icon"><ReportIcon /></span>
                    <span>Relatório</span>
                </button>
            </MyRouter> */}
        </div>
        <img src={Logo} alt="Logo Saquetto" id='logo' />
    </header>
}

export default Header