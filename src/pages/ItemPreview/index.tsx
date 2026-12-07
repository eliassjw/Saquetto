import { Layout } from "../Home/Home"
import db from '../../Scripts/data.json'
import './style.scss'


const ItemPreview = () => {
    const item: any = db.items.find((item) => item.id == Number(window.location.pathname.replace('/item/', '')))
    const drawing: any = db.drawings.find((drawing) => drawing.includedItems.includes(item!.id))
    return <Layout>
        <div id="itempreview">
            <div className="side">
                <div className="drawing">
                    
                </div>
                <h3>{drawing!.title}</h3>
            </div>
            <div className="main">
                <h1>{item!.title}</h1>
                <h4>PV: {drawing!.pv}</h4>
                <h4>OP: {item!.op}</h4>
                <h4>Data de entrega: {item!.deliveryDate}</h4>
                <h4>Última atualização: {item!.updatedAt}</h4>
                <h4>Quantidade total: {item!.quantity}</h4>
                <div className="stages">
                    {item!.stages.map((stage: any) => {
                        const usi = db.machiningProcesses.find((process) => process.key == stage)
                        const cald = db.fabricationProcesses.find((process) => process.key == stage)
                        const designated = usi ? 0 : 1
                        const status: any = item!.designatedArea
                        return <div className="stage" key={`stage${item!.id}${stage}`}>
                            <span>{usi ? usi.label : cald!.label}</span>
                            <span className="quantity">{status[designated][stage].quantity}</span>
                            <span>{status[designated][stage].lastMovement}</span>
                        </div>
                    })}
                    {
                        Object.keys(item!.status).map((status: string) => {
                            const label = status == 'released' ? 'Pronto' : 'Enviado'
                            const itemStatus = item!.status
                            return <div className="stage">
                                <span>{label}</span>
                                <span>{itemStatus[status].quantity}</span>
                                <span>{itemStatus[status].lastMovement}</span>
                            </div>
                        })
                    }
                </div>
            </div>
        </div>
    </Layout>
}

export default ItemPreview