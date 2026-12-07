import db from './data.json'

export const filterDrawings = (filterBy: number) => {
    const masterPVs = [...db.drawings]
    // console.log(masterPVs)
    let newPVs = [...masterPVs]
    for (let i = 0; i < masterPVs.length; i++) {
        const item = [...masterPVs[i].includedItems]
        const includeItem = []
        const excludedItens = []
        for (let j = 0; j < item.length; j++) {
            const itemJ = [...db.items].find((dbItem: any) => dbItem.id == item[j])
            if (Object.keys(itemJ!.designatedArea[filterBy]).length > 0) includeItem.push(item[j]); else excludedItens.push(item[j])
        }
        const prevItems = newPVs[i].includedItems.length
        newPVs[i].includedItems = includeItem
        // console.log(`${masterPVs[i].pv}/${masterPVs[i].id}: ${newPVs[i].includedItems.length} de ${prevItems}`)
    }
    newPVs = newPVs.filter((pv) => pv.includedItems.length > 0)
    return newPVs
}