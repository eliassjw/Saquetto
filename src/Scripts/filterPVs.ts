export const filterPVs = (allPVs: any, filter: any) => {
    const seen: number[] = []
    return [...allPVs].filter((pv: any) => {
        if (!seen.includes(pv.pv)) seen.push(pv.pv); else return false
        const fixedFilter = filter.toLowerCase()
        if (pv.pv.toString().indexOf(fixedFilter) > -1 ||
            pv.includedItems.join(', ').toLowerCase().indexOf(fixedFilter) > -1 ||
            pv.title.toLowerCase().indexOf(fixedFilter) > -1 || 
            pv.includedItems.join(', ').replaceAll('-', '').toLowerCase().indexOf(fixedFilter) > -1) {
                return true
            }
        return false
    })
}