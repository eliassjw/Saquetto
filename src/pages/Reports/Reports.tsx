import ArrowDown from '../../Assets/Icons/ArrowDown'
import Sidebar from '../../components/Sidebar/Sidebar'
import './Reports.scss'

const Reports = () => {
    return <div id="reports">
        <Sidebar>
            <div className="dropArea">
                <button className='sideOption drop'>
                    <span>Usinagem</span>
                    <span className="icon"><ArrowDown /></span>
                </button>
                <div className="dropContent">

                </div>
            </div>   
            <button className='sideOption drop'>
                <span>Caldeiraria</span>
                <span className="icon"><ArrowDown /></span>
            </button>
        </Sidebar>
        <div id="resultPage">

        </div>
    </div>
}

export default Reports