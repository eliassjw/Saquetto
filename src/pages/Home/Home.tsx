import { JSX } from 'react'

import Header from '../../components/Header/Header'
import './Home.scss'
import Checkbox from '../../Assets/Icons/checkbox'
import ClockLate from '../../Assets/Icons/clocklate'
import CalendarClock from '../../Assets/Icons/calendarclock'
import ProductionIcon from '../../Assets/Icons/production'
import { IonContent, IonHeader, IonPage } from '@ionic/react'

const Home = (props: {
    page?: JSX.Element
}): any => {
    return props.page ? <div id="home">
        <Header />
        {props.page}
    </div> : <div id='_404'>
        <h1>404</h1>
        <h3>Error! Page not found.</h3>
        <p>Volte ou procure o administrador do sistema.</p>
    </div>
}

export const Layout = ({children}: any) => {
    return <>
        <Header />
        {children}
    </>
}

export const Dashboard = (): any => {
    return <Layout>
        <div id="dashboard">
            <div id="tabs">
                <div className="tab">
                    <div className="icon"><Checkbox /></div>
                    <span className='title'>PVs entregues</span>
                    <div className="info">
                        <span className="main">10</span>
                        <span className="total">35</span>
                    </div>
                </div>
                <div className="tab">
                    <div className="icon"><ClockLate /></div>
                    <span className='title'>PVs atrasadas</span>
                    <div className="info">
                        <span className="main">4</span>
                        <span className="total">23</span>
                    </div>
                </div>
                <div className="tab">
                    <div className="icon"><CalendarClock /></div>
                    <span className='title'>Próxima entrega</span>
                    <div className="info">
                        <span className="main date">20/12/2026</span>
                    </div>
                </div>
                <div className="tab">
                    <div className="icon"><ProductionIcon /></div>
                    <span className='title'>Produção atual</span>
                    <div className="info">
                        <span className="main">37</span>
                    </div>
                </div>
            </div>
            
        </div>
    </Layout>
}

export default Home