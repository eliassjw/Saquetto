import { useEffect, useState } from 'react'
import Sidebar from '../../../components/Sidebar/Sidebar'
import './style.scss'
import { filterDrawings } from '../../../Scripts/filterDrawing'
import { filterPVs } from '../../../Scripts/filterPVs'
import Preview from '../../../components/Previews/Preview'
import { useIonViewWillEnter } from '@ionic/react'
import { Layout } from '../../Home/Home'

const Usinagem = () => {
    useIonViewWillEnter(() => {
        console.log('oi')
    })
    const [allPVs, updateAll] = useState<any[]>([])
    const [pvs, updatePVs] = useState<any[]>([])
    const [filter, updateFilter] = useState('')
    const [filtered, updateFiltered] = useState(-1)
    const updateData = () => {
        const masterPVs = filterDrawings(0)
        updatePVs(filterPVs(masterPVs, ''))
        updateAll(masterPVs)
    }
    useEffect(() => {
        updateData()
    }, [])
    useEffect(() => {
        // updateData()
        if (allPVs.length > 0) updatePVs(filterPVs(allPVs, filter))
    }, [filter, allPVs])
    return <Layout>
        <div id="usinagem">
            <Sidebar>
                <div id='searchArea'>
                    <span>PV:</span><input type="text" name="search" value={filter} onChange={(e) => updateFilter(e.currentTarget.value)} id="searchBar" placeholder='Ex.: 10777' />
                </div>
                <div className="line"></div>
                <div id="pvs">
                    <button className={"sideOption"+(filtered == -1 ? ' selected' : '')} onClick={() => updateFiltered(-1)}>Todos</button>
                    {pvs.map((pv) => {
                        return <button onClick={() => updateFiltered(pv.pv)} className={'sideOption'+(pv.pv == filtered ? ' selected' : '')} key={pv.id}>{pv.pv}</button>
                    })}
                </div>
            </Sidebar>
            <div id="resultPage">
                <div className="itens">
                    {allPVs.filter((item: any) => item.pv == filtered || filtered == -1).map((item) => {
                        return <Preview ensemble={filtered == -1} item={item} key={item.id} />
                    })}
                </div>
            </div>
        </div>
    </Layout>
}

export default Usinagem