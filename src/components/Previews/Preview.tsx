import './Preview.scss'
import db from '../../Scripts/data.json'
import File from '../../Assets/Icons/file'
import Details from '../../Assets/Icons/details'
import { Link } from 'react-router-dom'


const Preview = (props: {
    item: any,
    ensemble: boolean
}): any => {
    const drawing = props.item
    const itens = props.ensemble ? [drawing] : drawing.includedItems.map((itens: any) => {
        const detail = [...db.items].find((item) => item.id == itens)
        return detail
    })
    return itens.map((item: any) => {
        return <div className="preview" key={"preview_"+item.id}>
            <div className="drawing">
                <div className="options">
                    <button>
                        <span className="icon"><File /></span>
                        <span>Abrir desenho</span>
                    </button>
                    <Link to={'/item/'+item.id}>
                        <button>
                            <span className="icon"><Details /></span>
                            <span>Ver detalhes</span>
                        </button>
                    </Link>
                </div>
            </div>
            <div className="info">
                {props.ensemble ? <>
                    <h6>{drawing.title}</h6>
                    <p>Itens inclusos no desenho: <span>{drawing.includedItems.slice(0, 5).map((drawingItem: any) => {
                        const di = [...db.items].filter((dItem) => {
                            return dItem.id == drawingItem
                        })[0]
                        return di.title
                    }).join(', ')}</span></p>
                </> : <>
                    <h6>{item.title}</h6>
                    <p>Desenho: {drawing.title}</p>
                </>}
                <p>PV: <span>{drawing.pv}</span></p>
            </div>
        </div>
    })
}

export default Preview